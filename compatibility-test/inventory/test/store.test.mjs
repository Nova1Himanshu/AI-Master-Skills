import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { createStore } from '../lib/store.mjs';

async function fixture(t) {
  const dir = await mkdtemp(path.join(tmpdir(), 'inventory-store-'));
  const filePath = path.join(dir, 'inventory.json');
  t.after(() => rm(dir, { recursive: true, force: true }));
  return filePath;
}

test('validates required fields and rejects duplicate SKUs case-insensitively', async (t) => {
  const filePath = await fixture(t);
  const store = await createStore({ filePath });

  await assert.rejects(
    () => store.create({ name: '  ', sku: 'abc', quantity: 1, reorderPoint: 2 }),
    /name/i,
  );
  await store.create({ name: 'USB Cable', sku: ' Cable-001 ', quantity: 12, reorderPoint: 3 });
  await assert.rejects(
    () => store.create({ name: 'Other Cable', sku: 'cable-001', quantity: 4, reorderPoint: 1 }),
    /SKU.*already exists/i,
  );
});

test('search matches name or SKU without regard to case', async (t) => {
  const filePath = await fixture(t);
  const store = await createStore({ filePath });
  await store.create({ name: 'USB Cable', sku: 'CAB-100', quantity: 12, reorderPoint: 3 });
  await store.create({ name: 'Monitor Arm', sku: 'MON-200', quantity: 4, reorderPoint: 1 });

  assert.deepEqual((await store.list('usb')).map((item) => item.sku), ['CAB-100']);
  assert.deepEqual((await store.list('mon-')).map((item) => item.sku), ['MON-200']);
});

test('stock adjustment rejects negative quantities and records valid adjustments', async (t) => {
  const filePath = await fixture(t);
  const store = await createStore({ filePath });
  const item = await store.create({ name: 'Keyboard', sku: 'KEY-300', quantity: 2, reorderPoint: 1 });

  await assert.rejects(() => store.adjust(item.id, -3), /cannot be negative/i);
  const adjusted = await store.adjust(item.id, 5);
  assert.equal(adjusted.quantity, 7);
});

test('reloads persisted items and rejects malformed persisted JSON safely', async (t) => {
  const filePath = await fixture(t);
  const first = await createStore({ filePath });
  await first.create({ name: 'Mouse', sku: 'MOU-400', quantity: 8, reorderPoint: 2 });

  const second = await createStore({ filePath });
  assert.equal((await second.list()).length, 1);
  assert.equal((await second.list())[0].name, 'Mouse');

  await rm(filePath);
  await import('node:fs/promises').then(({ writeFile }) => writeFile(filePath, '{bad json'));
  const recovered = await createStore({ filePath });
  assert.deepEqual(await recovered.list(), []);
});

test('deleting the final seeded item remains empty after restart', async (t) => {
  const filePath = await fixture(t);
  const seed = [{ name: 'Seed Item', sku: 'SEED-1', quantity: 2, reorderPoint: 1 }];
  const first = await createStore({ filePath, seed });
  const item = (await first.list())[0];
  await first.remove(item.id);

  const restarted = await createStore({ filePath, seed });
  assert.deepEqual(await restarted.list(), []);
});

test('handles concurrent creates without write races', async (t) => {
  const filePath = await fixture(t);
  const store = await createStore({ filePath });

  await Promise.all(Array.from({ length: 20 }, (_, index) =>
    store.create({
      name: `Item ${index}`,
      sku: `CON-${index}`,
      quantity: index,
      reorderPoint: 0,
    }),
  ));

  assert.equal((await store.list()).length, 20);
  const restarted = await createStore({ filePath });
  assert.equal((await restarted.list()).length, 20);
});
