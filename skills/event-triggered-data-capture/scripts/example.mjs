import assert from 'node:assert/strict';

function capture(samples, before, after, crosses) {
  if (![before, after].every((count) => Number.isSafeInteger(count) && count >= 0)) {
    throw new RangeError('invalid window');
  }
  const history = new Array(before);
  let sampleCount = 0;
  let prior;
  let event;
  let eventIndex;
  for (const sample of samples) {
    if (!Number.isSafeInteger(sample.seq) || sample.seq < 0
      || (prior !== undefined && sample.seq <= prior.seq)) {
      throw new Error('sequence must be increasing');
    }
    if (event) {
      event.push(sample);
      if (event.length === eventIndex + after + 1) break;
    } else if (crosses(prior, sample)) {
      event = before === 0 ? [] : history.slice(sampleCount % before).concat(history.slice(0, sampleCount % before)).filter(Boolean);
      eventIndex = event.length;
      event.push(sample);
      if (after === 0) break;
    } else if (before > 0) {
      history[sampleCount % before] = sample;
    }
    prior = sample;
    sampleCount += 1;
  }
  if (!event) return null;
  const gaps = [];
  for (let index = 1; index < event.length; index += 1) {
    const first = event[index - 1].seq + 1;
    const last = event[index].seq - 1;
    if (first <= last) gaps.push({ first, last });
  }
  return {
    samples: event,
    triggerIndex: eventIndex,
    preComplete: eventIndex === before,
    postComplete: event.length === eventIndex + after + 1,
    gaps,
  };
}

const fixture = [0, 1, 2, 3, 5, 6].map((seq) => ({ seq, value: seq === 3 ? 10 : 0 }));
const threshold = (prior, next) => (prior?.value ?? 0) < 10 && next.value >= 10;
const captured = capture(fixture, 2, 2, threshold);
assert.deepEqual(captured.samples.map(({ seq }) => seq), [1, 2, 3, 5, 6]);
assert.equal(captured.triggerIndex, 2);
assert.deepEqual(captured.gaps, [{ first: 4, last: 4 }]);
assert.equal(captured.preComplete && captured.postComplete, true);
assert.equal(capture([{ seq: 0, value: 10 }], 2, 1, threshold).postComplete, false);
assert.equal(capture([], 1, 1, threshold), null);
assert.throws(() => capture([{ seq: 1 }, { seq: 0 }], 1, 1, threshold), /sequence/);
console.log('capture fixtures passed');
