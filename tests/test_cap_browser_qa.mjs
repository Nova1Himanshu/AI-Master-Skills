import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { startLibraryServer } from '../capabilities/cap-browser-qa-001/app/server.mjs';
import { assertLocalUrl, isAllowedLocalUrl, resolveApprovedBrowser, resolveDepsDir } from '../capabilities/cap-browser-qa-001/guard.mjs';
import { generateReportMarkdown } from '../capabilities/cap-browser-qa-001/report.mjs';
import { runBrowserQa } from '../capabilities/cap-browser-qa-001/runner.mjs';
import { scoreFindings } from '../capabilities/cap-browser-qa-001/score.mjs';
import { comparePngFiles, loadVisualDeps } from '../capabilities/cap-browser-qa-001/visual.mjs';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const capDir = path.join(repoRoot, 'capabilities', 'cap-browser-qa-001');
const manifest = JSON.parse(fs.readFileSync(path.join(capDir, 'fixtures.json'), 'utf8'));

test('local-only URL guard allows loopback and blocks external or unsafe schemes', () => {
  assert.equal(isAllowedLocalUrl('http://127.0.0.1:4123/catalog'), true);
  assert.equal(isAllowedLocalUrl('http://localhost:8080/'), true);
  assert.equal(isAllowedLocalUrl('https://[::1]:3000/test'), true);
  assert.equal(isAllowedLocalUrl('data:image/svg+xml,<svg/>'), true);
  assert.equal(isAllowedLocalUrl('about:blank'), true);

  assert.equal(isAllowedLocalUrl('https://example.com/'), false);
  assert.equal(isAllowedLocalUrl('http://192.168.1.10/admin'), false);
  assert.equal(isAllowedLocalUrl('file:///C:/Windows/System32/drivers/etc/hosts'), false);
  assert.equal(isAllowedLocalUrl('javascript:alert(1)'), false);

  assert.throws(() => assertLocalUrl('https://example.com/login'), /Blocked non-local/);
  assert.throws(() => assertLocalUrl('file:///etc/passwd'), /unsupported protocol/);
  assert.equal(assertLocalUrl('http://127.0.0.1:5000/'), 'http://127.0.0.1:5000/');
});

test('scorer computes TP, FP, FN, clean TN, precision, recall, and F1 accurately', () => {
  const miniManifest = {
    routes: [
      { id: 'clean-a', path: '/a', fixtureClass: 'correct', expectedDefects: [] },
      { id: 'clean-b', path: '/b', fixtureClass: 'correct', expectedDefects: [] },
      {
        id: 'bad-c',
        path: '/c',
        fixtureClass: 'defective',
        expectedDefects: [
          { id: 'D1', category: 'a11y' },
          { id: 'D2', category: 'nav' },
        ],
      },
    ],
  };

  const score = scoreFindings(miniManifest, [
    { routeId: 'bad-c', defectId: 'D1', category: 'a11y', message: 'hit' },
    { routeId: 'clean-b', defectId: 'FP1', category: 'nav', message: 'false alarm' },
  ]);

  assert.deepEqual(score.counts, {
    totalRoutes: 3,
    correctRoutes: 2,
    defectiveRoutes: 1,
    expectedDefects: 2,
    observedFindings: 2,
    tp: 1,
    fp: 1,
    fn: 1,
    tnCleanRoutes: 1,
  });
  assert.equal(score.metrics.precision, 0.5);
  assert.equal(score.metrics.recall, 0.5);
  assert.equal(score.metrics.f1, 0.5);
  assert.equal(score.metrics.falsePositiveRateOnCleanRoutes, 0.5);
});

test('report markdown discloses automated accessibility limitations', () => {
  const fakeRun = {
    finishedAt: '2026-12-23T00:00:00.000Z',
    environment: {
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch,
      browser: { name: 'chrome', path: 'C:\\chrome.exe' },
      baseUrl: 'http://127.0.0.1:9999',
    },
    blockedExternalRequests: [],
    visualComparisons: [],
    axeIncompleteSummary: [],
    findings: [],
  };
  const score = scoreFindings({ routes: [] }, []);
  const md = generateReportMarkdown(fakeRun, score, manifest, os.tmpdir());
  assert.match(md, /do not establish complete accessibility compliance/i);
  assert.match(md, /screen readers/i);
  assert.match(md, /Detection Accuracy Summary/);
});

test('synthetic library server serves clean, defective, 404, and 500 endpoints on loopback only', async () => {
  const srv = await startLibraryServer(0);
  try {
    assert.match(srv.baseUrl, /^http:\/\/127\.0\.0\.1:\d+$/);
    const home = await fetch(`${srv.baseUrl}/`);
    assert.equal(home.status, 200);
    assert.match(home.headers.get('content-security-policy') || '', /default-src 'self'/);

    const missing = await fetch(`${srv.baseUrl}/fixtures/does-not-exist`);
    assert.equal(missing.status, 404);

    const brokenImg = await fetch(`${srv.baseUrl}/assets/missing-cover.svg`);
    assert.equal(brokenImg.status, 404);

    const errApi = await fetch(`${srv.baseUrl}/api/nonexistent-status`);
    assert.equal(errApi.status, 500);
  } finally {
    await srv.close();
  }
});

