import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { check } from './task-schema.mjs';

function git(directory, args) {
  const env = { ...process.env, GIT_OPTIONAL_LOCKS: '0', GIT_TERMINAL_PROMPT: '0' };
  for (const key of Object.keys(env)) {
    if (/^GIT_/i.test(key) && !['GIT_OPTIONAL_LOCKS', 'GIT_TERMINAL_PROMPT'].includes(key)) delete env[key];
  }
  const result = spawnSync('git', ['-C', directory, ...args], { encoding: 'utf8', windowsHide: true, timeout: 10000, env });
  if (result.error) {
    const code = result.error.code;
    const detail = typeof code === 'string' && /^[A-Z0-9_]+$/.test(code) ? code : 'SPAWN_ERROR';
    check(false, 'Unable to complete Git inspection (' + args[0] + ', ' + detail + ')');
  }
  return result.status === 0 ? result.stdout.trim() : null;
}

const real = name => fs.realpathSync.native(name);
const commonDir = directory => git(directory, ['rev-parse', '--path-format=absolute', '--git-common-dir']);
const commit = (directory, value) => git(directory, ['rev-parse', '--verify', '--end-of-options', value + '^{commit}']);
const ancestor = (directory, base, tip) => git(directory, ['merge-base', '--is-ancestor', base, tip]) !== null;

function directory(location, label) {
  check(path.isAbsolute(location) && fs.existsSync(location) && fs.statSync(location).isDirectory(), 'Missing or non-local ' + label);
  return real(location);
}

function checkoutBinding(worktree) {
  const output = git(worktree, ['rev-parse', '--path-format=absolute', '--show-toplevel', '--git-common-dir',
    'HEAD^{commit}', '--symbolic-full-name', 'HEAD']);
  const fields = output?.split(/\r?\n/) ?? [];
  const [root, common, head, branch] = fields;
  check(fields.length === 4 && path.isAbsolute(root) && path.isAbsolute(common) && /^[a-f0-9]{40}$/.test(head),
    'Cannot establish a live Git checkout binding');
  check(real(root) === worktree, 'Git checkout root changed');
  return { repository: directory(common, 'Git common directory'), worktree, head, branch };
}

export function resolveGitIdentity(spec) {
  const repository = directory(spec.repository, 'repository');
  const worktree = directory(spec.worktree, 'worktree');
  const binding = checkoutBinding(worktree);
  const repoGitDir = commonDir(repository);
  check(repoGitDir && real(repoGitDir) === binding.repository, 'Worktree does not belong to the recorded repository');
  return binding;
}

function recordedBinding(spec) {
  const worktree = directory(spec.worktree, 'worktree');
  const binding = checkoutBinding(worktree);
  check(binding.repository === spec.repository && binding.worktree === spec.worktree, 'Recorded Git identity changed');
  check(binding.branch === spec.branch, 'Worktree branch changed');
  return binding;
}

function directoryId(location, label) {
  check(directory(location, label) === location, 'Recorded Git identity changed');
  const info = fs.statSync(location, { bigint: true });
  check(info.isDirectory() && info.ino > 0n, 'Filesystem does not supply a local directory identity');
  const { dev, ino, birthtimeNs } = info;
  return [dev, ino, birthtimeNs].join(':');
}

export function writerIdentity(spec) {
  return { repository: directoryId(spec.repository, 'Git common directory'), worktree: directoryId(spec.worktree, 'worktree') };
}

// Partial observations can detect backup conflicts. Only verifyGitWriter establishes a live binding.
export function availableWriterResources(spec) {
  const probe = (location, label, resolveCommon = false) => {
    let canonical = null;
    let identity = null;
    try {
      canonical = directory(location, label);
      if (resolveCommon) {
        const common = commonDir(canonical);
        if (common) canonical = directory(common, label);
      }
      identity = directoryId(canonical, label);
    } catch { /* Preserve whatever local evidence is available. */ }
    return { canonical, identity };
  };
  const repository = probe(spec.repository, 'repository', true);
  const worktree = probe(spec.worktree, 'worktree');
  return { repository, worktree };
}

export function verifyGitWriter(spec, expected, details = null) {
  const checkDirectories = () => {
    const actual = writerIdentity(spec);
    check(actual.repository === expected.repository && actual.worktree === expected.worktree, 'local directory identity changed');
  };
  checkDirectories();
  const binding = recordedBinding(spec);
  const observed = details === null ? null : inspectCheckout(spec, binding, details.candidate, details.approval);
  checkDirectories();
  return observed;
}

export function inspectGit(spec, candidate, approval = null, requireCanonical = false) {
  const binding = requireCanonical ? recordedBinding(spec) : resolveGitIdentity(spec);
  check(binding.branch === spec.branch, 'Worktree branch changed');
  return inspectCheckout(spec, binding, candidate, approval);
}

function inspectCheckout(spec, binding, candidate, approval) {
  const { repository, worktree, head } = binding;
  check(commit(repository, spec.baseline) === spec.baseline, 'Baseline SHA is missing or is not a commit');
  check(head && ancestor(repository, spec.baseline, head), 'Worktree HEAD diverged from the baseline');
  if (candidate !== null) {
    check(commit(repository, candidate) === candidate, 'Candidate SHA is missing or is not a commit');
    check(ancestor(repository, spec.baseline, candidate) && ancestor(repository, candidate, head), 'Candidate is outside recorded worktree lineage');
  }
  if (approval !== null) check(commit(repository, approval.targetRef) === approval.targetSha
    && ancestor(repository, approval.targetSha, candidate), 'Integration target drifted or cannot fast-forward');
  const status = git(worktree, ['status', '--porcelain=v1', '--untracked-files=normal']);
  check(status !== null, 'Cannot inspect worktree status');
  return { repository, worktree, common: repository, head, dirty: status !== '' };
}
