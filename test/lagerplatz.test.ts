import { test } from 'node:test';
import assert from 'node:assert/strict';
import { passt, type Lagerplatz } from '../src/domaenen/lagerplaetze/modell/lagerplatz.ts';

const platz: Lagerplatz = { kennung: 'A-01-1', zone: 'normal', traglastKg: 500, belegtMit: null };
const palette = { kennung: 'P1', gewichtKg: 400, zone: 'normal' } as const;

test('A1: belegter Platz passt nicht', () => {
  assert.equal(passt({ ...platz, belegtMit: 'P0' }, palette), false);
});

test('A2: Zone muss übereinstimmen', () => {
  assert.equal(passt({ ...platz, zone: 'kuehl' }, palette), false);
  assert.equal(passt(platz, palette), true);
});

test('A3: Traglast darf nicht überschritten werden', () => {
  assert.equal(passt(platz, { ...palette, gewichtKg: 500 }), true);
  assert.equal(passt(platz, { ...palette, gewichtKg: 501 }), false);
});
