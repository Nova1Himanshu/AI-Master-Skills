import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { discover, readIndex } from './discover.mjs';
import { compare, digest, relativePath, requireThat, validName } from './registry.mjs';

const library = fileURLToPath(new URL('../', import.meta.url));
const management = '.agent-portability';
const modes = new Set(['documentation', 'instructions', 'license', 'template', 'example']);
const maxBytes = 2 * 1024 * 1024;
const profiles = JSON.parse(fs.readFileSync(new URL('../portability/profiles.json', import.meta.url), 'utf8'));
const byPath = (a, b) => compare(a.path, b.path);

function resolveProfile(id) {
  requireThat(typeof id === 'string' && Object.hasOwn(profiles, id), `Unsupported profile: ${id}`);
  return profiles[id];
}

function requireId(id) {
  requireThat(validName(id), 'Expected a portable pack ID');
}

export function safeDirectory(directory) {
  const resolved = path.resolve(directory);
  // Walk every ancestor so symlinks and NTFS junctions fail closed even when
  // Windows 8.3 short-path aliases (e.g. RUNNER~1) differ from native long names.
  let current = resolved;
  while (true) {
    const stat = fs.lstatSync(current);
    requireThat(stat.isDirectory() && !stat.isSymbolicLink(), 'Expected a real directory without linked ancestors');
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  const real = fs.realpathSync.native(resolved);
  const canonical = process.platform === 'win32'
    ? fs.realpathSync(resolved).toLowerCase() === resolved.toLowerCase() &&
      real.slice(0, 2).toLowerCase() === resolved.slice(0, 2).toLowerCase()
    : real === resolved;
  requireThat(canonical, 'Expected a real directory without linked ancestors');
  return real;
}

export function regularFile(base, name) {
  const relative = relativePath(name);
  const file = path.join(base, relative);
  safeDirectory(path.dirname(file));
  const stat = fs.lstatSync(file);
  requireThat(stat.isFile() && !stat.isSymbolicLink() && stat.size <= maxBytes, `Unsafe file or size: ${name}`);
  return fs.readFileSync(file);
}

export function createPlan(root, index, { profile, id, selections }) {
  requireId(id);
  resolveProfile(profile);
  requireThat(Array.isArray(selections) && selections.length && selections.length <= 20, 'Select 1–20 named entries or entry:resource paths');
  const catalog = new Map(index.map((item) => [item.name, item]));
  const payload = new Map();
  const entries = new Map();
  const blocked = new Set();
  const active = new Set();
  const seen = new Set();
  const requested = [...new Set(selections)].sort(compare);
  let size = 0;

  function retain(entry, name) {
    const sourceFile = `${entry.name}/${name}`;
    requireThat(!active.has(sourceFile), `Resource cycle at ${sourceFile}`);
    if (seen.has(sourceFile)) return;
    seen.add(sourceFile);
    const resource = entry.resources.find((item) => item.path === name);
    requireThat(resource, `Unknown resource: ${sourceFile}`);
    if (!modes.has(resource.type) || !(/\.(?:md|txt|json)$/i.test(name) || resource.type === 'license' && /^LICENSE(?:[.-][a-z0-9.-]+)?$/i.test(name))) {
      blocked.add(`${sourceFile} (${resource.type})`);
      return;
    }
    active.add(sourceFile);
    for (const dependency of [...resource.requires].sort(compare)) retain(entry, dependency);
    active.delete(sourceFile);
    const bytes = regularFile(path.join(root, 'skills', entry.name), name);
    new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    requireThat(!bytes.includes(0), `Unexpected binary resource: ${sourceFile}`);
    size += bytes.length;
    requireThat(size <= maxBytes, 'Selected resources exceed the 2 MiB passive pack limit');
    const destination = `resources/${entry.name}/${name === 'SKILL.md' ? 'skill-instructions.md' : name}`;
    requireThat(!payload.has(destination.toLowerCase()), `Case-insensitive destination conflict: ${destination}`);
    payload.set(destination.toLowerCase(), { bytes,
      meta: { path: destination, catalog: entry.name, sourceFile, type: resource.type, sha256: digest(bytes), sourceMapping: resource.source,
        licenses: resource.licenses?.length ? resource.licenses : entry.upstream.licenses } });
  }

  for (const item of requested) {
    const [name, resource, ...extra] = item.split(':');
    requireThat(validName(name) && !extra.length && resource !== '', `Invalid selection: ${item}`);
    const entry = catalog.get(name);
    requireThat(entry, `Unknown catalog entry: ${name}`);
    entries.set(name, { name, kind: entry.kind, activation: entry.activation, verification: entry.verification, upstream: entry.upstream,
      manualDependencies: entry.dependencies, resourceDependencies: 'resolved from resource requires' });
    for (const file of resource ? [relativePath(resource)] : entry.entryPoints) retain(entry, file);
    for (const license of entry.upstream.licenseFiles ?? []) retain(entry, license);
  }
  const manifest = { version: 1, id, profile, delivery: 'passive', requested, entries: [...entries.values()].sort((a, b) => compare(a.name, b.name)),
    files: [...payload.values()].map(({ meta }) => meta).sort(byPath), blocked: [...blocked].sort(compare), bytes: size };
  return { manifest, sha256: digest(JSON.stringify(manifest)), payload };
}

export function exists(file) {
  try { fs.lstatSync(file); return true; } catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}

function managedPath(target, profile, create) {
  const root = safeDirectory(target);
  const managed = path.join(root, management);
  const packs = path.join(managed, profile);
  for (const directory of [managed, packs]) {
    if (!exists(directory) && create) {
      try { fs.mkdirSync(directory); } catch (error) { if (error.code !== 'EEXIST') throw error; }
    }
    if (exists(directory)) safeDirectory(directory);
  }
  return packs;
}

export function preview(plan, target) {
  requireId(plan.manifest.id);
  resolveProfile(plan.manifest.profile);
  requireThat(digest(JSON.stringify(plan.manifest)) === plan.sha256, 'Plan changed after creation');
  const location = path.join(managedPath(target, plan.manifest.profile, false), plan.manifest.id);
  return { ...plan.manifest, sha256: plan.sha256, conflict: exists(location), writes: false };
}

function locked(packs, id, action) {
  const lock = path.join(packs, `${id}.lock`);
  const handle = fs.openSync(lock, 'wx');
  try { return action(); } finally { fs.closeSync(handle); fs.unlinkSync(lock); }
}

export function install(plan, target, expectedHash) {
  requireThat(expectedHash === plan.sha256 && digest(JSON.stringify(plan.manifest)) === plan.sha256, 'Install requires the exact preview SHA-256');
  requireThat(!plan.manifest.blocked.length, 'Plan includes resources unsupported for passive installation');
  const { profile, id } = plan.manifest;
  requireId(id);
  resolveProfile(profile);
  const written = [...plan.payload.values()].map(({ meta }) => meta).sort(byPath);
  requireThat(JSON.stringify(written) === JSON.stringify(plan.manifest.files), 'Install payload differs from preview');
  for (const { bytes, meta } of plan.payload.values()) {
    requireThat(relativePath(meta.path).startsWith('resources/') && digest(bytes) === meta.sha256, 'Install payload changed after preview');
  }
  const packs = managedPath(target, profile, true);
  return locked(packs, id, () => {
    const destination = path.join(packs, id);
    requireThat(!exists(destination), `Installation conflicts with existing pack ${id}`);
    const stage = fs.mkdtempSync(path.join(packs, '.stage-'));
    try {
      for (const { bytes, meta } of plan.payload.values()) {
        const file = path.join(stage, meta.path);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, bytes, { flag: 'wx', mode: 0o644 });
      }
      fs.writeFileSync(path.join(stage, 'INSTALL.json'), JSON.stringify({ manifest: plan.manifest, sha256: plan.sha256 }, null, 2) + '\n', { flag: 'wx' });
      fs.renameSync(stage, destination);
      return { status: 'installed', profile, id, sha256: plan.sha256, destination };
    } finally {
      if (exists(stage)) fs.rmSync(stage, { recursive: true, force: true });
    }
  });
}

