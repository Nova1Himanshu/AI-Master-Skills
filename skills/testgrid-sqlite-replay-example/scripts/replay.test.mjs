import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';

const events = [
  [22, 1, 'sample', 9],
  [21, 2, 'trigger', 14],
  [20, 4, 'sample', 7],
  [21, 1, 'sample', 8],
];

function store(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE event (
      tick INTEGER NOT NULL,
      seq INTEGER NOT NULL,
      kind TEXT NOT NULL CHECK (kind IN ('sample', 'trigger')),
      reading INTEGER NOT NULL,
      PRIMARY KEY (tick, seq)
    ) STRICT;
  `);
  const insert = db.prepare('INSERT INTO event VALUES (?, ?, ?, ?)');
  return {
    ingest(rows) {
      db.exec('BEGIN');
      try {
        for (const row of rows) insert.run(...row);
        db.exec('COMMIT');
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
    replay() {
      return db.prepare('SELECT * FROM event ORDER BY tick, seq').all()
        .map(({ tick, seq, kind, reading }) => [tick, seq, kind, reading]);
    },
  };
}

function capture(rows) {
  const trigger = rows.findIndex(([, , kind]) => kind === 'trigger');
  assert.ok(trigger >= 0, 'expected a trigger in this fixture');
  const before = Math.min(2, trigger);
  const after = Math.min(1, rows.length - trigger - 1);
  return {
    status: before === 2 && after === 1 ? 'complete' : 'truncated',
    before,
    after,
    window: rows.slice(trigger - before, trigger + after + 1),
  };
}

test('canonical replay yields the same capture for different insertion orders', (t) => {
  const first = store(t);
  const second = store(t);
  first.ingest(events);
  second.ingest([...events].reverse());
  const expected = {
    status: 'complete',
    before: 2,
    after: 1,
    window: [events[2], events[3], events[1], events[0]],
  };
  assert.deepEqual(capture(first.replay()), expected);
  assert.deepEqual(capture(second.replay()), expected);
});

test('duplicate event rejects the full write batch', (t) => {
  const log = store(t);
  log.ingest([events[1]]);
  assert.throws(() => log.ingest([events[0], events[1]]), /UNIQUE constraint failed/);
  assert.deepEqual(log.replay(), [events[1]]);
});

test('a missing post-trigger sample produces a truncated capture', (t) => {
  const log = store(t);
  log.ingest(events.slice(1));
  const { status, before, after } = capture(log.replay());
  assert.deepEqual({ status, before, after }, { status: 'truncated', before: 2, after: 0 });
});
