import { randomUUID } from 'node:crypto';
import { readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { TextDecoder } from 'node:util';

const [stateArgument, portArgument] = process.argv.slice(2);
const port = Number(portArgument);
if (!stateArgument || !/^\d+$/.test(portArgument ?? '') || port < 0 || port > 65535) {
  console.error('Usage: node capabilities/realworld-product/server.mjs STATE_PATH PORT');
  process.exit(1);
}

const statePath = resolve(stateArgument);
const slotDefinitions = [
  { id: 'sat-0900', label: 'Saturday 09:00', capacity: 2 },
  { id: 'sat-1000', label: 'Saturday 10:00', capacity: 2 },
  { id: 'sat-1100', label: 'Saturday 11:00', capacity: 2 },
];
const categories = ['electronics', 'textiles', 'household'];
const transitions = new Map([
  ['queued', ['in-progress', 'cancelled']],
  ['in-progress', ['completed', 'cancelled']],
  ['completed', []],
  ['cancelled', []],
]);
const intakeKeys = ['alias', 'item', 'category', 'slot', 'notes'];
const bodyLimit = 8 * 1024;
const decoder = new TextDecoder('utf-8', { fatal: true });

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function exactKeys(value, keys) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length
    && keys.every((key) => Object.hasOwn(value, key));
}

function intakeFields(input) {
  if (!exactKeys(input, intakeKeys) || !intakeKeys.every((key) => typeof input[key] === 'string')) {
    throw new RequestError(400, 'Send alias, item, category, slot, and notes as text.');
  }
  const fields = Object.fromEntries(intakeKeys.map((key) => [key, input[key].trim()]));
  if (fields.alias.length < 2 || fields.alias.length > 40) {
    throw new RequestError(400, 'Alias must be 2 to 40 characters.');
  }
  if (fields.item.length < 2 || fields.item.length > 80) {
    throw new RequestError(400, 'Item name must be 2 to 80 characters.');
  }
  if (!categories.includes(fields.category)) {
    throw new RequestError(400, 'Choose Electronics, Textiles, or Household.');
  }
  if (!slotDefinitions.some((slot) => slot.id === fields.slot)) {
    throw new RequestError(400, 'Choose a Saturday appointment slot.');
  }
  if (fields.notes.length > 240) {
    throw new RequestError(400, 'Repair notes must be 240 characters or fewer.');
  }
  return fields;
}

function remainingSlots(tickets) {
  return slotDefinitions.map((slot) => ({
    ...slot,
    remaining: slot.capacity - tickets.filter((ticket) =>
      ticket.slot === slot.id && (ticket.status === 'queued' || ticket.status === 'in-progress')).length,
  }));
}

async function loadTickets() {
  let saved;
  try {
    saved = await readFile(statePath);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const document = JSON.parse(decoder.decode(saved));
  if (!exactKeys(document, ['tickets']) || !Array.isArray(document.tickets)) {
    throw new Error('Invalid saved state.');
  }
  const ids = new Set();
  for (const ticket of document.tickets) {
    if (!exactKeys(ticket, [...intakeKeys, 'id', 'status'])
      || typeof ticket.id !== 'string' || !ticket.id.trim() || ids.has(ticket.id)
      || !transitions.has(ticket.status)) {
      throw new Error('Invalid ticket in saved state.');
    }
    const fields = Object.fromEntries(intakeKeys.map((key) => [key, ticket[key]]));
    const normalized = intakeFields(fields);
    if (!intakeKeys.every((key) => fields[key] === normalized[key])) {
      throw new Error('Invalid ticket values in saved state.');
    }
    ids.add(ticket.id);
  }
  if (remainingSlots(document.tickets).some((slot) => slot.remaining < 0)) {
    throw new Error('Saved appointments exceed capacity.');
  }
  return document.tickets;
}

let tickets;
try {
  tickets = await loadTickets();
} catch {
  console.error('Unable to load the saved repair tickets. Check the state file before restarting.');
  process.exit(1);
}

// Each change checks and saves against the most recently committed state.
let pendingMutation = Promise.resolve();
function mutate(change) {
  const operation = pendingMutation.then(async () => {
    const { nextTickets, ticket } = change(tickets);
    const temporaryPath = statePath + '.' + randomUUID() + '.tmp';
    try {
      await writeFile(temporaryPath, JSON.stringify({ tickets: nextTickets }) + '\n', {
        flag: 'wx', flush: true, mode: 0o600,
      });
      await rename(temporaryPath, statePath);
    } catch (error) {
      await unlink(temporaryPath).catch(() => {});
      console.error('Saving repair tickets failed:', error.code ?? 'unknown error');
      throw new RequestError(500, 'The change could not be saved. Please try again.');
    }
    tickets = nextTickets;
    return ticket;
  });
  pendingMutation = operation.catch(() => {});
  return operation;
}

const assets = new Map(await Promise.all([
  ['/', 'index.html', 'text/html; charset=utf-8'],
  ['/app.js', 'app.js', 'text/javascript; charset=utf-8'],
  ['/styles.css', 'styles.css', 'text/css; charset=utf-8'],
].map(async ([url, name, type]) => [url, { type, content: await readFile(new URL(name, import.meta.url)) }])));

function json(response, status, content) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  response.end(JSON.stringify(content));
}

