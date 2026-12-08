import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subsolarPoint } from './sun.ts';

const deg = (r: number) => (r * 180) / Math.PI;

test('June solstice noon UTC: sun over the Tropic of Cancer, near Greenwich', () => {
  const { decl, lon } = subsolarPoint(12, 172); // 21 June
  assert.ok(Math.abs(deg(decl) - 23.44) < 0.1, `decl ${deg(decl)}`);
  assert.ok(Math.abs(deg(lon)) < 1, `lon ${deg(lon)}`); // equation of time is about -1.5 min then
});

test('December solstice: sun over the Tropic of Capricorn; 18:00 UTC puts it over the Americas', () => {
  const { decl, lon } = subsolarPoint(18, 355); // 21 December
  assert.ok(Math.abs(deg(decl) + 23.44) < 0.1, `decl ${deg(decl)}`);
  assert.ok(Math.abs(deg(lon) + 90) < 1.5, `lon ${deg(lon)}`); // 6 h after noon = 90 deg west
});

test('Early November: the sun runs about 16 minutes fast (equation of time)', () => {
  const { lon } = subsolarPoint(12, 307); // 3 November
  assert.ok(Math.abs(deg(lon) + 4.1) < 0.3, `lon ${deg(lon)}`); // 16.4 min = 4.1 deg west
});
