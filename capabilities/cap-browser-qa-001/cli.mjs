import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { startLibraryServer } from './app/server.mjs';
import { assertLocalUrl, resolveApprovedBrowser, resolveDepsDir } from './guard.mjs';
import { writeReports } from './report.mjs';
import { runBrowserQa } from './runner.mjs';
import { scoreFindings } from './score.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..');

const { values } = parseArgs({
  options: {
    out: { type: 'string' },
    browser: { type: 'string', default: 'auto' },
    deps: { type: 'string' },
    url: { type: 'string' },
    'baseline-dir': { type: 'string' },
    'manifest': { type: 'string' },
  },
});

const outDir = path.resolve(
  values.out || path.join(repoRoot, 'capability-runs', 'cap-browser-qa-001', 'latest-run'),
);
const manifestPath = path.resolve(values.manifest || path.join(here, 'fixtures.json'));
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const depsDir = resolveDepsDir(repoRoot, values.deps);
const browserInfo = resolveApprovedBrowser(values.browser);

let localServer = null;
let targetUrl = values.url;

try {
  if (targetUrl) {
    targetUrl = assertLocalUrl(targetUrl, 'CLI --url');
  } else {
    localServer = await startLibraryServer(0);
    targetUrl = localServer.baseUrl;
  }

  const runResult = await runBrowserQa({
    manifest,
    baseUrl: targetUrl,
    outDir,
    baselineDir: values['baseline-dir'] ? path.resolve(values['baseline-dir']) : undefined,
    browserInfo,
    depsDir,
  });

  const score = scoreFindings(manifest, runResult.findings);
  const { reportJsonPath, reportMdPath } = writeReports(runResult, score, manifest, outDir);

  console.log(JSON.stringify({
    browser: browserInfo,
    outDir,
    reportJsonPath,
    reportMdPath,
    counts: score.counts,
    metrics: score.metrics,
    blockedExternalRequests: runResult.blockedExternalRequests.length,
  }, null, 2));

  if (score.counts.fn > 0 || score.counts.fp > 0) {
    process.exitCode = 1;
  }
} finally {
  if (localServer) {
    await localServer.close();
  }
}
