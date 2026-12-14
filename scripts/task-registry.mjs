import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { check, exact, id, sha, ref, digest, specification, task, queued, running, blocked, review, verified, released, legacyTask, text } from './task-schema.mjs';
import { availableWriterResources, inspectGit, resolveGitIdentity, verifyGitWriter, writerIdentity } from './task-git.mjs';

import {
  agentLimit, attemptLimit, defaultLimits, failureReasons, markBeginContention, selectAgent, updateUsage,
  validateAgent, validateLimits, validateUsage,
} from './task-scheduling.mjs';

const legacyFormats = ['ams-task-state/v1', 'ams-task-state/v2', 'ams-task-state/v3', 'ams-task-state/v4'];
const format = 'ams-task-state/v5';
const version = 5;
const validators = { check, exact, id, text };
const charged = "WHERE (json_extract(body, '$.executions[#-1].state') = 'unresolved' OR (json_extract(body, '$.spec.scheduling') IS NULL AND json_extract(body, '$.status') = 'running'))";
const reservation = "WHERE json_extract(body, '$.status') IN ('running', 'blocked', 'ready-for-review') AND json_array_length(body, '$.spec.paths') > 0";
const definition = [
  { type: 'table', name: 'agents', sql: 'CREATE TABLE agents (agent_id TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL CHECK(json_valid(body)), seal TEXT NOT NULL) STRICT' },
  { type: 'index', name: 'charged_tasks', sql: 'CREATE INDEX charged_tasks ON tasks(task_id) ' + charged },
  { type: 'table', name: 'tasks', sql: 'CREATE TABLE tasks (task_id TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL CHECK(json_valid(body)), seal TEXT NOT NULL) STRICT' },
  { type: 'index', name: 'writer_branch', sql: "CREATE UNIQUE INDEX writer_branch ON tasks (lower(json_extract(body, '$.spec.repository')), lower(json_extract(body, '$.spec.branch'))) " + reservation },
  { type: 'index', name: 'writer_worktree', sql: "CREATE UNIQUE INDEX writer_worktree ON tasks (lower(json_extract(body, '$.spec.worktree'))) " + reservation },
];
const applicationId = 0x414d5354;
const reservesWriter = record => record.spec.paths.length > 0 && [running, blocked, review].includes(record.status);

function requireStoppedAttempt(record) {
  check(!record.spec.scheduling || record.attempt === 0 || record.executions.at(-1).state === 'stopped',
    'Coordinator must confirm that the previous execution stopped before this operation');
}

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

function decodeAgent(row) {
  check(row && digest(row.body) === row.seal, 'Agent record missing or corrupt');
  const agent = JSON.parse(row.body);
  validateAgent(agent, validators);
  check(agent.id === row.agent_id, 'Agent ID does not match record key');
  return agent;
}

