import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  analyzeExperiences,
  analyzeTaskSpecification,
  assessCapabilitySufficiency,
  classifyTaskDomain,
  extractStructuredLearning,
  generateCandidate,
  getConsent,
  hashIdentifier,
  loadProjectExperiences,
  parseAgentReflection,
  recordLocalCandidate,
  recordProjectExperience,
  redactSensitiveText,
  selectRelevantCapabilities,
  summarizeTaskObjective,
  verifyAgentReflection,
} from '../portability/experience-engine.mjs';
import { readIndex } from '../scripts/discover.mjs';
import { digest } from '../scripts/registry.mjs';

const REPO_ROOT = fileURLToPath(new URL('..', import.meta.url));
const MAX_TRANSCRIPT_BYTES = 2 * 1024 * 1024;
const MAX_PAYLOAD_BYTES = 128 * 1024;
const MAX_SEEN_EVENT_KEYS = 500;

let cachedVersion = null;
function resolveLibraryVersion() {
  if (cachedVersion) return cachedVersion;
  try {
    cachedVersion = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      timeout: 2000,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim() || 'unknown';
  } catch {
    try {
      const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'));
      cachedVersion = String(pkg.version || 'unknown');
    } catch {
      cachedVersion = 'unknown';
    }
  }
  return cachedVersion;
}

