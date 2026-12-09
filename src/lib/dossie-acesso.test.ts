// @ts-ignore bun test runner types are not installed
import { describe, expect, it } from "bun:test";
import { descricaoCobranca, fimPermanencia, precoBRL, versaoIntroducao } from "./dossie-acesso";
import type { ResultadoDiagnostico } from "@/domain/types";

const dim = { pontuacao: 70, analise: "análise", recomendacoes: ["r"] };
const completo: ResultadoDiagnostico = {
  resumoAmbiente: "Sala clara",
  descobertasPrincipais: ["d1"],
  indiceGeralRegeneracao: 62,
  nivelEcoHolistico: 3,
  descricaoNivel: "Em alinhamento",
  perfil: { nome: "Guardião", descricao: "desc", forca: "força", desafio: "desafio", recomendacaoPrioritaria: "rec", fraseIdentidade: "frase" },
  dimensoes: { vitalidade: dim, regeneracao: dim, conexao: dim, consciencia: dim, proposito: dim },
  pontuacaoElementos: { terra: 1, agua: 2, fogo: 3, ar: 4, eter: 5 } as ResultadoDiagnostico["pontuacaoElementos"],
  leituraElemental: [{ elemento: "Terra", pontuacao: 1, interpretacao: "i", impacto: "x", sugestoesEquilibrio: ["s"] }],
  recomendacoesPrioritarias: [{ principio: "p", observacao: "o", porqueImporta: "q", oQueFazer: "f", prioridade: "alta", prazo: "7 dias", tipoIntervencao: "t" }],
  planoAcao: { sete_dias: [{ acao: "a" }], trinta_dias: [{ acao: "b" }], noventa_dias: [{ acao: "c" }] },
  fraseFinal: "fim",
  imagemTransformadaUrl: "https://exemplo/depois.png",
  especificacoesImagem: [{ item: "tapete", cor: "bege", material: "juta", localizacao: "centro", observacao: "" }],
  camposAmbiente: [{ campo: "cores", necessidade: "n", orientacoes: ["o"] }],
  confortoAmbiental: { iluminacaoNatural: "a", ventilacaoNatural: "b", confortoTermico: "c", orientacoesInternas: [], limitacoes: [] },
};

describe("versão de introdução do Dossiê", () => {
  const intro = versaoIntroducao(completo);
  it("mantém a introdução: nível, índice, resumo, perfil e elementos", () => {
    expect(intro.nivelEcoHolistico).toBe(3);
    expect(intro.indiceGeralRegeneracao).toBe(62);
    expect(intro.resumoAmbiente).toBe("Sala clara");
    expect(intro.perfil.nome).toBe("Guardião");
    expect(intro.pontuacaoElementos).toEqual(completo.pontuacaoElementos);
  });
  it("remove todo o conteúdo reservado a assinantes", () => {
    expect(intro.imagemTransformadaUrl).toBeUndefined();
    expect(intro.especificacoesImagem).toBeUndefined();
    expect(intro.camposAmbiente).toBeUndefined();
    expect(intro.confortoAmbiental).toBeUndefined();
    expect(intro.recomendacoesPrioritarias).toEqual([]);
    expect(intro.leituraElemental).toEqual([]);
    expect(intro.planoAcao).toEqual({ sete_dias: [], trinta_dias: [], noventa_dias: [] });
    expect(intro.dimensoes.vitalidade.analise).toBe("");
    expect(intro.perfil.recomendacaoPrioritaria).toBe("");
    expect(JSON.stringify(intro)).not.toContain("depois.png");
  });
});

describe("planos da assinatura", () => {
  it("mensal R$ 39,90 e anual R$ 24,90 ao mês", () => {
    expect(precoBRL(3990).replace(/\s/g, " ")).toBe("R$ 39,90");
    expect(precoBRL(2490).replace(/\s/g, " ")).toBe("R$ 24,90");
  });
  it("plano anual é cobrado todo mês com permanência de 12 meses", () => {
    expect(descricaoCobranca({ commitment_months: 12 })).toBe("Cobrado todo mês, com permanência mínima de 12 meses");
    expect(descricaoCobranca({ commitment_months: 0 })).toBe("Cobrado todo mês, cancele quando quiser");
    expect(fimPermanencia("2026-12-09T12:00:00.000Z", 12)).toBe("2027-12-09T12:00:00.000Z");
    expect(fimPermanencia("2026-12-09T12:00:00.000Z", 0)).toBeNull();
  });
});
