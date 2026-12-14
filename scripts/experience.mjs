import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import {
  deleteProjectExperiences,
  getConsent,
  hashIdentifier,
  manageLearning,
  loadLocalCandidates,
  loadProjectExperiences,
  revokeConsent,
  setConsent,
  verifyCandidateTransfer,
} from '../portability/experience-engine.mjs';

import { readLessons } from '../portability/experience-lifecycle.mjs';

const REPO_ROOT = fileURLToPath(new URL('..', import.meta.url));
const OBSERVER_PATH = path.join(REPO_ROOT, 'scripts', 'antigravity-hook-observer.mjs').replace(/\\/g, '/');

const REFLECTION_RULE_MARKER = '<!-- experience-engine:managed-reflection-rule -->';
const REFLECTION_RULE_TEXT = `${REFLECTION_RULE_MARKER}
# Experience Reflection (Controlled Beta)

At the end of non-trivial tasks, append a single compact HTML comment with no secrets or home paths:
\`<!-- experience-reflection: {"outcome":"success|partial|failure","learningDecision":"candidate_worthy|no_learning","techniqueTitle":"...","techniqueSummary":"...","techniqueInstructions":"...","discoveries":[],"limitations":[],"skillsUsed":[]} -->\`
Set \`"learningDecision":"no_learning"\` and omit technique fields when no new reusable technique was learned.
`;

