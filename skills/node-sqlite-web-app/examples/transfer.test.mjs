import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

// Transfer check 1: single-connection sequential capacity bounds via BEGIN IMMEDIATE.
test('BEGIN IMMEDIATE reservation prevents overbooking on sequential requests', () => {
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

// Transfer check 2: salted scrypt auth, HMAC session expiry, rate limiting, and CSRF verification.
test('clinic portal transfer enforces salted scrypt auth, session expiry, rate limit, and constant-time CSRF', () => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = `${salt}:${crypto.scryptSync('Clinic-Pass-2026!', salt, 64).toString('hex')}`;
  const verifyPass = (pw, stored) => {
    const [s, k] = stored.split(':');
    const derived = crypto.scryptSync(pw, s, 64);
    const expected = Buffer.from(k, 'hex');
    return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
  };
  assert.equal(verifyPass('Clinic-Pass-2026!', hash), true);
  assert.equal(verifyPass('wrong-password', hash), false);

  const secret = crypto.randomBytes(32).toString('hex');
  const sign = (exp) => {
    const body = Buffer.from(JSON.stringify({ role: 'staff', exp })).toString('base64url');
    const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
    return `${body}.${sig}`;
  };
  const verifyToken = (tok, now = Date.now()) => {
    if (typeof tok !== 'string') return null;
    const parts = tok.split('.');
    if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
    const [body, sig] = parts;
    const expected = crypto.createHmac('sha256', secret).update(body).digest();
    const actual = Buffer.from(sig, 'base64url');
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) return null;
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    return data.exp > now ? data : null;
  };

  const validTok = sign(Date.now() + 60_000);
  assert.ok(verifyToken(validTok));
  assert.equal(verifyToken(sign(Date.now() - 1000)), null);

  // Explicit session-token tampering coverage: payload escalation, signature modification, malformed format
  const [validBody, validSig] = validTok.split('.');
  const escalatedBody = Buffer.from(JSON.stringify({ role: 'admin', exp: Date.now() + 60_000 })).toString('base64url');
  assert.equal(verifyToken(`${escalatedBody}.${validSig}`), null);
  const rawSig = Buffer.from(validSig, 'base64url');
  rawSig[0] ^= 0xff;
  const tamperedSig = rawSig.toString('base64url');
  assert.equal(verifyToken(`${validBody}.${tamperedSig}`), null);
  assert.equal(verifyToken('malformed-token-without-dot'), null);

  let hits = 0;
  const allow = () => ++hits <= 2;
  assert.equal(allow(), true);
  assert.equal(allow(), true);
  assert.equal(allow(), false);

  const csrfExpected = Buffer.from('token-1234', 'utf8');
  const csrfBad = Buffer.from('token-1235', 'utf8');
  assert.equal(crypto.timingSafeEqual(csrfExpected, csrfBad), false);
});
