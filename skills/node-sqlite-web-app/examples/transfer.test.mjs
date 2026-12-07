import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

// Transfer check 1: equipment reservation with capacity bounds.
test('atomic BEGIN IMMEDIATE reservation prevents overbooking across requests', () => {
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

// Transfer check 2: clinic intake secondary-verifier PII masking and CSRF token check.
test('secondary verifier gates PII lookup and constant-time CSRF check rejects mismatches', () => {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(`
      CREATE TABLE intake (ref TEXT PRIMARY KEY, patient TEXT NOT NULL, dob TEXT NOT NULL, phone TEXT NOT NULL) STRICT;
      INSERT INTO intake (ref, patient, dob, phone) VALUES ('CLN-101', 'Alex Rivera', '1992-04-10', '555-019-4420');
    `);
    const lookup = (ref, dob) => {
      const row = db.prepare('SELECT ref, patient, dob, phone FROM intake WHERE ref = ?').get(ref);
      if (!row || row.dob !== dob) return null;
      return { ref: row.ref, initials: 'A. R.', phoneMasked: `***-***-${row.phone.slice(-4)}` };
    };
    assert.equal(lookup('CLN-101', '1999-01-01'), null);
    assert.deepEqual(lookup('CLN-101', '1992-04-10'), { ref: 'CLN-101', initials: 'A. R.', phoneMasked: '***-***-4420' });

    const expected = Buffer.from('a1b2c3d4', 'utf8');
    const bad = Buffer.from('a1b2c3d5', 'utf8');
    assert.equal(crypto.timingSafeEqual(expected, bad), false);
    assert.equal(crypto.timingSafeEqual(expected, expected), true);
  } finally {
    db.close();
  }
});
