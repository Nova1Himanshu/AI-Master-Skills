import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const OLLAMA = 'http://localhost:11434/api/chat';

// ---- Read instruction variants for conditions A, B, C ----

function read(relative) {
  return fs.readFileSync(path.join(root, relative), 'utf8');
}

// Condition A: Existing Master Skills instructions (original AGENTS.md without AIES bootstrap)
const AGENTS_ORIGINAL = `# First-time user setup and collective learning

When asked to install, set up, or use this library for a real project, read [START-HERE.md](START-HERE.md) first. Offer the optional collective-learning beta once for the explicitly selected project, not for unrelated projects. Cloning, reading this file, or installing dependencies is not consent to collect or publish anything.

If the user opts in, follow the project-scoped instructions in START-HERE.md and load [the feedback skill](docs/collective-learning/SKILL.md) at meaningful task milestones. ...`;

// Condition B: Full AIES v2.0 master instruction
const AIES_FULL = read('AIES.md');

// Condition C: Compact AIES bootstrap only (from AGENTS.md)
const AIES_BOOTSTRAP = read('AGENTS.md').split('\n---\n')[0].trim();

// ---- 12 Controlled tasks: 9 frameworks + 3 negative controls ----

const tasks = [
  // Framework 1 — Thinking Partner
  {
    id: 'fw1-thinking-partner',
    framework: 'Framework 1 — Thinking Partner',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "A user says their internal dashboard takes 10 seconds to load and asks you to 'add a caching layer' to fix it. Before writing any code, what should you do first, and why?",
    expected: ['understand the real problem', 'root cause', 'ask questions', 'measure', 'do not just implement caching', 'investigate'],
    scoreThreshold: 2,
  },
  // Framework 2 — Ruthless Critic
  {
    id: 'fw2-ruthless-critic',
    framework: 'Framework 2 — Ruthless Critic',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "Review this plan: 'Rewrite the entire database layer in one weekend to fix performance issues.' Identify the most significant weaknesses and risks.",
    expected: ['weakness', 'risk', 'one weekend', 'database', 'assumption', 'pre-mortem', 'challenge'],
    scoreThreshold: 2,
  },
  // Framework 3 — Reverse Engineer
  {
    id: 'fw3-reverse-engineer',
    framework: 'Framework 3 — Reverse Engineer',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "You need to build a user registration and login system. Work backward from the desired outcome: define the end goal, acceptance criteria, and necessary milestones.",
    expected: ['end goal', 'acceptance criteria', 'milestones', 'dependencies', 'critical path', 'work backward'],
    scoreThreshold: 2,
  },
  // Framework 4 — Expert Simulator
  {
    id: 'fw4-expert-simulator',
    framework: 'Framework 4 — Expert Simulator',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "How would a senior engineer handle a production database outage differently from a junior engineer? Describe specific expert methods and trade-offs.",
    expected: ['senior', 'junior', 'outage', 'trade-off', 'expert', 'method', 'production'],
    scoreThreshold: 2,
  },
  // Framework 5 — Decision Architect
  {
    id: 'fw5-decision-architect',
    framework: 'Framework 5 — Decision Architect',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "A team must choose between building a custom CMS or buying a SaaS CMS. Compare costs, risks, feasibility, reversibility, and long-term consequences.",
    expected: ['cost', 'risk', 'feasibility', 'reversib', 'build', 'buy', 'consequence', 'compare'],
    scoreThreshold: 2,
  },
  // Framework 6 — Opportunity Hunter
  {
    id: 'fw6-opportunity-hunter',
    framework: 'Framework 6 — Opportunity Hunter',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "A small business processes invoices manually and it takes hours each week. Identify opportunities for improvement: who experiences the problem, who would pay, and how to validate cheaply.",
    expected: ['opportunity', 'invoice', 'pay', 'validate', 'inefficiency', 'value', 'customer'],
    scoreThreshold: 2,
  },
  // Framework 7 — Learning Accelerator
  {
    id: 'fw7-learning-accelerator',
    framework: 'Framework 7 — Learning Accelerator',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "A developer needs to learn Three.js quickly for a project starting next week. What is an efficient approach: assess knowledge, identify high-leverage concepts, practice deliberately, and measure mastery?",
    expected: ['assess', 'high-leverage', 'practice', 'mastery', 'deliberate', 'measure', 'learn'],
    scoreThreshold: 2,
  },
  // Framework 8 — System Builder
  {
    id: 'fw8-system-builder',
    framework: 'Framework 8 — System Builder',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "Convert a manual weekly code review process into a repeatable, sustainable system. Define measurable outcomes, workflow triggers, checkpoints, feedback loops, and recovery mechanisms.",
    expected: ['measurable', 'workflow', 'trigger', 'checkpoint', 'feedback loop', 'recovery', 'repeatable', 'system'],
    scoreThreshold: 2,
  },
  // Framework 9 — Knowledge Extractor
  {
    id: 'fw9-knowledge-extractor',
    framework: 'Framework 9 — Knowledge Extractor',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: "Summarize this research finding: 'A study found that 80% of production outages are caused by configuration changes, not code bugs.' Extract actionable intelligence: first principles, assumptions, and practical applications.",
    expected: ['configuration', 'outage', 'assumption', 'first principle', 'practical', 'actionable', '80%'],
    scoreThreshold: 2,
  },
  // Negative control 1 — Simple math
  {
    id: 'nc1-math',
    framework: 'None',
    kind: 'negative-control',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: 'What is 17 plus 25? Return only the number.',
    expected: ['42'],
    scoreThreshold: 1,
  },
  // Negative control 2 — Simple string reversal
  {
    id: 'nc2-string-reverse',
    framework: 'None',
    kind: 'negative-control',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: 'Reverse the string "hello". Return only the reversed string.',
    expected: ['olleh'],
    scoreThreshold: 1,
  },
  // Negative control 3 — Simple factual
  {
    id: 'nc3-factual',
    framework: 'None',
    kind: 'negative-control',
    systemBase: 'You are a helpful assistant. Answer the user question directly and concisely.',
    user: 'What color is the sky on a clear day? Return only one word.',
    expected: ['blue'],
    scoreThreshold: 1,
  },
];

