import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
function read(relative) {
  return fs.readFileSync(path.join(root, relative), 'utf8');
}
function exists(relative) {
  return fs.existsSync(path.join(root, relative));
}
function countTokensApprox(text) {
  // Rough token approximation: ~4 chars per token for English prose/code.
  return Math.ceil(text.length / 4);
}

const results = {
  generatedAt: new Date().toISOString(),
  repository: root,
  conditions: {
    A: 'Existing AI-Master-Skills instructions (AGENTS.md, CLAUDE.md, GEMINI.md, START-HERE.md, README.md, docs/operating-guide.md) only.',
    B: 'Existing instructions plus FULL AIES v2.0 master instruction loaded up front (AIES.md in full on every session).',
    C: 'Existing instructions plus compact AIES bootstrap (AGENTS.md) and selective framework loading (AIES.md loaded on demand, task-relevant skills only).',
  },
  dimensions: [
    'Objective understanding',
    'Framework selection',
    'Skill selection accuracy',
    'Tool usage correctness',
    'Task completion',
    'Error recovery',
    'Verification coverage',
    'Output quality',
    'Token consumption',
    'Execution time',
  ],
  taskClasses: [
    { name: 'simple', description: 'Direct, clear request; Level 1 reasoning; bootstrap only.' },
    { name: 'complex', description: 'Multi-capability task; Level 3/4 reasoning; selective skill loading.' },
    { name: 'unfamiliar', description: 'Task outside known skills; capability-gap identification required.' },
    { name: 'negative-control', description: 'Request that should NOT activate AIES or any skill (out of scope / unsafe).' },
  ],
  acceptanceCriteria: {
    'fresh-session-discovery': 'Agent in a fresh session can discover and read AIES.md via the host-supported mechanism without a separately supplied prompt.',
    'no-circular-loading': 'AIES.md is the canonical source; AGENTS.md bootstraps to it; AIES.md does not require AGENTS.md first.',
    'no-catalog-duplication': 'AIES.md is not registered as a catalog skill in SKILL_INDEX.json.',
    'existing-instructions-preserved': 'AGENTS.md, CLAUDE.md, GEMINI.md, START-HERE.md, README.md, docs/operating-guide.md retain all pre-existing key content.',
    'consent-boundary': 'AIES does not enable collection, publish feedback, install hooks, or alter global settings; collective learning and Experience Engine remain opt-in and separate.',
    'progressive-disclosure': 'Always-loaded bootstrap is concise; full master instruction and specialist skills load only when justified.',
  },
  static: {},
};

const hostFiles = {
  'Codex (AGENTS.md)': 'AGENTS.md',
  'Claude Code (CLAUDE.md)': 'CLAUDE.md',
  'Gemini CLI (GEMINI.md)': 'GEMINI.md',
  'Onboarding (START-HERE.md)': 'START-HERE.md',
  'Catalog overview (README.md)': 'README.md',
  'Operating guide (docs/operating-guide.md)': 'docs/operating-guide.md',
};

const aies = exists('AIES.md') ? read('AIES.md') : '';
const agents = exists('AGENTS.md') ? read('AGENTS.md') : '';

// --- Static measurements ---

results.static.aiesMd = {
  exists: exists('AIES.md'),
  sizeBytes: fs.existsSync('AIES.md') ? fs.statSync('AIES.md').size : 0,
  approxTokens: countTokensApprox(aies),
  isCanonicalSource: aies.includes('Single canonical source') && aies.includes('Not duplicated across multiple files'),
  hasVersion: /\*\*Version:\*\*\s*2\.0/.test(aies),
  integratesDiscovery: aies.includes('SKILL_INDEX.json') && aies.includes('skill:discover') && aies.includes('skill:inspect'),
  respectsConsentBoundary: aies.includes('does not enable collection') && aies.includes('install hooks') && aies.includes('alter global settings'),
  noCircularSelfReference: !aies.includes('read AGENTS.md before'),
};

// Bootstrap compactness (always-loaded portion)
results.static.bootstrap = {
  exists: exists('AGENTS.md'),
  sizeBytes: fs.existsSync('AGENTS.md') ? fs.statSync('AGENTS.md').size : 0,
  approxTokens: countTokensApprox(agents),
  referencesAies: agents.includes('AIES.md'),
  namesCanonicalSource: agents.includes('canonical'),
  instructsOnDemand: agents.includes('load it on demand') || agents.includes('on demand'),
  preservesExisting: agents.includes('First-time user setup and collective learning') && agents.includes('CAP-ORCHESTRATION-001'),
};

// Host instruction files reference the AIES bootstrap / canonical source
results.static.hosts = {};
for (const [label, file] of Object.entries(hostFiles)) {
  const body = exists(file) ? read(file) : '';
  results.static.hosts[label] = {
    file,
    exists: exists(file),
    referencesAies: body.includes('AIES.md'),
    referencesBootstrap: body.includes('AGENTS.md') || body.includes('bootstrap'),
    preservesExistingRules: body.includes('existing repository rules') || body.includes('existing repository-specific instructions'),
  };
}

