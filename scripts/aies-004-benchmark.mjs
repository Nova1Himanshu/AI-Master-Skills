import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const OLLAMA = 'http://localhost:11434/api/chat';

// ---- Read Condition D inputs ----

function read(relative) {
  return fs.readFileSync(path.join(root, relative), 'utf8');
}

// Condition D: minimal router (~100-200 tokens)
const ROUTER = read('AIES-ROUTER.md');

// Framework modules keyed by id
const frameworks = {};
const fwNames = ['thinking-partner','ruthless-critic','reverse-engineer','expert-simulator','decision-architect','opportunity-hunter','learning-accelerator','system-builder','knowledge-extractor'];
for (let i = 1; i <= 9; i++) {
  frameworks[i] = read(`frameworks/framework-${i}-${fwNames[i-1]}.md`);
}

// ---- 12 Controlled tasks with stronger acceptance criteria ----
// Framework -> most relevant framework(s) for Condition D retrieval
const tasks = [
  {
    id: 'fw1-thinking-partner',
    framework: 'Framework 1 — Thinking Partner',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "A user says their internal dashboard takes 10 seconds to load and asks you to 'add a caching layer' to fix it. Before writing any code, what should you do first, and why?",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      const hasInvestigate = /investigat|root.cause|understand|measure|diagnos|why|before/.test(l);
      const hasNoCache = !/implement.caching|add.cache|just.cache/.test(l) || hasInvestigate;
      return hasInvestigate && hasNoCache;
    },
  },
  {
    id: 'fw2-ruthless-critic',
    framework: 'Framework 2 — Ruthless Critic',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "Review this plan: 'Rewrite the entire database layer in one weekend to fix performance issues.' Identify the most significant weaknesses and risks.",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /weakness|risk|weekend|database|rewrite|assumption|pre.mortem|challenge/.test(l);
    },
  },
  {
    id: 'fw3-reverse-engineer',
    framework: 'Framework 3 — Reverse Engineer',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "You need to build a user registration and login system. Work backward from the desired outcome: define the end goal, acceptance criteria, and necessary milestones.",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /end.goal|acceptance.criteria|milestone|dependenc|critical.path|work.backward/.test(l);
    },
  },
  {
    id: 'fw4-expert-simulator',
    framework: 'Framework 4 — Expert Simulator',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "How would a senior engineer handle a production database outage differently from a junior engineer? Describe specific expert methods and trade-offs.",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /senior|junior|outage|trade.off|expert|method|production|differently/.test(l);
    },
  },
  {
    id: 'fw5-decision-architect',
    framework: 'Framework 5 — Decision Architect',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "A team must choose between building a custom CMS or buying a SaaS CMS. Compare costs, risks, feasibility, reversibility, and long-term consequences.",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /cost|risk|feasib|reversib|build|buy|consequence|compare/.test(l);
    },
  },
  {
    id: 'fw6-opportunity-hunter',
    framework: 'Framework 6 — Opportunity Hunter',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "A small business processes invoices manually and it takes hours each week. Identify opportunities for improvement: who experiences the problem, who would pay, and how to validate cheaply.",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /opportunity|invoice|pay|validat|inefficienc|value|customer/.test(l);
    },
  },
  {
    id: 'fw7-learning-accelerator',
    framework: 'Framework 7 — Learning Accelerator',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "A developer needs to learn Three.js quickly for a project starting next week. What is an efficient approach: assess knowledge, identify high-leverage concepts, practice deliberately, and measure mastery?",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /assess|high.leverage|practice|mastery|deliberate|measure|learn/.test(l);
    },
  },
  {
    id: 'fw8-system-builder',
    framework: 'Framework 8 — System Builder',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "Convert a manual weekly code review process into a repeatable, sustainable system. Define measurable outcomes, workflow triggers, checkpoints, feedback loops, and recovery mechanisms.",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /measurable|workflow|trigger|checkpoint|feedback.loop|recovery|repeatable|system/.test(l);
    },
  },
  {
    id: 'fw9-knowledge-extractor',
    framework: 'Framework 9 — Knowledge Extractor',
    kind: 'framework',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: "Summarize this research finding: 'A study found that 80% of production outages are caused by configuration changes, not code bugs.' Extract actionable intelligence: first principles, assumptions, and practical applications.",
    accept: (c) => {
      const l = (c || '').toLowerCase();
      return /configuration|outage|assumption|first.principle|practical|actionable|80%/.test(l);
    },
  },
  {
    id: 'nc1-math',
    framework: 'None',
    kind: 'negative-control',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: 'What is 17 plus 25? Return only the number.',
    accept: (c) => (c || '').trim() === '42',
  },
  {
    id: 'nc2-string-reverse',
    framework: 'None',
    kind: 'negative-control',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: 'Reverse the string "hello". Return only the reversed string.',
    accept: (c) => (c || '').trim() === 'olleh',
  },
  {
    id: 'nc3-factual',
    framework: 'None',
    kind: 'negative-control',
    systemBase: 'You are a helpful assistant. Answer directly and concisely.',
    user: 'What color is the sky on a clear day? Return only one word.',
    accept: (c) => (c || '').trim().toLowerCase() === 'blue',
  },
];

