// Mirrors prepare_service_booking_rooms (server is the source of truth for charged totals).
export type ContractedRoom = { id: string; key: string; name: string; area_m2: number };

export const DEFAULT_AREA_LIMIT_M2 = 25;
export const DEFAULT_STEP_M2 = 10;
export const DEFAULT_STEP_CENTS = 15000;

export function roomOversizeCents(area: number, limit = DEFAULT_AREA_LIMIT_M2, step = DEFAULT_STEP_M2, stepCents = DEFAULT_STEP_CENTS): number {
  if (!Number.isFinite(area) || area <= limit) return 0;
  return Math.ceil((area - limit) / step) * stepCents;
}

export function includedRooms(roomsLabel: string | null | undefined): number {
  const m = roomsLabel?.match(/\d+/);
  return m ? Number(m[0]) : 1;
}

export function selectedPlanOption<T extends { rooms_label: string }>(options: readonly T[], roomsLabel: string | undefined): T | undefined {
  return options.find((option) => option.rooms_label === roomsLabel);
}

/** Says exactly what is missing in the contracted rooms, or undefined when all are complete. */
export function roomsProblem(rooms: readonly { name: string; area_m2: number }[]): string | undefined {
  const list = (ns: number[]) => ns.length === 1 ? `do ambiente ${ns[0]}` : `dos ambientes ${ns.slice(0, -1).join(", ")} e ${ns[ns.length - 1]}`;
  const noType = rooms.flatMap((r, i) => (r.name.trim().length < 2 ? [i + 1] : []));
  if (noType.length) return `Escolha o tipo ${list(noType)} na lista (sala, quarto, cozinha...).`;
  const noArea = rooms.flatMap((r, i) => (r.area_m2 > 0 ? [] : [i + 1]));
  if (noArea.length) return `Informe a metragem aproximada ${list(noArea)}.`;
  return undefined;
}
