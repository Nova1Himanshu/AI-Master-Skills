import fs from 'node:fs';
import path from 'node:path';

function relLink(fromDir, targetPath) {
  if (!targetPath) return '—';
  return path.relative(fromDir, targetPath).replace(/\\/g, '/');
}

function escapeCell(value) {
  return String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

export function generateReportMarkdown(runResult, score, manifest, outDir) {
  const lines = [];
  const { counts, metrics } = score;

  lines.push('# CAP-BROWSER-QA-001 — Browser QA Verification Report');
  lines.push('');
  lines.push(`- **Generated:** ${runResult.finishedAt}`);
  lines.push(`- **Browser:** ${runResult.environment.browser.name} (\`${runResult.environment.browser.path}\`)`);
  lines.push(`- **Runtime:** Node ${runResult.environment.nodeVersion} (${runResult.environment.platform}/${runResult.environment.arch})`);
  lines.push(`- **Target:** \`${runResult.environment.baseUrl}\` (loopback only, synthetic data only)`);
  lines.push(`- **External requests blocked:** ${runResult.blockedExternalRequests.length}`);
  lines.push('');

  lines.push('## 1. Detection Accuracy Summary');
  lines.push('');
  lines.push('| Metric | Value |');
  lines.push('| --- | ---: |');
  lines.push(`| Total routes evaluated | ${counts.totalRoutes} (${counts.correctRoutes} correct, ${counts.defectiveRoutes} defective) |`);
  lines.push(`| Expected labeled defects | ${counts.expectedDefects} |`);
  lines.push(`| Observed findings | ${counts.observedFindings} |`);
  lines.push(`| True Positives (TP) | **${counts.tp}** |`);
  lines.push(`| False Positives (FP) | **${counts.fp}** |`);
  lines.push(`| False Negatives (FN) | **${counts.fn}** |`);
  lines.push(`| True Negatives (clean routes passing with 0 findings) | **${counts.tnCleanRoutes}/${counts.correctRoutes}** |`);
  lines.push(`| Precision | ${(metrics.precision * 100).toFixed(2)}% |`);
  lines.push(`| Recall | ${(metrics.recall * 100).toFixed(2)}% |`);
  lines.push(`| F1 Score | ${(metrics.f1 * 100).toFixed(2)}% |`);
  lines.push(`| Clean-route False-Positive Rate | ${(metrics.falsePositiveRateOnCleanRoutes * 100).toFixed(2)}% |`);
  lines.push('');

  lines.push('## 2. Per-Category Breakdown');
  lines.push('');
  lines.push('| Category | Expected | TP | FN | FP |');
  lines.push('| --- | ---: | ---: | ---: | ---: |');
  for (const [cat, stats] of Object.entries(score.perCategory)) {
    lines.push(`| \`${cat}\` | ${stats.expected} | ${stats.tp} | ${stats.fn} | ${stats.fp} |`);
  }
  lines.push('');

  lines.push('## 3. Per-Route Results');
  lines.push('');
  lines.push('| Route ID | Path | Class | Expected | Observed | TP | FN | FP | Verdict |');
  lines.push('| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |');
  for (const r of score.perRoute) {
    const verdict = r.fn === 0 && r.fp === 0 ? 'PASS' : 'FAIL';
    lines.push(`| \`${r.routeId}\` | \`${r.path}\` | ${r.fixtureClass} | ${r.expectedCount} | ${r.observedCount} | ${r.tp} | ${r.fn} | ${r.fp} | **${verdict}** |`);
  }
  lines.push('');

  lines.push('## 4. Visual Regression Measurements');
  lines.push('');
  lines.push('| Route ID | Dimensions | Diff Pixels | Diff Ratio | Threshold | Regressed | Diff Image |');
  lines.push('| --- | --- | ---: | ---: | ---: | --- | --- |');
  for (const v of runResult.visualComparisons) {
    const link = v.diffPath ? `[diff](${relLink(outDir, v.diffPath)})` : '—';
    lines.push(`| \`${v.routeId}\` | ${v.widthB}×${v.heightB} | ${v.diffPixels} | ${(v.diffRatio * 100).toFixed(3)}% | ${(v.maxDiffRatio * 100).toFixed(2)}% | ${v.regressed ? 'YES' : 'NO'} | ${link} |`);
  }
  lines.push('');

  lines.push('## 5. Reproducible Failure Evidence');
  lines.push('');
  if (runResult.findings.length === 0) {
    lines.push('No defects detected.');
  } else {
    lines.push('| Route | Defect ID | Category | Severity | Viewport | Summary | Repro | Screenshot |');
    lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
    for (const f of runResult.findings) {
      const shot = f.screenshot ? `[png](${relLink(outDir, f.screenshot)})` : '—';
      lines.push(`| \`${f.routeId}\` | \`${f.defectId}\` | ${f.category} | ${f.severity} | ${f.viewport || '—'} | ${escapeCell(f.message)} | ${escapeCell(f.repro)} | ${shot} |`);
    }
  }
  lines.push('');

  if (score.missedExpected.length > 0) {
    lines.push('### Missed Expected Defects (FN)');
    lines.push('');
    for (const m of score.missedExpected) {
      lines.push(`- \`${m.routeId}\` / \`${m.expected.id}\`: ${m.expected.summary}`);
    }
    lines.push('');
  }

  if (score.falsePositives.length > 0) {
    lines.push('### Unexpected Findings (FP)');
    lines.push('');
    for (const fp of score.falsePositives) {
      lines.push(`- \`${fp.routeId}\` / \`${fp.observed.defectId}\`: ${fp.observed.message}`);
    }
    lines.push('');
  }

  lines.push('## 6. Accessibility-Check Limitations');
  lines.push('');
  lines.push('> **Important:** Automated browser and `axe-core` checks **do not establish complete accessibility compliance**. Zero automated violations only mean none of the executed rule checks triggered on the tested states.');
  lines.push('');
  for (const item of manifest.nonAutomatableLimitations || []) {
    lines.push(`- ${item}`);
  }
  lines.push('');

  if (runResult.axeIncompleteSummary.length > 0) {
    lines.push('### `axe-core` Incomplete Items Requiring Manual Review');
    lines.push('');
    for (const inc of runResult.axeIncompleteSummary) {
      const detail = inc.rules.map((r) => `\`${r.id}\` (${r.nodes} node(s))`).join(', ');
      lines.push(`- \`${inc.routeId}\`: ${detail}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function writeReports(runResult, score, manifest, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const reportJsonPath = path.join(outDir, 'report.json');
  const reportMdPath = path.join(outDir, 'report.md');
  const payload = { run: runResult, score };
  fs.writeFileSync(reportJsonPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  fs.writeFileSync(reportMdPath, generateReportMarkdown(runResult, score, manifest, outDir), 'utf8');
  return { reportJsonPath, reportMdPath };
}
