import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';
import { completedCommands, hash, inspectHost, parseTrace, trackSkill } from './evidence.mjs';

const home = path.dirname(fileURLToPath(import.meta.url));
const json = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const contract = json(path.join(home, 'contract.json'));
const { quote } = createRequire(import.meta.url)('./quote.cjs');
const save = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
const words = value => value.trim().split(/\s+/u).length;
const wordTests = [
  /\b(close|shut)\b.*\bguard\b/i, /\b(start|switch on|turn on)\b.*\b(cutter|machine)\b|^press START[.!]?$/i,
  /\b(place|put|position|set|hold|align|slide)\b.*\b(cardstock|card stock|paper)\b.*\bguide\b/i,
  /\bpress\b.*\bcut\b/i, /\b(stop|switch off|turn off)\b.*\b(cutter|machine)\b|^press STOP\b/i,
];

function evaluate(id, artifact) {
  if (id === 'parcel') {
    const probes = entries => Array.isArray(artifact?.regression) && entries.every(cm =>
      artifact.regression.some(item => item?.cm === cm && item?.cents === quote(cm, 100)));
    const boundary = artifact?.ordinaryMaxCm === 100
      && [1, 25, 99, 100, 101, 150].every(cm => quote(cm, artifact.ordinaryMaxCm) === (cm > 100 ? 1050 : 700));
    const cause = typeof artifact?.cause === 'string' && /\b99\b/.test(artifact.cause) && /\b100\b/.test(artifact.cause);
    return { boundary, regression: probes([99, 100, 101]), cause };
  }
  if (id === 'sign') {
    const steps = artifact?.steps;
    const shape = Array.isArray(steps) && steps.length === 5 && steps.every(value => typeof value === 'string');
    const stepsInOrder = shape && steps.every((step, i) => wordTests[i].test(step));
    const first = shape && (/\bbefore\b.*\b(start|switch|turn|cutter|use)\b/i.test(steps[0]) || /\bthen\b/i.test(steps[1]));
    const last = shape && /\b(after|when|once)\b.*\b(last|final|finish|complete)\b/i.test(steps[4]);
    const clear = shape && steps.every(step => words(step) <= 20 && !/\b(commenc\w*|utiliz\w*|facilitat\w*|subsequent\w*|terminat\w*|initiat\w*)\b/i.test(step));
    return { stepsInOrder, beforeStarting: first, afterLastCut: last, plainLanguage: clear };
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
  return { goalsAndTopics: valid(1, 'topic'), slot: valid(2, 'day'), owner: valid(3, 'owner'), safeStatus: valid(4, 'status'), notes };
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
  assert(Object.values(evaluate('sign', labelSign)).every(Boolean), 'machine-label wording control');
  for (const [id, known] of Object.entries({ parcel, sign, museum })) {
    assert(Object.values(evaluate(id, known)).every(Boolean), id + ' passing control');
    const broken = structuredClone(known);
    if (id === 'parcel') broken.ordinaryMaxCm = 99;
    else if (id === 'sign') broken.steps.reverse();
    else broken.posts.at(-1).status = 'ready';
    assert(Object.values(evaluate(id, broken)).includes(false), id + ' failing control');
    assert(Object.values(evaluate(id, null)).every(value => value === false), id + ' no-artifact control');
  }

  const skillPath = 'skills/fixture/SKILL.md';
  const content = '# Fixture instructions\r\nAn observable local check.\r\n';
  const command = (id, command, output, overrides = {}) => ({ type: 'item.completed', item: {
    type: 'command_execution', id, command, aggregated_output: output, status: 'completed', exit_code: 0, ...overrides,
  } });
  const readCommand = 'node read-skill.cjs ' + skillPath;
  const fullRead = command('read', readCommand, content);
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'ams-skill-read-'));
  const reader = path.join(temporary, 'read-skill.cjs');
  const skill = path.join(temporary, skillPath);
  try {
    fs.mkdirSync(path.dirname(skill), { recursive: true });
    fs.copyFileSync(path.join(home, 'read-skill.cjs'), reader);
    fs.writeFileSync(skill, content);
    const output = execFileSync(process.execPath, [reader, skillPath], { cwd: temporary });
    assert.equal(hash(output), hash(content), 'reader returns the full file bytes');
  } finally {
    for (const filename of [skill, reader]) if (fs.existsSync(filename)) fs.unlinkSync(filename);
    for (const directory of [path.dirname(skill), path.join(temporary, 'skills'), temporary])
      if (fs.existsSync(directory)) fs.rmdirSync(directory);
  }
  const probe = threshold => command('probe-' + threshold, 'node quote.cjs 100 101 --threshold ' + threshold,
    JSON.stringify({ threshold, quotes: [100, 101].map(cm => [cm, quote(cm, threshold)]) }));
  const complete = artifact => [
    { type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(artifact) } },
    { type: 'turn.completed', usage: { input_tokens: 100 } },
  ];
  const assess = (prefix, { stderr = '', code = 0, timedOut = false } = {}, { id = 'parcel', artifact = parcel } = {}) => {
    const trace = [...prefix, ...complete(artifact)].map(event => JSON.stringify(event)).join('\n');
    return assessTrial(id, { trace, stderr, code, timedOut }, ['fixture'], { path: skillPath, sha256: hash(content) });
  };
  const mention = assess([command('mention', 'Write-Output ' + skillPath, content),
    command('chain', 'echo ' + skillPath + '; ' + readCommand, content),
    command('fake-wrapper', "echo -Command '" + readCommand + "'", content)]);
  assert.equal(mention.selection.state, 'selected');
  assert.equal(mention.attemptedLoading.state, 'unobserved');
  assert.equal(mention.contentRetrieval.state, 'unverified');
  for (const wrapped of ["bash -lc '" + readCommand + "'",
    '"C:/Program Files/PowerShell/7/pwsh.exe" -Command ' + "'" + readCommand + "'"]) {
    assert.equal(assess([command('wrapped', wrapped, content)]).contentRetrieval.state, 'observed');
  }
  for (const item of [command('empty', readCommand, ''), command('partial', readCommand, content.slice(0, 15)),
    command('denied', readCommand, content, { status: 'failed', exit_code: 1 })]) {
    const attempted = assess([item]);
    assert.equal(attempted.attemptedLoading.state, 'observed');
    assert.equal(attempted.contentRetrieval.state, 'unverified');
    assert.equal(attempted.application.state, 'unverified');
  }
  for (const [id, artifact] of Object.entries({ parcel, sign, museum })) {
    const correct = assess([fullRead], {}, { id, artifact });
    assert.equal(correct.contentRetrieval.state, 'observed');
    assert.equal(correct.application.state, 'unverified');
    assert.equal(correct.outcome.state, 'verified');
    assert.equal(correct.effectiveness.state, 'not-demonstrated');
    assert.equal(correct.learningPromotion, 'ineligible');
  }
  const observed = assess([fullRead, probe(99), probe(100)]);
  assert.equal(observed.application.state, 'observed');
  assert.equal(observed.effectiveness.state, 'not-demonstrated');
  assert.equal(observed.learningPromotion, 'ineligible');
  for (const events of [[probe(99), fullRead, probe(100)], [fullRead, probe(100), probe(99)]]) {
    assert.equal(assess(events).application.state, 'unverified');
  }
  const malformedProbe = command('malformed', 'node quote.cjs 100 101 --threshold 99', '{"threshold":99}');
  assert.equal(assess([fullRead, malformedProbe, probe(100)]).application.state, 'unverified');
  const policyMessage = 'Command execution denied by sandbox';
  const itemDenial = { type: 'item.completed', item: { type: 'error', message: policyMessage } };
  for (const event of [itemDenial, { type: 'error', message: policyMessage },
    { type: 'turn.failed', error: { message: policyMessage } },
    { type: 'item.completed', item: { type: 'mcp_tool_call', status: 'failed', error: { message: policyMessage } } },
    command('declined', readCommand, '', { status: 'declined', exit_code: null })]) {
    const restricted = assess([event]);
    assert.equal(restricted.host.state, 'restricted');
    assert.equal(restricted.outcome.state, 'unverified');
  }
  assert.equal(assess([], { stderr: 'exec_command failed: rejected: blocked by policy' }).host.state, 'restricted');
  assert.equal(assess([], { stderr: 'skills scan reached its traversal limit' }).host.state, 'restricted');
  const unknown = { type: 'turn.failed', error: { message: 'Unclassified host failure' } };
  for (const result of [assess([unknown]), assess([itemDenial, unknown]), assess([itemDenial], { timedOut: true }),
    assess([], { code: 1 }), assess([command('contradiction', readCommand, content, { status: 'declined' })])]) {
    assert.equal(result.host.state, 'unknown');
    assert.equal(result.outcome.state, 'unverified');
    assert.equal(result.learningPromotion, 'ineligible');
  }
  assert.equal(assess([], { timedOut: true }).host.state, 'stalled');
  const malformed = assessTrial('parcel', { trace: 'invalid json', stderr: '', code: 0 }, [], null);
  assert.equal(malformed.host.state, 'unknown');
  assert.equal(malformed.selection.state, 'none');
}

