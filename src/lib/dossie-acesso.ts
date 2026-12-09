import type { ResultadoDiagnostico } from "@/domain/types";

/** Capítulos do Dossiê liberados apenas para quem tem acesso completo. */
export const CAPITULOS_BLOQUEADOS = [
  "Imagem do “depois” e especificação dos elementos",
  "Soluções para o seu ambiente e moodboard",
  "Conforto ambiental",
  "5 Dimensões Eco Holísticas",
  "Leitura elemental completa",
  "Recomendações prioritárias",
  "Plano de ação de 7, 30 e 90 dias",
] as const;

/**
 * Versão de introdução (gratuita) do relatório: nível, índice, resumo, perfil e
 * equilíbrio dos 5 elementos. Todo o restante é removido antes de sair do servidor.
 */
export function versaoIntroducao(r: ResultadoDiagnostico): ResultadoDiagnostico {
  const vazia = { pontuacao: 0, analise: "", recomendacoes: [] };
  return {
    resumoAmbiente: r.resumoAmbiente,
    descobertasPrincipais: [],
    indiceGeralRegeneracao: r.indiceGeralRegeneracao,
    nivelEcoHolistico: r.nivelEcoHolistico,
    descricaoNivel: r.descricaoNivel,
    perfil: {
      nome: r.perfil?.nome ?? "",
      fraseIdentidade: r.perfil?.fraseIdentidade ?? "",
      descricao: r.perfil?.descricao ?? "",
      forca: "",
      desafio: "",
      recomendacaoPrioritaria: "",
    },
    dimensoes: { vitalidade: vazia, regeneracao: vazia, conexao: vazia, consciencia: vazia, proposito: vazia },
    pontuacaoElementos: r.pontuacaoElementos,
    leituraElemental: [],
    recomendacoesPrioritarias: [],
    planoAcao: { sete_dias: [], trinta_dias: [], noventa_dias: [] },
    fraseFinal: "",
  };
}

export type PlanoDossie = { price_id: string; name: string; billing_interval: string; amount_cents: number; monthly_cents: number; commitment_months: number };

export const precoBRL = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Texto de cobrança de um plano, sempre a partir dos valores cadastrados. */
export function descricaoCobranca(p: Pick<PlanoDossie, "commitment_months">): string {
  return p.commitment_months > 0
    ? `Cobrado todo mês, com permanência mínima de ${p.commitment_months} meses`
    : "Cobrado todo mês, cancele quando quiser";
}

/** Fim da permanência mínima: início da assinatura + meses do plano. Null quando o plano não tem permanência. */
export function fimPermanencia(inicioISO: string, meses: number): string | null {
  if (meses <= 0) return null;
  const d = new Date(inicioISO);
  d.setUTCMonth(d.getUTCMonth() + meses);
  return d.toISOString();
}
