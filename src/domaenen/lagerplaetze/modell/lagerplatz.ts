// Spezifikation 0001, T1: Lagerplatz und die Regel „passt eine Ladeeinheit?“ (A1–A3).
// ADR-0001: Das Modell hat keine Abhängigkeiten nach außen.

export type Zone = 'normal' | 'kuehl';

export interface Ladeeinheit {
  readonly kennung: string;
  readonly gewichtKg: number;
  readonly zone: Zone;
}

export interface Lagerplatz {
  readonly kennung: string;
  readonly zone: Zone;
  readonly traglastKg: number;
  readonly belegtMit: string | null;
}

export function istFrei(platz: Lagerplatz): boolean {
  return platz.belegtMit === null;
}

/** A1–A3: frei, richtige Zone, Traglast reicht. */
export function passt(platz: Lagerplatz, einheit: Ladeeinheit): boolean {
  return istFrei(platz) && platz.zone === einheit.zone && einheit.gewichtKg <= platz.traglastKg;
}
