import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

function validationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function normalizeItem(input) {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const sku = typeof input.sku === 'string' ? input.sku.trim() : '';
  if (!name) throw validationError('Item name is required.');
  if (!sku) throw validationError('SKU is required.');
  if (!Number.isInteger(input.quantity) || input.quantity < 0) {
    throw validationError('Quantity must be a non-negative integer.');
  }
  if (!Number.isInteger(input.reorderPoint) || input.reorderPoint < 0) {
    throw validationError('Reorder point must be a non-negative integer.');
  }
  return { name, sku, quantity: input.quantity, reorderPoint: input.reorderPoint };
}

export async function createStore({ filePath, seed = [] }) {
  await mkdir(path.dirname(filePath), { recursive: true });
  let items = [];
  let shouldSeed = false;

  try {
    const raw = await readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('Inventory data is not an array.');
    items = parsed;
  } catch (error) {
    if (error.code === 'ENOENT') {
      shouldSeed = true;
    } else {
      items = [];
    }
  }

  if (shouldSeed && seed.length > 0) {
    for (const input of seed) {
      const normalized = normalizeItem(input);
      items.push({ id: randomUUID(), ...normalized });
    }
    await writeFile(filePath, JSON.stringify(items, null, 2));
  }

  let writeQueue = Promise.resolve();
  async function save() {
    const snapshot = JSON.stringify(items, null, 2);
    const operation = writeQueue.then(async () => {
      const temporary = `${filePath}.${randomUUID()}.tmp`;
      await writeFile(temporary, snapshot);
      await rename(temporary, filePath);
    });
    writeQueue = operation.catch(() => {});
    await operation;
  }

  function assertUniqueSku(sku, exceptId) {
    const duplicate = items.find(
      (item) => item.id !== exceptId && item.sku.toLowerCase() === sku.toLowerCase(),
    );
    if (duplicate) throw validationError(`SKU "${sku}" already exists.`);
  }

  return {
    async list(query = '') {
      const needle = String(query).trim().toLowerCase();
      if (!needle) return [...items];
      return items.filter((item) =>
        item.name.toLowerCase().includes(needle) ||
        item.sku.toLowerCase().includes(needle),
      );
    },
    async create(input) {
      const normalized = normalizeItem(input);
      assertUniqueSku(normalized.sku);
      const item = { id: randomUUID(), ...normalized };
      items.push(item);
      await save();
      return item;
    },
    async update(id, input) {
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) {
        const error = new Error('Item not found.');
        error.statusCode = 404;
        throw error;
      }
      const normalized = normalizeItem(input);
      assertUniqueSku(normalized.sku, id);
      items[index] = { id, ...normalized };
      await save();
      return items[index];
    },
    async adjust(id, delta) {
      if (!Number.isInteger(delta)) throw validationError('Adjustment must be an integer.');
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) {
        const error = new Error('Item not found.');
        error.statusCode = 404;
        throw error;
      }
      const quantity = items[index].quantity + delta;
      if (quantity < 0) throw validationError('Quantity cannot be negative.');
      items[index] = { ...items[index], quantity };
      await save();
      return items[index];
    },
    async remove(id) {
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) {
        const error = new Error('Item not found.');
        error.statusCode = 404;
        throw error;
      }
      const [removed] = items.splice(index, 1);
      await save();
      return removed;
    },
  };
}
