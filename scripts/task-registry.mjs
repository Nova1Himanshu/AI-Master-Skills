import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { check, exact, id, sha, ref, digest, specification, task, queued, running, blocked, review, verified, released, legacyTask, text } from './task-schema.mjs';
import { availableWriterResources, inspectGit, resolveGitIdentity, verifyGitWriter, writerIdentity } from './task-git.mjs';

const legacyFormats = ['ams-task-state/v1', 'ams-task-state/v2'];
const format = 'ams-task-state/v3';
const version = 3;
const reservation = "WHERE json_extract(body, '$.status') IN ('running', 'blocked', 'ready-for-review') AND json_array_length(body, '$.spec.paths') > 0";
const definition = [
  { type: 'table', name: 'tasks', sql: 'CREATE TABLE tasks (task_id TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL CHECK(json_valid(body)), seal TEXT NOT NULL) STRICT' },
  { type: 'index', name: 'writer_branch', sql: "CREATE UNIQUE INDEX writer_branch ON tasks (lower(json_extract(body, '$.spec.repository')), lower(json_extract(body, '$.spec.branch'))) " + reservation },
  { type: 'index', name: 'writer_worktree', sql: "CREATE UNIQUE INDEX writer_worktree ON tasks (lower(json_extract(body, '$.spec.worktree'))) " + reservation },
];
const applicationId = 0x414d5354;
const reservesWriter = record => record.spec.paths.length > 0 && [running, blocked, review].includes(record.status);

function verifyWriter(record, details = null) {
  const message = 'Unresolved writer reservation: ' + record.spec.id;
  check(record.writer !== null, message + ' (no local identity)');
  try {
    return verifyGitWriter(record.spec, record.writer, details);
  } catch (error) {
    throw new Error(message + ' (' + (error.code ?? error.message) + ')');
  }
}

const leaseMin = 1000;
const leaseMax = 3600000;

function leaseEnd(now, ms) {
  check(Number.isInteger(ms) && ms >= leaseMin && ms <= leaseMax, 'Lease must be 1000–3600000 ms');
  return now + ms;
}

function sameRevision(record, revision) {
  check(Number.isSafeInteger(revision) && record.revision === revision, 'Task revision changed; re-read before retrying');
}

function decode(row) {
  check(row && digest(row.body) === row.seal, 'Task record missing or corrupt');
  const record = task(JSON.parse(row.body));
  check(record.spec.id === row.task_id, 'Task ID does not match record key');
  return record;
}

function graph(records) {
  const entries = new Map(records.map(record => [record.spec.id, { record, children: [], count: record.spec.dependencies.length }]));
  check(entries.size === records.length, 'Duplicate task ID in registry');
  for (const entry of entries.values()) {
    for (const dependency of entry.record.spec.dependencies) {
      const parent = entries.get(dependency);
      check(parent, 'Unknown task dependency');
      check([queued, released].includes(entry.record.status) || parent.record.status === verified, 'Started task has an unverified dependency');
      parent.children.push(entry);
    }
  }
  const ready = [...entries.values()].filter(entry => entry.count === 0);
  for (const entry of ready) {
    for (const child of entry.children) if (--child.count === 0) ready.push(child);
  }
  check(ready.length === entries.size, 'Dependency cycle in task records');
}

export class TaskRegistry {
  constructor(file, { initialize = false, clock = Date.now } = {}) {
    check(initialize || fs.existsSync(file), 'Task registry does not exist; initialize explicitly');
    this.clock = clock;
    this.db = new DatabaseSync(file, { enableDoubleQuotedStringLiterals: false });
    try {
      this.db.exec('PRAGMA busy_timeout=5000; PRAGMA synchronous=FULL; PRAGMA trusted_schema=OFF');
      const readPragma = key => this.db.prepare('PRAGMA ' + key).get()[key];
      if (initialize && readPragma('application_id') === 0) {
        this.transaction(() => {
          if (readPragma('application_id') === applicationId) return;
          const objects = this.db.prepare('SELECT count(*) AS count FROM sqlite_schema').get().count;
          check(objects === 0 && readPragma('application_id') === 0 && readPragma('user_version') === 0, 'Refusing to initialize an unrelated database');
          this.db.exec([
            'PRAGMA application_id=' + applicationId,
            'PRAGMA user_version=' + version,
            ...definition.map(object => object.sql),
          ].join('; '));
        });
      }
      this.readSchemaVersion = this.db.prepare('PRAGMA schema_version');
      this.checkSchema();
      this.getRow = this.db.prepare('SELECT task_id, body, seal FROM tasks WHERE task_id = ?');
      this.getRows = this.db.prepare('SELECT task_id, body, seal FROM tasks ORDER BY task_id COLLATE BINARY');
      this.getWriters = this.db.prepare('SELECT task_id, body, seal FROM tasks INDEXED BY writer_worktree ' + reservation);
      this.insert = this.db.prepare('INSERT INTO tasks (task_id, body, seal) VALUES (?, ?, ?)');
      this.update = this.db.prepare('UPDATE tasks SET body = ?, seal = ? WHERE task_id = ?');
    } catch (error) {
      this.db.close();
      throw error;
    }
  }