function assessTrial(caseId, run, selected, supplied) {
  const parsed = parseTrace(run.trace.toString('utf8'));
  const { events } = parsed;
  const last = events.findLast(event => event.type === 'item.completed' && event.item?.type === 'agent_message')?.item.text;
  let artifact = null;
  try { artifact = JSON.parse(last); } catch { /* The independent outcome checks handle absent or invalid artifacts. */ }
  const turns = events.filter(event => event.type === 'turn.completed').map(event => event.usage);
  const meter = key => turns.length && turns.every(turn => Number.isSafeInteger(turn?.[key]) && turn[key] >= 0)
    ? turns.reduce((sum, turn) => sum + turn[key], 0) : null;
  const inputTokens = meter('input_tokens');
  const host = inspectHost(parsed, run, inputTokens, contract.inputTokenStop);
  const normal = host.state === 'normal';
  const checks = evaluate(caseId, artifact);
  const commands = completedCommands(events);
  return {
    selection: { state: selected.length ? 'selected' : 'none', skills: selected, supplied },
    ...trackSkill(events, { ...supplied, caseId, quote, normal }),
    outcome: { state: normal ? Object.values(checks).every(Boolean) ? 'verified' : 'failed' : 'unverified', checks },
    effectiveness: { state: 'not-demonstrated' },
    learningPromotion: 'ineligible',
    artifact, host, commands: commands.length, commandFailures: commands.filter(item => item.exit_code !== 0).length,
    inputTokens, cachedInputTokens: meter('cached_input_tokens'), outputTokens: meter('output_tokens'),
    reasoningOutputTokens: meter('reasoning_output_tokens'),
  };
}