function requireSameOrigin(request) {
  const port = request.socket.localPort;
  const host = request.headers.host;
  const localHosts = ['127.0.0.1:' + port, 'localhost:' + port];
  if (port === 80) localHosts.push('127.0.0.1', 'localhost');
  const origin = request.headers.origin;
  if (request.headers['sec-fetch-site'] === 'cross-site'
    || (origin !== undefined && (!localHosts.includes(host) || origin !== 'http://' + host))) {
    throw new RequestError(403, 'Cross-origin writes are forbidden.');
  }
}

async function readJson(request) {
  if (request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
    throw new RequestError(415, 'Use application/json for writes.');
  }
  if (Number(request.headers['content-length']) > bodyLimit) {
    throw new RequestError(413, 'The request body exceeds 8 KiB.');
  }

  const body = await new Promise((resolveBody, rejectBody) => {
    let bytes = 0;
    const parts = [];
    request.on('data', (part) => {
      bytes += part.length;
      if (bytes <= bodyLimit) parts.push(part);
      else rejectBody(new RequestError(413, 'The request body exceeds 8 KiB.'));
    });
    request.once('end', () => resolveBody(Buffer.concat(parts)));
    request.once('error', rejectBody);
  });

  try {
    return JSON.parse(decoder.decode(body));
  } catch {
    throw new RequestError(400, 'Send a valid JSON object.');
  }
}

const server = createServer(async (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
  const path = (request.url ?? '').split('?', 1)[0];
  const method = request.method;
  try {
    if (method === 'GET') {
      if (path === '/api/tickets') return json(response, 200, tickets);
      if (path === '/api/slots') return json(response, 200, remainingSlots(tickets));
      const asset = assets.get(path);
      if (asset) {
        response.writeHead(200, { 'Content-Type': asset.type });
        return response.end(asset.content);
      }
    }

    if (method !== 'GET' && method !== 'HEAD' && (path === '/api' || path.startsWith('/api/'))) {
      requireSameOrigin(request);
    }

    if (method === 'POST' && path === '/api/tickets') {
      const fields = intakeFields(await readJson(request));
      const ticket = await mutate((current) => {
        const available = remainingSlots(current).find((slot) => slot.id === fields.slot);
        if (available.remaining === 0) throw new RequestError(409, 'This appointment is full. Choose another slot.');
        let id;
        do {
          id = 'RC-' + randomUUID();
        } while (current.some((existing) => existing.id === id));
        const ticket = { id, ...fields, status: 'queued' };
        return { ticket, nextTickets: [...current, ticket] };
      });
      return json(response, 201, ticket);
    }

    const target = /^\/api\/tickets\/([^/]+)$/.exec(path);
    if (method === 'PATCH' && target) {
      let id;
      try {
        id = decodeURIComponent(target[1]);
      } catch {
        throw new RequestError(400, 'Invalid ticket reference.');
      }
      const input = await readJson(request);
      const status = typeof input?.status === 'string' ? input.status.trim() : undefined;
      if (!exactKeys(input, ['status']) || !transitions.has(status)) {
        throw new RequestError(400, 'Choose a valid ticket status.');
      }
      const ticket = await mutate((current) => {
        const index = current.findIndex((ticket) => ticket.id === id);
        if (index === -1) throw new RequestError(404, 'Ticket not found.');
        if (!transitions.get(current[index].status).includes(status)) {
          throw new RequestError(409, 'That status change is no longer available.');
        }
        const ticket = { ...current[index], status };
        const nextTickets = current.slice();
        nextTickets[index] = ticket;
        return { ticket, nextTickets };
      });
      return json(response, 200, ticket);
    }

    throw new RequestError(404, 'Not found.');
  } catch (error) {
    request.resume();
    if (error instanceof RequestError) return json(response, error.status, { error: error.message });
    console.error('Repair Café request failed:', error.code ?? 'unknown error');
    return json(response, 500, { error: 'The request could not be completed.' });
  }
});

server.on('error', (error) => {
  console.error('Unable to start the Repair Café server:', error.code ?? 'unknown error');
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => {
  console.log('Repair Café is available at http://127.0.0.1:' + server.address().port);
});
