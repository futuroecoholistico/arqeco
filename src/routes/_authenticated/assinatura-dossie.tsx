import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PartnerShell } from "@/components/PartnerShell";
import { useDossiePlans } from "@/components/eco/DossiePaywall";
import { getStripe, getStripeEnvironment, safeStripeEnvironment } from "@/lib/stripe";
import { createDossieCheckout, createDossiePortal, getDossieAccess } from "@/lib/dossie-assinatura.functions";
import { CAPITULOS_BLOQUEADOS, descricaoCobranca, precoBRL } from "@/lib/dossie-acesso";

export const Route = createFileRoute("/_authenticated/assinatura-dossie")({
  validateSearch: (s: Record<string, unknown>): { session_id?: string } => (typeof s["session_id"] === "string" ? { session_id: s["session_id"] } : {}),
  head: () => ({
    meta: [
      { title: "Assinatura do Dossiê Eco-Holístico — ARQECO" },
      { name: "description", content: "Assine o Dossiê Eco-Holístico e desbloqueie o relatório completo de harmonização do seu ambiente." },
      { property: "og:title", content: "Assinatura do Dossiê Eco-Holístico — ARQECO" },
      { property: "og:description", content: "Plano mensal ou anual para o relatório completo do Dossiê Eco-Holístico." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AssinaturaDossie,
});

const dataBR = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("pt-BR") : "");

function AssinaturaDossie() {
  const { session_id } = Route.useSearch();
  const getAccess = useServerFn(getDossieAccess);
  const plans = useDossiePlans();
  const [priceId, setPriceId] = useState<string | null>(null);
  const [acceptsCommitment, setAcceptsCommitment] = useState(false);
  const selected = plans.data?.find((p) => p.price_id === priceId);
  const access = useQuery({
    queryKey: ["dossie-access"],
    queryFn: () => getAccess({ data: { environment: safeStripeEnvironment() } }),
    // After returning from payment, wait for the signed confirmation to arrive.
    refetchInterval: (q) => (session_id && !q.state.data?.hasAccess ? 3000 : false),
  });
  const sub = access.data?.subscription;
  const ativa = sub && ["active", "trialing", "past_due"].includes(sub.status);

  return (
    <PartnerShell eyebrow="Dossiê Eco-Holístico" title="Assinatura"><div className="mx-auto max-w-4xl py-6">
      <h1 className="font-display text-4xl">Assinatura do Dossiê Eco-Holístico</h1>

      {access.isLoading && <p className="mt-6 text-sm text-muted-foreground">Carregando...</p>}
      {access.error && <p role="alert" className="mt-6 text-sm text-destructive">Não foi possível verificar sua assinatura. Atualize a página.</p>}

      {access.data?.hasAccess && (
        <section className="mt-8 border border-primary bg-card p-6 md:p-8">
          <p className="flex items-center gap-2 font-display text-2xl"><CheckCircle2 className="size-6 text-primary" aria-hidden="true" /> Seu relatório completo está liberado</p>
          {sub && ativa ? (
            <div className="mt-3 space-y-1 text-sm text-muted-foreground">
              <p>{sub.planName ?? "Assinatura"} ativa{sub.currentPeriodEnd ? ` · ${sub.cancelAtPeriodEnd ? "acesso até" : "próxima cobrança em"} ${dataBR(sub.currentPeriodEnd)}` : ""}.</p>
              {sub.permanenciaAte && <p>Permanência mínima até {dataBR(sub.permanenciaAte)}. Depois dessa data você pode cancelar quando quiser.</p>}
              {sub.status === "past_due" && <p className="text-destructive">A última cobrança não foi aprovada. Atualize o cartão para manter o acesso.</p>}
            </div>
          ) : sub && sub.status === "canceled" ? (
            <p className="mt-3 text-sm text-muted-foreground">Assinatura cancelada · acesso até {dataBR(sub.currentPeriodEnd)}.</p>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">O relatório completo do Dossiê faz parte do seu acesso, sem assinatura.</p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="editorial"><Link to="/meus-diagnosticos">Ver meus dossiês</Link></Button>
            <Button asChild variant="paper"><Link to="/diagnostico">Novo dossiê</Link></Button>
            {sub && <ManageButton permanencia={!!sub.permanenciaAte} />}
          </div>
        </section>
      )}

      {access.data && !access.data.hasAccess && session_id && (
        <section className="mt-8 border border-border bg-card p-6" role="status">
          <p className="flex items-center gap-2 font-display text-2xl"><Clock className="size-6 text-primary" aria-hidden="true" /> Confirmando o pagamento...</p>
          <p className="mt-2 text-sm text-muted-foreground">Isso costuma levar alguns segundos. Esta página atualiza sozinha assim que a assinatura for confirmada.</p>
        </section>
      )}

      {access.data && !access.data.hasAccess && !session_id && (
        <>
          <p className="mt-3 max-w-2xl text-muted-foreground">A introdução do Dossiê é gratuita. Com a assinatura, você libera o relatório completo de todos os seus dossiês.</p>
          <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
            {CAPITULOS_BLOQUEADOS.map((c) => <li key={c} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{c}</li>)}
          </ul>
          {plans.error && <p role="alert" className="mt-6 text-sm text-destructive">Não foi possível carregar os planos. Atualize a página.</p>}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {plans.data?.map((p) => (
              <article key={p.price_id} className={`flex flex-col border bg-card p-6 ${priceId === p.price_id ? "border-primary" : "border-border"}`}>
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{p.name}</h2>
                <p className="mt-3 font-display text-4xl">{precoBRL(p.monthly_cents)}<span className="text-sm text-muted-foreground"> /mês</span></p>
                <p className="mt-2 text-sm text-muted-foreground">{descricaoCobranca(p)}</p>
                <Button variant={priceId === p.price_id ? "editorial" : "paper"} className="mt-6" onClick={() => setPriceId(p.price_id)}>{priceId === p.price_id ? "Plano escolhido" : `Assinar ${p.name.toLowerCase()}`}</Button>
              </article>
            ))}
          </div>
          {selected && selected.commitment_months > 0 && <label className="mt-6 flex items-start gap-3 text-sm"><input type="checkbox" checked={acceptsCommitment} onChange={(e) => setAcceptsCommitment(e.target.checked)} className="mt-1 accent-primary" /><span>Concordo com a cobrança de {precoBRL(selected.monthly_cents)} por mês e a permanência mínima de {selected.commitment_months} meses do plano anual.</span></label>}
          {priceId && selected && (selected.commitment_months === 0 || acceptsCommitment) && <div className="mt-8 border border-border bg-card"><DossieCheckout key={priceId} priceId={priceId} acceptsCommitment={acceptsCommitment} /></div>}
        </>
      )}
    </div></PartnerShell>
  );
}

function DossieCheckout({ priceId, acceptsCommitment }: { priceId: string; acceptsCommitment: boolean }) {
  const [checkoutError, setCheckoutError] = useState("");
  const [options] = useState(() => ({
    fetchClientSecret: async () => {
      try {
        const result = await createDossieCheckout({ data: { priceId, acceptsCommitment, environment: getStripeEnvironment(), returnUrl: `${window.location.origin}/assinatura-dossie?session_id={CHECKOUT_SESSION_ID}` } });
        if ("error" in result) throw new Error(result.error);
        if (!result.clientSecret) throw new Error("O pagamento não pôde ser iniciado. Tente novamente.");
        return result.clientSecret;
      } catch (e) {
        setCheckoutError(e instanceof Error ? e.message : "O pagamento não pôde ser iniciado.");
        throw e;
      }
    },
  }));
  if (checkoutError) return <p role="alert" className="p-5 text-sm text-destructive">{checkoutError}</p>;
  return <EmbeddedCheckoutProvider stripe={getStripe()} options={options}><EmbeddedCheckout /></EmbeddedCheckoutProvider>;
}

function ManageButton({ permanencia }: { permanencia: boolean }) {
  const portal = useServerFn(createDossiePortal);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function open() {
    setBusy(true); setError("");
    try {
      const result = await portal({ data: { environment: safeStripeEnvironment(), returnUrl: `${window.location.origin}/assinatura-dossie` } });
      if ("error" in result) throw new Error(result.error);
      window.open(result.url, "_blank", "noopener");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível abrir a assinatura.");
    } finally { setBusy(false); }
  }
  return <>
    <Button variant="paper" onClick={open} disabled={busy}>{permanencia ? "Atualizar cartão e ver cobranças" : "Gerenciar ou cancelar assinatura"}</Button>
    {error && <p role="alert" className="basis-full text-sm text-destructive">{error}</p>}
  </>;
}
