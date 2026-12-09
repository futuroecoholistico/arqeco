import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { CAPITULOS_BLOQUEADOS, descricaoCobranca, precoBRL, type PlanoDossie } from "@/lib/dossie-acesso";

export function useDossiePlans() {
  return useQuery({
    queryKey: ["dossie-plans"],
    staleTime: 5 * 60_000,
    queryFn: async (): Promise<PlanoDossie[]> => {
      const { data, error } = await supabase.from("dossie_subscription_plans").select("price_id,name,billing_interval,amount_cents,monthly_cents,commitment_months").eq("is_active", true).order("sort_order");
      if (error) throw error;
      return data ?? [];
    },
  });
}

/** Frase curta de preço para páginas públicas; sem número até os valores cadastrados carregarem. */
export function DossiePriceNote({ className }: { className?: string }) {
  const plans = useDossiePlans();
  const menor = plans.data?.length ? Math.min(...plans.data.map((p) => p.monthly_cents)) : null;
  return <p className={className}>Introdução gratuita · relatório completo por assinatura{menor != null ? `, a partir de ${precoBRL(menor)} por mês` : ""}.</p>;
}

/** Bloco que substitui os capítulos reservados a assinantes. */
export function DossiePaywall() {
  const plans = useDossiePlans();
  return (
    <section aria-label="Relatório completo" className="no-print border border-primary bg-secondary p-6 md:p-8">
      <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary"><Lock className="size-4" aria-hidden="true" /> Conteúdo para assinantes</p>
      <h3 className="mt-2 font-display text-2xl md:text-3xl">Desbloqueie o relatório completo do seu Dossiê</h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Você está vendo a introdução gratuita. O seu relatório completo já está pronto e é liberado na hora, assim que a assinatura for confirmada.</p>
      <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
        {CAPITULOS_BLOQUEADOS.map((c) => <li key={c} className="flex items-start gap-2"><Lock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{c}</li>)}
      </ul>
      {plans.data && plans.data.length > 0 && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {plans.data.map((p) => (
            <div key={p.price_id} className="border border-border bg-card p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{p.name}</p>
              <p className="mt-2 font-display text-3xl">{precoBRL(p.monthly_cents)}<span className="text-sm text-muted-foreground"> /mês</span></p>
              <p className="mt-1 text-xs text-muted-foreground">{descricaoCobranca(p)}</p>
            </div>
          ))}
        </div>
      )}
      <Button asChild variant="editorial" className="mt-6"><Link to="/assinatura-dossie">Assinar e ver o relatório completo</Link></Button>
      <p className="mt-3 text-xs text-muted-foreground">Clientes com projeto Viver Bem ou Viver Lifestyle contratado têm o relatório completo como bônus, sem assinatura.</p>
    </section>
  );
}
