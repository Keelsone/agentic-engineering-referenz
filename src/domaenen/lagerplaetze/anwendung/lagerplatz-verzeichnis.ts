// Spezifikation 0001, T2: Verzeichnis der Lagerplätze und ihrer Belegung (A1, A6).
import { passt, type Ladeeinheit, type Lagerplatz } from '../modell/lagerplatz.ts';

export class LagerplatzVerzeichnis {
  readonly #plaetze = new Map<string, Lagerplatz>();

  constructor(plaetze: Iterable<Lagerplatz>) {
    for (const platz of plaetze) this.#plaetze.set(platz.kennung, platz);
  }

  /** Alle freien Plätze, auf die die Ladeeinheit passt. */
  passendeFreie(einheit: Ladeeinheit): Lagerplatz[] {
    return [...this.#plaetze.values()].filter((platz) => passt(platz, einheit));
  }

  /** Platz, auf dem die Ladeeinheit liegt, oder null. */
  platzVon(einheitKennung: string): Lagerplatz | null {
    return [...this.#plaetze.values()].find((p) => p.belegtMit === einheitKennung) ?? null;
  }

  /** Belegt den Platz. Wirft, wenn er nicht passt; Aufrufer prüfen vorher mit passendeFreie. */
  belegen(platzKennung: string, einheit: Ladeeinheit): Lagerplatz {
    const platz = this.#plaetze.get(platzKennung);
    if (!platz || !passt(platz, einheit)) throw new Error(`Lagerplatz ${platzKennung} passt nicht`);
    const belegt = { ...platz, belegtMit: einheit.kennung };
    this.#plaetze.set(platzKennung, belegt);
    return belegt;
  }
}
