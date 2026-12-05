import { randomUUID } from 'node:crypto';
import {
  closeSync,
  fsyncSync,
  mkdirSync,
  openSync,
  readFileSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE_FILE = fileURLToPath(import.meta.url);
const APP_DIR = dirname(SOURCE_FILE);
const BODY_LIMIT = 8 * 1024;
const SLOT_CAPACITY = 2;
const SLOTS = [
  { id: 'sat-0900', label: 'Saturday 09:00' },
  { id: 'sat-1000', label: 'Saturday 10:00' },
  { id: 'sat-1100', label: 'Saturday 11:00' },
];
const SLOT_IDS = new Set(SLOTS.map(({ id }) => id));
const CATEGORIES = new Set(['electronics', 'textiles', 'household']);
const TRANSITIONS = new Map([
  ['queued', ['in-progress', 'cancelled']],
  ['in-progress', ['completed', 'cancelled']],
  ['completed', []],
  ['cancelled', []],
]);
const INTAKE_KEYS = ['alias', 'item', 'category', 'slot', 'notes'];
const TICKET_KEYS = ['id', ...INTAKE_KEYS, 'status'];
const STATIC_FILES = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/app.mjs', ['app.mjs', 'text/javascript; charset=utf-8']],
]);
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function hasExactKeys(value, keys) {
  return value !== null
    && typeof value === 'object'
    && !Array.isArray(value)
    && Object.keys(value).length === keys.length
    && keys.every((key) => Object.hasOwn(value, key));
}

function validateIntake(input) {
  if (!hasExactKeys(input, INTAKE_KEYS)) {
    throw new RequestError(400, 'Provide an alias, item, category, appointment slot and repair notes.');
  }

  if (INTAKE_KEYS.some((key) => typeof input[key] !== 'string')) {
    throw new RequestError(400, 'All intake fields must be text.');
  }

  const alias = input.alias.trim();
  const item = input.item.trim();
  const category = input.category.trim();
  const slot = input.slot.trim();
  const notes = input.notes.trim();

  if (alias.length < 2 || alias.length > 40) throw new RequestError(400, 'Use 2 to 40 characters for the alias.');
  if (item.length < 2 || item.length > 80) throw new RequestError(400, 'Use 2 to 80 characters for the item.');
  if (!CATEGORIES.has(category)) throw new RequestError(400, 'Choose a repair category.');
  if (!SLOT_IDS.has(slot)) throw new RequestError(400, 'Choose a listed appointment slot.');
  if (notes.length > 240) throw new RequestError(400, 'Use at most 240 characters for repair notes.');

  return { alias, item, category, slot, notes };
}

function activeCounts(tickets) {
  const counts = new Map(SLOTS.map(({ id }) => [id, 0]));
  for (const ticket of tickets) {
    if (ticket.status === 'queued' || ticket.status === 'in-progress') {
      counts.set(ticket.slot, counts.get(ticket.slot) + 1);
    }
  }
  return counts;
}

function validateSavedState(saved) {
  if (!hasExactKeys(saved, ['tickets']) || !Array.isArray(saved.tickets)) {
    throw new Error('Invalid saved ticket collection.');
  }

  const ids = new Set();
  for (const ticket of saved.tickets) {
    if (!hasExactKeys(ticket, TICKET_KEYS)) throw new Error('Invalid saved ticket.');
    const { id, status, ...input } = ticket;
    const normalized = validateIntake(input);
    if (typeof id !== 'string' || id.length === 0 || ids.has(id)
      || !TRANSITIONS.has(status) || INTAKE_KEYS.some((key) => input[key] !== normalized[key])) {
      throw new Error('Invalid saved ticket.');
    }
    ids.add(id);
  }

  if ([...activeCounts(saved.tickets).values()].some((count) => count > SLOT_CAPACITY)) {
    throw new Error('Saved tickets exceed appointment capacity.');
  }
  return saved;
}

function loadState(file) {
  let bytes;
  try {
    bytes = readFileSync(file);
  } catch (error) {
    if (error.code === 'ENOENT') return { tickets: [] };
    throw error;
  }

  try {
    const saved = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    return validateSavedState(saved);
  } catch (error) {
    throw new Error('Saved Repair Café state is invalid.', { cause: error });
  }
}

function saveState(file, state) {
  const directory = dirname(file);
  mkdirSync(directory, { recursive: true });
  const temporary = join(directory, '.repair-cafe-' + randomUUID() + '.tmp');
  const descriptor = openSync(temporary, 'wx', 0o600);

  try {
    try {
      writeFileSync(descriptor, JSON.stringify(state, null, 2) + '\n');
      fsyncSync(descriptor);
    } finally {
      closeSync(descriptor);
    }
    // Replacement is the commit point. No filesystem work follows a successful commit.
    renameSync(temporary, file);
  } catch (error) {
    try {
      unlinkSync(temporary);
    } catch (cleanupError) {
      if (cleanupError.code !== 'ENOENT') {
        throw new AggregateError([error, cleanupError], 'State save and temporary-file cleanup failed.');
      }
    }
    throw error;
  }
}

function sendJson(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(data));
}

