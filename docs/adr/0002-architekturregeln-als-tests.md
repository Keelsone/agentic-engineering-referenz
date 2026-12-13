---
status: accepted
date: 2026-12-13
deciders: [Keels.one]
enforced_by: [.dependency-cruiser.cjs, .github/workflows/ci.yml]
supersedes: null
---

# ADR-0002: Architekturregeln als automatische Tests (Fitness Functions)

## Kontext

Regeln, die nur im Wiki stehen, werden von Menschen vergessen und von Agenten nicht gelesen. Reviews finden
Architekturverstöße spät und unzuverlässig, besonders bei großen, von Agenten erzeugten Änderungen.

## Entscheidung

- Jede Architekturregel aus einem ADR wird, wo möglich, als automatische Prüfung formuliert.
- Werkzeug: [dependency-cruiser](https://github.com/sverweij/dependency-cruiser). Die Regeln stehen in
  `.dependency-cruiser.cjs`; jede Regel verweist im Kommentar auf ihr ADR.
- Die CI bricht ab, wenn eine Regel verletzt ist, unabhängig davon, ob ein Mensch oder ein Agent den Code geschrieben
  hat.
- Regeln werden nicht abgeschaltet, um einen Build grün zu bekommen. Eine Ausnahme braucht ein ADR.

## Konsequenzen

- Verstöße fallen im Pull Request auf, nicht erst Monate später.
- Agenten bekommen eine klare, maschinenlesbare Rückmeldung und korrigieren sich selbst.

## Durchsetzung

CI-Schritt „Architekturregeln“ (`npm run check:architecture`).
