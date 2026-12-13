# AGENTS.md – Regeln für Coding-Agenten in diesem Repository

Dieses Repository ist eine Referenz von [Keels.one](https://keelsone.de): eine kleine Lagerverwaltung, an der sich
zeigt, wie Coding-Agenten mit verbindlichen Regeln arbeiten. Die Regeln gelten für Menschen und Agenten gleichermaßen.

## Bevor du etwas änderst

1. **Lies die ADRs in `docs/adr/`.** Eine Änderung, die einem ADR mit `status: accepted` widerspricht, braucht zuerst
   ein neues ADR (Vorlage: `docs/adr/template.md`). Schlage es vor, statt die Regel zu umgehen.
2. **Arbeite von der Spezifikation aus (ADR-0004).** Neue Funktionen beginnen mit `specs/<nummer>-<name>/spec.md`,
   danach `plan.md` und `tasks.md`. Code entsteht erst, wenn die Spezifikation freigegeben ist.
   Jede Aufgabe in `tasks.md` nennt die Anforderungen (`A1`, `A2` …), die sie umsetzt.

## Architektur (ADR-0001, ADR-0002)

- Jede Domäne liegt in `src/domaenen/<domaene>/` und ist nur über ihre `index.ts` von außen erreichbar.
- Innerhalb einer Domäne: `modell/` (fachliche Regeln, keine Abhängigkeiten nach außen), `anwendung/` (Anwendungsfälle).
- `modell/` importiert nichts aus `anwendung/` und keine Bibliotheken außer der Standardbibliothek.
- Keine zyklischen Abhängigkeiten.
- Diese Regeln prüft `npm run check:architecture`. **Schalte keine Regel ab**, um einen Test grün zu bekommen.

## Qualität

- Jede Anforderung hat mindestens einen Test; der Testname nennt die Anforderung, etwa `A2: …`.
- Vor jedem Commit: `npm run ci` muss grün sein (Typen, Tests, Architekturregeln).
- Neue Abhängigkeiten nur mit Begründung im Pull Request. Laufzeit-Abhängigkeiten möglichst vermeiden.

## Sicherheit (ADR-0003)

- Keine Zugangsdaten, Schlüssel oder Token in Dateien, auch nicht als Beispielwerte.
- Die CI erzeugt bei jedem Lauf eine SBOM und prüft Abhängigkeiten auf bekannte Schwachstellen. Funde mit Schweregrad
  `high` oder `critical` stoppen den Build.
- Schwachstellen werden nach `SECURITY.md` gemeldet, nie in öffentlichen Issues.

## Befehle

| Befehl | Zweck |
|---|---|
| `npm ci` | Abhängigkeiten installieren |
| `npm test` | Tests (Node-Testrunner, TypeScript ohne Build-Schritt) |
| `npm run check:types` | TypeScript prüfen |
| `npm run check:architecture` | Architekturregeln prüfen (dependency-cruiser) |
| `npm run sbom` | SBOM im Format CycloneDX nach `sbom.cdx.json` |
| `npm run ci` | Alles wie in der CI, ohne SBOM und Audit |

## Commits

Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`, `refactor:`), kleine Schritte. Der Commit
nennt die Aufgabe aus `tasks.md`, etwa `feat(einlagerung): T3 Lagerplatz vorschlagen`.
