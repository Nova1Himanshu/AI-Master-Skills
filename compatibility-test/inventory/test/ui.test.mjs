import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('UI exposes inventory controls and responsive styles', async () => {
  const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
  const css = await readFile(new URL('../public/styles.css', import.meta.url), 'utf8');
  const app = await readFile(new URL('../public/app.js', import.meta.url), 'utf8');

  assert.match(html, /<main/i);
  assert.match(html, /id="inventory-search"/);
  assert.match(html, /id="item-form"/);
  assert.match(html, /name="sku"/);
  assert.match(html, /name="quantity"/);
  assert.match(html, /name="reorderPoint"/);
  assert.match(css, /@media\s*\(max-width:/);
  assert.match(app, /\/api\/items/);
  assert.match(app, /showError/);
  assert.match(html, /id="app-notice"/);
  assert.doesNotMatch(app, /aria-label="Decrease \$\{item\.name\}/);
});
