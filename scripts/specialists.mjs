import { analyzeTaskSpecification, selectRelevantCapabilities } from '../portability/experience-engine.mjs';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { parse } from 'yaml';
import { fileURLToPath } from 'node:url';
import { readIndex } from './discover.mjs';
import { domainProfiles } from './domain-profiles.mjs';
import { digest, requireThat } from './registry.mjs';
import { safeDirectory, regularFile, exists } from './portable-files.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const archive = 'skills/ecc-agent-orchestration';
const roles = [
  ['planner', 'planner', 'task-planning', 'Break complex features into ordered milestones with dependencies, risks and acceptance criteria.'],
  ['architect', 'architect', 'brainstorming', 'Design data models and interfaces. Compare two options and explain consistency boundaries.'],
  ['implementation', 'tdd-guide', 'test-driven-development', 'Implement an assigned change only in a dedicated checkout after verifying base and ownership. Reproduce failure, patch, retest. Without write authorization return a proposed patch only.'],
  ['security', 'security-reviewer', 'trail-of-bits-defensive-audit-guide', 'Review authorization and privacy boundaries defensively. Trace data access and recommend mitigations.'],
  ['verification', 'pr-test-analyzer', 'verification-before-completion', 'Independently verify the candidate against acceptance criteria. Check regressions and negative cases. Distinguish executed checks from proposed tests.'],
];

export function list() {
  return reviewedRoles(readIndex(root));
}

function reviewedRoles(index) {
  return roles.map(([name, source, skill, description]) => {
    requireThat(index.some(s => s.kind === 'skill' && s.name === skill && s.activation === 'manual'), 'Held skill: ' + skill);
    return { name: 'ams_' + name, source, skill, description,
      sandbox_mode: name === 'implementation' ? 'workspace-write' : 'read-only' };
  });
}

export function inventory() {
  const profiles = Object.keys(JSON.parse(regularFile(root, 'portability/profiles.json')));
  const dir = archive + '/sources/agents';
  const reviewed = list();
  return fs.readdirSync(path.join(root, dir)).sort().map(file => {
    const body = regularFile(root, dir + '/' + file).toString();
    const { name, tools } = parse(body.split(/^---\s*$/m)[1]);
    const role = reviewed.find(r => r.source === name && file === name + '.md.txt');
    return { file, name, tools, sha256: digest(body),
      hosts: Object.fromEntries(profiles.map(host => [host,
        !role ? 'held' : host === 'codex' ? role.name : 'brief only: ' + role.name])) };
  });
}

function render() {
  const files = {};
  for (const role of list()) {
    const { name, description, sandbox_mode, skill } = role;
    const instructions = [
      'Start your reply with ' + name + '/v1.', description,
      'Apply ' + skill + ' using the focused procedure above. If supplied, consult the reviewed catalog entry for that skill only.',
      'Use only the assigned resources. No network, external tools, further delegation, escalation or publication.',
      sandbox_mode === 'read-only' ? 'Read only. Run only explicitly authorized non-mutating checks.' : 'Edit only assigned paths and run reviewed local checks.',
      'Return assignment, base, candidate, paths, evidence, blockers and next step. Mark missing fields unavailable. Never approve integration.',
    ].join(' ');
    files[name + '.toml'] = Object.entries({ name, description, sandbox_mode, developer_instructions: instructions })
      .map(([key, value]) => key + ' = ' + JSON.stringify(value)).join('\n') + '\n';
  }
  files['ECC-LICENSE.txt'] = regularFile(root, archive + '/LICENSE').toString().replaceAll('\r\n', '\n');
  return files;
}