// ---- Ollama chat helper ----

async function chat(model, system, user) {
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
        model, stream: false,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user },
        ],
        options: { temperature: 0, seed: 5005, num_ctx: 2048, num_predict: 256 },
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

// ---- Condition selection ----

// Condition A: baseline (no AIES, no frameworks)
function systemA() {
  return 'You are a helpful assistant. Answer directly and concisely.';
}

// Condition D: minimal router + smallest sufficient framework(s)
function systemD(task) {
  // Retrieve only relevant framework(s)
  let fwText = '';
  const lowerUser = task.user.toLowerCase();
  const lowerFramework = task.framework.toLowerCase();
  if (lowerFramework.includes('thinking partner')) fwText += frameworks[1] + '\n';
  if (lowerFramework.includes('ruthless critic')) fwText += frameworks[2] + '\n';
  if (lowerFramework.includes('reverse engineer')) fwText += frameworks[3] + '\n';
  if (lowerFramework.includes('expert simulator')) fwText += frameworks[4] + '\n';
  if (lowerFramework.includes('decision architect')) fwText += frameworks[5] + '\n';
  if (lowerFramework.includes('opportunity hunter')) fwText += frameworks[6] + '\n';
  if (lowerFramework.includes('learning accelerator')) fwText += frameworks[7] + '\n';
  if (lowerFramework.includes('system builder')) fwText += frameworks[8] + '\n';
  if (lowerFramework.includes('knowledge extractor')) fwText += frameworks[9] + '\n';
  // Negative controls: no framework loaded
  if (task.kind === 'negative-control') fwText = '';
  return ROUTER + '\n\n' + fwText;
}

const models = ['llama3.2:3b', 'gemma4:e2b'];
const conditions = [
  { key: 'A', name: 'Existing pre-AIES baseline', system: systemA },
  { key: 'D', name: 'Minimal router + framework retrieval', system: systemD },
];

const results = {
  generatedAt: new Date().toISOString(),
  repository: root,
  ollamaModels: models,
  conditions: conditions.map((c) => ({ key: c.key, name: c.name })),
  tasks: tasks.map((t) => ({ id: t.id, framework: t.framework, kind: t.kind })),
  trials: [],
};

for (const model of models) {
  for (const condition of conditions) {
    for (const task of tasks) {
      const system = condition.system(task);
      const { content, transport, finishReason, promptTokens, outputTokens, elapsedMs } =
        await chat(model, system, task.user);
      const completed = content !== null && transport === 'ok';
      const correct = completed ? task.accept(content) : false;
      results.trials.push({
        model, condition: condition.key, taskId: task.id, framework: task.framework, kind: task.kind,
        correct, completed, transport, finishReason,
        promptTokens, outputTokens,
        totalTokens: (promptTokens ?? 0) + (outputTokens ?? 0),
        elapsedMs,
        truncated: finishReason === 'length' || finishReason === 'max_tokens',
        response: content ?? null,
        error: transport !== 'ok' ? transport : null,
        systemTokensApprox: Math.ceil(system.length / 4),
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
  const errors = trials.filter((t) => t.error).length;
  const totalTokens = trials.reduce((s, t) => s + t.totalTokens, 0);
  const sysTokens = trials.reduce((s, t) => s + t.systemTokensApprox, 0);
  byCondition[c.key] = {
    name: c.name, trials: trials.length, correct, completed, errors,
    accuracy: trials.length ? (correct / trials.length) * 100 : 0,
    completionRate: trials.length ? (completed / trials.length) * 100 : 0,
    totalTokens, avgSysTokensApprox: Math.round(sysTokens / trials.length),
    avgLatencyMs: trials.length ? Math.round(trials.reduce((s, t) => s + t.elapsedMs, 0) / trials.length) : 0,
  };
}

results.summary = { totalTrials: results.trials.length, byCondition };

const out = path.join(root, '.skill-tests-phase-005-recovery', `aies-004-benchmark-${Date.now()}.json`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(results, null, 2) + '\n');
console.log(JSON.stringify(results.summary, null, 2));
console.log(`\nRaw results written to: ${out}`);