function trustedOrigin(request) {
  const host = request.headers.host?.toLowerCase();
  const port = request.socket.localPort;
  const hosts = ['127.0.0.1:' + port, 'localhost:' + port];
  if (port === 80) hosts.push('127.0.0.1', 'localhost');
  if (!hosts.includes(host)) throw new RequestError(403, 'Use the local Repair Café address.');

  return new URL('http://' + host).origin;
}

function requireSameOrigin(request, origin) {
  const statedOrigin = request.headers.origin;
  if ((statedOrigin !== undefined && statedOrigin !== origin)
    || ['cross-site', 'same-site'].includes(request.headers['sec-fetch-site'])) {
    throw new RequestError(403, 'Cross-origin changes are forbidden.');
  }
}

async function readJson(request) {
  const mediaType = request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase();
  if (mediaType !== 'application/json') {
    throw new RequestError(415, 'Send the request as application/json.');
  }
  if (Number(request.headers['content-length']) > BODY_LIMIT) {
    throw new RequestError(413, 'The request body exceeds 8 KiB.');
  }

  let length = 0;
  const chunks = [];
  // Keep the response socket open long enough to send a JSON error for oversized streams.
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > BODY_LIMIT) throw new RequestError(413, 'The request body exceeds 8 KiB.');
    chunks.push(chunk);
  }

  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks, length));
    return JSON.parse(text);
  } catch {
    throw new RequestError(400, 'The request body must contain valid JSON.');
  }
}

export function createApp(statePath) {
  const file = resolve(statePath);
  if ([...STATIC_FILES.values()].some(([name]) => join(APP_DIR, name).toLowerCase() === file.toLowerCase())) {
    throw new Error('Choose a state file outside the application assets.');
  }
  let state = loadState(file);

  function commit(tickets) {
    const next = { tickets };
    saveState(file, next);
    state = next;
  }

  return createServer({ headersTimeout: 10_000, requestTimeout: 15_000 }, async (request, response) => {
    response.setHeader('Content-Security-Policy', CONTENT_SECURITY_POLICY);
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Cache-Control', 'no-store');

    try {
      const origin = trustedOrigin(request);
      const [path] = request.url.split('?', 1);
      const method = request.method;

      if (method === 'GET' && STATIC_FILES.has(path)) {
        const [name, contentType] = STATIC_FILES.get(path);
        const bytes = readFileSync(join(APP_DIR, name));
        response.writeHead(200, { 'Content-Type': contentType });
        response.end(bytes);
        return;
      }
      if (method === 'GET' && path === '/api/slots') {
        const occupied = activeCounts(state.tickets);
        sendJson(response, 200, SLOTS.map((slot) => ({
          ...slot,
          capacity: SLOT_CAPACITY,
          remaining: SLOT_CAPACITY - occupied.get(slot.id),
        })));
        return;
      }
      if (method === 'GET' && path === '/api/tickets') {
        sendJson(response, 200, state.tickets);
        return;
      }

      const intake = method === 'POST' && path === '/api/tickets';
      const update = method === 'PATCH' && /^\/api\/tickets\/([^/]+)$/.exec(path);
      if (!intake && !update) throw new RequestError(404, 'This address was not found.');
      requireSameOrigin(request, origin);
      const body = await readJson(request);

      // The capacity/status check and commit run synchronously after the complete body arrives.
      // Each subsequent request sees the state of the last successful replacement.
      if (intake) {
        const fields = validateIntake(body);
        if (activeCounts(state.tickets).get(fields.slot) >= SLOT_CAPACITY) {
          throw new RequestError(409, 'This appointment is full. Choose another slot.');
        }

        let id;
        do {
          id = 'RC-' + randomUUID().slice(0, 8).toUpperCase();
        } while (state.tickets.some((ticket) => ticket.id === id));
        const ticket = { id, ...fields, status: 'queued' };
        commit([...state.tickets, ticket]);
        sendJson(response, 201, ticket);
        return;
      }

      const status = typeof body?.status === 'string' ? body.status.trim() : '';
      if (!hasExactKeys(body, ['status']) || !TRANSITIONS.has(status)) {
        throw new RequestError(400, 'Provide a valid ticket status.');
      }

      const current = state.tickets.find((ticket) => ticket.id === update[1]);
      if (!current) throw new RequestError(404, 'This ticket was not found.');
      if (!TRANSITIONS.get(current.status).includes(status)) {
        throw new RequestError(409, 'This status change is not allowed.');
      }

      const updated = { ...current, status };
      commit(state.tickets.map((ticket) => ticket === current ? updated : ticket));
      sendJson(response, 200, updated);
    } catch (error) {
      if (response.destroyed) return;
      if (error instanceof RequestError) {
        if (error.status === 413) {
          response.setHeader('Connection', 'close');
          request.resume();
        }
        sendJson(response, error.status, { error: error.message });
        return;
      }
      console.error(error);
      sendJson(response, 500, { error: 'The request could not be saved or loaded. Try again.' });
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === SOURCE_FILE) {
  try {
    const statePath = process.argv[2];
    const port = Number(process.argv[3]);
    if (!statePath || !process.argv[3] || !Number.isInteger(port) || port < 0 || port > 65535) {
      throw new Error('Usage: node capabilities/realworld-product/server.mjs STATE_PATH PORT');
    }
    const server = createApp(statePath);
    server.listen(port, '127.0.0.1', () => {
      console.log('Repair Café listening at http://127.0.0.1:' + server.address().port);
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

