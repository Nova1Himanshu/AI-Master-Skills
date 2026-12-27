import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import { once } from 'node:events';
import { assertLocalUrl } from './guard.mjs';

// The caller grants exactly one HTTP(S) origin. Never resolve a request's
// hostname through DNS or let a transport choose its own redirect destination.
export function createNetworkPolicy(baseUrl, blocked) {
  const base = new URL(assertLocalUrl(baseUrl, 'base URL'));
  const host = base.hostname === '[::1]' ? '::1' : '127.0.0.1';
  const port = Number(base.port || (base.protocol === 'https:' ? 443 : 80));

  function allows(raw) {
    try {
      const url = new URL(raw);
      if (url.protocol === base.protocol && url.origin === base.origin &&
          !url.username && !url.password) return true;
    } catch {
      // Invalid or incomplete destinations cannot be authorized.
    }
    blocked.push(raw);
    return false;
  }

  function target(path, context) {
    const url = new URL(path, base).href;
    if (!allows(url)) throw new Error(`Blocked unauthorized ${context}: ${url}`);
    return url;
  }

  function checkLink(raw) {
    return new Promise((resolve, reject) => {
      if (!allows(raw)) return resolve('blocked');
      const transport = base.protocol === 'https:' ? https : http;
      const request = transport.get(new URL(raw), { hostname: host, headers: { host: base.host },
        servername: base.hostname === 'localhost' ? 'localhost' : '', agent: false }, (response) => {
        const { statusCode, headers } = response;
        response.destroy();
        resolve({ statusCode, location: headers.location });
      });
      request.on('error', reject);
      request.setTimeout(10000, () => request.destroy(new Error('Link check timed out')));
    });
  }

  async function linkStatus(raw) {
    for (let hop = 0; hop <= 20; hop++) {
      const response = await checkLink(raw);
      if (response === 'blocked') return 'blocked';
      const { statusCode, location } = response;
      if (![301, 302, 303, 307, 308].includes(statusCode) || location === undefined) return statusCode;
      try {
        raw = new URL(location, raw).href;
      } catch {
        return 'invalid-redirect';
      }
    }
    return 'redirect-limit';
  }

  // Chromium may skip Playwright routes after a redirect. Force even loopback
  // traffic through this listener. Only dial the configured origin, never a
  // client-supplied Host header. HTTPS retains the browser's TLS verification.
  async function startProxy() {
    const sockets = new Set();
    function track(socket) {
      sockets.add(socket);
      socket.on('close', () => sockets.delete(socket));
      socket.on('error', () => socket.destroy());
    }

    const server = http.createServer((req, res) => {
      if (!allows(req.url) || base.protocol !== 'http:') {
        res.writeHead(403).end();
        return;
      }
      const headers = { ...req.headers, host: base.host, connection: 'close' };
      delete headers['proxy-authorization'];
      delete headers['proxy-connection'];
      const upstream = http.request(new URL(req.url), {
        hostname: host, method: req.method, headers, agent: false,
      }, (response) => {
        res.writeHead(response.statusCode, response.headers);
        response.on('error', () => res.destroy());
        response.pipe(res);
      });
      upstream.on('error', () => res.destroy());
      res.on('close', () => upstream.destroy());
      req.pipe(upstream);
    });
    server.on('connection', track);
    server.on('upgrade', (req, socket) => {
      blocked.push(req.url);
      socket.destroy();
    });
    server.on('connect', (req, socket, head) => {
      const destination = 'https://' + req.url;
      if (!allows(destination) || req.url !== base.hostname + ':' + port) {
        socket.end('HTTP/1.1 403 Forbidden\r\n\r\n');
        return;
      }
      const upstream = net.connect({ host, port }, () => {
        socket.write('HTTP/1.1 200 Connection Established\r\n\r\n');
        upstream.write(head);
        socket.pipe(upstream).pipe(socket);
      });
      track(upstream);
      upstream.on('close', () => socket.destroy());
      socket.on('close', () => upstream.destroy());
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    return {
      settings: { server: 'http://127.0.0.1:' + server.address().port, bypass: '<-loopback>' },
      close() {
        server.close();
        for (const socket of sockets) socket.destroy();
      },
    };
  }

  return { allows, target, linkStatus, startProxy };
}
