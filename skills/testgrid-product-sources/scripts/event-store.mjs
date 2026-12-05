import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(':memory:');
try {
  db.exec(`
    CREATE TABLE capture_event (
      stream TEXT NOT NULL,
      sequence INTEGER NOT NULL CHECK (sequence >= 0),
      tick INTEGER NOT NULL CHECK (tick >= 0),
      payload TEXT NOT NULL,
      PRIMARY KEY (stream, sequence)
    ) STRICT
  `);
  const insert = db.prepare(`
    INSERT INTO capture_event (stream, sequence, tick, payload) VALUES (?, ?, ?, ?)
    ON CONFLICT(stream, sequence) DO NOTHING
  `);
  const find = db.prepare('SELECT tick, payload FROM capture_event WHERE stream = ? AND sequence = ?');
  const ordered = db.prepare('SELECT sequence FROM capture_event WHERE stream = ? ORDER BY sequence');

  function ingest(records) {
    db.exec('BEGIN');
    try {
      for (const { stream, sequence, tick, payload } of records) {
        if (insert.run(stream, sequence, tick, payload).changes === 0) {
          const existing = find.get(stream, sequence);
          if (existing.tick !== tick || existing.payload !== payload) throw new Error('conflicting replay identity');
        }
      }
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }

  const first = { stream: 'sensor-a', sequence: 1, tick: 500, payload: 'nominal' };
  const second = { stream: 'sensor-a', sequence: 2, tick: 500, payload: 'trigger' };
  ingest([second, first]);
  ingest([first, second]);
  assert.deepEqual(ordered.all('sensor-a').map(({ sequence }) => sequence), [1, 2]);
  assert.throws(() => ingest([{ ...first, sequence: 3 }, { ...first, tick: 501 }]), /conflicting replay/);
  assert.deepEqual(ordered.all('sensor-a').map(({ sequence }) => sequence), [1, 2]);
  console.log(`SQLite ${db.prepare('SELECT sqlite_version() AS version').get().version}: replay and rollback fixtures passed`);
} finally {
  db.close();
}