function agentGraph(records, agents) {
  const ids = new Set(agents.map(agent => agent.id));
  check(ids.size === agents.length && ids.size <= agentLimit, 'Duplicate agent ID or agent inventory limit exceeded');
  for (const record of records) {
    for (const execution of record.executions ?? []) {
      check(ids.has(execution.agent), 'Task execution refers to an unknown agent');
    }
  }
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
            ...definition.filter(object => object.type === 'table').map(object => object.sql),
            ...definition.filter(object => object.type === 'index').map(object => object.sql),
          ].join('; '));
        });
      }
      this.readSchemaVersion = this.db.prepare('PRAGMA schema_version');
      this.checkSchema();
      this.getRow = this.db.prepare('SELECT task_id, body, seal FROM tasks WHERE task_id = ?');
      this.getRows = this.db.prepare('SELECT task_id, body, seal FROM tasks ORDER BY task_id COLLATE BINARY');
      this.getCharged = this.db.prepare('SELECT task_id, body, seal FROM tasks INDEXED BY charged_tasks ' + charged + ' LIMIT ?');
      this.getUnprovenWriter = this.db.prepare('SELECT task_id, body, seal FROM tasks INDEXED BY charged_tasks ' + charged
        + " AND json_extract(body, '$.status') = 'verified' AND json_array_length(body, '$.spec.paths') > 0 LIMIT 1");
      this.admissionWriters = this.db.prepare('SELECT task_id FROM tasks INDEXED BY writer_worktree ' + reservation + ' AND task_id != ? LIMIT ?');
      this.getAgents = this.db.prepare('SELECT agent_id, body, seal FROM agents ORDER BY agent_id COLLATE BINARY');
      this.getAgent = this.db.prepare('SELECT agent_id, body, seal FROM agents WHERE agent_id = ?');
      this.writeAgent = this.db.prepare('INSERT INTO agents (agent_id, body, seal) VALUES (?, ?, ?) ON CONFLICT (agent_id) DO UPDATE SET body = excluded.body, seal = excluded.seal');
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
    'Unsupported task registry format; schema v5 required (export with the previous tool and restore into a new database)');
    const actual = this.db.prepare('SELECT type, name, sql FROM sqlite_schema WHERE sql IS NOT NULL ORDER BY name').all();
    check(actual.length === definition.length && definition.every((expected, i) => {
      const { type, name, sql } = actual[i];
      return type === expected.type && name === expected.name && sql === expected.sql;
    }), 'Task registry schema is damaged or incompatible; expected tasks, agents and registry indexes');
    this.schemaVersion = versionAtRead;
  }

  close() { this.db.close(); }

  transaction(operation, { write = true } = {}) {
    try {
      this.db.exec(write ? 'BEGIN IMMEDIATE' : 'BEGIN');
    } catch (error) {
      if (write) markBeginContention(error);
      throw error;
    }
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

  agents() { return this.getAgents.all().map(decodeAgent); }

  #saveAgent(agent) {
    validateAgent(agent, validators);
    const body = JSON.stringify(agent);
    this.writeAgent.run(agent.id, body, digest(body));
    return agent;
  }

  putAgent(input) {
    const { revision, ...profile } = input ?? {};
    validateAgent({ ...profile, revision: 0 }, validators);
    return this.transaction(() => {
      const row = this.getAgent.get(profile.id);
      if (row) check(decodeAgent(row).revision === revision, 'Agent revision changed; read the agent inventory');
      else {
        check(revision === null, 'New agent requires a null revision');
        check(this.db.prepare('SELECT count(*) AS count FROM agents').get().count < agentLimit, 'Agent inventory limit reached');
      }
      return this.#saveAgent({ ...profile, revision: row ? revision + 1 : 0 });
    });
  }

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
        ...(spec.scheduling && { executions: [] }),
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
    // A v4 verified writer may have released its binding before execution actually stopped.
    const unproven = this.getUnprovenWriter.get();
    if (unproven) throw new Error('Unresolved migrated writer execution: ' + decode(unproven).spec.id);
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

  #checkClaim(record, input, now) {
    check(typeof input.previousStopped === 'boolean', 'Expected explicit previousStopped boolean');
    const canResume = record.status === running && now >= record.leaseUntil && input.previousStopped;
    check(record.status === queued || record.status === blocked || canResume, 'Assignment is active, finalized, or awaiting confirmation that the previous execution stopped');
    for (const dep of record.spec.dependencies) {
      const dependency = this.show(dep);
      check(dependency.status === verified, 'Assignment dependency is not verified');
      requireStoppedAttempt(dependency);
    }
  }

  #grantClaim(record, agent, leaseMs, now) {
    const beforeCommit = this.prepareWriterGrant(record);
    record.status = running;
    record.attempt++;
    record.lastAgent = agent;
    record.leaseUntil = leaseEnd(now, leaseMs);
    return beforeCommit;
  }

  claim(taskId, input) {
    exact(input, ['revision', 'agent', 'capability', 'leaseMs', 'previousStopped'], 'claim');
    id(input.agent, 'agent');
    return this.change(taskId, input.revision, (record, now) => {
      check(!record.spec.scheduling, 'Task requires a resource-aware schedule');
      check(record.spec.capability === input.capability, 'Agent capability does not match task');
      this.#checkClaim(record, input, now);
      return this.#grantClaim(record, input.agent, input.leaseMs, now);
    });
  }

  schedule(taskId, input, storageRetries = 0) {
    const fields = ['revision', 'coordinator', 'leaseMs', 'previousStopped'];
    exact(input, input && Object.hasOwn(input, 'limits') ? [...fields, 'limits'] : fields, 'schedule');
    const limits = input.limits ?? defaultLimits;
    if (Object.hasOwn(input, 'limits')) validateLimits(input.limits, validators);
    let decision;
    const record = this.change(taskId, input.revision, (record, now) => {
      check(record.spec.scheduling && record.spec.coordinator === input.coordinator, 'Scheduling requires the task policy and its coordinator');
      requireStoppedAttempt(record);
      this.#checkClaim(record, input, now);
      check(record.status !== blocked || input.previousStopped, 'Handoff requires confirmation that the previous execution stopped');
      check(record.executions.length < attemptLimit, 'Execution history limit reached; reconcile this task before creating a successor');
      const slotsUsed = new Map();
      const active = this.getCharged.all(limits.running).map(decode);
      check(active.length < limits.running, 'Backpressure: running assignment limit reached (unresolved executions count)');
      for (const other of active) {
        const agent = other.lastAgent.toLowerCase();
        slotsUsed.set(agent, (slotsUsed.get(agent) ?? 0) + 1);
      }
      if (record.spec.paths.length) {
        const otherReservations = this.admissionWriters.all(taskId, limits.writers).length;
        check(otherReservations < limits.writers, 'Backpressure: writer reservation limit reached');
      }

      decision = selectAgent(record, this.agents(), slotsUsed);
      check(decision, 'No agent meets the task capability, permission, trust and availability requirements');
      const beforeCommit = this.#grantClaim(record, decision.agent, input.leaseMs, now);
      record.executions.push({
        id: randomUUID(), agent: decision.agent, route: decision.route, failure: null, usage: {}, storageRetries, state: 'unresolved',
      });
      return beforeCommit;
    });
    return { record, decision };
  }

  #recordFailure(record, failure) {
    const execution = record.executions.at(-1);
    check(failureReasons.includes(failure) && execution.failure === null, 'Invalid or already recorded execution failure');
    execution.failure = failure;
    const status = { 'quota-exhausted': 'quota-exhausted', 'provider-unavailable': 'unavailable', restricted: 'restricted' }[failure];
    if (status) {
      const agent = decodeAgent(this.getAgent.get(execution.agent));
      this.#saveAgent({ ...agent, status, revision: agent.revision + 1 });
    }
  }

  checkpoint(taskId, input, storageRetries = 0) {
    const fields = ['revision', 'agent', 'attempt', 'status', 'leaseMs', 'candidate', 'checkpoint'];
    exact(input, input && Object.hasOwn(input, 'report') ? [...fields, 'report'] : fields, 'checkpoint update');
    const { report } = input;
    if (report !== undefined) {
      exact(report, ['failure', 'usage'], 'execution report');
      check(report.failure === null || failureReasons.includes(report.failure), 'Invalid failure classification');
      validateUsage(report.usage, validators);
    }
    check([running, blocked, review].includes(input.status), 'Invalid checkpoint status');
    if (input.candidate !== null) sha(input.candidate);
    const before = this.show(taskId);
    sameRevision(before, input.revision);
    this.assertActive(before, input, this.clock());
    check(report === undefined || before.spec.scheduling, 'Execution reports require a scheduled task');
    if (before.spec.scheduling) {
      check(input.status === blocked ? Boolean(report?.failure) : !report?.failure,
        'A scheduled blocker requires a failure classification; active and review checkpoints cannot report failures');
    }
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
      if (record.spec.scheduling) {
        const execution = record.executions.at(-1);
        if (report) updateUsage(execution, report.usage, check);
        execution.storageRetries += storageRetries;
        if (report?.failure) this.#recordFailure(record, report.failure);
      }
    });
  }

  confirmStop(taskId, input) {
    const fields = ['revision', 'coordinator', 'attempt', 'executionId', 'previousStopped'];
    exact(input, input && Object.hasOwn(input, 'failure') ? [...fields, 'failure'] : fields, 'stop confirmation');
    check(input.previousStopped === true, 'Stop confirmation requires confirmation that execution and its children stopped');
    return this.change(taskId, input.revision, record => {
      check(record.spec.scheduling && record.spec.coordinator === input.coordinator,
        'Stop confirmation requires the scheduled task coordinator');
      const execution = record.executions.at(-1);
      check(execution && record.attempt === input.attempt && execution.id === input.executionId,
        'Stop confirmation does not match the current execution attempt');
      check(execution.state === 'unresolved', 'Execution attempt is already confirmed stopped');
      check(input.failure === undefined || record.status === running, 'Stop can classify only a running execution');
      execution.state = 'stopped';
      if (record.status === running) {
        this.#recordFailure(record, input.failure === undefined ? 'interrupted' : input.failure);
        record.status = blocked;
        record.leaseUntil = null;
        record.checkpoint = {
          completed: [], remaining: [], evidence: [], ...record.checkpoint,
          blockers: record.checkpoint?.blockers.length ? record.checkpoint.blockers : ['Execution stopped before handoff'],
          nextAction: record.checkpoint?.nextAction ?? 'Review the checkpoint and resume or release the task',
        };
      }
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
    requireStoppedAttempt(before);
    const observed = inspectGit(before.spec, before.candidate, null, true);
    check(observed.head === before.candidate && !observed.dirty, 'Verification requires a clean checkout at the candidate');
    return this.change(taskId, input.revision, record => {
      requireStoppedAttempt(record);
      if (reservesWriter(record)) verifyWriter(record);
      record.status = verified;
      record.writer = null;
    });
  }

  returnForCorrection(taskId, input) {
    const fields = ['revision', 'coordinator', 'disposition', 'previousStopped', 'reason', 'nextAction'];
    exact(input, input && Object.hasOwn(input, 'failure') ? [...fields, 'failure'] : fields, 'return for correction');
    check(['retain', 'release'].includes(input.disposition), 'Return disposition must retain or release the reservation');
    check(input.previousStopped === true, 'Returning work requires confirmation that the previous execution stopped');
    text(input.reason, 'return reason');
    text(input.nextAction, 'return next action');
    return this.change(taskId, input.revision, (record, now) => {
      const { status, revision, attempt, lastAgent, candidate, checkpoint, approval } = record;
      const expired = status === running && now >= record.leaseUntil;
      check(record.spec.coordinator === input.coordinator && ([blocked, review, verified].includes(status) || expired),
        'Return requires the coordinator and a review, blocked task, or expired assignment');
      requireStoppedAttempt(record);
      if (input.failure !== undefined) {
        check(record.spec.scheduling, 'Failure classification requires a scheduled task');
        this.#recordFailure(record, input.failure);
      }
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
    requireStoppedAttempt(before);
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
    const execution = record.executions?.at(-1);
    const lifecycle = execution ? { execution: { attempt: record.attempt, id: execution.id, state: execution.state } } : {};
    try {
      const observed = reservesWriter(record)
        ? verifyWriter(record, { candidate: record.candidate, approval: record.approval })
        : inspectGit(record.spec, record.candidate, record.approval, true);
      if ([review, verified].includes(record.status)) check(observed.head === record.candidate && !observed.dirty,
        'Checkout drifted from the clean review candidate');
      return { id: taskId, stale, ...lifecycle, ...observed };
    } catch (error) {
      return { id: taskId, stale, ...lifecycle, error: error.message };
    }
  }

  checkStorage() {
    check(this.db.prepare('PRAGMA integrity_check').all().every(row => row.integrity_check === 'ok'), 'SQLite integrity check failed');
  }

  export() {
    return this.transaction(() => {
      this.checkStorage();
      const records = this.list();
      graph(records);
      const agents = this.agents();
      agentGraph(records, agents);
      const payload = { format, records, agents };
      return { ...payload, integrity: digest(JSON.stringify(payload)) };
    }, { write: false });
  }

  restore(backup) {
    const current = backup?.format === format;
    const legacyVersion = legacyFormats.indexOf(backup?.format) + 1;
    const includesAgents = current || legacyVersion === 4;
    exact(backup, includesAgents ? ['format', 'records', 'agents', 'integrity'] : ['format', 'records', 'integrity'], 'backup');
    const payload = { format: backup.format, records: backup.records, ...(includesAgents && { agents: backup.agents }) };
    check((current || legacyVersion) && Array.isArray(backup.records)
      && digest(JSON.stringify(payload)) === backup.integrity, 'Backup format or integrity check failed');
    const records = backup.records.map(record => current ? { ...task(record) } : legacyTask(record, legacyVersion));
    const agents = includesAgents ? backup.agents : [];
    check(Array.isArray(agents) && agents.length <= agentLimit, 'Invalid agent backup inventory');
    for (const agent of agents) validateAgent(agent, validators);
    graph(records);
    agentGraph(records, agents);
    const lacksLocalIdentity = legacyVersion === 1 || legacyVersion === 2;
    return this.transaction(() => {
      this.checkStorage();
      check(!this.db.prepare('SELECT 1 FROM tasks LIMIT 1').get() && !this.getAgents.get(), 'Restore requires an empty task registry');
      const worktrees = new Set();
      const branches = new Set();
      for (const record of records) {
        const active = reservesWriter(record);
        if (!active && !lacksLocalIdentity) continue;
        if (lacksLocalIdentity) {
          try {
            const { repository, worktree } = resolveGitIdentity(record.spec);
            record.spec = { ...record.spec, repository, worktree };
          } catch { /* Preserve unresolved paths. */ }
        }
        if (!active) continue;

        let resources;
        if (!lacksLocalIdentity) {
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
      for (const agent of agents) this.#saveAgent(agent);
      for (const record of records) this.save(record, true);
      return { restored: records.length };
    });
  }
}
