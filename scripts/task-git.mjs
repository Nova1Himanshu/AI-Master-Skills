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
  check(!result.error, 'Unable to complete Git inspection');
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

export function resolveGitIdentity(spec) {
  const repository = directory(spec.repository, 'repository');
  const worktree = directory(spec.worktree, 'worktree');
  const repoGitDir = commonDir(repository);
  const worktreeGitDir = commonDir(worktree);
  const root = git(worktree, ['rev-parse', '--show-toplevel']);
  check(root && real(root) === worktree && repoGitDir && worktreeGitDir
    && real(repoGitDir) === real(worktreeGitDir), 'Worktree does not belong to the recorded repository');
  return { repository: real(repoGitDir), worktree };
}

export function writerIdentity(spec) {
  function directoryId(location) {
    check(real(location) === location, 'Recorded Git identity changed');
    const info = fs.statSync(location, { bigint: true });
    check(info.isDirectory() && info.ino > 0n, 'Filesystem does not supply a local directory identity');
    const { dev, ino, birthtimeNs } = info;
    return `${dev}:${ino}:${birthtimeNs}`;
  }
  return { repository: directoryId(spec.repository), worktree: directoryId(spec.worktree) };
}

export function inspectGit(spec, candidate, approval = null, requireCanonical = false) {
  const { repository, worktree } = resolveGitIdentity(spec);
  if (requireCanonical) check(repository === spec.repository && worktree === spec.worktree, 'Recorded Git identity changed');
  check(git(worktree, ['symbolic-ref', '--quiet', 'HEAD']) === spec.branch, 'Worktree branch changed');
  const head = commit(worktree, 'HEAD');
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