  checkSchema() {
    const versionAtRead = this.readSchemaVersion.get().schema_version;
    if (this.schemaVersion === versionAtRead) return;
    check(this.db.prepare('PRAGMA application_id').get().application_id === applicationId
      && this.db.prepare('PRAGMA user_version').get().user_version === version,
    'Unsupported task registry format; schema v3 required');
    const actual = this.db.prepare('SELECT type, name, sql FROM sqlite_schema WHERE sql IS NOT NULL ORDER BY name').all();
    check(actual.length === definition.length && definition.every((expected, i) => {
      const { type, name, sql } = actual[i];
      return type === expected.type && name === expected.name && sql === expected.sql;
    }), 'Task registry schema is damaged or incompatible; expected table and writer reservation indexes');
    this.schemaVersion = versionAtRead;
  }

  close() { this.db.close(); }

  transaction(operation) {
    this.db.exec('BEGIN IMMEDIATE');
    try {
      if (this.readSchemaVersion) this.checkSchema();
      const result = operation();
      this.db.exec('COMMIT');
      return result;
    } catch (error) {
      if (this.db.isTransaction !== false) this.db.exec('ROLLBACK');
      if (error.message.includes('UNIQUE constraint failed: index')) throw new Error('Conflicting writer assignment for this repository branch or worktree');
      throw error;
    }
  }

  save(record, insert = false) {
    const body = JSON.stringify(task(record));
    if (insert) this.insert.run(record.spec.id, body, digest(body));
    else this.update.run(body, digest(body), record.spec.id);
    return record;
  }

  show(taskId) {
    id(taskId, 'task ID');
    const row = this.getRow.get(taskId);
    check(row, 'Unknown task ID');
    return decode(row);
  }

  list() { return this.getRows.all().map(decode); }

  create(spec) {
    specification(spec);
    const { repository, worktree } = inspectGit(spec, null);
    const canonical = { ...spec, repository, worktree };
    return this.transaction(() => {
      check(!this.getRow.get(spec.id), 'Duplicate task ID');
      for (const dep of spec.dependencies) this.show(dep);
      return this.save({
        spec: canonical, revision: 0, status: queued, attempt: 0, lastAgent: null, leaseUntil: null,
        candidate: null, checkpoint: null, approval: null, reviewHistory: [], writer: null,
      }, true);
    });
  }

  change(taskId, revision, change) {
    return this.transaction(() => {
      const record = this.show(taskId);
      sameRevision(record, revision);
      const beforeCommit = change(record, this.clock());
      record.revision++;
      this.save(record);
      beforeCommit?.();
      return record;
    });
  }

  prepareWriterGrant(record, candidate = record.candidate) {
    if (!record.spec.paths.length) {
      inspectGit(record.spec, candidate, null, true);
      return;
    }
    if (!reservesWriter(record)) record.writer = writerIdentity(record.spec);
    verifyWriter(record, { candidate, approval: null });

    const active = this.getWriters.all().map(decode).filter(other => other.spec.id !== record.spec.id);
    const { repository, worktree, branch } = record.spec;
    for (const other of active) {
      const sameWorktree = worktree.toLowerCase() === other.spec.worktree.toLowerCase()
        || record.writer.worktree === other.writer?.worktree;
      const sameRepository = repository.toLowerCase() === other.spec.repository.toLowerCase()
        || record.writer.repository === other.writer?.repository;
      if (sameWorktree || (sameRepository && branch.toLowerCase() === other.spec.branch.toLowerCase())) {
        verifyWriter(other);
        throw new Error('Conflicting writer assignment for this repository branch or worktree');
      }
    }
    // SQLite holds the same write lock through staging and the last filesystem observations.
    return () => {
      for (const other of active) verifyWriter(other);
      verifyWriter(record);
    };
  }

