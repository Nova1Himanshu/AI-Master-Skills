import assert from 'node:assert/strict';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { resolveApprovedBrowser, resolveDepsDir } from '../capabilities/cap-browser-qa-001/guard.mjs';
import { createNetworkPolicy } from '../capabilities/cap-browser-qa-001/network.mjs';
import { runBrowserQa } from '../capabilities/cap-browser-qa-001/runner.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

async function listen(t, host, handler, connections) {
  const server = http.createServer(handler);
  if (connections) server.on('connection', () => connections.push(host));
  server.listen(0, host);
  await once(server, 'listening');
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  return 'http://' + host + ':' + server.address().port;
}

async function fixture(t) {
  const hits = [];
  const connections = [];
  const seen = [];
  const sink = (host) => listen(t, host, (req, res) => {
    hits.push(req.url);
    res.end('unauthorized');
  }, connections);
  const otherPort = await sink('127.0.0.1');
  const otherHost = await sink('127.0.0.2');
  const base = await listen(t, '127.0.0.1', (req, res) => {
    seen.push(req.url);
    const redirect = (status, location) => res.writeHead(status, { location }).end();
    if (req.url.startsWith('/first/')) return redirect(301, req.url.replace('/first/', '/last/'));
    if (req.url.startsWith('/last/')) return redirect(307, otherPort + req.url);
    if (req.url.startsWith('/single/')) return redirect(302, otherHost + req.url);
    if (req.url === '/scheme') return redirect(308, otherPort.replace('http:', 'https:') + '/tls');
    if (req.url === '/allowed') return redirect(303, '/second');
    if (req.url === '/second') return redirect(308, 'done');
    if (req.url === '/loop') return redirect(302, '/loop');
    if (req.url === '/done') return res.end('ok');
    if (req.url === '/missing') return res.writeHead(404).end();
    if (req.url !== '/') return res.writeHead(204).end();
    res.setHeader('Content-Type', 'text/html');
    res.end(`<!doctype html><html lang="en"><title>Boundary</title><body>
      <h1>Network controls</h1>
      <img alt="direct" src="${otherPort}/image">
      <img alt="other host" src="${otherHost}/image">
      <img alt="single" src="/single/image">
      <img alt="multiple" src="/first/image">
      <iframe title="navigation" src="/first/frame"></iframe>
      <iframe title="allowed navigation" src="/allowed"></iframe>
      <a href="${otherPort}/link">Direct</a>
      <a href="/single/link">Single</a>
      <a href="/first/link">Chain</a>
      <a href="/allowed">Allowed</a>
      <script>
        fetch('/first/fetch').catch(() => {});
        fetch('/scheme').catch(() => {});
        new WebSocket('${otherPort.replace('http:', 'ws:')}/socket');
      </script></body></html>`);
  });
  return { base, otherPort, otherHost, hits, connections, seen };
}

test('the grant includes protocol, host and effective port and rejects non-network routes', () => {
  const policy = createNetworkPolicy('http://localhost:80/', []);
  assert.equal(policy.target('/ok'), 'http://localhost/ok');
  for (const raw of ['https://localhost:80/', 'http://localhost:81/', 'http://127.0.0.1/',
    'http://[::1]/', '//localhost:1234/', 'http://user@localhost/', 'data:,text',
    'file:///tmp/example', 'blob:http://localhost/id', 'ws://localhost/', 'http://example.invalid/']) {
    assert.throws(() => policy.target(raw, 'route'), /Blocked/);
  }
  assert.throws(() => createNetworkPolicy('http://name:pass@localhost/', []), /credentials/);
});

test('Node checks each GET including relative redirects and bounds loops', async (t) => {
  const { base, otherPort, otherHost, hits, connections, seen } = await fixture(t);
  const blocked = [];
  const policy = createNetworkPolicy(base, blocked);
  for (const raw of [otherPort, otherHost, base + '/single/link', base + '/first/link', base + '/scheme']) {
    assert.equal(await policy.linkStatus(raw), 'blocked');
  }
  assert.equal(await policy.linkStatus(base + '/allowed'), 200);
  assert.equal(await policy.linkStatus(base + '/missing'), 404);
  assert.equal(await policy.linkStatus(base + '/loop'), 'redirect-limit');
  assert.equal(seen.filter(url => url === '/loop').length, 21);
  assert.ok(seen.includes('/last/link') && seen.includes('/done'));
  assert.equal(blocked.length, 5);
  assert.deepEqual(hits, []);
  assert.deepEqual(connections, []);
});

test('live browser and Node reject direct, single and multiple unauthorized hops before connecting', async (t) => {
  if (process.env.CAP_BROWSER_QA_E2E !== '1') return t.skip('Set CAP_BROWSER_QA_E2E=1 for live browser checks');
  const { base, otherPort, otherHost, hits, connections, seen } = await fixture(t);
  const browserInfo = resolveApprovedBrowser(process.env.CAP_BROWSER_QA_BROWSER || 'auto');
  const runRoot = path.join(root, 'capability-runs', 'cap-browser-qa-001');
  fs.mkdirSync(runRoot, { recursive: true });
  const options = {
    baseUrl: base, browserInfo, depsDir: resolveDepsDir(root),
    outDir: fs.mkdtempSync(path.join(runRoot, 'network-' + browserInfo.name + '-')),
    manifest: {
      viewports: [{ name: 'desktop', width: 1280, height: 720 }],
      routes: [{ id: 'boundary', path: '/', fixtureClass: 'defective' }],
    },
  };
  for (const dest of [otherPort, otherHost]) {
    await assert.rejects(runBrowserQa({ ...options, manifest: { routes: [{ path: dest }] } }), /Blocked/);
  }
  const result = await runBrowserQa(options);
  assert.deepEqual(hits, []);
  assert.deepEqual(connections, []);
  for (const url of ['/last/frame', '/last/image', '/last/fetch', '/last/link', '/single/image', '/single/link', '/scheme', '/done']) {
    assert.ok(seen.includes(url), 'Missing authorized control ' + url);
  }
  for (const url of [otherPort + '/image', otherHost + '/image', otherPort + '/last/frame',
    otherPort + '/last/image', otherPort + '/last/fetch', otherPort + '/last/link',
    otherHost + '/single/image', otherHost + '/single/link', otherPort + '/link']) {
    assert.ok(result.blockedExternalRequests.includes(url), 'Missing block ' + url);
  }
});
