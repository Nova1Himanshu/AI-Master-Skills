import { readFile } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import { pathToFileURL } from 'node:url';

const planUrl = new URL('./experiment-plan.json', import.meta.url);

const oneOf = (...values) => value => values.includes(value);
const listOf = (maximum, validate) => value =>
  Array.isArray(value) && value.length <= maximum && value.every(validate);
const boolean = value => typeof value === 'boolean';
const opcode = oneOf('write', 'flush', 'replace', 'discard', 'discardBestEffort', 'success', 'failure');
const destination = oneOf('summary', 'analyze', 'preserve');

const validators = {
  'calibration-publish': {publish: listOf(8, opcode), stageError: listOf(8, opcode)},
  'dispatch-reconcile': {
    refreshOn: value => listOf(3, oneOf('focus', 'conflict', 'heartbeat'))(value) &&
      new Set(value).size === value.length,
    projection: oneOf('replace', 'merge'),
    selection: oneOf('preserve-valid', 'always-clear', 'always-preserve'),
    failedRefresh: oneOf('mark-stale', 'reset', 'allow')
  },
  'microscope-focus': {
    pending: oneOf('disable', 'latch', 'open'),
    successOwned: destination,
    successMoved: destination,
    failureOwned: destination,
    failureMoved: destination,
    announce: boolean
  },
  'audio-label': {
    edgeWhitespace: oneOf('trim-space', 'trim-all', 'keep'),
    internalSpaces: oneOf('collapse', 'keep'),
    first: oneOf('letter-or-digit', 'any-allowed'),
    duplicateCase: oneOf('lowercase', 'preserve'),
    mandatoryAlnum: boolean
  }
};

function matches(value, fields) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === Object.keys(fields).length &&
    Object.entries(fields).every(([key, validate]) => Object.hasOwn(value, key) && validate(value[key]));
}

function calibration(policy, fault) {
  let live = 'old';
  let stage = false;
  let flushed = false;
  let flushedAtPublication;
  let status = 'no-response';
  let faultOccurred = false;
  let replacements = 0;
  const violations = new Set();
  function run(list, recovering) {
    for (const action of list) {
      if (!faultOccurred && action === fault) {
        faultOccurred = true;
        return false;
      }
      switch (action) {
        case 'write':
          stage = true;
          flushed = false;
          break;
        case 'flush':
          if (!stage) return false;
          flushed = true;
          break;
        case 'replace':
          if (!stage) return false;
          // Check transition invariants where a reader can observe each publication.
          // A later replacement can change the final state but cannot erase this event.
          if (!flushed) violations.add('unflushed-replacement');
          if (replacements > 0) violations.add('multiple-replacements');
          if (recovering) violations.add('replacement-from-error-handler');
          replacements++;
          live = 'new';
          flushedAtPublication = flushed;
          stage = false;
          break;
        case 'discard':
          if (!stage && (fault === 'cleanup' || fault === 'write')) return false;
          stage = false;
          break;
        case 'discardBestEffort':
          stage = false;
          break;
        case 'success':
        case 'failure':
          status = action;
          return true;
      }
    }
    return true;
  }
  if (!run(policy.publish, false) && !run(policy.stageError, true)) status = 'unhandled-failure';
  return {
    live, stage, status, flushed: flushedAtPublication ?? flushed,
    ...(violations.size > 0 && {violations: [...violations]})
  };
}

function dispatch(policy, {trigger, server, selected}) {
  const previous = ['a', 'b'];
  if (!policy.refreshOn.includes(trigger)) {
    return {lanes: previous, selected, canReserve: true, requests: 0};
  }
  if (!server) {
    const reset = policy.failedRefresh === 'reset';
    return {lanes: reset ? [] : previous, selected: reset ? null : selected,
      canReserve: policy.failedRefresh === 'allow', requests: 1};
  }
  const lanes = policy.projection === 'replace' ? server : [...new Set([...previous, ...server])];
  const keep = policy.selection === 'always-preserve' ||
    policy.selection === 'preserve-valid' && lanes.includes(selected);
  return {lanes, selected: keep ? selected : null, canReserve: true, requests: 1};
}

