import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LagerplatzVerzeichnis, type Ladeeinheit } from '../src/domaenen/lagerplaetze/index.ts';
import { einlagern } from '../src/domaenen/einlagerung/index.ts';

const lager = () =>
  new LagerplatzVerzeichnis([
    { kennung: 'A-01-2', zone: 'normal', traglastKg: 1000, belegtMit: null },
    { kennung: 'A-01-1', zone: 'normal', traglastKg: 500, belegtMit: null },
    { kennung: 'A-01-3', zone: 'normal', traglastKg: 500, belegtMit: null },
  ]);
const palette = (gewichtKg: number, zone: Ladeeinheit['zone'] = 'normal'): Ladeeinheit => ({
  kennung: 'P1',
  gewichtKg,
  zone,
});

test('A4: kleinste ausreichende Traglast, bei Gleichstand kleinste Kennung', () => {
  const ergebnis = einlagern(lager(), palette(400));
  assert.deepEqual(ergebnis.ok && ergebnis.platz.kennung, 'A-01-1');
});

test('A4: schwere Palette auf den Platz mit hoher Traglast', () => {
  const ergebnis = einlagern(lager(), palette(800));
  assert.deepEqual(ergebnis.ok && ergebnis.platz.kennung, 'A-01-2');
});

test('A5: zu schwer wird mit Begründung abgelehnt, nichts gebucht', () => {
  const verzeichnis = lager();
  const ergebnis = einlagern(verzeichnis, palette(1200));
  assert.deepEqual(ergebnis, {
    ok: false,
    grund: 'kein freier Lagerplatz mit ausreichender Traglast in Zone normal',
  });
  assert.equal(verzeichnis.platzVon('P1'), null);
});

test('A5: ohne freien Kühlplatz abgelehnt', () => {
  assert.equal(einlagern(lager(), palette(100, 'kuehl')).ok, false);
});

test('A1/A6: belegt den Platz; dieselbe Ladeeinheit kein zweites Mal', () => {
  const verzeichnis = lager();
  assert.equal(einlagern(verzeichnis, palette(400)).ok, true);
  const zweites = einlagern(verzeichnis, palette(400));
  assert.deepEqual(zweites, { ok: false, grund: 'Ladeeinheit P1 ist bereits auf A-01-1 eingelagert' });
});
