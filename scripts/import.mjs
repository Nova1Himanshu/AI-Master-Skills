import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { stringify } from 'yaml';
import {
  compare, decode, digest, githubRepository, loadRegistry, readSkill,
  relativePath, requireThat, upstreamPath, validateProvenance, validName,
} from './registry.mjs';

const git = (cwd, ...args) => {
  const result = spawnSync('git', ['--no-replace-objects', '-C', cwd, ...args], {
    env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' },
    maxBuffer: 32 * 1024 * 1024,
    windowsHide: true,
  });
  if (result.error) throw result.error;
  requireThat(result.status === 0, `git ${args[0]}: ${result.stderr.toString().trim()}`);
  return result.stdout;
};

function planImport(manifestPath, source) {
  const manifest = JSON.parse(decode(fs.readFileSync(manifestPath)));
  const { name, files, instructions, upstream } = manifest;
  requireThat(validName(name), 'Manifest requires a lowercase hyphenated skill name');
  relativePath(name);
  requireThat(files && typeof files === 'object' && !Array.isArray(files), 'Manifest requires a files mapping');
  requireThat(upstream?.kind === 'vendored', 'Import provenance kind must be vendored');
  requireThat(!Object.hasOwn(upstream, 'fileMap') && !Object.hasOwn(upstream, 'sourceKind'),
    'The importer generates upstream.fileMap and sourceKind from committed objects');
  const kind = upstream.catalog?.kind ?? 'skill';
  const destinations = Object.values(files);
  if (instructions !== undefined) {
    requireThat(kind === 'skill' && typeof instructions === 'string' && instructions.trim(),
      'instructions must contain local SKILL.md text for a native skill');
    destinations.push('SKILL.md');
  }
  requireThat(kind !== 'skill' || destinations.includes('SKILL.md'), 'Select SKILL.md or supply local instructions');
  validateProvenance(upstream, destinations);
  const { commit, repository, sourcePath } = upstream;
  const origin = decode(git(source, 'remote', 'get-url', 'origin')).trim();
  requireThat(githubRepository(origin) === githubRepository(repository), 'Manifest repository does not match source origin');
  requireThat(decode(git(source, 'cat-file', '-t', commit)).trim() === 'commit', 'Upstream pin must be a Git commit');
  const tree = sourcePath === '.' ? commit : `${commit}:${sourcePath}`;
  const sourceKind = sourcePath === '.' ? 'tree' : decode(git(source, 'cat-file', '-t', tree)).trim();
  requireThat(['tree', 'blob'].includes(sourceKind), 'Upstream sourcePath must name a directory or file at the pinned commit');
  const selections = Object.keys(files).sort(compare);
  requireThat(selections.length > 0, 'Select at least one upstream file');
  const filesAtCommit = decode(git(source, '--literal-pathspecs', 'ls-tree', '-r', '-z', commit, '--',
    ...selections.map(upstreamPath))).split('\0').filter(Boolean);
  const entries = new Map(filesAtCommit.map((record) => {
    const [metadata, filename] = record.split('\t', 2);
    const [mode, type, object] = metadata.split(' ');
    return [filename, { mode, type, object }];
  }));
  const selected = selections.map((filename) => {
    const destination = relativePath(files[filename]);
    const entry = entries.get(filename);
    requireThat(entry?.type === 'blob' && ['100644', '100755'].includes(entry.mode),
      `Expected a regular Git blob at the pinned commit: ${filename}`);
    return { filename, destination, mode: entry.mode, content: git(source, 'cat-file', 'blob', entry.object) };
  });
  const fileMap = Object.fromEntries(selected.map(({ filename, destination, mode, content }) =>
    [destination, { sourcePath: filename, mode, sha256: digest(content) }]));
  if (instructions !== undefined) {
    selected.push({ filename: '(local instructions)', destination: 'SKILL.md', mode: '100644', content: Buffer.from(instructions) });
  }
  selected.push({
    filename: '(generated provenance)',
    destination: 'UPSTREAM.md',
    mode: '100644',
    content: Buffer.from(`---\n${stringify({ ...upstream, sourceKind, fileMap })}---\n\n# Upstream\n`),
  });
  const paths = new Map();
  for (const { destination } of selected) {
    const parts = destination.split('/');
    for (let end = 1; end <= parts.length; end++) {
      const portion = parts.slice(0, end).join('/');
      const key = portion.normalize('NFC').toLowerCase();
      const prior = paths.get(key);
      const directory = end < parts.length;
      requireThat(!prior || (directory && prior.directory && prior.portion === portion),
        `Destination collision: ${destination}`);
      paths.set(key, { portion, directory });
    }
  }
  const plan = {
    name, repository, commit, sourcePath,
    files: selected.map(({ content, ...file }) => ({ ...file, sha256: digest(content) })),
  };
  return { plan, selected, fingerprint: digest(JSON.stringify(plan)) };
}

export function importSkill(root, manifest, source, reviewedFingerprint) {
  const { plan, selected, fingerprint } = planImport(manifest, source);
  if (reviewedFingerprint === undefined) {
    console.log(JSON.stringify({ ...plan, fingerprint }, null, 2));
    return;
  }
  requireThat(reviewedFingerprint === fingerprint, 'Import fingerprint changed. Review the current plan before applying.');
  const stage = fs.mkdtempSync(path.join(root, '.skill-import-'));
  try {
    for (const { destination, content, mode } of selected) {
      const target = path.join(stage, destination);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content, { flag: 'wx', mode: mode === '100755' ? 0o755 : 0o644 });
      if (mode === '100755' && process.platform !== 'win32') fs.chmodSync(target, 0o755);
    }
    loadRegistry(root, readSkill(stage, plan.name));
    const output = path.join(root, 'skills', plan.name);
    // Claim the name exclusively before publishing; the coordinator owns shared indexes.
    fs.mkdirSync(output);
    try {
      for (const file of fs.readdirSync(stage)) fs.renameSync(path.join(stage, file), path.join(output, file));
    } catch (error) {
      fs.rmSync(output, { recursive: true, force: true });
      throw error;
    }
    console.log(`Imported skills/${plan.name}.`);
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
}
