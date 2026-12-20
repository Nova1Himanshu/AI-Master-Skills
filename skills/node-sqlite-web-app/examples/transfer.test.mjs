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

function signSession(secret, { uid, role, ver, epoch = 1, exp }) {
  const body = Buffer.from(JSON.stringify({ uid, role, ver, epoch, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifySession(db, secret, token, { now = 1_000, currentEpoch = 1 } = {}) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  const [body, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(body).digest();
  const actual = Buffer.from(sig, 'base64url');
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) return null;
  const claims = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
  if (!(claims.exp > now) || claims.epoch !== currentEpoch) return null;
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
    assert.equal(verifySession(db, secret, initialToken)?.role, 'viewer');

    // Password change bumps token_version within BEGIN IMMEDIATE.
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
    assert.equal(verifySession(db, secret, initialToken), null);
    assert.equal(verifyPassword('Synth-Pass-1!', db.prepare('SELECT password_hash FROM users WHERE id = 1').get().password_hash), false);
    assert.equal(verifyPassword('Synth-Pass-2!', db.prepare('SELECT password_hash FROM users WHERE id = 1').get().password_hash), true);

    const afterPwToken = mint(1);
    assert.equal(verifySession(db, secret, afterPwToken)?.token_version, 2);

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
    assert.equal(verifySession(db, secret, afterPwToken), null);
    const afterRoleToken = mint(1);
    assert.equal(verifySession(db, secret, afterRoleToken)?.role, 'editor');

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
    assert.equal(verifySession(db, secret, afterRoleToken), null);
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

function validateBackupCandidate(candidatePath, requiredTables = ['users']) {
  let checkDb;
  try {
    checkDb = new DatabaseSync(candidatePath, { readOnly: true });
    const integrity = checkDb.prepare('PRAGMA integrity_check').get();
    const fkErrors = checkDb.prepare('PRAGMA foreign_key_check').all();
    const existing = new Set(
      checkDb.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map((r) => r.name),
    );
    const hasAllTables = requiredTables.every((t) => existing.has(t));
    return integrity.integrity_check === 'ok' && fkErrors.length === 0 && hasAllTables;
  } catch {
    return false;
  } finally {
    checkDb?.close();
  }
}

// Transfer check 5: WAL-safe backup aborts on busy checkpoint and preserves committed rows via VACUUM INTO.
test('WAL-safe backup aborts on busy checkpoint with held reader and preserves rows via VACUUM INTO', (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'sqlite-wal-fixture-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const livePath = path.join(dir, 'live.sqlite');
  const blockedCopy = path.join(dir, 'blocked.sqlite');
  const snapshotBackup = path.join(dir, 'snapshot.sqlite');
  const quiescedBackup = path.join(dir, 'quiesced.sqlite');

  const safeCheckpointAndCopy = (writerDb, srcPath, dstPath) => {
    const cp = writerDb.prepare('PRAGMA wal_checkpoint(TRUNCATE);').get();
    if (!cp || cp.busy !== 0 || cp.checkpointed !== cp.log) {
      throw new Error(`Checkpoint incomplete: busy=${cp?.busy} checkpointed=${cp?.checkpointed} log=${cp?.log}`);
    }
    fs.copyFileSync(srcPath, dstPath);
    return cp;
  };

  const writer = new DatabaseSync(livePath);
  const reader = new DatabaseSync(livePath);
  try {
    writer.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA wal_autocheckpoint = 0;
      CREATE TABLE records (id INTEGER PRIMARY KEY, label TEXT NOT NULL) STRICT;
      INSERT INTO records (id, label) VALUES (1, 'initial');
    `);
    const initCp = writer.prepare('PRAGMA wal_checkpoint(TRUNCATE);').get();
    assert.equal(initCp.busy, 0);

    // Hold a reader snapshot BEFORE committing row 2 so TRUNCATE checkpoint cannot complete.
    reader.exec('BEGIN;');
    assert.equal(reader.prepare('SELECT COUNT(*) AS n FROM records').get().n, 1);

    writer.prepare('INSERT INTO records (id, label) VALUES (?, ?)').run(2, 'committed-under-reader');
    assert.equal(fs.existsSync(`${livePath}-wal`), true);

    // Negative control: busy checkpoint MUST abort without writing an incomplete backup copy.
    assert.throws(
      () => safeCheckpointAndCopy(writer, livePath, blockedCopy),
      /Checkpoint incomplete: busy=1/,
    );
    assert.equal(fs.existsSync(blockedCopy), false);

    // Positive control 1: VACUUM INTO creates a complete, self-contained snapshot even while reader holds old view.
    writer.prepare('VACUUM INTO ?').run(snapshotBackup);
    assert.equal(fs.existsSync(`${snapshotBackup}-wal`), false);
    const snapDb = new DatabaseSync(snapshotBackup, { readOnly: true });
    try {
      assert.equal(snapDb.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
      assert.equal(snapDb.prepare('SELECT COUNT(*) AS n FROM records').get().n, 2);
    } finally {
      snapDb.close();
    }

    // Positive control 2: after releasing the held reader, checkpoint completes and copy preserves both rows.
    reader.exec('COMMIT;');
    const cp = safeCheckpointAndCopy(writer, livePath, quiescedBackup);
    assert.equal(cp.busy, 0);
    assert.equal(cp.checkpointed, cp.log);
    const qDb = new DatabaseSync(quiescedBackup, { readOnly: true });
    try {
      assert.equal(qDb.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
      assert.equal(qDb.prepare('SELECT COUNT(*) AS n FROM records').get().n, 2);
    } finally {
      qDb.close();
    }
  } finally {
    reader.close();
    writer.close();
  }
});

// Transfer check 6: incomplete/corrupt restore rejection, atomic swap, and session resurrection prevention.
test('safe restore rejects corrupt/incomplete backups and prevents session resurrection via secret rotation and epoch bump', (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'sqlite-restore-fixture-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const livePath = path.join(dir, 'live.sqlite');
  const backupPath = path.join(dir, 'backup.sqlite');
  const corruptPath = path.join(dir, 'corrupt.sqlite');
  const incompletePath = path.join(dir, 'incomplete.sqlite');
  const rollbackPath = path.join(dir, 'pre-restore.rollback.sqlite');

  const initSecret = crypto.randomBytes(32).toString('hex');
  let db = new DatabaseSync(livePath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE users (
      id INTEGER PRIMARY KEY,
      role TEXT NOT NULL,
      active INTEGER NOT NULL CHECK (active IN (0, 1)),
      token_version INTEGER NOT NULL DEFAULT 1
    ) STRICT;
    INSERT INTO users (id, role, active, token_version) VALUES (1, 'staff', 1, 1);
    PRAGMA wal_checkpoint(TRUNCATE);
  `);
  const preRestoreToken = signSession(initSecret, { uid: 1, role: 'staff', ver: 1, epoch: 1, exp: 10_000 });
  assert.equal(verifySession(db, initSecret, preRestoreToken, { now: 1_000, currentEpoch: 1 })?.role, 'staff');
  db.close();

  // Take valid checkpointed snapshot BEFORE revoking user 1.
  fs.copyFileSync(livePath, backupPath);

  // Now revoke user 1 on the live DB so preRestoreToken is revoked prior to restore.
  db = new DatabaseSync(livePath);
  db.exec('UPDATE users SET active = 0, token_version = 2 WHERE id = 1;');
  assert.equal(verifySession(db, initSecret, preRestoreToken, { now: 1_000, currentEpoch: 1 }), null);
  db.close();

  // Create corrupt candidate and syntactically valid but incomplete-schema candidate.
  fs.writeFileSync(corruptPath, 'not-a-valid-sqlite-database');
  const incDb = new DatabaseSync(incompletePath);
  incDb.exec('CREATE TABLE unrelated (id INTEGER PRIMARY KEY) STRICT;');
  incDb.close();

  // Negative controls: corrupt and incomplete candidates are rejected before live swap.
  assert.equal(validateBackupCandidate(corruptPath, ['users']), false);
  assert.equal(validateBackupCandidate(incompletePath, ['users']), false);
  // Positive control: valid backup passes integrity, foreign-key, and required-schema checks.
  assert.equal(validateBackupCandidate(backupPath, ['users']), true);

  // Retain pre-restore rollback copy, stage on same filesystem, fsync, clear stale WAL/SHM, and swap atomically.
  fs.copyFileSync(livePath, rollbackPath);
  const stagedSwap = path.join(dir, 'restore.staged.sqlite');
  fs.copyFileSync(backupPath, stagedSwap);
  const fd = fs.openSync(stagedSwap, 'r+');
  fs.fsyncSync(fd);
  fs.closeSync(fd);
  fs.rmSync(`${livePath}-wal`, { force: true });
  fs.rmSync(`${livePath}-shm`, { force: true });
  fs.renameSync(stagedSwap, livePath);

  db = new DatabaseSync(livePath);
  try {
    // Negative control proving why DB-only token_version is insufficient:
    // reusing old secret AND old external epoch resurrects the revoked session from the older snapshot!
    assert.equal(verifySession(db, initSecret, preRestoreToken, { now: 1_000, currentEpoch: 1 })?.role, 'staff');

    // Positive control: rotating signing secret and advancing external epoch blocks resurrection.
    const postRestoreSecret = crypto.randomBytes(32).toString('hex');
    const postRestoreEpoch = 2;
    assert.equal(verifySession(db, postRestoreSecret, preRestoreToken, { now: 1_000, currentEpoch: postRestoreEpoch }), null);
    assert.equal(verifySession(db, initSecret, preRestoreToken, { now: 1_000, currentEpoch: postRestoreEpoch }), null);

    // Fresh post-restore session using rotated secret and bumped epoch succeeds.
    const postRestoreToken = signSession(postRestoreSecret, { uid: 1, role: 'staff', ver: 1, epoch: postRestoreEpoch, exp: 10_000 });
    assert.equal(verifySession(db, postRestoreSecret, postRestoreToken, { now: 1_000, currentEpoch: postRestoreEpoch })?.role, 'staff');
    assert.equal(fs.existsSync(rollbackPath), true);
  } finally {
    db.close();
  }
});

// Transfer check 7: account deletion and recreation must not reuse deleted user's session token.
test('account deletion and recreation with the same email and id invalidates old sessions via immutable account_uid', () => {
  const db = new DatabaseSync(':memory:');
  const secret = crypto.randomBytes(32).toString('hex');
  try {
    db.exec(`
      PRAGMA foreign_keys = ON;
      CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        account_uid TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL UNIQUE,
        role TEXT NOT NULL,
        active INTEGER NOT NULL CHECK (active IN (0, 1)),
        token_version INTEGER NOT NULL DEFAULT 1
      ) STRICT;
    `);

    const signWithAccountUid = (u) => {
      const body = Buffer.from(JSON.stringify({ uid: u.id, accountUid: u.account_uid, role: u.role, ver: u.token_version, exp: 10_000 })).toString('base64url');
      const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
      return `${body}.${sig}`;
    };
    const verifyWithAccountUid = (token, now = 1_000) => {
      const parts = token.split('.');
      if (parts.length !== 2) return null;
      const expected = crypto.createHmac('sha256', secret).update(parts[0]).digest();
      const actual = Buffer.from(parts[1], 'base64url');
      if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) return null;
      const claims = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
      if (!(claims.exp > now)) return null;
      const row = db.prepare('SELECT id, account_uid, role, active, token_version FROM users WHERE id = ?').get(claims.uid);
      if (!row || row.active !== 1 || row.account_uid !== claims.accountUid || row.token_version !== claims.ver || row.role !== claims.role) {
        return null;
      }
      return row;
    };

    const originalUid = crypto.randomUUID();
    db.prepare('INSERT INTO users (id, account_uid, email, role, active, token_version) VALUES (?, ?, ?, ?, ?, ?)')
      .run(1, originalUid, 'recreated@example.invalid', 'admin', 1, 1);
    const oldToken = signWithAccountUid(db.prepare('SELECT * FROM users WHERE id = 1').get());
    assert.equal(verifyWithAccountUid(oldToken)?.account_uid, originalUid);

    // Delete user 1 and recreate a brand-new account reusing id = 1, email, and token_version = 1.
    const newUid = crypto.randomUUID();
    db.exec('BEGIN IMMEDIATE');
    try {
      db.prepare('DELETE FROM users WHERE id = ?').run(1);
      db.prepare('INSERT INTO users (id, account_uid, email, role, active, token_version) VALUES (?, ?, ?, ?, ?, ?)')
        .run(1, newUid, 'recreated@example.invalid', 'viewer', 1, 1);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }

    // Negative control: old deleted user's token MUST fail even when id=1 and token_version=1 match.
    assert.equal(verifyWithAccountUid(oldToken), null);

    // Positive control: freshly minted token for the recreated account succeeds with its new role.
    const newToken = signWithAccountUid(db.prepare('SELECT * FROM users WHERE id = 1').get());
    assert.equal(verifyWithAccountUid(newToken)?.account_uid, newUid);
    assert.equal(verifyWithAccountUid(newToken)?.role, 'viewer');
  } finally {
    db.close();
  }
});

// Transfer check 8: failed account update rolls back cleanly and preserves existing valid sessions.
test('failed password, role, or disable account update rolls back and preserves existing valid session', () => {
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
    const origHash = hashPassword('Keep-Pass-1!');
    db.prepare('INSERT INTO users (id, email, role, active, password_hash, token_version) VALUES (?, ?, ?, ?, ?, ?)')
      .run(1, 'rollback-user@example.invalid', 'staff', 1, origHash, 1);
    const activeToken = signSession(secret, { uid: 1, role: 'staff', ver: 1, exp: 10_000 });
    assert.equal(verifySession(db, secret, activeToken)?.role, 'staff');

    const failedAccountMutation = (sql, params) => {
      db.exec('BEGIN IMMEDIATE');
      try {
        const res = db.prepare(sql).run(...params);
        assert.equal(res.changes, 1);
        throw new Error('Audit write failed');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    };

    assert.throws(() => failedAccountMutation('UPDATE users SET password_hash = ?, token_version = token_version + 1 WHERE id = ?', [hashPassword('New-Pass-2!'), 1]), /Audit write failed/);
    assert.throws(() => failedAccountMutation('UPDATE users SET role = ?, token_version = token_version + 1 WHERE id = ?', ['admin', 1]), /Audit write failed/);
    assert.throws(() => failedAccountMutation('UPDATE users SET active = 0, token_version = token_version + 1 WHERE id = ?', [1]), /Audit write failed/);

    const after = db.prepare('SELECT role, active, password_hash, token_version FROM users WHERE id = 1').get();
    assert.deepEqual({ ...after }, { role: 'staff', active: 1, password_hash: origHash, token_version: 1 });
    assert.equal(verifyPassword('Keep-Pass-1!', after.password_hash), true);
    assert.equal(verifySession(db, secret, activeToken)?.token_version, 1);
  } finally {
    db.close();
  }
});

// Transfer check 9: failed restoration leaves live DB, signing secret, epoch, and valid sessions intact.
test('failed restoration leaves live database, secret, epoch, and existing valid sessions untouched', (t) => {
  const dir = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'sqlite-failed-restore-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const livePath = path.join(dir, 'live.sqlite');
  const corruptPath = path.join(dir, 'corrupt.sqlite');
  const incompletePath = path.join(dir, 'incomplete.sqlite');

  const sessionState = { secret: crypto.randomBytes(32).toString('hex'), epoch: 1 };
  let db = new DatabaseSync(livePath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE users (
      id INTEGER PRIMARY KEY,
      role TEXT NOT NULL,
      active INTEGER NOT NULL CHECK (active IN (0, 1)),
      token_version INTEGER NOT NULL DEFAULT 1
    ) STRICT;
    INSERT INTO users (id, role, active, token_version) VALUES (1, 'staff', 1, 1);
    PRAGMA wal_checkpoint(TRUNCATE);
  `);
  const existingToken = signSession(sessionState.secret, { uid: 1, role: 'staff', ver: 1, epoch: sessionState.epoch, exp: 10_000 });
  db.close();

  fs.writeFileSync(corruptPath, 'corrupt-bytes');
  const incDb = new DatabaseSync(incompletePath);
  incDb.exec('CREATE TABLE other (id INTEGER PRIMARY KEY) STRICT;');
  incDb.close();

  const origSecret = sessionState.secret;
  const origEpoch = sessionState.epoch;
  const attemptRestore = (candidatePath) => {
    if (!validateBackupCandidate(candidatePath, ['users'])) {
      return { restored: false };
    }
    sessionState.secret = crypto.randomBytes(32).toString('hex');
    sessionState.epoch += 1;
    return { restored: true };
  };

  assert.deepEqual(attemptRestore(corruptPath), { restored: false });
  assert.deepEqual(attemptRestore(incompletePath), { restored: false });
  assert.equal(sessionState.secret, origSecret);
  assert.equal(sessionState.epoch, origEpoch);

  db = new DatabaseSync(livePath);
  try {
    assert.equal(verifySession(db, sessionState.secret, existingToken, { now: 1_000, currentEpoch: sessionState.epoch })?.role, 'staff');
  } finally {
    db.close();
  }
});
