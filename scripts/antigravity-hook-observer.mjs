import fs from 'node:fs';
import path from 'node:path';
import { getConsent, hashIdentifier, recordProjectExperience } from '../portability/experience-engine.mjs';

/**
 * Project-scoped, opt-in Antigravity hook observer (PostToolUse / Stop).
 * Reads a bounded JSON hook event from stdin, checks local consent, strips raw
 * payloads/paths, and appends a privacy-safe experience record.
 */
export function processHookEvent({ storeDir, projectId, eventJson, libraryVersion = '511e0e7', model = 'unknown' }) {
  const consent = getConsent(storeDir);
  if (!consent.optedIn) {
    return { status: 'skipped', reason: 'consent-not-granted' };
  }
  const event = typeof eventJson === 'string' ? JSON.parse(eventJson) : eventJson;
  const hookEvent = String(event?.hook_event_name || event?.event || 'PostToolUse');
  const toolName = String(event?.tool_name || 'unknown');
  const outcome = event?.error ? 'failure' : 'success';
  const taskDomain = String(event?.task_domain || 'agent-workflow').slice(0, 64);
  const taskSummary = `Observed ${hookEvent} on ${toolName}`.slice(0, 200);
  const observation = `Hook ${hookEvent} recorded ${toolName} (${outcome})`.slice(0, 500);

  const record = recordProjectExperience(storeDir, {
    schemaVersion: 1,
    consent: true,
    projectHash: hashIdentifier(projectId),
    host: 'antigravity',
    model,
    libraryVersion,
    taskDomain,
    taskSummary,
    signalKind: outcome === 'failure' ? 'failure' : 'success_pattern',
    outcome,
    evidenceType: 'observed',
    verificationStatus: 'unverified',
    targetSkill: event?.target_skill || null,
    catalogUsage: event?.catalog_usage || {},
    observation,
    metrics: { inputTokens: null, outputTokens: null, durationMs: Number.isSafeInteger(event?.duration_ms) ? event.duration_ms : null },
  });
  return { status: 'recorded', id: record.id, hookEvent, toolName };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const storeDir = process.env.EXPERIENCE_STORE_DIR;
  const projectId = process.env.EXPERIENCE_PROJECT_ID;
  if (!storeDir || !projectId) {
    console.error('EXPERIENCE_STORE_DIR and EXPERIENCE_PROJECT_ID are required');
    process.exit(1);
  }
  const raw = fs.readFileSync(0, 'utf8').slice(0, 32768);
  const result = processHookEvent({
    storeDir,
    projectId,
    eventJson: raw || '{}',
    libraryVersion: process.env.EXPERIENCE_LIB_VERSION || '511e0e7',
    model: process.env.EXPERIENCE_MODEL || 'antigravity-agent',
  });
  console.log(JSON.stringify(result));
}