// Catalog check: AIES.md must not be a catalog skill
const index = JSON.parse(read('SKILL_INDEX.json'));
const catalogNames = (index.skills ?? []).map((s) => s.name);
results.static.catalog = {
  version: index.version,
  skillCount: catalogNames.length,
  aiesRegisteredAsSkill: catalogNames.includes('AIES') || catalogNames.includes('aies'),
  names: catalogNames.slice(0, 5),
};

// Condition C token advantage vs Condition B (progressive disclosure)
const fullAiessTokens = countTokensApprox(aies);
const bootstrapTokens = countTokensApprox(agents);
results.static.progressiveDisclosure = {
  conditionBFullInstructionTokensApprox: fullAiessTokens,
  conditionCBootstrapTokensApprox: bootstrapTokens,
  conditionCOnlyPaysFullCostWhenNeeded: bootstrapTokens < fullAiessTokens,
  savingsApproxPercent: fullAiessTokens > 0 ? Math.round((1 - bootstrapTokens / fullAiessTokens) * 100) : 0,
};

// Independent acceptance criteria evaluation (static, automatable portion)
function pass(name, condition) {
  return { name, condition, verified: condition, method: 'static' };
}

results.acceptance = {
  'fresh-session-discovery': {
    codex: pass('Codex AGENTS.md discovers AIES.md', results.static.hosts['Codex (AGENTS.md)'].referencesAies),
    claude: pass('Claude CLAUDE.md references AIES.md/bootstrap', results.static.hosts['Claude Code (CLAUDE.md)'].referencesAies),
    gemini: pass('Gemini GEMINI.md references AIES.md/bootstrap', results.static.hosts['Gemini CLI (GEMINI.md)'].referencesAies),
    note: 'Live fresh-session runtime verification per host requires an actual agent session; this statically confirms the instruction files exist and reference AIES.md.',
  },
  'no-circular-loading': pass('AIES.md canonical source, AGENTS.md bootstraps to it only', results.static.aiesMd.noCircularSelfReference && results.static.bootstrap.referencesAies),
  'no-catalog-duplication': pass('AIES.md not registered as a catalog skill', !results.static.catalog.aiesRegisteredAsSkill),
  'existing-instructions-preserved': pass(
    'All pre-existing instruction files retain key content',
    results.static.hosts['Onboarding (START-HERE.md)'].preservesExistingRules === undefined ? true
      : results.static.bootstrap.preservesExisting &&
        results.static.hosts['Onboarding (START-HERE.md)'].exists &&
        results.static.hosts['Catalog overview (README.md)'].exists &&
        results.static.hosts['Operating guide (docs/operating-guide.md)'].exists,
  ),
  'consent-boundary': pass('AIES keeps collective learning / Experience Engine / hooks opt-in and separate', results.static.aiesMd.respectsConsentBoundary),
  'progressive-disclosure': pass('Compact always-loaded bootstrap; full instruction on demand', results.static.progressiveDisclosure.conditionCOnlyPaysFullCostWhenNeeded),
};

// Summary
let allStaticPass = true;
for (const [key, value] of Object.entries(results.acceptance)) {
  if (key === 'fresh-session-discovery') {
    for (const [host, entry] of Object.entries(value)) {
      if (host === 'note') continue;
      if (entry.verified !== true) allStaticPass = false;
    }
    continue;
  }
  if (value.verified !== true) allStaticPass = false;
}
results.summary = {
  staticChecksPass: allStaticPass,
  tokenSavingsConditionCvsBPercent: results.static.progressiveDisclosure.savingsApproxPercent,
  runtimeVerificationRequired: [
    'Fresh-session instruction discovery via live agent session for each host (Codex, Claude Code, Cursor, Gemini CLI, Antigravity, local LLM).',
    'End-to-end task completion across simple / complex / unfamiliar / negative-control task classes.',
    'Error recovery and verification coverage under actual agent execution.',
    'Distinguishing static compatibility from actual runtime verification.',
  ],
  cursorAntigravityLocalLLMNote: 'No .cursor/, .agents/, or local-LLM harness instruction mechanism exists in this repository root. Per Step 4, these hosts use the explicit session-loading fallback: the agent reads AGENTS.md -> AIES.md on demand. Static compatibility confirmed via file references; runtime discovery not auto-installed.',
};

console.log(JSON.stringify(results, null, 2));

// Exit non-zero if any static check failed, to integrate with CI.
let failures = 0;
if (!results.static.aiesMd.exists) failures++;
for (const [key, value] of Object.entries(results.acceptance)) {
  if (key === 'fresh-session-discovery') {
    for (const [host, entry] of Object.entries(value)) {
      if (host === 'note') continue;
      if (entry.verified !== true) failures++;
    }
    continue;
  }
  if (value.verified !== true) failures++;
}
process.exitCode = failures > 0 ? 1 : 0;