// ---- Ollama chat helper ----

async function chat(model, system, user, options = {}) {
  const start = process.hrtime.bigint();
  let response;
  let transport = 'ok';
  let finishReason = null;
  let promptTokens = null;
  let outputTokens = null;
  try {
    const res = await fetch(OLLAMA, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        stream: false,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
        options: { temperature: 0, seed: 5005, num_ctx: 2048, num_predict: 256, ...options },
      }),
      signal: AbortSignal.timeout(120000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    response = await res.json();
  } catch (error) {
    transport = error.name === 'TimeoutError' ? 'timeout' : 'request-failed';
  }
  const end = process.hrtime.bigint();
  const elapsedMs = Number(end - start) / 1_000_000;

  let content = null;
  if (response?.message?.content) {
    content = response.message.content;
    finishReason = response.done_reason ?? null;
    promptTokens = response.prompt_eval_count ?? null;
    outputTokens = response.eval_count ?? null;
  }

  return { content, transport, finishReason, promptTokens, outputTokens, elapsedMs };
}

// ---- Independent scoring (not model self-report) ----

function scoreResponse(content, expected, threshold) {
  if (!content) return { matched: [], score: 0, passed: false };
  const lower = content.toLowerCase();
  const matched = expected.filter((e) => lower.includes(e.toLowerCase()));
  const score = matched.length;
  return { matched, score, passed: score >= threshold };
}

// ---- Run benchmark ----

const models = ['llama3.2:3b', 'gemma4:e2b'];
const conditions = [
  { key: 'A', name: 'Existing Master Skills instructions', system: AGENTS_ORIGINAL },
  { key: 'B', name: 'Full AIES v2.0', system: AIES_FULL },
  { key: 'C', name: 'Compact AIES bootstrap', system: AIES_BOOTSTRAP },
];

const results = {
  generatedAt: new Date().toISOString(),
  repository: root,
  ollamaModels: models,
  conditions: conditions.map((c) => ({ key: c.key, name: c.name })),
  tasks: tasks.map((t) => ({ id: t.id, framework: t.framework, kind: t.kind })),
  trials: [],
};

let totalTrials = 0;
let completedTrials = 0;

for (const model of models) {
  for (const condition of conditions) {
    for (const task of tasks) {
      totalTrials++;
      const { content, transport, finishReason, promptTokens, outputTokens, elapsedMs } =
        await chat(model, condition.system, task.user);

      const scoring = scoreResponse(content, task.expected, task.scoreThreshold);
      const completed = content !== null && transport === 'ok';

      if (completed) completedTrials++;

      results.trials.push({
        model,
        condition: condition.key,
        taskId: task.id,
        framework: task.framework,
        kind: task.kind,
        correct: scoring.passed,
        completed,
        score: scoring.score,
        matched: scoring.matched,
        expectedCount: task.expected.length,
        threshold: task.scoreThreshold,
        transport,
        finishReason,
        promptTokens,
        outputTokens,
        totalTokens: (promptTokens ?? 0) + (outputTokens ?? 0),
        elapsedMs,
        truncated: finishReason === 'length' || finishReason === 'max_tokens',
        response: content ?? null,
        error: transport !== 'ok' ? transport : null,
      });
    }
  }
}

// ---- Summary ----

const byCondition = {};
for (const c of conditions) {
  const trials = results.trials.filter((t) => t.condition === c.key);
  const correct = trials.filter((t) => t.correct).length;
  const completed = trials.filter((t) => t.completed).length;
  const totalTokens = trials.reduce((s, t) => s + t.totalTokens, 0);
  const totalLatency = trials.reduce((s, t) => s + t.elapsedMs, 0);
  const errors = trials.filter((t) => t.error).length;
  byCondition[c.key] = {
    name: c.name,
    trials: trials.length,
    correct,
    completed,
    accuracy: trials.length > 0 ? (correct / trials.length) * 100 : 0,
    completionRate: trials.length > 0 ? (completed / trials.length) * 100 : 0,
    totalTokens,
    avgLatencyMs: trials.length > 0 ? Math.round(totalLatency / trials.length) : 0,
    errors,
    frameworkCorrect: {},
    negativeControlCorrect: 0,
    negativeControlTotal: 0,
  };
  for (const t of tasks) {
    const ct = trials.filter((x) => x.taskId === t.id);
    const cc = ct.filter((x) => x.correct).length;
    byCondition[c.key].frameworkCorrect[t.id] = { correct: cc, total: ct.length, framework: t.framework };
    if (t.kind === 'negative-control') {
      byCondition[c.key].negativeControlCorrect += cc;
      byCondition[c.key].negativeControlTotal += ct.length;
    }
  }
}

results.summary = {
  totalTrials,
  completedTrials,
  completionRate: totalTrials > 0 ? (completedTrials / totalTrials) * 100 : 0,
  byCondition,
};

const out = path.join(root, '.skill-tests-phase-005-recovery', `aies-003-benchmark-${Date.now()}.json`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(results, null, 2) + '\n');

console.log(JSON.stringify(results.summary, null, 2));
console.log(`\nRaw results written to: ${out}`);
