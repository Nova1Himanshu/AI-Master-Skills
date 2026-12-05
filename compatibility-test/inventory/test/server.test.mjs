import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { createStore } from '../lib/store.mjs';
import { createServer } from '../lib/server.mjs';

async function start(t) {
  const dir = await mkdtemp(path.join(tmpdir(), 'inventory-server-'));
  const store = await createStore({ filePath: path.join(dir, 'inventory.json') });
  const server = createServer(store);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  t.after(() => rm(dir, { recursive: true, force: true }));
  const { port } = server.address();
  return `http://127.0.0.1:${port}`;
}

test('API lists, creates, adjusts, updates, searches, and deletes items', async (t) => {
  const base = await start(t);

  let response = await fetch(`${base}/api/items`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), []);

  response = await fetch(`${base}/api/items`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Ethernet Cable', sku: 'NET-100', quantity: 5, reorderPoint: 2 }),
  });
  assert.equal(response.status, 201);
  const created = await response.json();

  response = await fetch(`${base}/api/items?query=net`);
  assert.equal((await response.json()).length, 1);

  response = await fetch(`${base}/api/items/${created.id}/adjust`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ delta: -2 }),
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).quantity, 3);

  response = await fetch(`${base}/api/items/${created.id}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Fiber Cable', sku: 'NET-101', quantity: 3, reorderPoint: 1 }),
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).name, 'Fiber Cable');

  response = await fetch(`${base}/api/items/${created.id}`, { method: 'DELETE' });
  assert.equal(response.status, 204);
  response = await fetch(`${base}/api/items`);
  assert.deepEqual(await response.json(), []);
});

test('API rejects invalid stock adjustments and malformed JSON', async (t) => {
  const base = await start(t);
  const createdResponse = await fetch(`${base}/api/items`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Screen', sku: 'SCR-200', quantity: 1, reorderPoint: 1 }),
  });
  const created = await createdResponse.json();

  const negative = await fetch(`${base}/api/items/${created.id}/adjust`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ delta: -2 }),
  });
  assert.equal(negative.status, 400);
  assert.match((await negative.json()).error, /negative/i);

  const malformed = await fetch(`${base}/api/items`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{',
  });
  assert.equal(malformed.status, 400);
});

test('serves the inventory UI', async (t) => {
  const base = await start(t);
  const response = await fetch(`${base}/`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Inventory/i);
});
