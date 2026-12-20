import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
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

// Shared synthetic helpers for session invalidation, rollback, and restore fixtures.
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`;
}

function verifyPassword(password, stored) {
  const [salt, expectedHex] = stored.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

function signSession(secret, { uid, role, ver, exp }) {
  const body = Buffer.from(JSON.stringify({ uid, role, ver, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifySession(db, secret, token, now = 1_000) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  const [body, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(body).digest();
  const actual = Buffer.from(sig, 'base64url');
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) return null;
  const claims = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  if (!(claims.exp > now)) return null;
  const user = db.prepare('SELECT id, role, active, token_version FROM users WHERE id = ?').get(claims.uid);
  if (!user || user.active !== 1 || user.token_version !== claims.ver || user.role !== claims.role) return null;
  return user;
}

// Transfer check 3: server-side session invalidation on password, role, and account changes.
test('session tokens are invalidated atomically on password, authorization, and account status changes', () => {
  const db = new DatabaseSync(':memory:');
  const secret = crypto.randomBytes(32).toString('hex');
  try {
    db.exec(`
      PRAGMA foreign_keys = ON;
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        role TEXT NOT NULL,
        active INTEGER NOT NULL CHECK (active IN (0, 1)),
        password_hash TEXT NOT NULL,
        token_version INTEGER NOT NULL DEFAULT 1
      ) STRICT;
    `);
    db.prepare('INSERT INTO users (id, email, role, active, password_hash, token_version) VALUES (?, ?, ?, ?, ?, ?)')
      .run(1, 'synthetic-user@example.invalid', 'viewer', 1, hashPassword('Synth-Pass-1!'), 1);

    const mint = (uid) => {
      const u = db.prepare('SELECT id, role, token_version FROM users WHERE id = ?').get(uid);
      return signSession(secret, { uid: u.id, role: u.role, ver: u.token_version, exp: 10_000 });
    };

    const initialToken = mint(1);
    assert.equal(verifySession(db, secret, initialToken, 1_000)?.role, 'viewer');

    // Password change bumps token_version inside BEGIN IMMEDIATE.
    db.exec('BEGIN IMMEDIATE');
    try {
      const res = db.prepare('UPDATE users SET password_hash = ?, token_version = token_version + 1 WHERE id = ?')
        .run(hashPassword('Synth-Pass-2!'), 1);
      assert.equal(res.changes, 1);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
    assert.equal(verifySession(db, secret, initialToken, 1_000), null);
    assert.equal(verifyPassword('Synth-Pass-1!', db.prepare('SELECT password_hash FROM users WHERE id = 1').get().password_hash), false);
    assert.equal(verifyPassword('Synth-Pass-2!', db.prepare('SELECT password_hash FROM users WHERE id = 1').get().password_hash), true);

    const afterPwToken = mint(1);
    assert.equal(verifySession(db, secret, afterPwToken, 1_000)?.token_version, 2);

    // Role / authorization change bumps token_version; prior token rejected.
    db.exec('BEGIN IMMEDIATE');
    try {
      const res = db.prepare('UPDATE users SET role = ?, token_version = token_version + 1 WHERE id = ?')
        .run('editor', 1);
      assert.equal(res.changes, 1);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
    assert.equal(verifySession(db, secret, afterPwToken, 1_000), null);
    const afterRoleToken = mint(1);
    assert.equal(verifySession(db, secret, afterRoleToken, 1_000)?.role, 'editor');

    // Account disable sets active = 0 and bumps token_version; even unexpired token rejected.
    db.exec('BEGIN IMMEDIATE');
    try {
      const res = db.prepare('UPDATE users SET active = 0, token_version = token_version + 1 WHERE id = ?').run(1);
      assert.equal(res.changes, 1);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
    assert.equal(verifySession(db, secret, afterRoleToken, 1_000), null);
  } finally {
    db.close();
  }
});

// Transfer check 4: transactional integrity and rollback on mid-transaction failure.
test('BEGIN IMMEDIATE rolls back partial writes on mid-transaction error and commits atomically on success', () => {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(`
      PRAGMA foreign_keys = ON;
      CREATE TABLE accounts (
        id INTEGER PRIMARY KEY,
        balance INTEGER NOT NULL CHECK (balance >= 0),
        token_version INTEGER NOT NULL DEFAULT 1
      ) STRICT;
      CREATE TABLE audit_log (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_id INTEGER NOT NULL REFERENCES accounts(id),
        event TEXT NOT NULL
      ) STRICT;
      INSERT INTO accounts (id, balance, token_version) VALUES (1, 100, 1);
    `);

    const applyUpdateWithAudit = (accountId, delta, event, shouldFailAfterAudit = false) => {
      db.exec('BEGIN IMMEDIATE');
      try {
        const res = db.prepare('UPDATE accounts SET balance = balance + ?, token_version = token_version + 1 WHERE id = ?')
          .run(delta, accountId);
        if (res.changes !== 1) throw new Error('Account not found');
        db.prepare('INSERT INTO audit_log (account_id, event) VALUES (?, ?)').run(accountId, event);
        if (shouldFailAfterAudit) throw new Error('Simulated mid-transaction failure');
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    };

    // Negative control: thrown error after both UPDATE and INSERT leaves zero partial state.
    assert.throws(() => applyUpdateWithAudit(1, -40, 'debit', true), /Simulated mid-transaction failure/);
    assert.deepEqual({ ...db.prepare('SELECT balance, token_version FROM accounts WHERE id = 1').get() }, { balance: 100, token_version: 1 });
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM audit_log').get().n, 0);

    // Negative control: CHECK constraint violation rolls back cleanly.
    assert.throws(() => applyUpdateWithAudit(1, -150, 'overdraw', false));
    assert.deepEqual({ ...db.prepare('SELECT balance, token_version FROM accounts WHERE id = 1').get() }, { balance: 100, token_version: 1 });
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM audit_log').get().n, 0);

    // Positive control: valid transaction commits both tables together.
    applyUpdateWithAudit(1, -25, 'valid-debit', false);
    assert.deepEqual({ ...db.prepare('SELECT balance, token_version FROM accounts WHERE id = 1').get() }, { balance: 75, token_version: 2 });
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM audit_log').get().n, 1);
  } finally {
    db.close();
  }
});

// Transfer check 5: safe backup restoration validates integrity and invalidates pre-restore sessions.
test('safe restore rejects corrupt backups and invalidates pre-restore sessions via secret rotation', (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'sqlite-restore-fixture-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const livePath = path.join(dir, 'live.sqlite');
  const backupPath = path.join(dir, 'backup.sqlite');
  const corruptPath = path.join(dir, 'corrupt.sqlite');

  const initSecret = crypto.randomBytes(32).toString('hex');
  let db = new DatabaseSync(livePath);
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE users (
      id INTEGER PRIMARY KEY,
      role TEXT NOT NULL,
      active INTEGER NOT NULL CHECK (active IN (0, 1)),
      token_version INTEGER NOT NULL DEFAULT 1
    ) STRICT;
    INSERT INTO users (id, role, active, token_version) VALUES (1, 'staff', 1, 1);
  `);
  const preRestoreToken = signSession(initSecret, { uid: 1, role: 'staff', ver: 1, exp: 10_000 });
  assert.equal(verifySession(db, initSecret, preRestoreToken, 1_000)?.role, 'staff');
  db.close();

  // Create valid backup copy and a corrupt staged candidate.
  fs.copyFileSync(livePath, backupPath);
  fs.writeFileSync(corruptPath, 'not-a-valid-sqlite-database');

  const validateBackup = (candidatePath) => {
    let checkDb;
    try {
      checkDb = new DatabaseSync(candidatePath, { readOnly: true });
      const integrity = checkDb.prepare('PRAGMA integrity_check').get();
      const fkErrors = checkDb.prepare('PRAGMA foreign_key_check').all();
      return integrity.integrity_check === 'ok' && fkErrors.length === 0;
    } catch {
      return false;
    } finally {
      checkDb?.close();
    }
  };

  // Negative control: corrupt candidate is rejected before swap.
  assert.equal(validateBackup(corruptPath), false);
  // Positive control: valid backup passes integrity and FK checks.
  assert.equal(validateBackup(backupPath), true);

  // Swap atomically and rotate signing secret on restore.
  const stagedSwap = path.join(dir, 'restore.staged.sqlite');
  fs.copyFileSync(backupPath, stagedSwap);
  fs.rmSync(`${livePath}-wal`, { force: true });
  fs.rmSync(`${livePath}-shm`, { force: true });
  fs.renameSync(stagedSwap, livePath);
  const postRestoreSecret = crypto.randomBytes(32).toString('hex');

  db = new DatabaseSync(livePath);
  try {
    // Negative control: pre-restore token cannot replay after restore secret rotation.
    assert.equal(verifySession(db, postRestoreSecret, preRestoreToken, 1_000), null);
    // Positive control: freshly authenticated post-restore token succeeds.
    const postRestoreToken = signSession(postRestoreSecret, { uid: 1, role: 'staff', ver: 1, exp: 10_000 });
    assert.equal(verifySession(db, postRestoreSecret, postRestoreToken, 1_000)?.role, 'staff');
  } finally {
    db.close();
  }
});
