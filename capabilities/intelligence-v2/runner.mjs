import { createHash } from 'node:crypto';
import { lstat, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { Script, createContext } from 'node:vm';

const kinds = ['core', 'regression', 'generalization'];
const defaultBudget = { maxSourceBytes: 16384, timeoutMs: 100 };
const upperBudget = { maxSourceBytes: 65536, timeoutMs: 250, maxToolCalls: 100, maxElapsedMs: 3600000 };
const outputLimit = 65536;
const integer = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;
const id = value => typeof value === 'string' && /^[a-z0-9][a-z0-9._-]{0,79}$/.test(value);
const digest = value => createHash('sha256').update(value).digest('hex');
const dynamicImport = /\bimport(?:\s|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*)*\(/u;

function assertJson(value) {
  JSON.stringify(value, (_, member) => {
    if (member === null || ['boolean', 'string'].includes(typeof member) ||
        (typeof member === 'number' && Number.isFinite(member)) ||
        (typeof member === 'object' && (Array.isArray(member) || Object.getPrototypeOf(member) === Object.prototype))) {
      return member;
    }
    throw new TypeError('Check input and expected output must be JSON data');
  });
}

function taskBudget(task) {
  if (!task || !id(task.id) || !Array.isArray(task.checks) || !integer(task.checks.length, 1, 128)) {
    throw new TypeError('Invalid task descriptor');
  }
  const checkIds = new Set();
  for (const check of task.checks) {
    if (!check || !id(check.id) || checkIds.has(check.id) || !kinds.includes(check.kind) ||
        !Object.hasOwn(check, 'input') || !Object.hasOwn(check, 'expected')) {
      throw new TypeError('Invalid or duplicate task check');
    }
    assertJson(check.input);
    assertJson(check.expected);
    checkIds.add(check.id);
  }
  if (task.budget !== undefined &&
      (!task.budget || typeof task.budget !== 'object' || Array.isArray(task.budget))) {
    throw new TypeError('Invalid task budget');
  }
  for (const [key, value] of Object.entries(task.budget ?? {})) {
    const minimum = key === 'maxToolCalls' ? 0 : 1;
    if (!Object.hasOwn(upperBudget, key) || !integer(value, minimum, upperBudget[key])) {
      throw new TypeError('Invalid task budget field: ' + key);
    }
  }
  return { ...defaultBudget, ...task.budget };
}

function budgetViolation(budget, metadata) {
  if (metadata === undefined) {
    return budget.maxToolCalls !== undefined || budget.maxElapsedMs !== undefined ? 'missing-metadata' : null;
  }
  if (!metadata || !Number.isFinite(metadata.elapsedMs) || metadata.elapsedMs < 0 ||
      !integer(metadata.toolCalls, 0, Number.MAX_SAFE_INTEGER)) return 'invalid-metadata';
  if (budget.maxToolCalls !== undefined && metadata.toolCalls > budget.maxToolCalls) return 'tool-budget-exceeded';
  if (budget.maxElapsedMs !== undefined && metadata.elapsedMs > budget.maxElapsedMs) return 'elapsed-budget-exceeded';
  return null;
}

function summary(checks) {
  const passed = checks.filter(check => check.pass).length;
  const total = checks.length;
  return { passed, total, score: total ? 100 * passed / total : null };
}

// This runner only executes manually source-reviewed programs. Node's VM is
// not a security boundary for untrusted JavaScript. Each check gets a fresh
// context and JSON copied as source. No host objects or APIs are injected.
function runCheck(source, check, timeout) {
  const inputLiteral = JSON.stringify(JSON.stringify(check.input));
  const program = `"use strict";
  ((solve) => {
    const serialize = JSON.stringify.bind(JSON);
    const parse = JSON.parse.bind(JSON);
    const finite = Number.isFinite;
    const getPrototype = Object.getPrototypeOf;
    const objectPrototype = Object.prototype;
    const isArray = Array.isArray;
    const typeError = TypeError;
    const equal = Object.is;
    const ownKeys = Reflect.ownKeys;
    const descriptor = Object.getOwnPropertyDescriptor;
    const hasOwn = Object.hasOwn;
    const isExtensible = Object.isExtensible;

    // Compare the copied JSON data without invoking a getter introduced by the solver.
    function sameInput(actual, before) {
      if (equal(actual, before)) return true;
      if (!actual || !before || typeof actual !== "object" || typeof before !== "object" ||
          getPrototype(actual) !== getPrototype(before) || isExtensible(actual) !== isExtensible(before)) return false;
      const actualKeys = ownKeys(actual);
      const beforeKeys = ownKeys(before);
      if (actualKeys.length !== beforeKeys.length) return false;
      for (let index = 0; index < beforeKeys.length; index++) {
        const key = beforeKeys[index];
        if (actualKeys[index] !== key) return false;
        const current = descriptor(actual, key);
        const original = descriptor(before, key);
        if (!hasOwn(current, "value") || current.enumerable !== original.enumerable ||
            current.writable !== original.writable || current.configurable !== original.configurable ||
            !sameInput(current.value, original.value)) return false;
      }
      return true;
    }

    const input = parse(${inputLiteral});
    const before = parse(${inputLiteral});
    let encoded;
    try {
      if (typeof solve !== "function" || solve.name !== "solve") return "!invalid-output";
      const result = solve(input);
      if (!sameInput(input, before)) return "!input-mutated";
      try {
        encoded = serialize(result, (_, value) => {
          if (value === null || typeof value === "string" || typeof value === "boolean" ||
              (typeof value === "number" && finite(value)) ||
              (typeof value === "object" &&
                (isArray(value) || getPrototype(value) === objectPrototype || getPrototype(value) === null))) {
            return value;
          }
          throw new typeError("solve must return JSON data");
        });
      } catch {
        encoded = "!invalid-output";
      }
    } catch {
      encoded = "!execution-error";
    }
    return sameInput(input, before) ? encoded : "!input-mutated";
  })(
${source}
  )`;
  try {
    const context = createContext(Object.create(null), {
      codeGeneration: { strings: false, wasm: false },
      microtaskMode: 'afterEvaluate'
    });
    const encoded = new Script(program).runInContext(context, { timeout });
    if (encoded === '!execution-error') return { error: 'execution-error' };
    if (encoded === '!input-mutated') return { error: 'input-mutated' };
    if (encoded === '!invalid-output' || typeof encoded !== 'string' || Buffer.byteLength(encoded) > outputLimit) {
      return { error: 'invalid-output' };
    }
    return { observed: JSON.parse(encoded) };
  } catch (error) {
    return { error: error?.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT' ? 'execution-timeout' : 'execution-error' };
  }
}

export function scoreTrial(task, source, { reviewed = false, metadata } = {}) {
  const budget = taskBudget(task);
  const start = performance.now();
  const cpu = process.cpuUsage();
  const responseBytes = typeof source === 'string' ? Buffer.byteLength(source) : 0;
  const expression = typeof source === 'string' ? source.trim().replace(/;$/, '') : '';
  let reason = null;
  if (typeof source !== 'string' || !source.trim()) reason = 'missing-response';
  else if (responseBytes > budget.maxSourceBytes) reason = 'source-budget-exceeded';
  else if (reviewed !== true) reason = 'unreviewed-source';
  else reason = budgetViolation(budget, metadata);

  if (!reason) {
    try {
      if (!/^\s*function\s+solve\s*\(/.test(source)) throw new SyntaxError('Expected function solve(input)');
      if (dynamicImport.test(source)) throw new SyntaxError('Dynamic import is outside the solver contract');
      // Recover syntax failures before running any checks. Source review still
      // covers all host APIs and dynamic code beyond this conservative guard.
      new Script('(\n' + expression + '\n)');
    } catch {
      reason = 'malformed-response';
    }
  }

  const checks = task.checks.map(check => {
    const result = reason ? { error: reason } : runCheck(expression, check, budget.timeoutMs);
    const pass = !Object.hasOwn(result, 'error') && isDeepStrictEqual(result.observed, check.expected);
    return { id: check.id, kind: check.kind, pass, expected: check.expected, ...result };
  });
  const byKind = Object.fromEntries(kinds.map(kind => [kind, summary(checks.filter(check => check.kind === kind))]));
  const elapsedMs = performance.now() - start;
  const usage = process.cpuUsage(cpu);
  return {
    taskId: task.id, status: reason ? 'invalid' : 'scored', ...(reason ? { reason } : {}),
    ...summary(checks), byKind, responseBytes,
    responseSha256: typeof source === 'string' ? digest(source) : null, elapsedMs,
    cpuMicros: { user: usage.user, system: usage.system },
    agent: metadata && typeof metadata === 'object'
      ? { elapsedMs: metadata.elapsedMs ?? null, toolCalls: metadata.toolCalls ?? null }
      : null,
    checks
  };
}

async function optionalFile(filename) {
  try {
    return await readFile(filename, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function readMetadata(filename) {
  const raw = await optionalFile(filename);
  if (raw === null) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function main([taskPath, responsePath, ...flags]) {
  let reviewed = false;
  let metadataPath;
  if (!taskPath || !responsePath || taskPath.startsWith('--') || responsePath.startsWith('--')) {
    throw new Error('Usage: node runner.mjs TASK_JSON RESPONSE_JS [--reviewed] [--metadata METADATA_JSON]');
  }
  for (let index = 0; index < flags.length; index++) {
    if (flags[index] === '--reviewed' && !reviewed) reviewed = true;
    else if (flags[index] === '--metadata' && !metadataPath && flags[index + 1] && !flags[index + 1].startsWith('--')) {
      metadataPath = flags[++index];
    } else throw new Error('Unknown, duplicate, or incomplete option: ' + flags[index]);
  }
  const task = JSON.parse(await readFile(taskPath, 'utf8'));
  // Trial outputs are ordinarily small. Refuse a nonregular response path to
  // avoid waiting on devices or directories in an evaluation workspace.
  try {
    if (!(await lstat(responsePath)).isFile()) throw new Error('Response path must be a regular file');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const source = await optionalFile(responsePath);
  const metadata = metadataPath ? await readMetadata(metadataPath) : undefined;
  process.stdout.write(JSON.stringify(scoreTrial(task, source, { reviewed, metadata }), null, 2) + '\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await main(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(error.message + '\n');
    process.exitCode = 1;
  }
}
