// Replays reviewed source and regression references without executing held adapters.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { manageReplayLearning, setConsent } from '../../portability/experience-engine.mjs';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
const lessons = JSON.parse(fs.readFileSync(new URL('./replay.json', import.meta.url), 'utf8'));
const prepareOnly = process.argv[2] === '--list';
if (process.argv.length > 2 && !prepareOnly) throw Error('Usage: replay.mjs [--list]');
if (prepareOnly) {
  console.log(JSON.stringify(lessons, null, 2));
} else {
  const storeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ams-experience-replay-'));
  const projectId = 'foundation-008-replay';
  try {
    setConsent(storeDir, { projectId, actorId: 'fixture-owner', optedIn: true });
    const results = [];
    for (const { history, regression, ...lesson } of lessons) {
      const git = (...args) => execFileSync('git', ['--no-replace-objects', '-C', repoRoot, ...args]);
      const evidence = [['history', history], ['regression', regression]].map(([role, ref]) => {
        const [commit, file] = ref;
        const bytes = git('cat-file', 'blob', commit + ':' + file);
        const actual = createHash('sha256').update(bytes).digest('hex');
        if (actual !== ref[2]) throw Error('Historical artifact changed: ' + file);
        return { role, commit, path: file, sha256: actual };
      });
      const update = (request, actorId) => manageReplayLearning(storeDir, { projectId, repoRoot, action: 'update', actorId,
        request: { id: lesson.id, ...request } });
      update({ ...lesson, action: 'capture', revision: null }, 'fixture-author');
      const candidate = update({ action: 'candidate', revision: 1, reason: 'Prepare historical replay' }, 'fixture-author');
      const reviewed = { reason: 'Simulated review using pinned fixture artifacts' };
      const validated = update({ ...reviewed, action: 'validated', revision: 2, evidence,
        verification: { procedure: 'historical-replay', result: 'simulated', subject: candidate.seal } }, 'fixture-reviewer');
      const reviewBy = new Date(Date.now() + 86400000 * 90).toISOString().slice(0, 10);
      update({ ...reviewed, action: 'approved', revision: 3, reviewBy, validationSeal: validated.seal }, 'fixture-reviewer');
      // A fresh process has only the project identifier, scope and query.
      const childSource = [
        'import {manageReplayLearning} from ' + JSON.stringify(new URL('../../portability/experience-engine.mjs', import.meta.url).href),
        'const [store, projectId, scope, query] = process.argv.slice(1)',
        'const [match] = manageReplayLearning(store, {projectId, action:"find",  scope, query})',
        'if (match) console.log(JSON.stringify({match, lesson:manageReplayLearning(store,{projectId,action:"show",scope,id:match.id})}))',
      ].join(';');
      const fresh = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', childSource, storeDir,
        projectId, lesson.scope, lesson.topic], { encoding: 'utf8' }));
      if (fresh.match.id !== lesson.id || fresh.lesson.instructions !== lesson.instructions) throw Error('Replay retrieval mismatch');
      results.push({ id: fresh.match.id, discoveryBytes: Buffer.byteLength(JSON.stringify(fresh.match)),
        lessonBytes: Buffer.byteLength(fresh.lesson.instructions), provenance: evidence });
    }
    console.log(JSON.stringify({ simulatedReview: true, nativeExecution: false, results }, null, 2));
  } finally {
    fs.rmSync(storeDir, { recursive: true, force: true });
  }
}
