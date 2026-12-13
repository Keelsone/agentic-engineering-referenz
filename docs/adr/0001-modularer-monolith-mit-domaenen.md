---
status: accepted
date: 2026-12-13
deciders: [Keels.one]
enforced_by: [.dependency-cruiser.cjs, npm run check:architecture]
supersedes: null
---

# ADR-0001: Modularer Monolith mit klaren Domänengrenzen

## Kontext

Die Lagerverwaltung ist klein, wird aber wachsen. Coding-Agenten ändern viel Code in kurzer Zeit; ohne klare Grenzen
entstehen schnell Querverbindungen, die niemand geplant hat. Microservices wären für diese Größe zu viel Aufwand.

## Entscheidung

- Eine Anwendung, ein Deployment, aufgeteilt in Domänen unter `src/domaenen/<domaene>/`:
  `lagerplaetze` (Lagerplätze und ihre Belegung) und `einlagerung` (Ware einlagern, Platz vorschlagen).
- Jede Domäne veröffentlicht ihre Schnittstelle nur über `index.ts`. Andere Domänen importieren ausschließlich diese
  Datei.
- Innerhalb einer Domäne: `modell/` für fachliche Regeln, `anwendung/` für Anwendungsfälle.

## Konsequenzen

- Domänen lassen sich getrennt verstehen, testen und später bei Bedarf herauslösen.
- Ein Agent, der eine Domäne ändert, kann andere Domänen nur über deren öffentliche Schnittstelle beeinflussen.

## Durchsetzung

`npm run check:architecture` (Regeln `nur-ueber-index` und `keine-zyklen` in `.dependency-cruiser.cjs`).