function inventoryPack(root, prefix = '') {
  const paths = [];
  for (const item of fs.readdirSync(path.join(root, prefix), { withFileTypes: true })) {
    const relative = path.posix.join(prefix, item.name);
    requireThat(!item.isSymbolicLink(), `Unexpected link in pack: ${relative}`);
    if (item.isDirectory()) paths.push(`${relative}/`, ...inventoryPack(root, relative));
    else {
      requireThat(item.isFile(), `Unexpected pack file type: ${relative}`);
      paths.push(relative);
    }
  }
  return paths.sort(compare);
}

export function rollback(target, profile, id, expectedHash) {
  requireId(id);
  resolveProfile(profile);
  const packs = managedPath(target, profile, false);
  return locked(packs, id, () => {
    const destination = safeDirectory(path.join(packs, id));
    const { manifest, sha256 } = JSON.parse(regularFile(destination, 'INSTALL.json'));
    requireThat(sha256 === expectedHash && digest(JSON.stringify(manifest)) === sha256 && manifest.id === id && manifest.profile === profile, 'Rollback requires the original installation SHA-256');
    const expected = new Set(['INSTALL.json']);
    for (const file of manifest.files) {
      const segments = relativePath(file.path).split('/');
      for (let i = 1; i < segments.length; i++) expected.add(`${segments.slice(0, i).join('/')}/`);
      expected.add(file.path);
    }
    requireThat(JSON.stringify(inventoryPack(destination)) === JSON.stringify([...expected].sort(compare)), 'Pack has added or missing files or directories');
    for (const item of manifest.files) requireThat(digest(regularFile(destination, item.path)) === item.sha256, `Pack resource changed: ${item.path}`);
    const archive = fs.mkdtempSync(path.join(packs, '.rollback-'));
    const archived = path.join(archive, id);
    fs.renameSync(destination, archived);
    return { status: 'rolled-back', profile, id, archived };
  });
}

function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    profile: { type: 'string' }, id: { type: 'string' }, target: { type: 'string' }, apply: { type: 'string' }, kind: { type: 'string' }, type: { type: 'string' }, limit: { type: 'string' },
  } });
  const [command, ...args] = positionals;
  let result;
  if (command === 'profiles') result = profiles;
  else if (command === 'discover') {
    resolveProfile(values.profile);
    result = discover(readIndex(library), { values, positionals: args });
  } else if (command === 'install') {
    requireThat(values.target, 'Supply a target directory explicitly');
    const plan = createPlan(library, readIndex(library), { ...values, selections: args });
    result = values.apply ? install(plan, values.target, values.apply) : preview(plan, values.target);
  } else if (command === 'rollback') {
    requireThat(values.target && values.apply && !args.length, 'Specify target and original install hash');
    result = rollback(values.target, values.profile, values.id, values.apply);
  } else throw new Error('Expected profiles, discover, install or rollback');
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