function microscope(policy, {focus, event}) {
  if (event === 'pending') return {
    focus: policy.pending === 'disable' && focus === 'analyze' ? 'body' : focus,
    duplicateInvocations: policy.pending === 'open' ? 1 : 0,
    announced: false
  };
  const owned = focus === 'analyze' || focus === 'body';
  const choice = policy[event + (owned ? 'Owned' : 'Moved')];
  return {focus: choice === 'preserve' ? focus : choice, duplicateInvocations: 0, announced: policy.announce};
}

function audio(policy, {label, existing}) {
  let display = label;
  if (policy.edgeWhitespace === 'trim-space') display = display.replace(/^ +| +$/g, '');
  if (policy.edgeWhitespace === 'trim-all') display = display.trim();
  if (policy.internalSpaces === 'collapse') display = display.replace(/ +/g, ' ');
  const invalid = !/^[A-Za-z0-9 -]{2,16}$/.test(display) ||
    policy.first === 'letter-or-digit' && !/^[a-z0-9]/i.test(display) ||
    policy.mandatoryAlnum && !/[a-z0-9]/i.test(display);
  if (invalid) return {state: 'invalid', display: null};
  const key = candidate => policy.duplicateCase === 'lowercase' ? candidate.toLowerCase() : candidate;
  if (existing.some(candidate => key(candidate) === key(display))) return {state: 'duplicate', display: null};
  return {state: 'created', display};
}

const simulators = {
  'calibration-publish': calibration,
  'dispatch-reconcile': dispatch,
  'microscope-focus': microscope,
  'audio-label': audio
};

export async function loadPlan() {
  return JSON.parse(await readFile(planUrl, 'utf8'));
}

function violation(raw, metadata, budget) {
  if (typeof raw !== 'string' || raw.trim() === '') return 'missing-response';
  if (Buffer.byteLength(raw, 'utf8') > budget.responseByteLimit) return 'response-too-large';
  if (metadata === undefined) return null;
  if (!metadata || typeof metadata !== 'object' || !Number.isFinite(metadata.elapsedMs) ||
      metadata.elapsedMs < 0 || !Number.isInteger(metadata.toolCalls) || metadata.toolCalls < 0) {
    return 'invalid-metadata';
  }
  if (metadata.toolCalls > budget.toolCallsPerAgent) return 'tool-budget-exceeded';
  if (metadata.elapsedMs > budget.elapsedLimitSeconds * 1000) return 'elapsed-budget-exceeded';
  return null;
}

export function scoreResponse(plan, id, raw, metadata) {
  const task = plan.cases.find(entry => entry.id === id);
  if (!task || !Object.hasOwn(validators, id)) throw new Error('Unknown experiment case.');
  const fail = reason => ({
    caseId: id, score: 0, status: 'invalid', reason, checks: [], recurringMistakes: [],
    budgetObserved: metadata !== undefined
  });
  const exceeded = violation(raw, metadata, plan.budget);
  if (exceeded) return fail(exceeded);
  let policy;
  try {
    policy = JSON.parse(raw);
  } catch {
    return fail('invalid-json');
  }
  if (!matches(policy, validators[id])) return fail('invalid-policy');
  const checks = task.checks.map(({id: checkId, kind, tag, input, expected}) => {
    const observed = simulators[id](policy, input);
    return {id: checkId, kind, ...(tag && {tag}), pass: isDeepStrictEqual(observed, expected), expected, observed};
  });
  const passed = checks.filter(check => check.pass).length;
  return {
    caseId: id, score: Math.round(passed * 100 / checks.length), status: 'scored', checks,
    recurringMistakes: [...new Set(checks.filter(check => !check.pass && check.tag).map(check => check.tag))],
    budgetObserved: metadata !== undefined
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [id, responsePath, metadataPath, extra] = process.argv.slice(2);
  try {
    if (!id || !responsePath || extra) throw new Error('Usage: node score.mjs CASE_ID RAW_RESPONSE_FILE [METADATA_JSON_FILE]');
    const plan = await loadPlan();
    const raw = await readFile(responsePath, 'utf8');
    const metadata = metadataPath === undefined ? undefined : JSON.parse(await readFile(metadataPath, 'utf8'));
    process.stdout.write(JSON.stringify(scoreResponse(plan, id, raw, metadata), null, 2) + '\n');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