  claim(taskId, input) {
    exact(input, ['revision', 'agent', 'capability', 'leaseMs', 'previousStopped'], 'claim');
    id(input.agent, 'agent');
    check(typeof input.previousStopped === 'boolean', 'Expected explicit previousStopped boolean');
    return this.change(taskId, input.revision, (record, now) => {
      check(record.spec.capability === input.capability, 'Agent capability does not match task');
      const canResume = record.status === running && now >= record.leaseUntil && input.previousStopped;
      check(record.status === queued || record.status === blocked || canResume, 'Assignment is active, finalized, or awaiting confirmation that the previous execution stopped');
      for (const dep of record.spec.dependencies) check(this.show(dep).status === verified, 'Assignment dependency is not verified');
      const beforeCommit = this.prepareWriterGrant(record);
      // Reclaiming a stale writer replaces the old lease in the same transaction.
      record.status = running;
      record.attempt++;
      record.lastAgent = input.agent;
      record.leaseUntil = leaseEnd(now, input.leaseMs);
      return beforeCommit;
    });
  }

  checkpoint(taskId, input) {
    exact(input, ['revision', 'agent', 'attempt', 'status', 'leaseMs', 'candidate', 'checkpoint'], 'checkpoint update');
    check([running, blocked, review].includes(input.status), 'Invalid checkpoint status');
    if (input.candidate !== null) sha(input.candidate);
    const before = this.show(taskId);
    sameRevision(before, input.revision);
    this.assertActive(before, input, this.clock());
    // Saving a blocker must remain possible when the checkout vanished.
    if (input.status !== blocked || input.candidate !== before.candidate) {
      const observed = inspectGit(before.spec, input.candidate, null, true);
      if (input.status === review) check(observed.head === input.candidate && !observed.dirty, 'Review requires a clean checkout at the candidate');
    }
    return this.change(taskId, input.revision, (record, now) => {
      this.assertActive(record, input, now);
      if (reservesWriter(record) && input.status !== blocked) verifyWriter(record);
      record.status = input.status;
      record.leaseUntil = input.status === running ? leaseEnd(now, input.leaseMs) : null;
      record.candidate = input.candidate;
      record.checkpoint = input.checkpoint;
    });
  }

  assertActive(record, input, now) {
    check(record.status === running && record.lastAgent === input.agent && record.attempt === input.attempt
      && now < record.leaseUntil, 'Assignment lease is stale or belongs to a different agent or attempt');
  }

  verify(taskId, input) {
    exact(input, ['revision', 'coordinator', 'candidate'], 'verification');
    const before = this.show(taskId);
    sameRevision(before, input.revision);
    check(before.spec.coordinator === input.coordinator && before.status === review
      && before.candidate === input.candidate, 'Verification requires the coordinator and exact review candidate');
    const observed = inspectGit(before.spec, before.candidate, null, true);
    check(observed.head === before.candidate && !observed.dirty, 'Verification requires a clean checkout at the candidate');
    return this.change(taskId, input.revision, record => {
      if (reservesWriter(record)) verifyWriter(record);
      record.status = verified;
      record.writer = null;
    });
  }

  returnForCorrection(taskId, input) {
    exact(input, ['revision', 'coordinator', 'disposition', 'previousStopped', 'reason', 'nextAction'], 'return for correction');
    check(['retain', 'release'].includes(input.disposition), 'Return disposition must retain or release the reservation');
    check(input.previousStopped === true, 'Returning work requires confirmation that the previous execution stopped');
    text(input.reason, 'return reason');
    text(input.nextAction, 'return next action');
    return this.change(taskId, input.revision, (record, now) => {
      const { status, revision, attempt, lastAgent, candidate, checkpoint, approval } = record;
      const expired = status === running && now >= record.leaseUntil;
      check(record.spec.coordinator === input.coordinator && ([blocked, review, verified].includes(status) || expired),
        'Return requires the coordinator and a review, blocked task, or expired assignment');
      if (status === verified) {
        check(!this.list().some(other => ![queued, released].includes(other.status) && other.spec.dependencies.includes(taskId)),
          'Cannot return a verified task after a dependent started');
      }
      const beforeCommit = status === verified && input.disposition === 'retain' && record.spec.paths.length
        ? this.prepareWriterGrant(record, null) : undefined;
      record.reviewHistory.push({
        status, revision, attempt, lastAgent, candidate, checkpoint, approval,
        disposition: input.disposition, reason: input.reason, nextAction: input.nextAction, recordedAt: now,
      });
      record.status = input.disposition === 'retain' ? blocked : released;
      if (record.status === released) record.writer = null;
      record.leaseUntil = null;
      record.candidate = null;
      record.approval = null;
      record.checkpoint = {
        completed: checkpoint?.completed ?? [], remaining: checkpoint?.remaining ?? [],
        blockers: [input.reason], nextAction: input.nextAction, evidence: [],
      };
      return beforeCommit;
    });
  }

