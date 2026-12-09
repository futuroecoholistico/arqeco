import type { StripeEnv } from "@/lib/stripe.server";

/** Acesso completo ao Dossiê: assinatura ativa, projeto pago ou administrador (regra única no banco). */
export async function temAcessoDossie(userId: string, env: StripeEnv): Promise<boolean> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.rpc("has_dossie_access", { _user_id: userId, _env: env });
  if (error) {
    console.error("has_dossie_access", error.message);
    return false;
  }
  return data === true;
}
