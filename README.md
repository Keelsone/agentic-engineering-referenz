# Agentic Engineering – Referenz von Keels.one

Eine kleine Lagerverwaltung, an der sich zeigt, wie Coding-Agenten mit **verbindlichen Regeln** arbeiten: Regeln
stehen in Architekturentscheidungen (ADRs), werden als automatische Tests geprüft, und jeder Build liefert Nachweise.

Mehr zur Methode: **[keelsone.de/methode](https://keelsone.de/methode/)**

## Was Sie hier sehen

| Baustein | Wo | Was es zeigt |
|---|---|---|
| Regeln für Agenten | [`AGENTS.md`](AGENTS.md) | Was ein Coding-Agent vor jeder Änderung lesen und einhalten muss |
| Architekturentscheidungen | [`docs/adr/`](docs/adr/) | Kurz, mit Status, und mit der Angabe, wie die Regel geprüft wird |
| Spec-driven Development | [`specs/0001-einlagerung/`](specs/0001-einlagerung/) | Spezifikation → Plan → Aufgaben → Code; Anforderungen `A1`–`A6` |
| Nachverfolgbarkeit | [`test/`](test/) | Jeder Testname nennt seine Anforderung |
| Architekturregeln als Tests | [`.dependency-cruiser.cjs`](.dependency-cruiser.cjs) | Domänengrenzen, die die CI erzwingt |
| SBOM und Schwachstellen | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | CycloneDX-SBOM als Artefakt jedes Laufs, `npm audit` stoppt bei `high` |
| Meldeweg | [`SECURITY.md`](SECURITY.md) | Wie Sicherheitslücken gemeldet werden |

## Ausprobieren

Node.js 24 (siehe `.nvmrc`):

```sh
npm ci
npm run ci          # Typen, Tests, Architekturregeln
npm run sbom        # SBOM nach sbom.cdx.json (nur Laufzeit-Abhängigkeiten; hier keine)
```

Verletzen Sie testweise eine Regel, etwa mit diesem Import in
`src/domaenen/einlagerung/anwendung/einlagern.ts`:

```ts
import { passt } from '../../lagerplaetze/modell/lagerplatz.ts';
```

`npm run check:architecture` meldet dann:

```
error nur-ueber-index: src/domaenen/einlagerung/anwendung/einlagern.ts → src/domaenen/lagerplaetze/modell/lagerplatz.ts
```

Genau diese Rückmeldung bekommt auch ein Coding-Agent und korrigiert sich daran.

## Mit einem Coding-Agenten weiterbauen

Bitten Sie Ihren Agenten zum Beispiel: *„Lies AGENTS.md und schreibe eine Spezifikation 0002 für die Auslagerung.“*
Der Agent findet in `AGENTS.md` und den ADRs, wie er vorgehen soll, und die CI prüft, ob er es getan hat.

## Über Keels.one

[Keels.one](https://keelsone.de) ist eine Software-Manufaktur: Wir bauen Industriesoftware mit KI-Agenten, schnell,
prüfbar und CRA-konform, und zeigen Teams, wie sie das auch können.

Lizenz: MIT
