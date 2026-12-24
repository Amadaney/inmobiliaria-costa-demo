import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { steps, walkMinutes, search, contactText } from './catalog.ts';
import { coastPath, towns, BOX } from './coast.ts';
import { waLink, SITE, ZONES, type Property } from '../data/site.ts';

const root = new URL('../', import.meta.url);
const list: Property[] = JSON.parse(readFileSync(new URL('data/properties.json', root), 'utf8'));
const credits = JSON.parse(readFileSync(new URL('assets/photos/credits.json', root), 'utf8'));

test('convierte metros en pasos y minutos a pie', () => {
  assert.equal(steps(30), 40);
  assert.equal(steps(2500), 3300);
  assert.equal(walkMinutes(30), 1);
  assert.equal(walkMinutes(400), 5);
});

test('filtra por tipo, zona, precio y distancia al mar', () => {
  assert.equal(search(list, {}).length, 10);
  assert.ok(search(list, { type: 'house' }).every((p) => p.type === 'house'));
  assert.deepEqual(search(list, { zone: 'canoa', type: 'land' }).map((p) => p.id), ['lote-pueblo-canoa']);
  assert.ok(search(list, { maxPrice: 50000 }).every((p) => p.price <= 50000));
  assert.deepEqual(search(list, { maxBeach: 100 }).map((p) => p.beachMeters), [30, 80]);
  assert.equal(search(list, { zone: 'machalilla', maxPrice: 25000 }).length, 0);
});

test('ordena por cercanía (por defecto) y por precio, sin cambiar la lista original', () => {
  const first = list[0].id;
  assert.equal(search(list, {})[0].beachMeters, 30);
  assert.equal(search(list, { sort: 'asc' })[0].price, 18500);
  assert.equal(search(list, { sort: 'desc' })[0].price, 210000);
  assert.equal(list[0].id, first);
});

test('cada foto existe y tiene crédito', () => {
  const credited = new Set(credits.map((c: { slug: string }) => c.slug));
  for (const p of list) for (const s of p.photos) {
    assert.ok(existsSync(new URL(`assets/photos/${s}.jpg`, root)), s);
    assert.ok(credited.has(s), `sin crédito: ${s}`);
  }
});

test('el croquis va de norte a sur y ubica los cinco pueblos dentro del recuadro', () => {
  assert.match(coastPath(), /^M[\d.]+ -?[\d.]+C/);
  assert.deepEqual(towns.map((t) => t.key), ['canoa', 'san-lorenzo', 'puerto-cayo', 'machalilla', 'puerto-lopez']);
  assert.equal(towns.length, Object.keys(ZONES).length);
  for (const t of towns) assert.ok(t.x > 0 && t.x < BOX.w && t.y > 0 && t.y < BOX.h, t.key);
});

test('WhatsApp: número ficticio y mensaje codificado', () => {
  assert.match(SITE.whatsapp, /^5930+$/);
  assert.equal(new URL(waLink('¿Sigue disponible? & más')).searchParams.get('text'), '¿Sigue disponible? & más');
  assert.equal(contactText('Hola, soy', ' Ana ', 'Un terreno', ''), 'Hola, soy Ana.\nUn terreno');
});