  approve(taskId, input) {
    exact(input, ['revision', 'coordinator', 'owner', 'candidate', 'targetRef', 'targetSha', 'decision'], 'approval');
    const before = this.show(taskId);
    sameRevision(before, input.revision);
    check(before.spec.coordinator === input.coordinator && before.status === verified
      && before.candidate === input.candidate, 'Approval requires the coordinator and exact verified candidate');
    ref(input.targetRef);
    sha(input.targetSha);
    const { owner, candidate, targetRef, targetSha, decision } = input;
    const binding = { owner, candidate, targetRef, targetSha, decision };
    const observed = inspectGit(before.spec, candidate, binding, true);
    check(observed.head === candidate && !observed.dirty, 'Approval requires a clean checkout at the verified candidate');
    return this.change(taskId, input.revision, (record, now) => {
      record.approval = { ...binding, recordedAt: now };
    });
  }

  doctor(taskId) {
    const record = this.show(taskId);
    const stale = record.status === running && this.clock() >= record.leaseUntil;
    try {
      const observed = reservesWriter(record)
        ? verifyWriter(record, { candidate: record.candidate, approval: record.approval })
        : inspectGit(record.spec, record.candidate, record.approval, true);
      if ([review, verified].includes(record.status)) check(observed.head === record.candidate && !observed.dirty,
        'Checkout drifted from the clean review candidate');
      return { id: taskId, stale, ...observed };
    } catch (error) {
      return { id: taskId, stale, error: error.message };
    }
  }

  checkStorage() {
    check(this.db.prepare('PRAGMA integrity_check').all().every(row => row.integrity_check === 'ok'), 'SQLite integrity check failed');
  }

  export() {
    this.checkSchema();
    this.checkStorage();
    const records = this.list();
    graph(records);
    const payload = { format, records };
    return { ...payload, integrity: digest(JSON.stringify(payload)) };
  }

  restore(backup) {
    exact(backup, ['format', 'records', 'integrity'], 'backup');
    const payload = { format: backup.format, records: backup.records };
    check([format, ...legacyFormats].includes(backup.format) && Array.isArray(backup.records)
      && digest(JSON.stringify(payload)) === backup.integrity, 'Backup format or integrity check failed');
    const legacy = legacyFormats.includes(backup.format);
    const records = backup.records.map(record => legacy ? legacyTask(record, backup.format === legacyFormats[0]) : { ...task(record) });
    graph(records);
    return this.transaction(() => {
      this.checkStorage();
      check(!this.db.prepare('SELECT 1 FROM tasks LIMIT 1').get(), 'Restore requires an empty task registry');
      const worktrees = new Set();
      const branches = new Set();
      for (const record of records) {
        const active = reservesWriter(record);
        if (!active && !legacy) continue;
        if (legacy) {
          try {
            const { repository, worktree } = resolveGitIdentity(record.spec);
            record.spec = { ...record.spec, repository, worktree };
          } catch { /* Preserve unresolved paths. */ }
        }
        if (!active) continue;

        let resources;
        if (!legacy) {
          try {
            verifyWriter(record);
            resources = {
              repository: { canonical: record.spec.repository, identity: record.writer.repository },
              worktree: { canonical: record.spec.worktree, identity: record.writer.worktree },
            };
          } catch { /* Preserve the hold and check its observable aliases for conflicts. */ }
        }
        const { repository, worktree } = resources ?? availableWriterResources(record.spec);
        const branch = record.spec.branch.toLowerCase();
        const worktreeKeys = [record.spec.worktree.toLowerCase(), worktree.canonical?.toLowerCase(), worktree.identity, record.writer?.worktree]
          .filter(Boolean);
        const branchKeys = [record.spec.repository.toLowerCase(), repository.canonical?.toLowerCase(), repository.identity, record.writer?.repository]
          .filter(Boolean).map(identity => JSON.stringify([identity, branch]));
        check(!worktreeKeys.some(key => worktrees.has(key)) && !branchKeys.some(key => branches.has(key)),
          'Conflicting writer assignment for this repository branch or worktree');
        for (const key of worktreeKeys) worktrees.add(key);
        for (const key of branchKeys) branches.add(key);
      }
      for (const record of records) this.save(record, true);
      return { restored: records.length };
    });
  }
}
