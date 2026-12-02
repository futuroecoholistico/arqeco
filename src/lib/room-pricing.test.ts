// @ts-ignore bun test runner types are not installed
import { describe, expect, it } from "bun:test";
import { includedRooms, roomOversizeCents, selectedPlanOption } from "./room-pricing";

describe("excedente de metragem", () => {
  it("até 25 m² não cobra excedente", () => expect(roomOversizeCents(25)).toBe(0));
  it("26 m² cobra uma faixa de R$ 150", () => expect(roomOversizeCents(26)).toBe(15000));
  it("35 m² ainda é uma faixa", () => expect(roomOversizeCents(35)).toBe(15000));
  it("36 m² cobra duas faixas (R$ 300)", () => expect(roomOversizeCents(36)).toBe(30000));
  it("lê ambientes incluídos do plano", () => expect(includedRooms("4 ambientes")).toBe(4));
});

describe("seleção de pacote", () => {
  const options = [
    { rooms_label: "1 ambiente", price_cents: null },
    { rooms_label: "2 ambientes", price_cents: 90740 },
    { rooms_label: "3 ambientes", price_cents: 130000 },
    { rooms_label: "6 ambientes", price_cents: 210000 },
  ];
  it("seleciona o pacote de 3 ambientes, sem usar o de 2", () => {
    expect(selectedPlanOption(options, "3 ambientes")?.price_cents).toBe(130000);
  });
  it("seleciona o pacote de 6 ambientes", () => {
    expect(selectedPlanOption(options, "6 ambientes")?.price_cents).toBe(210000);
  });
  it("não troca uma opção sem preço por outro pacote", () => {
    expect(selectedPlanOption(options, "1 ambiente")?.price_cents).toBeNull();
    expect(selectedPlanOption(options, "Projeto completo")).toBeUndefined();
  });
});

describe("ambientes da contratação", () => {
  it("metragem preenchida sem tipo pede o tipo, não a metragem", async () => {
    const { roomsProblem } = await import("./room-pricing");
    expect(roomsProblem([{ name: "", area_m2: 25 }, { name: "", area_m2: 20 }])).toBe("Escolha o tipo dos ambientes 1 e 2 na lista (sala, quarto, cozinha...).");
  });
  it("tipo escolhido sem metragem pede a metragem daquele ambiente", async () => {
    const { roomsProblem } = await import("./room-pricing");
    expect(roomsProblem([{ name: "Sala", area_m2: 25 }, { name: "Quarto", area_m2: 0 }])).toBe("Informe a metragem aproximada do ambiente 2.");
  });
  it("tipo e metragem preenchidos liberam o pagamento", async () => {
    const { roomsProblem } = await import("./room-pricing");
    expect(roomsProblem([{ name: "Sala", area_m2: 30 }])).toBeUndefined();
  });
});
