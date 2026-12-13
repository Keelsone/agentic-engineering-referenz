// Spezifikation 0001, T3: Auswahl des Lagerplatzes (A4).
// Kleinste ausreichende Traglast, bei Gleichstand kleinste Kennung.

export interface Kandidat {
  readonly kennung: string;
  readonly traglastKg: number;
}

export function waehlePlatz<K extends Kandidat>(kandidaten: readonly K[]): K | null {
  const sortiert = [...kandidaten].sort(
    (a, b) => a.traglastKg - b.traglastKg || a.kennung.localeCompare(b.kennung),
  );
  return sortiert[0] ?? null;
}
