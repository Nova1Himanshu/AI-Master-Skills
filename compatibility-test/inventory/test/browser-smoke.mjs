import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.INVENTORY_URL || 'http://127.0.0.1:4173';

test('loopback smoke serves UI and inventory API', async () => {
  const page = await fetch(`${base}/`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Inventory/);

  const items = await fetch(`${base}/api/items`);
  assert.equal(items.status, 200);
  const values = await items.json();
  assert.equal(Array.isArray(values), true);

  const search = await fetch(`${base}/api/items?query=mouse`);
  assert.equal(search.status, 200);
  assert.ok((await search.json()).every((item) =>
    item.name.toLowerCase().includes('mouse') || item.sku.toLowerCase().includes('mouse'),
  ));
});
