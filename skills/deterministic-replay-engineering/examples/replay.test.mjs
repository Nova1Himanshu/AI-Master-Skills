import assert from 'node:assert/strict';
import { test } from 'node:test';

function replay(events) {
  const sequences = new Set();
  for (const { tick, sequence } of events) {
    if (!Number.isSafeInteger(tick) || tick < 0 || !Number.isSafeInteger(sequence) || sequence < 0 || sequences.has(sequence)) {
      throw new Error('Invalid or duplicate event identity');
    }
    sequences.add(sequence);
  }
  const checkpoints = [];
  let state = 0;
  for (const { tick, sequence, type, value } of events.toSorted((a, b) => a.tick - b.tick || a.sequence - b.sequence)) {
    if (type === 'set') state = value;
    else if (type === 'add') state += value;
    else throw new Error('Unsupported event');
    checkpoints.push({ tick, sequence, state });
  }
  return checkpoints;
}

test('recorded sequence breaks same-tick ties independent of delivery order', () => {
  const set = { tick: 8, sequence: 0, type: 'set', value: 10 };
  const add = { tick: 8, sequence: 1, type: 'add', value: 2 };
  const expected = [{ tick: 8, sequence: 0, state: 10 }, { tick: 8, sequence: 1, state: 12 }];
  assert.deepEqual(replay([add, set]), expected);
  assert.deepEqual(replay([set, add]), expected);
});

test('ambiguous and invalid event identities fail before replay', () => {
  const set = { tick: 8, sequence: 1, type: 'set', value: 10 };
  assert.throws(() => replay([set, set]), /duplicate/);
  assert.throws(() => replay([{ ...set, tick: 1.5 }]), /Invalid/);
});
