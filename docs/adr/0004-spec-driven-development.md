---
status: accepted
date: 2026-12-13
deciders: [Keels.one]
enforced_by: [AGENTS.md, test/ (Testnamen mit Anforderungsnummer)]
supersedes: null
---

# ADR-0004: Spec-driven Development

## Kontext

Wenn ein Agent direkt Code schreibt, ist später schwer nachzuvollziehen, warum er etwas so gebaut hat. Reviews setzen
dann beim Ergebnis an, nicht bei der Absicht.

## Entscheidung

- Jede neue Funktion durchläuft vier Schritte, jeder als Datei im Repository:
  1. `spec.md`: was und warum, mit nummerierten Anforderungen (`A1`, `A2` …) und Akzeptanzkriterien
  2. `plan.md`: wie, mit Bezug auf die betroffenen ADRs
  3. `tasks.md`: kleine Aufgaben (`T1`, `T2` …), jede mit den Anforderungen, die sie umsetzt
  4. Code und Tests
- Testnamen beginnen mit der Anforderungsnummer, etwa `A2: …`. So führt der Weg von der Anforderung über die Aufgabe
  und den Commit bis zum Test.
- Reviews beginnen bei Spezifikation und Plan.

## Konsequenzen

- Nachvollziehbarkeit von der Anforderung bis zum Test ohne zusätzliches Werkzeug.
- Etwas mehr Schreibarbeit vor dem Code; Agenten übernehmen davon viel, Menschen geben frei.

## Durchsetzung

Konvention in `AGENTS.md`; Review im Pull Request.
