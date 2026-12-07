import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';

// Transfer check on a different domain: equipment reservation with capacity bounds.
test('atomic BEGIN IMMEDIATE reservation prevents overbooking across concurrent-style requests', () => {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(`
      CREATE TABLE equipment (id INTEGER PRIMARY KEY, name TEXT NOT NULL, stock INTEGER NOT NULL, reserved INTEGER NOT NULL DEFAULT 0 CHECK (reserved <= stock)) STRICT;
      CREATE TABLE bookings (id INTEGER PRIMARY KEY AUTOINCREMENT, item_id INTEGER NOT NULL, requester TEXT NOT NULL) STRICT;
      INSERT INTO equipment (id, name, stock, reserved) VALUES (1, 'Oscilloscope', 1, 0);
    `);

    const reserve = (itemId, requester) => {
      db.exec('BEGIN IMMEDIATE');
      try {
        const res = db.prepare('UPDATE equipment SET reserved = reserved + 1 WHERE id = ? AND reserved < stock').run(itemId);
        if (res.changes !== 1) throw new Error('Out of stock');
        db.prepare('INSERT INTO bookings (item_id, requester) VALUES (?, ?)').run(itemId, requester);
        db.exec('COMMIT');
        return true;
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    };

    assert.equal(reserve(1, 'lab-a@example.org'), true);
    assert.throws(() => reserve(1, 'lab-b@example.org'), /Out of stock/);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM bookings').get().n, 1);
  } finally {
    db.close();
  }
});