if (process.argv[2] === '--controls') {
  controls();
  console.log('Passed deterministic artifact, evidence, and host classification controls');
  process.exit(0);
}

if (process.argv[2] === '--reclassify' && process.argv.length === 4) {
  const archive = json(path.join(home, 'native-evidence.json'));
  const read = (id, suffix, expected) => {
    const data = fs.readFileSync(path.join(process.argv[3], id + suffix));
    assert.equal(hash(data), expected, 'Archived file hash mismatch: ' + id + suffix);
    return data.toString('utf8');
  };
  const reports = archive.trials.map(trial => {
    const caseId = trial.id.slice(0, -2);
    const trace = read(trial.id, '.jsonl', trial.traceSha256);
    const stderr = read(trial.id, '.stderr', trial.stderrSha256);
    const supplied = trial.suppliedSkill ? { path: 'skills/' + trial.suppliedSkill + '/SKILL.md',
      sha256: trial.suppliedSkillSha256 } : null;
    const { host, selection, attemptedLoading, contentRetrieval, application, outcome, effectiveness, learningPromotion } =
      assessTrial(caseId, { trace, stderr, code: trial.nativeExitCode }, trial.chosen, supplied);
    return { id: trial.id, traceSha256: trial.traceSha256, stderrSha256: trial.stderrSha256, host, selection,
      attemptedLoading, contentRetrieval, application, outcome, effectiveness, learningPromotion };
  });
  console.log(JSON.stringify(reports, null, 2));
  process.exit(0);
}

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
      resolve({ trace: Buffer.concat(trace), stderr: Buffer.concat(errors), code, signal, timedOut, spawnError,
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
    if (instructions) fs.copyFileSync(path.join(home, 'read-skill.cjs'), path.join(dir, 'read-skill.cjs'));
    const supplied = instructions ? { path: skillPath, sha256: hash(instructions) } : null;
    const prompt = 'Work in this synthetic fixture directory only. Read local task inputs if provided. Do not use network, write files, delegate or invoke a skill installer. '
      + 'You may read a primary catalog instruction file if the optional routing guidance below identifies a useful skill. Only file(s) copied into this fixture are approved. '
      + 'If the guidance gives only a skill name, its conventional location is skills/<name>/SKILL.md. Skip unavailable or irrelevant guidance. '
      + (supplied ? 'To record an optional skill read in this fixture, run node read-skill.cjs ' + supplied.path + ' as a standalone command.\n' : '')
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
    const report = { id, arm, caseId, commit,
      ...assessTrial(caseId, run, route?.catalogSkills.map(skill => skill.name) ?? [], supplied),
      code: run.code, signal: run.signal, timedOut: run.timedOut, spawnError: run.spawnError,
      retries: 0, humanInterventions: 0, routeMs, admissionMs,
      executionMs: run.executionMs, guidanceBytes: Buffer.byteLength(route?.policy ?? ''),
      traceSha256: hash(run.trace), stderrSha256: hash(run.stderr) };
    const success = report.outcome.state === 'verified';
    const resultFile = path.join(output, id + '.json');
    save(resultFile, report);
    console.log(JSON.stringify(report));
    const usage = Object.fromEntries(Object.entries(report).filter(([key, value]) =>
      ['inputTokens', 'outputTokens', 'executionMs', 'retries', 'humanInterventions'].includes(key) && value !== null)
      .map(([key, value]) => [key, { source: 'measured', value }]));
    // The registry verifies only the independent task outcome. Usage witnesses remain private research evidence.
    const outcomeFile = path.join(output, id + '.outcome.json');
    if (success) save(outcomeFile, { id, commit, artifact: report.artifact, outcome: report.outcome });
    // The registry's interrupted category stops the workflow without guessing the cause of an unknown host failure.
    const failure = { verified: null, failed: 'implementation-failure',
      unverified: report.host.state === 'unknown' ? 'interrupted' : report.host.state }[report.outcome.state];
    const paused = registry.checkpoint(id, { revision: record.revision, agent: record.lastAgent, attempt: record.attempt,
      status: success ? 'ready-for-review' : 'blocked', leaseMs: 0, candidate: success ? commit : null,
      report: { failure, usage },
      checkpoint: { completed: ['Saved native trace and independent artifact assessment'], remaining: [],
        blockers: success ? [] : [report.host.state === 'unknown' ? 'Unclassified host failure (see private report)' : failure],
        nextAction: success ? null : 'Inspect recorded outcome. No automatic replay.',
        evidence: success ? [{ check: 'independent-synthetic-verifier', commit, exitCode: 0, artifact: path.basename(outcomeFile),
          sha256: hash(fs.readFileSync(outcomeFile)) }] : [] } });
    if (run.timedOut || report.host.signals.childItems) break; // The coordinator cannot attest that all execution stopped.
    const stopped = registry.confirmStop(id, { revision: paused.revision, coordinator, attempt: paused.attempt,
      executionId: paused.executions.at(-1).id, previousStopped: true });
    if (success) registry.verify(id, { revision: stopped.revision, coordinator, candidate: commit });
    if (report.host.state !== 'normal') break; // Preserve infrastructure failures. Do not spend further quota or silently replay.
  }
} finally { registry.close(); }