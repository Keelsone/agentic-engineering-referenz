---
status: accepted
date: 2026-12-13
deciders: [Keels.one]
enforced_by: [.github/workflows/ci.yml, SECURITY.md, .github/dependabot.yml]
supersedes: null
---

# ADR-0003: SBOM und Schwachstellenprüfung bei jedem Build

## Kontext

Für jede ausgelieferte Version soll nachvollziehbar sein, welche Komponenten in welcher Version enthalten sind, und
bekannte Schwachstellen in Abhängigkeiten sollen auffallen, bevor ausgeliefert wird. Von Hand gepflegte Listen
veralten.

## Entscheidung

- Die CI erzeugt bei jedem Lauf eine **SBOM im Format CycloneDX** (`sbom.cdx.json`, nur Laufzeit-Abhängigkeiten) und
  legt sie als Artefakt des Laufs ab.
- Die CI prüft alle Abhängigkeiten mit `npm audit`. Funde mit Schweregrad `high` oder `critical` stoppen den Build.
- Dependabot schlägt Updates für npm-Pakete und GitHub Actions wöchentlich vor.
- Der Meldeweg für Schwachstellen steht in `SECURITY.md`.

## Konsequenzen

- Zu jedem Lauf gibt es eine maschinenlesbare Komponentenliste.
- Ein neu bekannt gewordener Fund kann einen Build stoppen, ohne dass sich der eigene Code geändert hat. Das ist
  gewollt.

## Durchsetzung

CI-Schritte „SBOM erzeugen“ und „Schwachstellen prüfen“ in `.github/workflows/ci.yml`.
