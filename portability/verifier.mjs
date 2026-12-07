import { digest } from '../scripts/registry.mjs';

/**
 * Detect duplicate JSON object keys at any nesting depth, including escaped keys.
 * @param {string} raw
 * @returns {boolean}
 */
export function hasDuplicateJsonKeys(raw) {
  const stack = [];
  const token = /"(?:[^"\\]|\\.)*"|[{}[\]:,]/g;
  for (const match of raw.matchAll(token)) {
    const value = match[0];
    if (value === '{') { stack.push(new Set()); continue; }
    if (value === '[') { stack.push(null); continue; }
    if (value === '}' || value === ']') { stack.pop(); continue; }
    if (!value.startsWith('"') || !/^\s*:/.test(raw.slice(match.index + value.length))) continue;
    const key = JSON.parse(value);
    if (stack.at(-1)?.has(key)) return true;
    stack.at(-1)?.add(key);
  }
  return false;
}

function unwrapCandidate(input) {
  if (typeof input !== 'string') return { style: 'missing', raw: null, bare: false };
  const direct = input.trim().replace(/^\uFEFF/, '');
  if (!direct) return { style: 'missing', raw: null, bare: false };
  const fence = /^(?:Here (?:is|are) (?:the |your )?(?:JSON(?: output)?|answer)\s*:\s*)?```(?:json)?\s*\r?\n([\s\S]+?)\r?\n```$/i.exec(direct);
  if (fence) return { style: 'fenced-json', raw: fence[1].trim(), bare: false };
  return { style: 'bare-json', raw: direct, bare: true };
}

function semanticallyEqual(value, expected) {
  if (typeof value !== 'string' && typeof value !== 'number') return false;
  const clean = String(value).trim().replace(/\s*,\s*/g, ',');
  const target = String(expected).trim();
  if (clean === target) return true;
  if (!/^-?\d+$/.test(target)) return false;
  if (/^-?\d+$/.test(clean)) return BigInt(clean) === BigInt(target);
  const match = /^(-?\d+)\s*([+*−-])\s*(-?\d+)\s*=\s*(-?\d+)$/.exec(clean);
  if (!match) return false;
  const [, left, op, right, asserted] = match;
  const a = BigInt(left), b = BigInt(right), c = BigInt(asserted);
  return (op === '+' ? a + b : op === '*' ? a * b : a - b) === c && c === BigInt(target);
}

/**
 * Verify model output with strict protocol checks, separate diagnostic scoring,
 * duplicate-key rejection, and preserved truncation/finish-reason evidence.
 * @param {string|null|undefined} input
 * @param {Record<string, string|number>} expected
 * @param {{ finishReason?: string|null, outputTokens?: number|null, maxOutputTokens?: number|null }} [meta]
 */
