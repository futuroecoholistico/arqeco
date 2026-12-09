import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createStripeClient, getStripeErrorMessage } from "@/lib/stripe.server";
import { temAcessoDossie } from "@/lib/dossie-acesso.server";
import { fimPermanencia } from "@/lib/dossie-acesso";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const envSchema = z.enum(["sandbox", "live"]);
const ATIVAS = ["active", "trialing", "past_due"];

/** permanenciaAte: data até a qual o plano com permanência não pode ser cancelado pelo cliente (null = sem permanência ou já cumprida). */
export type AssinaturaDossie = { status: string; priceId: string; planName: string | null; currentPeriodEnd: string | null; cancelAtPeriodEnd: boolean; permanenciaAte: string | null };

type SubRow = { status: string; price_id: string; created_at: string };
async function permanencia(supabase: SupabaseClient<Database>, sub: SubRow): Promise<{ planName: string | null; ate: string | null }> {
  const { data: plan } = await supabase.from("dossie_subscription_plans").select("name,commitment_months").eq("price_id", sub.price_id).maybeSingle();
  const fim = plan ? fimPermanencia(sub.created_at, plan.commitment_months ?? 0) : null;
  const vigente = fim && ATIVAS.includes(sub.status) && new Date(fim).getTime() > Date.now() ? fim : null;
  return { planName: plan?.name ?? null, ate: vigente };
}

export const getDossieAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ environment: envSchema }).parse(d))
  .handler(async ({ data, context }): Promise<{ hasAccess: boolean; subscription: AssinaturaDossie | null }> => {
    const hasAccess = await temAcessoDossie(context.userId, data.environment);
    const { data: sub } = await context.supabase
      .from("subscriptions")
      .select("status,price_id,current_period_end,cancel_at_period_end,created_at")
      .eq("user_id", context.userId)
      .eq("environment", data.environment)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!sub) return { hasAccess, subscription: null };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const p = await permanencia(supabaseAdmin, sub);
    return {
      hasAccess,
      subscription: { status: sub.status, priceId: sub.price_id, planName: p.planName, currentPeriodEnd: sub.current_period_end, cancelAtPeriodEnd: sub.cancel_at_period_end, permanenciaAte: p.ate },
    };
  });

type CheckoutResult = { clientSecret: string } | { error: string };

/** Abre a assinatura do Dossiê. O valor vem do preço cadastrado; o navegador só informa qual plano. */
export const createDossieCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ priceId: z.string().regex(/^[a-z0-9_]{3,40}$/), returnUrl: z.string().url().max(500), environment: envSchema, acceptsCommitment: z.boolean().default(false) }).parse(d))
  .handler(async ({ data, context }): Promise<CheckoutResult> => {
    const userId = context.userId;
    const { data: plan } = await context.supabase.from("dossie_subscription_plans").select("price_id,amount_cents,billing_interval,commitment_months").eq("price_id", data.priceId).eq("is_active", true).maybeSingle();
    if (!plan) return { error: "Plano não encontrado." };
    if (plan.commitment_months > 0 && !data.acceptsCommitment) return { error: "Aceite a permanência mínima do plano anual antes de continuar." };
    const { data: ativas } = await context.supabase.from("subscriptions").select("id").eq("user_id", userId).eq("environment", data.environment).in("status", ATIVAS).limit(1);
    if (ativas?.length) return { error: "Você já tem uma assinatura ativa do Dossiê." };

    try {
      const stripe = createStripeClient(data.environment);
      const prices = await stripe.prices.list({ lookup_keys: [plan.price_id] });
      const price = prices.data[0];
      if (!price || price.type !== "recurring" || price.unit_amount !== plan.amount_cents || price.recurring?.interval !== plan.billing_interval) return { error: "Plano de assinatura indisponível no momento." };

      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: account } = await supabaseAdmin.auth.admin.getUserById(userId);
      const email = account.user?.email ?? undefined;

      let customerId: string | undefined;
      const found = await stripe.customers.search({ query: `metadata['userId']:'${userId}'`, limit: 1 });
      if (found.data[0]) customerId = found.data[0].id;
      else if (email) {
        const existing = await stripe.customers.list({ email, limit: 1 });
        const c = existing.data[0];
        if (c) {
          if (c.metadata?.["userId"] !== userId) await stripe.customers.update(c.id, { metadata: { ...c.metadata, userId } });
          customerId = c.id;
        }
      }
      if (!customerId) {
        const created = await stripe.customers.create({ ...(email ? { email } : {}), metadata: { userId } });
        customerId = created.id;
      }

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        customer: customerId,
        locale: "pt-BR",
        line_items: [{ price: price.id, quantity: 1 }],
        metadata: { userId, kind: "dossie", managed_payments: "false" },
        subscription_data: { metadata: { userId, kind: "dossie", commitmentMonths: String(plan.commitment_months), acceptedCommitmentAt: new Date().toISOString() } },
      });
      return { clientSecret: session.client_secret ?? "" };
    } catch (e) {
      console.error(e);
      return { error: getStripeErrorMessage(e) };
    }
  });

type PortalResult = { url: string } | { error: string };

/** Página segura para cancelar a assinatura ou trocar o cartão. */
export const createDossiePortal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ returnUrl: z.string().url().max(500), environment: envSchema }).parse(d))
  .handler(async ({ data, context }): Promise<PortalResult> => {
    const { data: sub } = await context.supabase
      .from("subscriptions")
      .select("stripe_customer_id,status,price_id,created_at")
      .eq("user_id", context.userId)
      .eq("environment", data.environment)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!sub?.stripe_customer_id) return { error: "Nenhuma assinatura encontrada." };
    try {
      const stripe = createStripeClient(data.environment);
      // During the minimum stay the customer can update the card and see invoices, but not cancel.
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { ate } = await permanencia(supabaseAdmin, sub);
      let configuration: string | undefined;
      if (ate) {
        const configs = await stripe.billingPortal.configurations.list({ active: true, limit: 100 });
        configuration = configs.data.find((c) => c.metadata?.["kind"] === "dossie_permanencia")?.id;
        if (!configuration) {
          const created = await stripe.billingPortal.configurations.create({
            metadata: { kind: "dossie_permanencia" },
            features: {
              payment_method_update: { enabled: true },
              invoice_history: { enabled: true },
              subscription_cancel: { enabled: false },
            },
          });
          configuration = created.id;
        }
      }
      const portal = await stripe.billingPortal.sessions.create({ customer: sub.stripe_customer_id, return_url: data.returnUrl, ...(configuration ? { configuration } : {}) });
      return { url: portal.url };
    } catch (e) {
      console.error(e);
      return { error: getStripeErrorMessage(e) };
    }
  });