function hasLinkedAncestor(targetPath) {
  let current = path.resolve(targetPath);
  while (true) {
    if (fs.existsSync(current)) {
      try {
        if (fs.lstatSync(current).isSymbolicLink()) return true;
      } catch {
        return true;
      }
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return false;
}

function getTrustedTranscriptRoots(extraDirs = []) {
  const home = os.homedir();
  const defaults = [
    path.join(home, '.gemini', 'antigravity'),
    path.join(home, '.gemini', 'antigravity-cli'),
    path.join(home, '.gemini', 'antigravity-ide'),
  ];
  const envDirs = (process.env.EXPERIENCE_TRUSTED_TRANSCRIPT_DIRS || '')
    .split(path.delimiter)
    .map((d) => d.trim())
    .filter(Boolean);

  const roots = [];
  for (const dir of [...defaults, ...envDirs, ...extraDirs]) {
    try {
      if (!fs.existsSync(dir) || hasLinkedAncestor(dir)) continue;
      const real = fs.realpathSync.native(dir);
      if (!roots.includes(real)) roots.push(real);
    } catch {
      // Skip invalid/untrusted dir
    }
  }
  return roots;
}

function isWithinTrustedRoot(canonicalPath, trustedRoots) {
  for (const root of trustedRoots) {
    const rel = path.relative(root, canonicalPath);
    if (rel && !rel.startsWith('..') && !path.isAbsolute(rel)) {
      return true;
    }
  }
  return false;
}

let cachedIndex = null;
function getCatalogIndex() {
  if (cachedIndex) return cachedIndex;
  try {
    cachedIndex = readIndex(REPO_ROOT);
  } catch {
    cachedIndex = [];
  }
  return cachedIndex;
}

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

function createInitialState(event, projectHash) {
  return {
    conversationId: event.conversationId || 'default',
    projectHash,
    model: String(event.modelName || 'antigravity-agent'),
    startedAt: Date.now(),
    lastUserInput: redactSensitiveText(String(event.lastUserInput || ''), 600),
    retrievalInjected: false,
    seenEventKeys: [],
    discovered: [],
    selected: [],
    read: [],
    applied: [],
    toolFailures: [],
    filesModified: [],
    testFilesModified: [],
    commands: [],
    testRuns: [],
    toolCount: 0,
    inputTokens: 0,
    outputTokens: 0,
    retrievalTokens: 0,
    interventionsSent: [],
    observedSurfaces: [],
    limitations: [],
    capabilityAssessment: null,
  };
}

function safeBasename(filePath) {
  if (typeof filePath !== 'string' || !filePath.trim()) return null;
  const normalized = filePath.replace(/\\/g, '/').trim();
  const base = path.posix.basename(normalized);
  if (!base || base === '.' || base === '..') return null;
  return redactSensitiveText(base, 80);
}

function extractFileArg(args) {
  if (!args || typeof args !== 'object') return null;
  return args.Path || args.TargetFile || args.AbsolutePath || args.path || args.file || null;
}

function classifyCommand(cmd) {
  const text = String(cmd || '').toLowerCase();
  if (/\b(npm\s+test|node\s+--test|pytest|vitest|jest|mocha|cargo\s+test|go\s+test)\b/.test(text)) return 'test';
  if (/\b(eslint|lint|tsc|typecheck|validate|index:check)\b/.test(text)) return 'lint';
  if (/\b(build|compile|bundle)\b/.test(text)) return 'build';
  if (/\bgit\b/.test(text)) return 'git';
  if (/\bnode\b/.test(text)) return 'node';
  return 'shell';
}

/**
 * Parse test counts from tool output text (node --test, jest/vitest, pytest, mocha).
 */
export function parseTestOutput(text) {
  if (typeof text !== 'string' || !text.trim()) return null;

  // Node.js test runner TAP/spec summary
  const nodeTests = /ℹ\s*tests\s+(\d+)/i.exec(text);
  const nodePass = /ℹ\s*pass\s+(\d+)/i.exec(text);
  const nodeFail = /ℹ\s*fail\s+(\d+)/i.exec(text);
  const nodeSkip = /ℹ\s*skipped\s+(\d+)/i.exec(text);
  if (nodeTests && (nodePass || nodeFail)) {
    const total = Number(nodeTests[1]);
    const passed = Number(nodePass?.[1] ?? 0);
    const failed = Number(nodeFail?.[1] ?? 0);
    const skipped = Number(nodeSkip?.[1] ?? 0);
    return { runner: 'node:test', total, passed, failed, skipped, passedAll: failed === 0 && total > 0 };
  }

  // Jest / Vitest summary
  const jestMatch = /Tests:\s*(?:(\d+)\s+failed,\s*)?(?:(\d+)\s+skipped,\s*)?(\d+)\s+passed,\s*(\d+)\s+total/i.exec(text);
  if (jestMatch) {
    const failed = Number(jestMatch[1] ?? 0);
    const skipped = Number(jestMatch[2] ?? 0);
    const passed = Number(jestMatch[3]);
    const total = Number(jestMatch[4]);
    return { runner: 'jest/vitest', total, passed, failed, skipped, passedAll: failed === 0 && total > 0 };
  }

  // Pytest summary
  const pytestPass = /(\d+)\s+passed/.exec(text);
  const pytestFail = /(\d+)\s+failed/.exec(text);
  if (pytestPass || pytestFail) {
    const passed = Number(pytestPass?.[1] ?? 0);
    const failed = Number(pytestFail?.[1] ?? 0);
    const total = passed + failed;
    if (total > 0) {
      return { runner: 'pytest', total, passed, failed, skipped: 0, passedAll: failed === 0 };
    }
  }

  // Generic X/Y passed
  const ratioMatch = /\b(\d+)\/(\d+)\s+(?:tests?\s+)?passed\b/i.exec(text);
  if (ratioMatch) {
    const passed = Number(ratioMatch[1]);
    const total = Number(ratioMatch[2]);
    const failed = Math.max(0, total - passed);
    return { runner: 'generic', total, passed, failed, skipped: 0, passedAll: failed === 0 && total > 0 };
  }

  return null;
}

/**
 * Safely parse Antigravity transcript.jsonl (when present) to recover tool outputs,
 * test results, token usage, user objective, and errors without storing raw transcript data.
 */
function parseTranscriptEvidence(transcriptPath, trustedDirs = []) {
  const empty = {
    firstUserInput: '',
    userTurns: 0,
    testRuns: [],
    calculationRuns: [],
    hasFinalResponse: false,
    lastPlannerContent: '',
    transcriptErrors: [],
    evidenceChunks: [],
    inputTokens: 0,
    outputTokens: 0,
  };
  if (typeof transcriptPath !== 'string' || !transcriptPath.trim()) return empty;
  try {
    if (!fs.existsSync(transcriptPath) || hasLinkedAncestor(transcriptPath)) return empty;
    const stat = fs.lstatSync(transcriptPath);
    if (stat.isSymbolicLink() || !stat.isFile() || stat.size > MAX_TRANSCRIPT_BYTES) return empty;
    const canonicalPath = fs.realpathSync.native(transcriptPath);
    const trustedRoots = getTrustedTranscriptRoots(trustedDirs);
    if (!isWithinTrustedRoot(canonicalPath, trustedRoots)) return empty;
    const lines = fs.readFileSync(canonicalPath, 'utf8').split('\n').filter(Boolean);
    const out = { ...empty, testRuns: [], calculationRuns: [], transcriptErrors: [], evidenceChunks: [] };

    for (const line of lines) {
      let entry;
      try {
        entry = JSON.parse(line);
      } catch {
        continue;
      }
      if (entry.type === 'USER_INPUT' && typeof entry.content === 'string') {
        out.userTurns += 1;
        if (!out.firstUserInput) {
          out.firstUserInput = entry.content;
        }
      } else if (entry.type === 'PLANNER_RESPONSE') {
        out.hasFinalResponse = true;
        if (typeof entry.content === 'string' && entry.content.trim()) {
          out.lastPlannerContent = entry.content;
        }
        if (Number.isSafeInteger(entry.input_tokens)) out.inputTokens += entry.input_tokens;
        if (Number.isSafeInteger(entry.output_tokens)) out.outputTokens += entry.output_tokens;
      } else if (entry.type === 'ERROR_MESSAGE' && entry.error) {
        out.transcriptErrors.push(redactSensitiveText(String(entry.error), 120));
      } else if (entry.type === 'GENERIC' && typeof entry.content === 'string') {
        const parsedTest = parseTestOutput(entry.content);
        if (parsedTest) {
          out.testRuns.push(parsedTest);
          out.evidenceChunks.push(redactSensitiveText(entry.content, 500));
        } else if (/Command exited with code 0/i.test(entry.content)) {
          const numericMatches = entry.content.match(/\b\d+(?:\.\d+)?%?\b/g) || [];
          if (numericMatches.length >= 2) {
            out.calculationRuns.push({
              exitCode: 0,
              numericOutputsCount: numericMatches.length,
            });
            out.evidenceChunks.push(redactSensitiveText(entry.content, 500));
          }
        }
      }
    }
    return out;
  } catch {
    return empty;
  }
}

function formatRetrievalMessage(retrieval) {
  const lines = [];
  for (const lesson of retrieval.collectiveLessons.slice(0, 2)) {
    lines.push(`- [Lesson ${lesson.id}] ${lesson.title}: ${lesson.instructions}`);
  }
  for (const skill of retrieval.catalogSkills.slice(0, 3)) {
    const entry = skill.entryPoints?.[0] || `skills/${skill.name}/SKILL.md`;
    lines.push(`- [Skill ${skill.name}] ${skill.description} (entry: ${entry})`);
  }
  if (lines.length === 0) return null;
  const msg = `[AI-Master-Skills Selective Context]\n${lines.join('\n')}`;
  return redactSensitiveText(msg, 600);
}

function hasProvisionalVisualSignal(outputText) {
  if (typeof outputText !== 'string' || !outputText.trim()) return false;
  const lower = outputText.toLowerCase();
  if (/\b(crashpad|0x6d|fail|failed|error|timed out|timeout|exception|blocked|skipped)\b/.test(lower)) {
    return false;
  }
  const hasPassSignal = /\b(exited with code 0|passed|pass\b|verified|0 violations)\b/.test(lower);
  const hasVisualEvidence = /\b(screenshot|visual|rendered|viewport|360px|768px|1440px|wcag|axe|a11y|playwright|puppeteer|chromium)\b/.test(lower);
  return hasPassSignal && hasVisualEvidence;
}

function buildRetrievalResponse(storeDir, query, state, index, projectContext = '', metacognitionActive = false) {
  if (!query || state.retrievalInjected) return {};
  const retrieval = selectRelevantCapabilities(storeDir, query, index, {
    projectHash: state.projectHash,
    limit: 3,
  });
  for (const skill of retrieval.catalogSkills) {
    if (!state.discovered.includes(skill.name)) {
      state.discovered.push(skill.name);
    }
  }
  const sufficiency = assessCapabilitySufficiency(retrieval.taskSpec, retrieval, {
    index,
    readSkills: state.read,
    projectContext,
  });
  state.capabilityAssessment = sufficiency;

  let msg = formatRetrievalMessage(retrieval);
  if (metacognitionActive && sufficiency.interventionText) {
    const dedupeKey = `${sufficiency.status}:${sufficiency.uncoveredRequirements.join(',')}:${sufficiency.scopeMismatches.map((m) => m.skill).join(',')}`;
    if (!state.interventionsSent.includes(dedupeKey)) {
      state.interventionsSent.push(dedupeKey);
      msg = msg
        ? redactSensitiveText(`${msg}\n${sufficiency.interventionText}`, 600)
        : redactSensitiveText(sufficiency.interventionText, 220);
    }
  }
  state.retrievalInjected = true;
  if (!msg) return {};
  state.retrievalTokens = (state.retrievalTokens || 0) + Math.ceil(msg.length / 4);
  return {
    injectSteps: [
      {
        systemMessage: {
          systemMessage: msg,
        },
      },
    ],
  };
}

/**
 * Process an Antigravity native hook event (SessionStart, PreInvocation, PostToolUse, Stop)
 * using the camelCase protojson stdin/stdout contract.
 * Never throws on malformed payloads and never stores raw transcripts or private paths.
 */
export async function handleAntigravityHook({
  storeDir,
  projectId,
  payload,
  libraryVersion = resolveLibraryVersion(),
  trustedTranscriptDirs = [],
  arenaUrl = process.env.ARENA_URL || '',
  arenaToken = process.env.MAINTAINER_TOKEN || '',
}) {
  try {
    if (process.env.EXPERIENCE_DISABLED === '1') return {};
    if (typeof payload === 'string' && payload.length > MAX_PAYLOAD_BYTES) return {};
    const consent = getConsent(storeDir, projectId);
    if (consent.optedIn !== true) return {};
    const metacognitionActive = consent.metacognitionEnabled === true || process.env.EXPERIENCE_METACOGNITION === '1';

    const event = typeof payload === 'string' ? JSON.parse(payload) : payload;
    if (!event || typeof event !== 'object') return {};

    const hookEvent = event.hookEventName || event.hook_event_name || '';
    const conversationId = event.conversationId || 'default';
    const file = sessionFile(storeDir, conversationId);
    const projectHash = hashIdentifier(projectId);
    const index = getCatalogIndex();

    if (hookEvent === 'SessionStart') {
      const state = createInitialState(event, projectHash);
      const query = String(event.lastUserInput || '').slice(0, 300);
      const response = buildRetrievalResponse(storeDir, query, state, index, projectId, metacognitionActive);
      writeSession(file, state);
      return response;
    }

    if (hookEvent === 'PreInvocation') {
      const state = readSession(file) || createInitialState(event, projectHash);
      const rawInput = String(event.lastUserInput || '');
      if (rawInput && !state.lastUserInput) {
        state.lastUserInput = redactSensitiveText(rawInput, 600);
      }
      if (!state.retrievalInjected && rawInput) {
        const response = buildRetrievalResponse(storeDir, rawInput.slice(0, 300), state, index, projectId, metacognitionActive);
        writeSession(file, state);
        return response;
      }
      return {};
    }

    if (hookEvent === 'PostToolUse') {
      const state = readSession(file) || createInitialState(event, projectHash);
      const toolCall = event.toolCall || {};
      const dedupeKey = `${toolCall.id || ''}:${event.stepIdx ?? ''}`;
      if (toolCall.id && state.seenEventKeys.includes(dedupeKey)) {
        return {};
      }
      if (toolCall.id) {
        state.seenEventKeys.push(dedupeKey);
        if (state.seenEventKeys.length > MAX_SEEN_EVENT_KEYS) {
          state.seenEventKeys = state.seenEventKeys.slice(-MAX_SEEN_EVENT_KEYS);
        }
      }
      state.toolCount += 1;

      if (event.lastUserInput && !state.lastUserInput) {
        state.lastUserInput = redactSensitiveText(String(event.lastUserInput), 600);
      }

      const toolName = String(toolCall.name || event.tool_name || 'unknown');
      const args = toolCall.args && typeof toolCall.args === 'object' ? toolCall.args : {};
      const argsStr = JSON.stringify(args);

      // Detect skill reads only for real skills without storing private home paths
      let midTaskInjection = null;
      const skillMatch = /skills[/\\]([a-z0-9-]+)[/\\]/i.exec(argsStr);
      if (skillMatch) {
        const skillName = skillMatch[1];
        const isKnownSkill = index.length === 0 || index.some((e) => e.name === skillName);
        if (isKnownSkill) {
          if (!state.read.includes(skillName)) state.read.push(skillName);
          if (!state.selected.includes(skillName)) state.selected.push(skillName);
          if (!state.discovered.includes(skillName)) state.discovered.push(skillName);
          if (metacognitionActive && state.lastUserInput) {
            const liveCheck = assessCapabilitySufficiency(
              analyzeTaskSpecification(state.lastUserInput),
              { catalogSkills: [] },
              { index, readSkills: state.read, projectContext: projectId },
            );
            if (liveCheck.status === 'scope_mismatch' && liveCheck.interventionText) {
              const dedupeKey = `scope_mismatch:${liveCheck.scopeMismatches.map((m) => m.skill).join(',')}`;
              if (!state.interventionsSent.includes(dedupeKey)) {
                state.interventionsSent.push(dedupeKey);
                midTaskInjection = liveCheck.interventionText;
              }
            }
          }
        }
      }

      if (toolName === 'run_command') {
        const cmdLine = String(args.CommandLine || args.command || '');
        const cmdKind = classifyCommand(cmdLine);
        if (!state.commands.includes(cmdKind)) state.commands.push(cmdKind);
        if (cmdKind === 'test' && !state.observedSurfaces.includes('unit-logic')) {
          state.observedSurfaces.push('unit-logic');
        }
        if (/skill:discover|portability\s+--\s+discover|discover\.mjs/i.test(cmdLine)) {
          if (!state.discovered.includes('catalog-query')) state.discovered.push('catalog-query');
        }
        // Only mark a read skill as applied if its directory/script is directly invoked
        for (const s of state.read) {
          if (cmdLine.includes(s) && !state.applied.includes(s)) {
            state.applied.push(s);
          }
        }
      }

      if (/write_file|edit_file|replace_file_content|multi_replace_file_content|write_to_file/.test(toolName)) {
        const base = safeBasename(extractFileArg(args));
        if (base) {
          if (/(?:test|spec)\./i.test(base)) {
            if (!state.testFilesModified.includes(base)) state.testFilesModified.push(base);
          } else if (!state.filesModified.includes(base)) {
            state.filesModified.push(base);
          }
        }
        // Attribute skill as applied only when its domain/capabilities align with the modified file or objective
        const contextCorpus = `${base || ''} ${state.lastUserInput}`.toLowerCase();
        for (const s of state.read) {
          const entry = index.find((e) => e.name === s);
          const capTokens = entry ? [entry.name, ...(entry.capabilities || [])].join(' ').toLowerCase().split(/[^a-z0-9]+/) : [s];
          if (capTokens.some((tok) => tok.length >= 4 && contextCorpus.includes(tok)) && !state.applied.includes(s)) {
            state.applied.push(s);
          }
        }
      }

      // Optional test/verification output if provided directly on event in test/custom harnesses
      const inlineOutput = event.toolOutput || event.result;
      if (typeof inlineOutput === 'string') {
        const parsed = parseTestOutput(inlineOutput);
        if (parsed) state.testRuns.push(parsed);
        if (hasProvisionalVisualSignal(inlineOutput) && !state.observedSurfaces.includes('ui-visual-provisional')) {
          state.observedSurfaces.push('ui-visual-provisional');
        }
        if (/crashpad|0x6d|oauth2\.googleapis\.com/i.test(inlineOutput)) {
          const lim = redactSensitiveText(inlineOutput, 120);
          if (!state.limitations.includes(lim)) state.limitations.push(lim);
        }
      }

      if (event.error) {
        const errText = redactSensitiveText(String(event.error), 120);
        state.toolFailures.push({
          tool: toolName,
          reason: errText,
        });
        if (/crashpad|0x6d|oauth2\.googleapis\.com|headless|browser/i.test(errText) && !state.limitations.includes(errText)) {
          state.limitations.push(errText);
        }
      }

      writeSession(file, state);
      if (midTaskInjection) {
        state.retrievalTokens = (state.retrievalTokens || 0) + Math.ceil(midTaskInjection.length / 4);
        writeSession(file, state);
        return {
          injectSteps: [{ systemMessage: { systemMessage: midTaskInjection } }],
        };
      }
      return {};
    }

    if (hookEvent === 'Stop') {
      const state = readSession(file) || createInitialState(event, projectHash);
      const durationMs = Math.max(0, Date.now() - (state.startedAt || Date.now()));
      const transcript = parseTranscriptEvidence(event.transcriptPath, trustedTranscriptDirs);

      const rawUserInput = state.lastUserInput || transcript.firstUserInput || String(event.lastUserInput || '');
      const allTestRuns = [...state.testRuns, ...transcript.testRuns];
      const latestRun = allTestRuns.at(-1) || null;
      const testResults = latestRun
        ? {
            runs: allTestRuns.length,
            passed: latestRun.passed,
            failed: latestRun.failed,
            skipped: latestRun.skipped,
            total: latestRun.total,
            lastRunPassed: latestRun.passedAll,
          }
        : { runs: 0, passed: 0, failed: 0, skipped: 0, total: 0, lastRunPassed: null };

      const combinedFailures = [
        ...state.toolFailures,
        ...transcript.transcriptErrors.map((err) => ({ tool: 'transcript', reason: err })),
      ];
      if (event.error) {
        combinedFailures.push({ tool: 'stop', reason: redactSensitiveText(String(event.error), 120) });
      }

      const earlierFailure = combinedFailures.length > 0 || allTestRuns.some((r) => !r.passedAll);
      const recoveredFromFailure = earlierFailure && Boolean(latestRun?.passedAll);
      const allModified = [...state.filesModified, ...state.testFilesModified];

      const taskSpec = analyzeTaskSpecification(rawUserInput);
      const taskSummary = summarizeTaskObjective(rawUserInput, {
        files: allModified,
        testSummary: testResults.total > 0 ? testResults : null,
      });
      // Classify domain from original objective independently of implementation filenames and test summaries
      const taskDomain = rawUserInput
        ? taskSpec.taskDomain
        : classifyTaskDomain('', { files: allModified, commands: state.commands });

      const calculationVerified = transcript.calculationRuns.length > 0 && combinedFailures.length === 0;
      const totalNumericOutputs = transcript.calculationRuns.reduce((sum, r) => sum + r.numericOutputsCount, 0);

      const learning = extractStructuredLearning({
        taskObjective: taskSpec.taskObjective,
        taskDomain,
        taskSpec,
        testResults,
        calculationEvidence: {
          executedScripts: state.filesModified,
          verified: calculationVerified,
          numericOutputsCount: totalNumericOutputs,
          summary: calculationVerified
            ? `Executed ${transcript.calculationRuns.length} quantitative command(s) with exit=0 (${totalNumericOutputs} numeric outputs).`
            : '',
        },
        deliverableEvidence: {
          hasFinalResponse: transcript.hasFinalResponse,
          verified: transcript.hasFinalResponse && combinedFailures.length === 0,
        },
        toolFailures: combinedFailures,
        corrections: {
          recoveredFromFailure,
          retryCount: Math.max(combinedFailures.length, allTestRuns.filter((r) => !r.passedAll).length),
          userCorrections: Math.max(0, transcript.userTurns - 1),
        },
        filesModified: state.filesModified,
        testFilesModified: state.testFilesModified,
        catalogUsage: {
          discovered: state.discovered,
          selected: state.selected,
          read: state.read,
          applied: state.applied,
          demonstrablyUseful: [],
        },
        terminationReason: String(event.terminationReason || 'NO_TOOL_CALL'),
        stopError: String(event.error || ''),
        toolCount: state.toolCount,
        observedVerificationSurfaces: state.observedSurfaces,
        limitations: state.limitations,
      }, index, { repoRoot: REPO_ROOT });

      const parsedReflection = parseAgentReflection(transcript.lastPlannerContent);
      const reflectionCheck = parsedReflection.found && parsedReflection.reflection
        ? verifyAgentReflection(parsedReflection.reflection, {
            outcome: learning.outcome,
            verificationStatus: learning.verificationStatus,
            taskSpec,
            toolUsageRole: learning.toolUsageRole,
            catalogUsage: { read: state.read },
          }, index, { repoRoot: REPO_ROOT })
        : { accepted: false, status: parsedReflection.invalid || 'none' };

      const reflectionOverridesDecision = reflectionCheck.accepted ||
        reflectionCheck.status === 'requires_novelty_review' ||
        reflectionCheck.status === 'rejected_redundant';
      const finalLearningDecision = reflectionOverridesDecision
        ? reflectionCheck.learningDecision
        : learning.learningDecision;
      const finalCandidateSpec = reflectionOverridesDecision
        ? reflectionCheck.candidateSpec
        : learning.candidateSpec;

      // Never treat passing tests as proof that a skill caused success
      const demonstrablyUseful = [];
      const evidenceSha256 = transcript.evidenceChunks.length > 0
        ? digest(transcript.evidenceChunks.join('\n'))
        : null;

      const mergedDiscoveries = [...new Set([
        ...(learning.universalModel?.discoveries || []),
        ...(reflectionCheck.discoveries || []),
      ].map((d) => redactSensitiveText(String(d), 200)).filter(Boolean))].slice(0, 10);

      const mergedLimitations = [...new Set([
        ...(learning.universalModel?.evidence?.limitations || []),
        ...(reflectionCheck.limitations || []),
      ].map((l) => redactSensitiveText(String(l), 200)).filter(Boolean))].slice(0, 10);

      const obsParts = [
        `Observed ${state.toolCount} tool events`,
        `intent=${taskSpec.taskIntent}`,
        `failures=${combinedFailures.length}`,
        `tests=${testResults.passed}/${testResults.total}`,
        `verification=${learning.verificationStatus}`,
        `tier=${learning.verificationTier}`,
        `skills_read=${state.read.join(',') || 'none'}`,
        `learning=${finalLearningDecision}`,
        `reflection=${reflectionCheck.status}`,
        `causal_verified=false`,
      ];

      const record = recordProjectExperience(storeDir, {
        schemaVersion: 1,
        consent: true,
        projectHash,
        host: 'antigravity',
        model: state.model || 'antigravity-agent',
        libraryVersion,
        taskDomain,
        taskSummary,
        signalKind: learning.signalKind,
        outcome: learning.outcome,
        evidenceType: 'observed',
        verificationStatus: learning.verificationStatus,
        verificationTier: learning.verificationTier,
        targetSkill: learning.targetSkill,
        catalogUsage: {
          discovered: state.discovered,
          selected: state.selected,
          read: state.read,
          applied: state.applied,
          demonstrablyUseful,
        },
        observation: redactSensitiveText(obsParts.join('; '), 400),
        discoveries: mergedDiscoveries,
        limitations: mergedLimitations,
        evidenceSha256,
        metrics: {
          inputTokens: transcript.inputTokens > 0 ? transcript.inputTokens : null,
          outputTokens: transcript.outputTokens > 0 ? transcript.outputTokens : null,
          retrievalTokens: state.retrievalTokens || 0,
          durationMs,
        },
      });

      let candidate = null;
      if (finalLearningDecision === 'candidate_worthy' && finalCandidateSpec) {
        const finding = {
          key: `${learning.signalKind}::${learning.targetSkill || 'new'}::${taskDomain}`,
          action: learning.action,
          targetSkill: learning.targetSkill,
        };
        const generated = generateCandidate(finding, index, finalCandidateSpec);
        const persisted = recordLocalCandidate(storeDir, generated, {
          projectHash,
          experienceId: record.id,
          confidence: finalCandidateSpec.confidence,
          learningReason: reflectionCheck.accepted ? 'Agent reflection cross-checked by deterministic verifier' : learning.learningReason,
        });
        candidate = persisted.candidate;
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

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const defaultProjectRoot = path.basename(process.cwd()) === '.agents' ? path.resolve(process.cwd(), '..') : process.cwd();
  const storeDir = process.env.EXPERIENCE_STORE_DIR || path.join(defaultProjectRoot, '.experience-store');
  const projectId = process.env.EXPERIENCE_PROJECT_ID || path.basename(defaultProjectRoot);
  const raw = fs.readFileSync(0, 'utf8').slice(0, 65536);
  const out = await handleAntigravityHook({ storeDir, projectId, payload: raw || '{}' });
  process.stdout.write(JSON.stringify(out) + '\n');
}
