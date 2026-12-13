---
status: freigegeben
---

# Spezifikation 0001: Ware einlagern

## Ziel

Eine eingehende Ladeeinheit (zum Beispiel eine Palette) soll auf einen passenden freien Lagerplatz eingelagert werden.
Das System schlägt den Platz vor und bucht die Einlagerung.

## Begriffe

- **Lagerplatz:** hat eine Kennung (Gang-Regal-Ebene, z. B. `A-01-1`), eine Zone (`normal`, `kuehl`) und eine
  maximale Traglast in kg. Ein Lagerplatz ist frei oder mit genau einer Ladeeinheit belegt.
- **Ladeeinheit:** hat eine Kennung, ein Gewicht in kg und eine benötigte Zone.

## Anforderungen

- **A1** Eine Ladeeinheit wird nur auf einen freien Lagerplatz eingelagert.
- **A2** Die Zone des Lagerplatzes muss der benötigten Zone der Ladeeinheit entsprechen.
- **A3** Das Gewicht der Ladeeinheit darf die Traglast des Lagerplatzes nicht überschreiten.
- **A4** Unter allen passenden Plätzen wird der mit der kleinsten ausreichenden Traglast vorgeschlagen, bei Gleichstand
  der mit der kleinsten Kennung. So bleiben Plätze mit hoher Traglast für schwere Ware frei.
- **A5** Gibt es keinen passenden Platz, wird die Einlagerung mit einer verständlichen Begründung abgelehnt; es wird
  nichts gebucht.
- **A6** Eine Ladeeinheit kann nicht zweimal eingelagert sein.

## Akzeptanzkriterien

- Platz `A-01-1` (normal, 500 kg, frei) und `A-01-2` (normal, 1000 kg, frei): Eine Palette mit 400 kg (normal) wird
  auf `A-01-1` eingelagert.
- Dieselbe Palette mit 800 kg wird auf `A-01-2` eingelagert.
- Eine Palette mit 1200 kg wird abgelehnt mit der Begründung „kein freier Lagerplatz mit ausreichender Traglast in
  Zone normal“.
- Eine Palette für Zone `kuehl` wird abgelehnt, wenn es keinen freien Kühlplatz gibt.

## Nicht Teil dieser Spezifikation

Auslagerung, Umlagerung, Mengen und Chargen, Persistenz, Benutzeroberfläche.