export function verifyOutput(input, expected, meta = {}) {
  const { finishReason = null, outputTokens = null, maxOutputTokens = null } = meta;
  const truncated = finishReason === 'length' || finishReason === 'max_tokens' ||
    (Number.isSafeInteger(outputTokens) && Number.isSafeInteger(maxOutputTokens) && maxOutputTokens > 0 && outputTokens >= maxOutputTokens);
  const evidence = {
    finishReason,
    outputTokens,
    maxOutputTokens,
    truncated,
    retainedText: typeof input === 'string' ? input : null,
    retainedSha256: typeof input === 'string' ? digest(input) : null,
  };

  const { style: baseStyle, raw, bare } = unwrapCandidate(input);
  if (raw === null) {
    return {
      style: 'missing',
      strict: { completed: false, correct: false, checks: {} },
      diagnostic: { readable: false, exactContent: false, correct: false, checks: {} },
      evidence,
    };
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return {
      style: 'unparsed',
      strict: { completed: false, correct: false, checks: {} },
      diagnostic: { readable: false, exactContent: false, correct: false, checks: {} },
      evidence,
    };
  }

  if (hasDuplicateJsonKeys(raw)) {
    return {
      style: 'duplicate-keys',
      strict: { completed: false, correct: false, checks: {} },
      diagnostic: { readable: false, exactContent: false, correct: false, checks: {} },
      evidence,
    };
  }

  if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') {
    return {
      style: 'wrong-shape',
      strict: { completed: false, correct: false, checks: {} },
      diagnostic: { readable: false, exactContent: false, correct: false, checks: {} },
      evidence,
    };
  }

  const requiredKeys = Object.keys(expected);
  const actualKeys = Object.keys(parsed);
  const hasAllRequired = requiredKeys.every((key) => Object.hasOwn(parsed, key));
  if (!hasAllRequired) {
    return {
      style: 'wrong-shape',
      strict: { completed: false, correct: false, checks: {} },
      diagnostic: { readable: false, exactContent: false, correct: false, checks: {} },
      evidence,
    };
  }

  const validTypes = requiredKeys.every((key) => ['string', 'number'].includes(typeof parsed[key]) && parsed[key] !== '');
  if (!validTypes) {
    return {
      style: 'wrong-type',
      strict: { completed: false, correct: false, checks: {} },
      diagnostic: { readable: false, exactContent: false, correct: false, checks: {} },
      evidence,
    };
  }

  const extraFields = actualKeys.length > requiredKeys.length;
  const style = extraFields ? `${baseStyle}-extra-fields` : baseStyle;

  const strictChecks = {};
  const diagChecks = {};
  for (const key of requiredKeys) {
    strictChecks[key] = parsed[key] === expected[key];
    diagChecks[key] = semanticallyEqual(parsed[key], expected[key]);
  }

  const strictCompleted = bare && !extraFields && !truncated && requiredKeys.every((key) => typeof parsed[key] === typeof expected[key]);
  const strictCorrect = strictCompleted && Object.values(strictChecks).every(Boolean);
  const exactContent = requiredKeys.every((key) => parsed[key] === expected[key]);
  const diagCorrect = Object.values(diagChecks).every(Boolean);

  return {
    style,
    strict: { completed: strictCompleted, correct: strictCorrect, checks: strictChecks },
    diagnostic: { readable: true, exactContent, correct: diagCorrect, checks: diagChecks },
    evidence,
  };
}

/**
 * Require correctness floor and non-regression before accepting token-efficiency gains.
 * @param {{ trials: number, strictCorrect: number, totalTokens: number }} baseline
 * @param {{ trials: number, strictCorrect: number, totalTokens: number }} candidate
 * @param {{ minCorrectnessFloor?: number, minTokenSavingsRatio?: number }} [options]
 */
export function evaluateEfficiencyGate(baseline, candidate, options = {}) {
  const { minCorrectnessFloor = 1, minTokenSavingsRatio = 0.3 } = options;
  if (!baseline || !candidate || baseline.trials <= 0 || baseline.trials !== candidate.trials || baseline.totalTokens <= 0 || candidate.totalTokens < 0) {
    return { accepted: false, reason: 'invalid-denominators', baselineCorrect: baseline?.strictCorrect ?? 0, candidateCorrect: candidate?.strictCorrect ?? 0, tokenSavingsRatio: 0 };
  }
  const tokenSavingsRatio = (baseline.totalTokens - candidate.totalTokens) / baseline.totalTokens;
  if (candidate.strictCorrect < minCorrectnessFloor) {
    return { accepted: false, reason: 'below-correctness-floor', baselineCorrect: baseline.strictCorrect, candidateCorrect: candidate.strictCorrect, tokenSavingsRatio };
  }
  if (candidate.strictCorrect < baseline.strictCorrect) {
    return { accepted: false, reason: 'correctness-regression', baselineCorrect: baseline.strictCorrect, candidateCorrect: candidate.strictCorrect, tokenSavingsRatio };
  }
  if (tokenSavingsRatio < minTokenSavingsRatio) {
    return { accepted: false, reason: 'insufficient-token-savings', baselineCorrect: baseline.strictCorrect, candidateCorrect: candidate.strictCorrect, tokenSavingsRatio };
  }
  return { accepted: true, reason: 'passed', baselineCorrect: baseline.strictCorrect, candidateCorrect: candidate.strictCorrect, tokenSavingsRatio };
}
