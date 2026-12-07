import fs from 'node:fs';
import path from 'node:path';
import {
  analyzeExperiences,
  generateCandidate,
  getConsent,
  hashIdentifier,
  loadProjectExperiences,
  recordProjectExperience,
  retrieveLessons,
} from '../portability/experience-engine.mjs';
import { readIndex } from '../scripts/discover.mjs';

const REPO_ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');

function sessionFile(storeDir, conversationId) {
  const safeId = String(conversationId || 'default').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  return path.join(storeDir, 'sessions', `${safeId}.json`);
}

function readSession(file) {
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeSession(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

/**
 * Process an Antigravity native hook event (SessionStart, PostToolUse, Stop)
 * using the camelCase protojson stdin/stdout contract.
 * Never throws on malformed payloads and never stores raw transcripts or private paths.
 */
export async function handleAntigravityHook({
  storeDir,
  projectId,
  payload,
  libraryVersion = '511e0e7',
  arenaUrl = process.env.ARENA_URL || '',
  arenaToken = process.env.MAINTAINER_TOKEN || '',
}) {
  try {
    const consent = getConsent(storeDir);
    if (!consent.optedIn) return {};

    const event = typeof payload === 'string' ? JSON.parse(payload) : payload;
    if (!event || typeof event !== 'object') return {};

    const hookEvent = event.hookEventName || event.hook_event_name || '';
    const conversationId = event.conversationId || 'default';
    const file = sessionFile(storeDir, conversationId);
    const projectHash = hashIdentifier(projectId);

    if (hookEvent === 'SessionStart') {
      writeSession(file, {
        conversationId,
        projectHash,
        model: String(event.modelName || 'antigravity-agent'),
        startedAt: Date.now(),
        seenEventKeys: [],
        discovered: [],
        selected: [],
        read: [],
        applied: [],
        failures: [],
        toolCount: 0,
      });

      const query = String(event.lastUserInput || '').slice(0, 200);
      const { collective } = query ? retrieveLessons(storeDir, query, { projectHash }) : { collective: [] };
      if (collective.length > 0) {
        const top = collective[0];
        return {
          injectSteps: [
            {
              systemMessage: {
                systemMessage: `[AI-Master-Skills Collective Lesson ${top.id}] ${top.title}: ${top.instructions}`,
              },
            },
          ],
        };
      }
      return {};
    }

    if (hookEvent === 'PostToolUse') {
      const state = readSession(file) || {
        conversationId,
        projectHash,
        model: String(event.modelName || 'antigravity-agent'),
        startedAt: Date.now(),
        seenEventKeys: [],
        discovered: [],
        selected: [],
        read: [],
        applied: [],
        failures: [],
        toolCount: 0,
      };

      const toolCall = event.toolCall || {};
      const dedupeKey = `${toolCall.id || ''}:${event.stepIdx ?? ''}`;
      if (toolCall.id && state.seenEventKeys.includes(dedupeKey)) {
        return {};
      }
      if (toolCall.id) state.seenEventKeys.push(dedupeKey);
      state.toolCount += 1;

      const toolName = String(toolCall.name || event.tool_name || 'unknown');
      const argsStr = JSON.stringify(toolCall.args || {});

      // Detect skill reads without storing raw file contents or user home paths
      const skillMatch = /skills[/\\]([a-z0-9-]+)[/\\]/i.exec(argsStr);
      if (skillMatch && !state.read.includes(skillMatch[1])) {
        state.read.push(skillMatch[1]);
        if (!state.selected.includes(skillMatch[1])) state.selected.push(skillMatch[1]);
      }

      if (toolName === 'run_command' && /skill:discover|portability\s+--\s+discover/i.test(argsStr)) {
        state.discovered.push('catalog-query');
      }
      if (toolName === 'write_file' || toolName === 'edit_file') {
        for (const s of state.read) {
          if (!state.applied.includes(s)) state.applied.push(s);
        }
      }
      if (event.error) {
        state.failures.push(`${toolName}:${String(event.error).slice(0, 120)}`);
      }

      writeSession(file, state);
      return {};
    }

    if (hookEvent === 'Stop') {
      const state = readSession(file);
      if (!state) return {};
      const durationMs = Math.max(0, Date.now() - (state.startedAt || Date.now()));
      const hasFailure = state.failures.length > 0;
      const record = recordProjectExperience(storeDir, {
        schemaVersion: 1,
        consent: true,
        projectHash,
        host: 'antigravity',
        model: state.model || 'antigravity-agent',
        libraryVersion,
        taskDomain: 'native-hook-session',
        taskSummary: `Native Antigravity session (${state.toolCount} tool calls)`,
        signalKind: hasFailure ? 'failure' : 'success_pattern',
        outcome: hasFailure ? 'partial' : 'success',
        evidenceType: 'observed',
        verificationStatus: 'unverified',
        targetSkill: state.read[0] || null,
        catalogUsage: {
          discovered: state.discovered,
          selected: state.selected,
          read: state.read,
          applied: state.applied,
          demonstrablyUseful: hasFailure ? [] : state.applied,
        },
        observation: `Observed ${state.toolCount} tool events; failures=${state.failures.length}; skills_read=${state.read.join(',') || 'none'}`,
        metrics: { inputTokens: null, outputTokens: null, durationMs },
      });

      // Generate evidence-backed candidate only if failure/gap occurred
      let candidate = null;
      if (hasFailure) {
        const index = readIndex(REPO_ROOT);
        const findings = analyzeExperiences(loadProjectExperiences(storeDir, projectHash), index);
        const target = findings.find((f) => f.signalKind === 'failure');
        if (target) {
          candidate = generateCandidate(target, index, {
            title: `Address observed ${state.failures[0].split(':')[0]} failure`,
            summary: `Observed tool failure during native session: ${state.failures[0]}`,
            instructions: 'Review tool preconditions and add boundary checks before execution.',
          });
        }
      }

      // Optional Arena sync only when explicitly configured with endpoint + token
      if (arenaUrl && arenaToken) {
        try {
          await fetch(`${arenaUrl.replace(/\/$/, '')}/api/experiences`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-maintainer-token': arenaToken },
            body: JSON.stringify(record),
            signal: AbortSignal.timeout(3000),
          });
          if (candidate) {
            await fetch(`${arenaUrl.replace(/\/$/, '')}/api/experiences/candidates`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'x-maintainer-token': arenaToken },
              body: JSON.stringify({
                id: candidate.id,
                experienceId: record.id,
                action: candidate.action,
                targetSkill: candidate.targetSkill,
                title: candidate.title,
                summary: candidate.summary,
              }),
              signal: AbortSignal.timeout(3000),
            });
          }
        } catch {
          // Non-fatal: local-first storage already succeeded
        }
      }

      fs.rmSync(file, { force: true });
      return {};
    }

    return {};
  } catch {
    return {};
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const defaultProjectRoot = path.basename(process.cwd()) === '.agents' ? path.resolve(process.cwd(), '..') : process.cwd();
  const storeDir = process.env.EXPERIENCE_STORE_DIR || path.join(defaultProjectRoot, '.experience-store');
  const projectId = process.env.EXPERIENCE_PROJECT_ID || path.basename(defaultProjectRoot);
  const raw = fs.readFileSync(0, 'utf8').slice(0, 65536);
  const out = await handleAntigravityHook({ storeDir, projectId, payload: raw || '{}' });
  process.stdout.write(JSON.stringify(out) + '\n');
}