test('visual comparator passes identical images and flags modified or resized images', (t) => {
  let depsDir;
  try {
    depsDir = resolveDepsDir(repoRoot);
  } catch {
    t.skip('Browser QA deps not installed on D:');
    return;
  }
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-bqa-vis-'));
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));

  const { PNG } = loadVisualDeps(depsDir);
  const makePng = (w, h, fillRgba, patchRect = null) => {
    const img = new PNG({ width: w, height: h });
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const c = patchRect && x >= patchRect.x && x < patchRect.x + patchRect.w && y >= patchRect.y && y < patchRect.y + patchRect.h
          ? patchRect.rgba
          : fillRgba;
        img.data[idx] = c[0];
        img.data[idx + 1] = c[1];
        img.data[idx + 2] = c[2];
        img.data[idx + 3] = c[3];
      }
    }
    return PNG.sync.write(img);
  };

  const basePath = path.join(tmpDir, 'base.png');
  const samePath = path.join(tmpDir, 'same.png');
  const modPath = path.join(tmpDir, 'mod.png');
  const diff1 = path.join(tmpDir, 'diff-same.png');
  const diff2 = path.join(tmpDir, 'diff-mod.png');

  fs.writeFileSync(basePath, makePng(40, 40, [255, 255, 255, 255]));
  fs.writeFileSync(samePath, makePng(40, 40, [255, 255, 255, 255]));
  fs.writeFileSync(modPath, makePng(40, 40, [255, 255, 255, 255], { x: 5, y: 5, w: 12, h: 12, rgba: [20, 60, 180, 255] }));

  const resSame = comparePngFiles(basePath, samePath, diff1, depsDir, { maxDiffRatio: 0.005 });
  assert.equal(resSame.regressed, false);
  assert.equal(resSame.diffPixels, 0);

  const resMod = comparePngFiles(basePath, modPath, diff2, depsDir, { maxDiffRatio: 0.005 });
  assert.equal(resMod.regressed, true);
  assert.ok(resMod.diffPixels > 100);
  assert.equal(fs.existsSync(diff2), true);
});

test('end-to-end browser QA detects all labeled defects with zero false positives when deps and browser exist', async (t) => {
  if (process.env.CAP_BROWSER_QA_E2E !== '1') {
    t.skip('Set CAP_BROWSER_QA_E2E=1 outside nested sandbox to run live Chromium/Edge acceptance.');
    return;
  }
  const depsDir = resolveDepsDir(repoRoot);
  const browserInfo = resolveApprovedBrowser(process.env.CAP_BROWSER_QA_BROWSER || 'auto');
  const runRoot = path.join(repoRoot, 'capability-runs', 'cap-browser-qa-001');
  fs.mkdirSync(runRoot, { recursive: true });
  const outDir = fs.mkdtempSync(path.join(runRoot, 'test-e2e-'));

  const srv = await startLibraryServer(0);
  try {
    const runResult = await runBrowserQa({
      manifest,
      baseUrl: srv.baseUrl,
      outDir,
      browserInfo,
      depsDir,
    });
    const score = scoreFindings(manifest, runResult.findings);
    assert.equal(score.counts.fn, 0, `Missed defects: ${JSON.stringify(score.missedExpected)}`);
    assert.equal(score.counts.fp, 0, `False positives: ${JSON.stringify(score.falsePositives)}`);
    assert.equal(score.counts.tp, score.counts.expectedDefects);
    assert.equal(score.counts.tnCleanRoutes, score.counts.correctRoutes);
    assert.equal(score.counts.tp, 18);
    assert.equal(score.counts.tnCleanRoutes, 5);
    const dialog = runResult.routeSummaries.find(route => route.routeId === 'clean-interactive').dialogCheck;
    assert.equal(dialog.forwardContained, true);
    assert.equal(dialog.reverseContained, true);
    assert.equal(dialog.forcedColorsFocus, true);
    assert.equal(runResult.visualComparisons.find(v => v.routeId === 'visual-clean').diffPixels, 0);
    assert.equal(runResult.visualComparisons.find(v => v.routeId === 'visual-regressed').regressed, true);
    t.diagnostic(JSON.stringify({ browser: browserInfo.name, counts: score.counts, dialog,
      visual: runResult.visualComparisons.map(v => [v.routeId, v.diffPixels, v.regressed]) }));
  } finally {
    await srv.close();
  }
});
