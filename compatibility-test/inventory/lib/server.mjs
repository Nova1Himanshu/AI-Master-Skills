import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const moduleDirectory = path.dirname(fileURLToPath(import.meta.url));
const publicDirectory = path.resolve(moduleDirectory, '../public');

async function readJson(request) {
  let body = '';
  for await (const chunk of request) body += chunk;
  if (!body) return {};
  try {
    return JSON.parse(body);
  } catch {
    const error = new Error('Malformed JSON.');
    error.statusCode = 400;
    throw error;
  }
}

function sendJson(response, status, value) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  response.end(value === undefined ? '' : JSON.stringify(value));
}

async function serveStatic(requestPath, response) {
  const relative = requestPath === '/' ? 'index.html' : requestPath.slice(1);
  const filePath = path.resolve(publicDirectory, relative);
  if (!filePath.startsWith(`${publicDirectory}${path.sep}`) && filePath !== path.join(publicDirectory, 'index.html')) {
    sendJson(response, 403, { error: 'Forbidden.' });
    return;
  }
  try {
    const content = await readFile(filePath);
    const extension = path.extname(filePath);
    const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
    response.writeHead(200, { 'content-type': `${types[extension] || 'application/octet-stream'}; charset=utf-8` });
    response.end(content);
  } catch {
    sendJson(response, 404, { error: 'Not found.' });
  }
}

export function createServer(store) {
  return http.createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://localhost');

      if (url.pathname === '/api/items' && request.method === 'GET') {
        return sendJson(response, 200, await store.list(url.searchParams.get('query') || ''));
      }
      if (url.pathname === '/api/items' && request.method === 'POST') {
        return sendJson(response, 201, await store.create(await readJson(request)));
      }

      const adjustMatch = url.pathname.match(/^\/api\/items\/([^/]+)\/adjust$/);
      if (adjustMatch && request.method === 'POST') {
        const body = await readJson(request);
        return sendJson(response, 200, await store.adjust(adjustMatch[1], body.delta));
      }

      const itemMatch = url.pathname.match(/^\/api\/items\/([^/]+)$/);
      if (itemMatch && request.method === 'PUT') {
        return sendJson(response, 200, await store.update(itemMatch[1], await readJson(request)));
      }
      if (itemMatch && request.method === 'DELETE') {
        await store.remove(itemMatch[1]);
        response.writeHead(204);
        return response.end();
      }

      if (!url.pathname.startsWith('/api/') && ['GET', 'HEAD'].includes(request.method)) {
        return await serveStatic(url.pathname, response);
      }
      sendJson(response, 404, { error: 'Not found.' });
    } catch (error) {
      sendJson(response, error.statusCode || 500, { error: error.message || 'Server error.' });
    }
  });
}