function buildHookEntry(observerPath = OBSERVER_PATH) {
  const safePath = String(observerPath).replace(/"/g, '\\"');
  const cmd = `node "${safePath}"`;
  return {
    enabled: true,
    SessionStart: [{ type: 'command', command: cmd, timeout: 10 }],
    PreInvocation: [{ type: 'command', command: cmd, timeout: 10 }],
    PostToolUse: [{ matcher: '*', hooks: [{ type: 'command', command: cmd, timeout: 10 }] }],
    Stop: [{ type: 'command', command: cmd, timeout: 15 }],
  };
}

function readJsonSafe(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function runExperienceCli(argv = process.argv.slice(2)) {
  const { positionals, values } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      project: { type: 'string', default: process.cwd() },
      actor: { type: 'string', default: 'local-user' },
      'with-reflection': { type: 'boolean', default: false },
      metacognition: { type: 'boolean', default: false },
      'remove-hooks': { type: 'boolean', default: false },
      'remove-reflection': { type: 'boolean', default: false },
      'observer-path': { type: 'string', default: OBSERVER_PATH },
      input: { type: 'string' },
      scope: { type: 'string' },
      query: { type: 'string' },
      candidate: { type: 'string', default: '' },
      'eval-file': { type: 'string', default: '' },
    },
  });

  const cmd = positionals[0] || 'status';
  const projectDir = path.resolve(values.project);
  const projectId = path.basename(projectDir);
  const projectHash = hashIdentifier(projectId);
  const storeDir = path.join(projectDir, '.experience-store');
  const hooksFile = path.join(projectDir, '.agents', 'hooks.json');

  if (['learning-update', 'learning-find', 'learning-show', 'learning-history'].includes(cmd)) {
    if (cmd === 'learning-update' && (!values.input || !argv.some(arg => arg === '--actor' || arg.startsWith('--actor=')))) {
      throw Object.assign(new Error('learning-update requires --input and --actor'), { code: 'EXPERIENCE_USAGE' });
    }
    let request;
    if (cmd === 'learning-update') {
      const file = path.resolve(values.input);
      if (!fs.lstatSync(file).isFile() || fs.statSync(file).size > 8192) {
        throw Object.assign(new Error('Expected a regular learning update JSON file of at most 8 KiB'), { code: 'EXPERIENCE_USAGE' });
      }
      request = JSON.parse(fs.readFileSync(file, 'utf8'));
    }
    const learning = manageLearning(storeDir, { projectId, action: cmd.slice(9), request, actorId: values.actor,
      repoRoot: projectDir, scope: values.scope, query: values.query, id: values.candidate });
    return { action: cmd, learning };
  }

  if (cmd === 'init') {
    fs.mkdirSync(path.dirname(hooksFile), { recursive: true });
    const hooks = readJsonSafe(hooksFile, {});
    hooks['experience-observer'] = buildHookEntry(values['observer-path']);
    fs.writeFileSync(hooksFile, JSON.stringify(hooks, null, 2) + '\n', 'utf8');

    let reflectionRuleAdded = false;
    if (values['with-reflection']) {
      const ruleFile = path.join(projectDir, 'AGENTS.md');
      if (!fs.existsSync(ruleFile)) {
        fs.writeFileSync(ruleFile, REFLECTION_RULE_TEXT, 'utf8');
        reflectionRuleAdded = true;
      }
    }

    const consent = setConsent(storeDir, {
      projectId,
      actorId: values.actor,
      optedIn: true,
      metacognitionEnabled: Boolean(values.metacognition),
    });
    return { action: 'init', projectDir, hooksFile, reflectionRuleAdded, consent };
  }

  if (cmd === 'enable') {
    const current = getConsent(storeDir, projectId);
    const consent = setConsent(storeDir, {
      projectId,
      actorId: values.actor,
      optedIn: true,
      metacognitionEnabled: values.metacognition ? true : Boolean(current.metacognitionEnabled),
    });
    if (fs.existsSync(hooksFile)) {
      const hooks = readJsonSafe(hooksFile, {});
      if (hooks['experience-observer']) {
        hooks['experience-observer'].enabled = true;
        fs.writeFileSync(hooksFile, JSON.stringify(hooks, null, 2) + '\n', 'utf8');
      }
    }
    return { action: 'enable', projectDir, consent };
  }

  if (cmd === 'disable') {
    const consent = revokeConsent(storeDir, { projectId, actorId: values.actor });
    if (fs.existsSync(hooksFile)) {
      const hooks = readJsonSafe(hooksFile, {});
      if (hooks['experience-observer']) {
        hooks['experience-observer'].enabled = false;
        fs.writeFileSync(hooksFile, JSON.stringify(hooks, null, 2) + '\n', 'utf8');
      }
    }
    return { action: 'disable', projectDir, consent };
  }

  if (cmd === 'status') {
    const consent = getConsent(storeDir);
    const experiences = loadProjectExperiences(storeDir, projectHash);
    const candidates = loadLocalCandidates(storeDir, projectHash);
    const lessons = readLessons(storeDir);
    const rejectedFile = path.join(storeDir, 'rejected', 'lessons.jsonl');
    const archivedApprovalCount = lessons.filter(lesson => lesson.lifecycle === undefined || lesson.state === 'approved').length;
    const rejectedCount = fs.existsSync(rejectedFile) ? fs.readFileSync(rejectedFile, 'utf8').trim().split('\n').filter(Boolean).length : 0;
    const hooks = readJsonSafe(hooksFile, {});
    const hooksEnabled = Boolean(hooks['experience-observer'] && hooks['experience-observer'].enabled !== false);
    return {
      action: 'status',
      projectDir,
      projectHash,
      optedIn: Boolean(consent.optedIn),
      metacognitionEnabled: Boolean(consent.metacognitionEnabled),
      hooksEnabled,
      experienceCount: experiences.length,
      candidateCount: candidates.length,
      approvedCount: 0,
      operationalPromotion: 'disabled',
      archivedApprovalCount,
      rejectedCount,
    };
  }

  if (cmd === 'inspect') {
    const consent = getConsent(storeDir);
    return {
      action: 'inspect',
      projectHash,
      optedIn: Boolean(consent.optedIn),
      experiences: loadProjectExperiences(storeDir, projectHash),
      candidates: loadLocalCandidates(storeDir, projectHash),
    };
  }

  if (cmd === 'delete') {
    const deleted = deleteProjectExperiences(storeDir, { projectId, actorId: values.actor });
    let hooksRemoved = false;
    if (values['remove-hooks'] && fs.existsSync(hooksFile)) {
      const hooks = readJsonSafe(hooksFile, {});
      if ('experience-observer' in hooks) {
        delete hooks['experience-observer'];
        hooksRemoved = true;
        if (Object.keys(hooks).length === 0) {
          fs.rmSync(hooksFile, { force: true });
        } else {
          fs.writeFileSync(hooksFile, JSON.stringify(hooks, null, 2) + '\n', 'utf8');
        }
      }
    }

    let reflectionRuleRemoved = false;
    const ruleFile = path.join(projectDir, 'AGENTS.md');
    if ((values['remove-reflection'] || values['remove-hooks']) && fs.existsSync(ruleFile)) {
      const currentRule = fs.readFileSync(ruleFile, 'utf8');
      if (currentRule.trim() === REFLECTION_RULE_TEXT.trim()) {
        fs.rmSync(ruleFile, { force: true });
        reflectionRuleRemoved = true;
      } else if (currentRule.includes(REFLECTION_RULE_MARKER)) {
        const stripped = currentRule.replace(REFLECTION_RULE_TEXT, '').trim();
        if (!stripped) {
          fs.rmSync(ruleFile, { force: true });
        } else {
          fs.writeFileSync(ruleFile, stripped + '\n', 'utf8');
        }
        reflectionRuleRemoved = true;
      }
    }

    return { action: 'delete', ...deleted, hooksRemoved, reflectionRuleRemoved };
  }

  if (cmd === 'verify-transfer') {
    const evalData = values['eval-file'] ? JSON.parse(fs.readFileSync(path.resolve(values['eval-file']), 'utf8')) : null;
    const result = verifyCandidateTransfer(storeDir, values.candidate, { ...(evalData || {}), projectId });
    return { action: 'verify-transfer', ...result };
  }

  throw Object.assign(new Error(`Unknown command '${cmd}'. Expected one of: init, enable, disable, status, inspect, delete, verify-transfer, learning-update, learning-find, learning-show, learning-history.`),
    { code: 'EXPERIENCE_USAGE' });
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  try {
    const result = runExperienceCli();
    process.stdout.write(JSON.stringify(result, null, 2) + '\n');
    if (result.action === 'verify-transfer' && !result.verified
      && !(result.artifactChecked && result.status === 'artifact_checked_pending_review')) process.exitCode = 1;
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error('experience: Invalid JSON. Check the evaluation file or project experience configuration.');
    } else if (error.code?.startsWith('EXPERIENCE_') || error.code?.startsWith('ERR_PARSE_ARGS_') || error.code === 'ENOENT') {
      console.error('experience: ' + error.message);
    } else {
      throw error;
    }
    process.exitCode = 1;
  }
}
