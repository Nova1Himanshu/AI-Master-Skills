import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { createStore } from './lib/store.mjs';
import { createServer } from './lib/server.mjs';

const directory = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4173);
const store = await createStore({
  filePath: path.join(directory, 'data', 'inventory.json'),
  seed: [
    { name: 'USB-C Cable', sku: 'CAB-001', quantity: 18, reorderPoint: 5 },
    { name: 'Wireless Mouse', sku: 'MOU-002', quantity: 4, reorderPoint: 6 },
    { name: 'Monitor Stand', sku: 'MON-003', quantity: 9, reorderPoint: 3 },
  ],
});

const server = createServer(store);
server.listen(port, '127.0.0.1', () => {
  console.log(`Inventory app listening on http://127.0.0.1:${port}`);
});
