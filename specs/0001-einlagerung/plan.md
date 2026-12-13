# Plan 0001: Ware einlagern

Bezug: Spezifikation `spec.md`, ADR-0001 (Domänen), ADR-0002 (Architekturregeln), ADR-0004 (Spec-driven).

## Aufteilung auf Domänen

- **`lagerplaetze`** besitzt Lagerplätze und ihre Belegung.
  - `modell/lagerplatz.ts`: Wertobjekt Lagerplatz, Regel „passt eine Ladeeinheit?“ (A1–A3)
  - `anwendung/lagerplatz-verzeichnis.ts`: Verzeichnis aller Plätze, freie passende Plätze finden, belegen
  - `index.ts`: veröffentlicht Typen und das Verzeichnis
- **`einlagerung`** nutzt `lagerplaetze` ausschließlich über dessen `index.ts`.
  - `modell/strategie.ts`: Auswahl des besten Platzes (A4), reine Funktion
  - `anwendung/einlagern.ts`: Anwendungsfall Einlagern mit Ergebnis „eingelagert“ oder „abgelehnt“ (A5, A6)
  - `index.ts`

## Entscheidungen

- Ergebnis als Typ `{ ok: true, platz } | { ok: false, grund }` statt Ausnahmen: Ablehnungen sind fachlich erwartet.
- Keine Laufzeit-Abhängigkeiten. Speicherung im Arbeitsspeicher; Persistenz ist nicht Teil der Spezifikation.

## Prüfung

Tests je Anforderung in `test/`, Architekturregeln mit `npm run check:architecture`.
