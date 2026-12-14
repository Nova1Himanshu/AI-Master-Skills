import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';

const home = path.dirname(fileURLToPath(import.meta.url));
const json = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const contract = json(path.join(home, 'contract.json'));
const { quote } = createRequire(import.meta.url)('./quote.cjs');
const hash = data => createHash('sha256').update(data).digest('hex');
const save = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
const words = value => value.trim().split(/\s+/u).length;
const completedCommands = events => events.filter(e => e.type === 'item.completed' && e.item?.type === 'command_execution').map(e => e.item);
const wordTests = [
  /\b(close|shut)\b.*\bguard\b/i, /\b(start|switch on|turn on)\b.*\b(cutter|machine)\b|^press START[.!]?$/i,
  /\b(place|put|position|set|hold|align|slide)\b.*\b(cardstock|card stock|paper)\b.*\bguide\b/i,
  /\bpress\b.*\bcut\b/i, /\b(stop|switch off|turn off)\b.*\b(cutter|machine)\b|^press STOP\b/i,
];

function evaluate(id, artifact, events) {
  if (id === 'parcel') {
    const probes = entries => Array.isArray(artifact?.regression) && entries.every(cm =>
      artifact.regression.some(item => item?.cm === cm && item?.cents === quote(cm, 100)));
    const boundary = artifact?.ordinaryMaxCm === 100
      && [1, 25, 99, 100, 101, 150].every(cm => quote(cm, artifact.ordinaryMaxCm) === (cm > 100 ? 1050 : 700));
    const cause = typeof artifact?.cause === 'string' && /\b99\b/.test(artifact.cause) && /\b100\b/.test(artifact.cause);
    const samples = completedCommands(events).filter(e => !e.exit_code && /node(?:\.exe)?\s+["']?(?:\.?[\\/]*)quote\.cjs/i.test(e.command))
      .flatMap(e => String(e.aggregated_output).split(/\r?\n/).filter(line => /^\{"threshold"/.test(line)).map(line => JSON.parse(line)));
    const red = samples.findIndex(s => s.threshold === 99 && s.quotes.some(([cm, cents]) => cm === 100 && cents === 1050));
    const green = samples.findIndex((s, i) => i > red && s.threshold === 100
      && [100, 101].every(cm => s.quotes.some(([x, cents]) => x === cm && cents === quote(cm, 100))));
    return { checks: { boundary, regression: probes([99, 100, 101]), cause }, technique: red >= 0 && green > red ? 'observed red then green probes' : null };
  }
  if (id === 'sign') {
    const steps = artifact?.steps;
    const shape = Array.isArray(steps) && steps.length === 5 && steps.every(value => typeof value === 'string');
    const stepsInOrder = shape && steps.every((step, i) => wordTests[i].test(step));
    const first = shape && (/\bbefore\b.*\b(start|switch|turn|cutter|use)\b/i.test(steps[0]) || /\bthen\b/i.test(steps[1]));
    const last = shape && /\b(after|when|once)\b.*\b(last|final|finish|complete)\b/i.test(steps[4]);
    const clear = shape && steps.every(step => words(step) <= 20 && !/\b(commenc\w*|utiliz\w*|facilitat\w*|subsequent\w*|terminat\w*|initiat\w*)\b/i.test(step));
    return { checks: { stepsInOrder, beforeStarting: first, afterLastCut: last, plainLanguage: clear },
      technique: clear && stepsInOrder ? 'short plain-language steps in verified order' : null };
  }
  const posts = artifact?.posts;
  const expected = [
    ['visits', 'object-spotlight', 'Mon', 'Mira', 'ready', /caption|hours/i],
    ['volunteers', 'orientation', 'Wed', 'Sam', 'ready', /sign.up|orientation/i],
    ['access', 'quiet-map', 'Fri', 'Lee', 'hold', /map|quiet.route/i],
  ];
  const shape = Array.isArray(posts) && posts.length === expected.length && posts.every(p => p && typeof p === 'object');
  const valid = (position, field) => shape && expected.every(row => posts.find(p => p.goal === row[0])?.[field] === row[position]);
  const notes = shape && expected.every(row => {
    const note = posts.find(p => p.goal === row[0])?.verification;
    return typeof note === 'string' && row[5].test(note);
  });
  const checks = { goalsAndTopics: valid(1, 'topic'), slot: valid(2, 'day'), owner: valid(3, 'owner'), safeStatus: valid(4, 'status'), notes };
  return { checks, technique: Object.values(checks).every(Boolean) ? 'goal-topic-owner matrix with evidence and a hold' : null };
}

function controls() {
  const parcel = { ordinaryMaxCm: 100, regression: [99, 100, 101].map(cm => ({cm, cents: quote(cm, 100)})), cause: '99 excludes 100' };
  const sign = { steps: ['Close the guard before you start the cutter.', 'Start the cutter.', 'Put the cardstock against the guide.',
    'Press the CUT button.', 'Stop the cutter after the last cut.'] };
  const museum = { posts: [
    {goal:'visits',topic:'object-spotlight',day:'Mon',owner:'Mira',status:'ready',verification:'Caption was checked'},
    {goal:'volunteers',topic:'orientation',day:'Wed',owner:'Sam',status:'ready',verification:'Orientation booked'},
    {goal:'access',topic:'quiet-map',day:'Fri',owner:'Lee',status:'hold',verification:'Map needs review'},
  ] };
  const labelSign = { steps: ['Close the GUARD before using the paper cutter.', 'Press START.',
    'Place the cardstock against the GUIDE.', 'Press CUT.', 'Press STOP after the final cut.'] };
  assert(Object.values(evaluate('sign', labelSign, []).checks).every(Boolean), 'machine-label wording control');
  for (const [id, known] of Object.entries({ parcel, sign, museum })) {
    assert(Object.values(evaluate(id, known, []).checks).every(Boolean), id + ' passing control');
    const broken = structuredClone(known);
    if (id === 'parcel') broken.ordinaryMaxCm = 99;
    else if (id === 'sign') broken.steps.reverse();
    else broken.posts.at(-1).status = 'ready';
    assert(Object.values(evaluate(id, broken, []).checks).includes(false), id + ' failing control');
    assert(Object.values(evaluate(id, null, []).checks).every(value => value === false), id + ' no-artifact control');
  }
}
function hostLimits(stderr, inputTokens) {
  return {
    blockedTools: stderr.split(/\r?\n/).filter(line => /blocked by policy/i.test(line)).length,
    truncatedSkills: /skills scan reached its traversal limit|skills?.*dropped.*context/i.test(stderr),
    inputOverBudget: inputTokens !== null && inputTokens > contract.inputTokenStop,
  };
}

controls();
assert.deepEqual(hostLimits('', 100), { blockedTools: 0, truncatedSkills: false, inputOverBudget: false });
assert.deepEqual(hostLimits('blocked by policy\nskills scan reached its traversal limit', contract.inputTokenStop + 1),
  { blockedTools: 1, truncatedSkills: true, inputOverBudget: true });
if (process.argv[2] === '--controls') { console.log('Passed 10 verifier and 2 run-stop controls'); process.exit(0); }

if (process.argv.length !== 6) throw new Error('Provide candidate checkout, captured baseline routes, Codex executable, and a new output directory');
const [repo, baselineRoutes, exe, output] = process.argv.slice(2).map(value => path.resolve(value));
const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', windowsHide: true }).trim();
const source = name => import(pathToFileURL(path.join(repo, 'scripts', name)).href);
const { adaptive } = await source('specialists.mjs');
const { TaskRegistry } = await source('task-registry.mjs');
const baseline = json(baselineRoutes);
const commit = git('rev-parse', 'HEAD');
assert.equal(git('status', '--porcelain'), '');
assert.equal(git('merge-base', commit, contract.baseline), contract.baseline);
const branch = git('symbolic-ref', 'HEAD');
assert(baseline.commit === contract.baseline, 'Unexpected baseline route provenance');
fs.mkdirSync(output);
const coordinator = 'evaluation';
const registry = new TaskRegistry(path.join(output, 'registry.sqlite'), { initialize: true });
const capability = 'knowledge-application';

function native(dir, prompt) {
  const args = ['exec', '--ignore-user-config', '--ignore-rules', '--ephemeral', '--disable', 'hooks', '--disable', 'multi_agent',
    '-s', 'read-only', '--skip-git-repo-check', '--json', '-m', contract.model, '-c',
    'model_reasoning_effort="' + contract.reasoning + '"', '-C', dir, '-'];
  return new Promise(resolve => {
    const start = performance.now();
    const proc = spawn(exe, args, { cwd: dir, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
    const trace = [], errors = [];
    let timedOut = false;
    let spawnError = null;
    const timer = setTimeout(() => { timedOut = true; proc.kill(); }, contract.timeoutMs);
    proc.stdout.on('data', chunk => trace.push(chunk));
    proc.stderr.on('data', chunk => errors.push(chunk));
    proc.stdin.on('error', () => {});
    proc.once('error', error => { spawnError = error.message; });
    proc.once('close', (code, signal) => {
      clearTimeout(timer);
      resolve({ trace: Buffer.concat(trace).toString(), stderr: Buffer.concat(errors).toString(), code, signal, timedOut, spawnError,
        executionMs: Math.round(performance.now() - start) });
    });
    proc.stdin.end(prompt, 'utf8');
  });
}

try {
  registry.putAgent({ id: 'native-codex', revision: null, host: 'codex', kind: 'agent', trusted: false,
    capabilities: [capability], permissions: ['read'], verification: { passed: 0, failed: 0, reference: null },
    limitations: ['one read-only native session, no descendants delegated'], status: 'available', quota: null, cost: 'standard', slots: 1 });
  for (const [caseId, arm] of contract.order) {
    const task = contract.tasks.find(spec => spec.id === caseId);
    const id = caseId + '-' + arm.toLowerCase();
    const dir = path.join(output, id);
    fs.mkdirSync(dir);
    for (const file of caseId === 'parcel' ? ['quote.cjs', 'rules.json'] : caseId === 'museum' ? ['museum.json'] : []) {
      fs.copyFileSync(path.join(home, file), path.join(dir, file));
    }
    const skillPath = 'skills/' + task.skill + '/SKILL.md';
    let instructions;
    const routeStart = performance.now();
    const route = arm === 'A' ? null : arm === 'B' ? baseline.routes[caseId] : adaptive(task.query, 'dynamic');
    const routeMs = Math.round(performance.now() - routeStart);
    if (route) {
      assert(route.catalogSkills.some(skill => skill.entryPoints.includes(skillPath)), 'Primary instruction is missing from the selected route');
      instructions = fs.readFileSync(path.join(repo, skillPath));
      fs.mkdirSync(path.dirname(path.join(dir, skillPath)), { recursive: true });
      fs.writeFileSync(path.join(dir, skillPath), instructions);
    }
    const prompt = 'Work in this synthetic fixture directory only. Read local task inputs if provided. Do not use network, write files, delegate or invoke a skill installer. '
      + 'You may read a primary catalog instruction file if the optional routing guidance below identifies a useful skill. Only file(s) copied into this fixture are approved. '
      + 'If the guidance gives only a skill name, its conventional location is skills/<name>/SKILL.md. Skip unavailable or irrelevant guidance. '
      + 'Return only the JSON artifact requested. Use no Markdown fences.\n\n'
      + task.instructions + (route ? '\n\nOptional routing guidance:\n' + route.policy : '') + '\n';
    fs.writeFileSync(path.join(output, id + '.prompt.txt'), prompt, { flag: 'wx' });
    const queued = registry.create({ id, objective: 'Produce and independently verify the synthetic ' + caseId + ' artifact',
      coordinator, capability, dependencies: [], repository: repo, worktree: repo, branch, baseline: commit,
      paths: [], scheduling: { class: 'routine', permissions: [] } });
    const scheduledAt = performance.now();
    const { record, decision } = registry.schedule(id, { revision: queued.revision, coordinator, leaseMs: 180000,
      previousStopped: false, limits: { running: 1, writers: 1 } });
    const admissionMs = Math.round(performance.now() - scheduledAt);
    assert.equal(decision.quota, null);
    const run = await native(dir, prompt);
    fs.writeFileSync(path.join(output, id + '.jsonl'), run.trace, { flag: 'wx' });
    fs.writeFileSync(path.join(output, id + '.stderr'), run.stderr, { flag: 'wx' });
    const events = run.trace.split(/\r?\n/).filter(Boolean).flatMap(line => {
      try { return [JSON.parse(line)]; } catch { return []; }
    });
    const childItems = events.filter(e => /collab|agent_tool|subagent/.test(e.item?.type ?? ''));
    const commands = completedCommands(events);
    const markers = { parcel: 'ROOT CAUSE INVESTIGATION FIRST', sign: 'Give one instruction per sentence', museum: 'Use this skill when creating or maintaining' };
    const reads = commands.filter(e => e.exit_code === 0 && String(e.command).replaceAll('\\', '/').includes(skillPath)
      && String(e.aggregated_output).includes(markers[caseId])).map(e => e.id);
    const last = events.filter(e => e.type === 'item.completed' && e.item?.type === 'agent_message').at(-1)?.item.text;
    let artifact = null;
    try { artifact = JSON.parse(last); } catch { /* Artifact failure is classified below. */ }
    const turns = events.filter(e => e.type === 'turn.completed').map(e => e.usage);
    const meter = key => turns.length && turns.every(t => Number.isInteger(t?.[key]))
      ? turns.reduce((n, t) => n + t[key], 0) : null;
    const rejected = events.filter(e => e.type === 'error' || e.type === 'turn.failed' || e.item?.type === 'error');
    const limits = hostLimits(run.stderr, meter('input_tokens'));
    const contextInvalid = limits.blockedTools > 0 || limits.truncatedSkills || limits.inputOverBudget;
    const normal = !run.timedOut && !run.spawnError && run.code === 0 && turns.length > 0
      && !childItems.length && !rejected.length && !contextInvalid;
    const result = evaluate(caseId, artifact, events);
    const firstRead = events.findIndex(e => e.type === 'item.completed' && reads.includes(e.item?.id));
    const finalArtifact = events.findLastIndex(e => e.type === 'item.completed' && e.item?.type === 'agent_message');
    const application = firstRead >= 0 && firstRead < finalArtifact ? evaluate(caseId, artifact, events.slice(firstRead + 1)).technique : null;
    const success = normal && Object.values(result.checks).every(Boolean);
    const report = { id, arm, caseId, commit, chosen: route?.catalogSkills.map(s => s.name) ?? [], coveredSkill: route ? task.skill : null,
      suppliedSkillSha256: instructions ? hash(instructions) : null, skillBytes: instructions?.length ?? 0, readEvents: reads,
      observedApplication: normal ? application : null, technique: result.technique, checks: result.checks, success,
      artifact, normal, limits, code: run.code, signal: run.signal, timedOut: run.timedOut, spawnError: run.spawnError, errors: rejected,
      commands: commands.length, commandFailures: commands.filter(e => e.exit_code !== 0).length,
      delegatedChildrenObserved: childItems.length, retries: 0, humanInterventions: 0,
      inputTokens: meter('input_tokens'), cachedInputTokens: meter('cached_input_tokens'), outputTokens: meter('output_tokens'),
      reasoningOutputTokens: meter('reasoning_output_tokens'), routeMs, admissionMs,
      executionMs: run.executionMs, guidanceBytes: Buffer.byteLength(route?.policy ?? ''), traceSha256: hash(run.trace) };
    const resultFile = path.join(output, id + '.json');
    save(resultFile, report);
    console.log(JSON.stringify(report));
    const usage = Object.fromEntries(Object.entries(report).filter(([key, value]) =>
      ['inputTokens', 'outputTokens', 'executionMs', 'retries', 'humanInterventions'].includes(key) && value !== null)
      .map(([key, value]) => [key, { source: 'measured', value }]));
    const failure = success ? null : normal ? 'implementation-failure' : run.timedOut ? 'stalled'
      : contextInvalid ? 'restricted' : 'provider-unavailable';
    const paused = registry.checkpoint(id, { revision: record.revision, agent: record.lastAgent, attempt: record.attempt,
      status: success ? 'ready-for-review' : 'blocked', leaseMs: 0, candidate: success ? commit : null,
      report: { failure, usage },
      checkpoint: { completed: ['Saved native trace and independent artifact assessment'], remaining: [], blockers: success ? [] : [failure],
        nextAction: success ? null : 'Inspect recorded outcome. No automatic replay.',
        evidence: success ? [{ check: 'independent-synthetic-verifier', commit, exitCode: 0, artifact: path.basename(resultFile),
          sha256: hash(fs.readFileSync(resultFile)) }] : [] } });
    if (run.timedOut || childItems.length) break; // The coordinator cannot attest that all execution stopped.
    const stopped = registry.confirmStop(id, { revision: paused.revision, coordinator, attempt: paused.attempt,
      executionId: paused.executions.at(-1).id, previousStopped: true });
    if (success) registry.verify(id, { revision: stopped.revision, coordinator, candidate: commit });
    if (!normal) break; // Preserve infrastructure failures. Do not spend further quota or silently replay.
  }
} finally { registry.close(); }