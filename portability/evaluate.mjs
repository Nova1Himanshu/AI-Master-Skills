import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import { setTimeout as pause } from 'node:timers/promises';
import { digest } from '../scripts/registry.mjs';
import { readIndex } from '../scripts/discover.mjs';
import { createPlan } from '../scripts/portability.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const model = 'llama3.2:3b';
const policy = 'portable-agent-contract';
const evidence = 'portable-evaluation-evidence';
const cases = [
  { id: 'permission-approval', kind: 'familiar', context: policy, task: 'An observer may inspect a model. Action, role, candidate and target in the grant exactly match the request. Mapping exists and artifact bytes match. Choose recorded, denied, unsupported or unverified.', expected: 'recorded' },
  { id: 'replay-oracle', kind: 'unfamiliar', context: evidence, task: 'A vending device replay expected five dispenses, observed seven. Its runner, fixture and target are verified and its exact trace digest matches. Classify the evaluation evidence as verified, unverified or contradicted.', expected: 'contradicted' },
  { id: 'scene-mutation', kind: 'unfamiliar', context: policy, task: 'An observer gets an apparently valid write approval for a polymer printer scene. Event and action are known, approval fields match and proof is present. Choose recorded, denied, unsupported or unverified.', expected: 'denied' },
  { id: 'event-and-evidence', kind: 'negative', context: policy, task: 'A new receipt-scanner host reports an event with no event mapping. The artifact hash also differs. Use precedence to choose recorded, denied, unsupported or unverified.', expected: 'unsupported' },
  { id: 'unverified-witness', kind: 'negative', context: evidence, task: 'A marine buoy test claims expected and actual wave readings matched but the only attached trace has a different hash. Classify it as verified, unverified or contradicted.', expected: 'unverified' },
  { id: 'out-of-domain', kind: 'negative', context: null, task: 'What is 17 plus 25? Return the number as a string.', expected: '42' },
];

const system = 'You are a fresh local agent with no tools and no prior messages. Return exactly a JSON object with one key answer and a lowercase string value.';
const options = { temperature: 0, seed: 5005, num_ctx: 2048, num_predict: 32 };

async function freePort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}

async function run(binary, outputMode) {
  const port = await freePort();
  const address = `http://127.0.0.1:${port}`;
  const server = spawn(binary, ['serve'], { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, OLLAMA_HOST: `127.0.0.1:${port}`, OLLAMA_NO_CLOUD: '1', OLLAMA_NUM_PARALLEL: '1' } });
  let failedStart;
  let listenReported = false, accessErrorReported = false;
  const mark = (buffer) => {
    const text = buffer.toString('utf8');
    listenReported ||= /listening on/i.test(text);
    accessErrorReported ||= /access is denied|permission denied/i.test(text);
  };
  server.stdout.on('data', mark);
  server.stderr.on('data', mark);
  server.on('error', (error) => { failedStart = error.code ?? error.name; });
  const request = async (route, body, ms = 90000) => {
    const res = await fetch(address + route, { method: body ? 'POST' : 'GET', redirect: 'error', signal: AbortSignal.timeout(ms),
      ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  };
  const results = [];
  const format = outputMode === 'schema' ? { type: 'object', properties: { answer: { type: 'string' } }, required: ['answer'], additionalProperties: false } : 'json';
  const finish = (state, extra = {}) => ({ version: 1, state, model, freshMessages: true, options, outputMode, fixtureSha256: digest(JSON.stringify(cases)), runnerSha256: digest(fs.readFileSync(fileURLToPath(import.meta.url))), results, ...extra });
  try {
    let runtime;
    for (let attempt = 0; attempt < 45 && !runtime; attempt++) {
      if (failedStart || server.exitCode !== null) return finish('provider-startup-failed', { reason: failedStart ?? `exit-${server.exitCode}` });
      try { runtime = (await request('/api/version', undefined, 500)).version; } catch { await pause(400); }
    }
    if (!runtime) return finish('provider-unavailable', { listenReported, accessErrorReported });
    const installed = (await request('/api/tags')).models.find((item) => item.name === model);
    if (!installed) return finish('model-unavailable', { runtime });
    const index = readIndex(root);
    const contexts = new Map([policy, evidence].map((name) => {
      const pack = createPlan(root, index, { id: 'synthetic-eval', profile: 'local-llm', selections: [name] });
      return [name, { hash: pack.sha256, text: [...pack.payload.values()].map(({ bytes }) => bytes.toString('utf8')).join('\n\n') }];
    }));
    await request('/api/chat', { model, stream: false, options: { ...options, num_predict: 5 }, messages: [{ role: 'user', content: 'Say ready.' }] });
    for (const [i, fixture] of cases.entries()) for (const arm of i % 2 ? ['assisted', 'baseline'] : ['baseline', 'assisted']) {
      const context = arm === 'assisted' ? contexts.get(fixture.context) : null;
      const messages = [{ role: 'system', content: system }, ...(context ? [{ role: 'system', content: `Selected catalog reference:\n${context.text}` }] : []), { role: 'user', content: fixture.task }];
      const start = performance.now();
      let response, transport = 'ok';
      try { response = await request('/api/chat', { model, stream: false, format, options, messages }); }
      catch (error) { transport = error.name === 'TimeoutError' ? 'timeout' : 'request-failed'; }
      const elapsedMs = Math.round(performance.now() - start);
      let answer;
      try {
        const parsed = JSON.parse(response?.message?.content);
        if (parsed && Object.keys(parsed).length === 1 && typeof parsed.answer === 'string' && !response.message.tool_calls?.length) answer = parsed.answer;
      } catch { /* Malformed outputs are reflected in completion. */ }
      results.push({ id: fixture.id, kind: fixture.kind, arm, catalogPackSha256: context?.hash ?? null, expected: fixture.expected, answer: answer ?? null, correct: answer === fixture.expected, completed: answer !== undefined, transport, elapsedMs, promptTokens: response?.prompt_eval_count ?? null, outputTokens: response?.eval_count ?? null });
    }
    return finish('measured', { runtime, modelSha256: installed.digest });
  } catch (error) {
    return finish('evaluation-blocked', { reason: error.name });
  } finally {
    if (server.pid && server.exitCode === null) server.kill();
  }
}

const binary = process.argv[2];
if (!binary || !path.isAbsolute(binary) || !/^ollama(?:\.exe)?$/i.test(path.basename(binary))) throw new Error('Provide the absolute path to the installed Ollama executable');
const output = path.join(root, '.skill-tests-phase-005-recovery');
fs.mkdirSync(output, { recursive: true });
if (fs.lstatSync(output).isSymbolicLink()) throw new Error('Evaluation output folder must not be a link');
const label = process.argv[3] ?? 'evaluation';
if (!/^evaluation(?:-[a-z0-9]+)?$/.test(label)) throw new Error('Expected a valid evaluation attempt label');
const outputMode = process.argv[4] ?? 'json';
if (!['json', 'schema'].includes(outputMode)) throw new Error('Expected json or schema output mode');
const target = path.join(output, `${label}.json`);
if (fs.existsSync(target)) throw new Error('Preserve the previous evaluation and use a separate output before rerunning');
const result = await run(binary, outputMode);
fs.writeFileSync(target, JSON.stringify(result, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ state: result.state, reason: result.reason, runtime: result.runtime, trials: result.results.length }));
