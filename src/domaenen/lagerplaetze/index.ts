// Öffentliche Schnittstelle der Domäne Lagerplätze (ADR-0001). Andere Domänen importieren nur diese Datei.
export type { Lagerplatz, Ladeeinheit, Zone } from './modell/lagerplatz.ts';
export { LagerplatzVerzeichnis } from './anwendung/lagerplatz-verzeichnis.ts';
