// Spezifikation 0001, T4: Anwendungsfall Einlagern (A5, A6).
// ADR-0001: Zugriff auf die Domäne Lagerplätze nur über deren index.ts.
import type { Ladeeinheit, Lagerplatz, LagerplatzVerzeichnis } from '../../lagerplaetze/index.ts';
import { waehlePlatz } from '../modell/strategie.ts';

export type Ergebnis = { ok: true; platz: Lagerplatz } | { ok: false; grund: string };

export function einlagern(verzeichnis: LagerplatzVerzeichnis, einheit: Ladeeinheit): Ergebnis {
  const vorhanden = verzeichnis.platzVon(einheit.kennung);
  if (vorhanden) {
    return { ok: false, grund: `Ladeeinheit ${einheit.kennung} ist bereits auf ${vorhanden.kennung} eingelagert` };
  }
  const platz = waehlePlatz(verzeichnis.passendeFreie(einheit));
  if (!platz) {
    return { ok: false, grund: `kein freier Lagerplatz mit ausreichender Traglast in Zone ${einheit.zone}` };
  }
  return { ok: true, platz: verzeichnis.belegen(platz.kennung, einheit) };
}