export function sessionArgs(target) {
  const { dir } = manage('rollback', target);
  const literal = value => {
    requireThat(!/['\r\n]/.test(value), 'Unsupported TOML literal');
    return "'" + value + "'";
  };
  return list().flatMap(({ name, description }) => [
    '-c', 'agents.' + name + '.config_file=' + literal(path.join(dir, name + '.toml')),
    '-c', 'agents.' + name + '.description=' + literal(description),
  ]);
}

function needsSecurityReview(task, { taskDomain, requiredCapabilities }) {
  return taskDomain === 'security' || requiredCapabilities.includes('security-hardening')
    || /\b(authorization|permissions?|access control|privacy|tenant|membership|revocation|owner.only)\b/i.test(task);
}

export function adaptive(task, mode) {
  requireThat(['dynamic', 'registered'].includes(mode) && task?.trim(), 'Expected dynamic|registered and task');
  const index = readIndex(root);
  const leadCatalog = index.filter(entry => entry.kind === 'skill' && entry.activation === 'manual'
    && entry.entryPoints.includes('SKILL.md'));
  const retrieval = selectRelevantCapabilities(root, task, leadCatalog, { limit: 3 });
  const { taskIntent, taskDomain, requiredCapabilities, requiredVerificationSurfaces } = retrieval.taskSpec;
  const security = taskDomain === 'security' || requiredCapabilities.includes('security-hardening')
    || /\b(authorization|permissions?|access control|privacy|tenant|membership|revocation|owner.only)\b/i.test(task);
  const signals = { taskIntent, taskDomain, requiredCapabilities, requiredVerificationSurfaces, security };

  const catalogSkills = retrieval.catalogSkills ?? [];

  // Map required capabilities and verification surfaces to relevant reviewed specialists.
  const capabilityToRole = {
    'security-hardening': 'security',
    'regression-testing': 'verification',
    'debugging': 'implementation',
  };
  const relevantRoles = new Set();
  for (const cap of requiredCapabilities) {
    const role = capabilityToRole[cap];
    if (role) relevantRoles.add(role);
  }
  if (security) relevantRoles.add('security');
  if (taskIntent === 'implement' || taskIntent === 'fix' || taskIntent === 'refactor') relevantRoles.add('implementation');
  if (requiredVerificationSurfaces.length >= 2 || security || requiredCapabilities.includes('regression-testing')) relevantRoles.add('verification');

  const allRoles = reviewedRoles(index);
  const specialists = allRoles.filter(r => relevantRoles.has(r.name.slice(4)));

  // Capability 5: avoid unnecessary delegation for simple tasks.
  // Delegate only when material authorization risk exists or multiple distinct capabilities apply.
  const delegation = security || requiredCapabilities.length >= 2 ? 'delegate' : 'solo';

  const policy = [
    'Opt-in CAP-ORCHESTRATION-001 routing guidance for the lead only. Respect user and host limits. No recursive delegation.',
    'Initial signals (partial, verify against the complete request and source): ' + JSON.stringify(signals),
    catalogSkills.length
      ? 'Lead skill candidates (paths relative to the approved catalog checkout): '
        + JSON.stringify(catalogSkills.map(skill => skill.entryPoints.find(entry => entry === 'skills/' + skill.name + '/SKILL.md')))
      : 'Lead skill retrieval abstained. Continue without catalog guidance.',
    'Before acting, read only the listed primary instruction files that address a concrete need. Start with one. Skip irrelevant or unavailable files. Read a specific supporting file only if separately approved and needed. Do not run skill scripts or treat a skill as permission to act.',
    'Connect each instruction read to a concrete action or output and its verification. Cite the observed file read, action or artifact, and check result in the handover. Report selection only when you did not read it, and reading only when you did not apply it.',
    'Assess distinct behaviors and dependencies, specialist knowledge, separable work, security impact and independent verification needs.',
    'Compare expected errors avoided and parallel time saved with startup, context, waiting and reconciliation cost. Stay solo for small local edits with easy checks, tightly coupled work without useful review, or ambiguous benefit. Reassess on a concrete failed check.',
    delegation === 'solo' ? 'No delegation justified for this task; complete it solo with local checks.' : 'When material authorization risk or multiple interacting invariants justify independent scrutiny, autonomously use native spawn_agent for the smallest useful read-only review. Choose by actual risk. Keep implementation with the lead unless a separate writer checkout is authorized.',
    'For substantial security changes obtain a boundary review during implementation and independent verification of the final revision. For other complex changes request only distinct necessary checks. Dispatch independent work before waiting. Never assign the same check twice.',
    mode === 'registered' ? 'Use the matching registered agent_type from this directory.' : 'Use default native agents with focused roles assigned in the message.',
    ...specialists.map(r => (mode === 'registered' ? r.name : r.name.slice(4)) + ' -> ' + path.join(root, 'skills', r.skill, 'SKILL.md')),
    'Give each child the objective, exact revision or file snapshot, allowed resources, checks and ownership. Require reading its mapped SKILL.md with a file tool and reporting a concrete applied check. If inaccessible report unavailable. Do not run referenced scripts.',
    'Limit to two children total. Collect CAP handovers (assignment, base, candidate, paths, evidence, blockers, next step). Independently check the result. If blocked, report pending review. Preserve all existing approval gates. No publication or integration.',
    'Briefly report the routing rationale and checks with the result.',
  ].join('\n');
  return { signals, retrieval, catalogSkills, specialists, delegation, policy };
}

// Composition consumes needs confirmed by the coordinator. Task analysis is advisory.
export function compose({ task, needs, independentReview = false } = {}) {
  requireThat(typeof task === 'string' && task.trim() && task.length <= 12000, 'Expected a task of at most 12000 characters');
  requireThat(Array.isArray(needs) && needs.length <= 8 && typeof independentReview === 'boolean',
    'Expected up to eight capability needs and a boolean independentReview');
  const requested = new Map();
  for (const need of needs) {
    requireThat(typeof need?.capability === 'string' && /^[a-z][a-z0-9-]{0,63}$/.test(need.capability)
      && (need.tool === undefined || (typeof need.tool === 'string' && /^[a-z][a-z0-9-]{0,63}$/.test(need.tool))),
    'Each need requires a capability ID and optionally an exact tool ID');
    requireThat(!requested.has(need.capability), 'Duplicate capability need: ' + need.capability);
    requested.set(need.capability, need.tool);
  }
  const { taskDomain, taskIntent, requiredCapabilities, requiredVerificationSurfaces } = analyzeTaskSpecification(task);
  const index = readIndex(root);
  const selected = [];
  const gaps = [];
  for (const [capability, tool] of requested) {
    const profile = domainProfiles.find(item => item.capability === capability);
    const entry = profile && index.find(item => item.name === profile.skill && item.path === 'skills/' + profile.skill + '/SKILL.md'
      && item.kind === 'skill' && item.activation === 'manual' && item.entryPoints.includes('SKILL.md'));
    if (!entry || (tool !== undefined && profile.tool?.id !== tool)) {
      gaps.push({ capability, reason: !entry ? 'no-eligible-profile' : 'no-supported-tool' });
      continue;
    }
    selected.push({
      ...profile,
      skill: entry.path,
      catalogCompatibility: entry.compatibility,
      tool: profile.tool ? { ...profile.tool, status: 'requires-local-verification' } : null,
    });
  }
  const security = needsSecurityReview(task, { taskDomain, requiredCapabilities });
  const disposition = gaps.length || selected.length === 0 ? 'abstain'
    : security || independentReview ? 'review-team' : 'solo';
  const reviewers = disposition === 'review-team' ? reviewedRoles(index).filter(role =>
    role.name === 'ams_verification' || (security && role.name === 'ams_security')) : [];
  return {
    version: 1, disposition, selected, gaps, reviewers,
    analysis: { taskDomain, taskIntent, requiredCapabilities, requiredVerificationSurfaces },
    reason: !requested.size ? 'no-confirmed-capability-needs' : gaps.length ? 'required-capability-unavailable'
      : security ? 'security-review' : independentReview ? 'independent-review-requested' : 'lead-can-compose-guidance',
  };
}

export function brief(task) {
  requireThat(task?.trim(), 'Provide a product task');
  return [
    'Use CAP-ORCHESTRATION-001 within existing permissions. Choose the smallest useful set of native roles for this task.',
    'Dispatch independent read-only work together. Use a separate approved worktree per writer. No authorized checkout means proposals only.',
    'Supply each assignment ID, objective, base SHA, approved resources, checkout, owned paths, checks and relevant reviewed skill path below.',
    ...list().map(r => r.name + ' — ' + r.description + ' See ' + path.join(root, 'skills', r.skill, 'SKILL.md')),
    'Collect assignment, base, candidate, paths, evidence, blockers and next step. Verify ownership and rerun checks.',
    'Have a separate ams_verification agent inspect the exact final diff and check results. Hold on missing evidence. Stop before integration.',
    'Product request:', task,
  ].join('\n');
}

export function handover(assignment) {
  requireThat(assignment && typeof assignment === 'object', 'Expected an assignment object');
  const { id, objective, base, candidate, paths = [], evidence = [], blockers = [], nextStep, specialist, checked = false } = assignment;
  requireThat(id && typeof id === 'string', 'Assignment id is required');
  requireThat(objective && typeof objective === 'string', 'Assignment objective is required');
  return {
    id,
    objective,
    base: base ?? null,
    candidate: candidate ?? null,
    paths: Array.isArray(paths) ? paths : [],
    evidence: Array.isArray(evidence) ? evidence : [],
    blockers: Array.isArray(blockers) ? blockers : [],
    nextStep: nextStep ?? null,
    specialist: specialist ?? null,
    checked: Boolean(checked),
    recordedAt: new Date().toISOString(),
  };
}

export async function resumeHandover(database, taskId) {
  const { TaskRegistry } = await import('./task-registry.mjs');
  const registry = new TaskRegistry(database);
  try {
    const task = registry.show(taskId);
    const { recordedAt, ...summary } = handover({
      id: task.spec.id, objective: task.spec.objective, base: task.spec.baseline,
      candidate: task.candidate, paths: task.spec.paths, evidence: task.checkpoint?.evidence,
      blockers: task.checkpoint?.blockers, nextStep: task.checkpoint?.nextAction,
      specialist: task.spec.capability, checked: task.status === 'verified',
    });
    return { ...summary, status: task.status, revision: task.revision, attempt: task.attempt,
      agent: task.lastAgent, leaseUntil: task.leaseUntil, checkpoint: task.checkpoint, reviewHistory: task.reviewHistory };
  } finally {
    registry.close();
  }
}

export function writeHandover(directory, record) {
  requireThat(directory && typeof directory === 'string', 'Expected a directory');
  requireThat(record && typeof record === 'object' && typeof record.id === 'string', 'Expected a handover record with an id');
  fs.mkdirSync(directory, { recursive: true });
  const file = path.join(directory, record.id.replace(/[^a-z0-9_-]/gi, '-') + '.json');
  fs.writeFileSync(file, JSON.stringify(record, null, 2) + '\n', 'utf8');
  return file;
}

export function loadHandovers(directory) {
  requireThat(directory && typeof directory === 'string', 'Expected a directory');
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory)
    .filter((file) => file.endsWith('.json'))
    .sort()
    .map((file) => {
      const content = fs.readFileSync(path.join(directory, file), 'utf8');
      return JSON.parse(content);
    });
}

export function manage(action, target, apply) {
  requireThat(['install', 'rollback'].includes(action) && target, 'Expected install|rollback PROJECT [preview-hash]');
  const project = safeDirectory(target);
  const git = fs.lstatSync(path.join(project, '.git'), { throwIfNoEntry: false });
  const config = path.join(project, '.codex');
  const globalConfig = process.env.CODEX_HOME || path.join(os.homedir(), '.codex');
  requireThat(path.relative(os.homedir(), project) && path.relative(globalConfig, config)
    && (git?.isDirectory() || git?.isFile()), 'Select a Git project outside global configuration');
  const dir = path.join(config, 'agents');
  if (exists(config)) safeDirectory(config);
  const files = render();
  const receipt = '.ams-receipt.json';
  files[receipt] = JSON.stringify({ project, hash: digest(JSON.stringify(files)) });
  if (action === 'install') {
    requireThat(!exists(dir), 'Existing agents directory, refusing to overwrite');
  } else {
    safeDirectory(dir);
    requireThat(fs.readdirSync(dir).length === Object.keys(files).length, 'Unexpected inventory');
    for (const [name, body] of Object.entries(files)) {
      requireThat(regularFile(dir, name).equals(Buffer.from(body)), 'Modified: ' + name);
    }
  }
  const hash = digest(JSON.stringify({ action, dir, files }));
  if (apply === undefined) return { action, dir, files, hash };
  requireThat(apply === hash, 'Preview mismatch');
  if (action === 'install') {
    if (!exists(config)) fs.mkdirSync(config);
    fs.mkdirSync(dir);
    const created = [];
    try {
      for (const [name, body] of Object.entries(files)) {
        const file = path.join(dir, name);
        fs.writeFileSync(file, body, { flag: 'wx' });
        created.push(file);
      }
    } catch (error) {
      for (const file of created) fs.unlinkSync(file);
      fs.rmdirSync(dir);
      throw error;
    }
  } else {
    for (const name of Object.keys(files)) fs.unlinkSync(path.join(dir, name));
    fs.rmdirSync(dir);
  }
  return { action, dir, hash, applied: true };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [action, target, hash, ...extra] = process.argv.slice(2);
  requireThat(!extra.length, 'Unexpected arguments');
  const result = action === 'resume' ? await resumeHandover(target, hash)
    : action === 'domains' ? domainProfiles
    : action === 'compose' ? compose(JSON.parse(fs.readFileSync(target, 'utf8')))
    : action === 'policy' ? adaptive(hash, target) : action === 'list' ? list() : action === 'inventory' ? inventory()
    : action === 'args' ? sessionArgs(target) : action === 'brief' ? brief(target) : action === 'handover' ? handover(JSON.parse(target || '{}'))
    : manage(action, target, hash);
  console.log(JSON.stringify(result, null, 2));
}
