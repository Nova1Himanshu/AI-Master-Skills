import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { discover, readIndex } from './discover.mjs';
import { compare, digest, relativePath, requireThat, validName } from './registry.mjs';
import { exists, maxBytes, regularFile, safeDirectory } from './portable-files.mjs';

export { exists, regularFile, safeDirectory } from './portable-files.mjs';

const library = fileURLToPath(new URL('../', import.meta.url));
const management = '.agent-portability';
const modes = new Set(['documentation', 'instructions', 'license', 'template', 'example']);
const profiles = JSON.parse(fs.readFileSync(new URL('../portability/profiles.json', import.meta.url), 'utf8'));
const byPath = (a, b) => compare(a.path, b.path);

function resolveProfile(id) {
  requireThat(typeof id === 'string' && Object.hasOwn(profiles, id), `Unsupported profile: ${id}`);
  return profiles[id];
}

function requireId(id) {
  requireThat(validName(id), 'Expected a portable pack ID');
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
  recoverUpdate(target, profile, id);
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

export function verifyPack(target, profile, id, expectedHash) {
  requireId(id);
  resolveProfile(profile);
  if (expectedHash !== undefined) requireThat(/^[a-f0-9]{64}$/.test(expectedHash), 'Expected a SHA-256 pack hash');
  const packs = managedPath(target, profile, false);
  return verifyPackDirectory(path.join(packs, id), profile, id, expectedHash);
}

function verifyPackDirectory(directory, profile, id, expectedHash, fileOptions) {
  const destination = safeDirectory(directory);
  const installed = JSON.parse(regularFile(destination, 'INSTALL.json', fileOptions));
  requireThat(installed.sha256 === digest(JSON.stringify(installed.manifest)), 'Installed manifest hash is invalid');
  requireThat(installed.manifest.id === id && installed.manifest.profile === profile, 'Installed pack identity does not match');
  if (expectedHash !== undefined) requireThat(installed.sha256 === expectedHash, 'Installed pack hash differs');
  const expected = new Set(['INSTALL.json']);
  for (const file of installed.manifest.files) {
    const segments = relativePath(file.path).split('/');
    for (let i = 1; i < segments.length; i++) expected.add(`${segments.slice(0, i).join('/')}/`);
    expected.add(file.path);
  }
  requireThat(JSON.stringify(inventoryPack(destination)) === JSON.stringify([...expected].sort(compare)),
    'Pack has added or missing files or directories');
  for (const item of installed.manifest.files) {
    requireThat(digest(regularFile(destination, item.path, fileOptions)) === item.sha256, `Pack resource changed: ${item.path}`);
  }
  return { status: 'verified', profile, id, sha256: installed.sha256, destination };
}

function updateReceiptName(id) {
  return `.update-${id}.json`;
}

function updateStageName(id, candidateHash) {
  return `.update-stage-${id}-${candidateHash.slice(0, 16)}`;
}

function updateArchiveName(id, candidateHash) {
  return `.rollback-update-${id}-${candidateHash.slice(0, 16)}`;
}

function writeUpdateReceipt(packs, id, record) {
  const receipt = { ...record, sha256: digest(JSON.stringify(record)) };
  fs.writeFileSync(path.join(packs, updateReceiptName(id)),
    JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx', mode: 0o644 });
  return receipt;
}

function readUpdateReceipt(packs, id) {
  const name = updateReceiptName(id);
  if (!exists(path.join(packs, name))) return null;
  const receipt = JSON.parse(regularFile(packs, name));
  requireThat(receipt && receipt.version === 1, 'Ambiguous update receipt');
  requireThat(receipt.profile && receipt.id === id, 'Tampered update receipt identity');
  requireThat(typeof receipt.previousSha256 === 'string' && /^[a-f0-9]{64}$/.test(receipt.previousSha256),
    'Tampered update receipt previous hash');
  requireThat(typeof receipt.candidateSha256 === 'string' && /^[a-f0-9]{64}$/.test(receipt.candidateSha256),
    'Tampered update receipt candidate hash');
  requireThat(typeof receipt.stage === 'string' && receipt.stage === updateStageName(id, receipt.candidateSha256),
    'Tampered update receipt stage path');
  requireThat(typeof receipt.archive === 'string' && receipt.archive === updateArchiveName(id, receipt.candidateSha256),
    'Tampered update receipt archive path');
  requireThat(['prepared', 'archived', 'committed'].includes(receipt.phase),
    'Ambiguous update receipt phase');
  const { sha256, ...record } = receipt;
  requireThat(typeof sha256 === 'string' && sha256 === digest(JSON.stringify(record)),
    'Tampered update receipt checksum');
  return receipt;
}

function removeUpdateReceipt(packs, id) {
  const receipt = path.join(packs, updateReceiptName(id));
  if (exists(receipt)) fs.unlinkSync(receipt);
}

function packDirectory(packs, name) {
  const result = path.join(packs, name);
  requireThat(relativePath(name).startsWith('.') &&
    path.dirname(result) === packs && !name.includes('/') && !name.includes('\\'),
    'Unsafe update recovery path');
  return result;
}

function staleStagingState(packs, id) {
  if (!exists(packs)) return null;
  const prefix = `.update-stage-${id}-`;
  const matches = fs.readdirSync(packs).filter((name) => name.startsWith(prefix));
  return matches.length ? matches : null;
}

function recoverPendingUpdate(packs, id, profile, target) {
  const receipt = readUpdateReceipt(packs, id);
    if (!receipt) {
      const stale = staleStagingState(packs, id);
      if (stale) {
        const destination = path.join(packs, id);
        const hasArchive = fs.readdirSync(packs).some((name) =>
          name.startsWith(`.rollback-update-${id}-`));
        requireThat(exists(destination) && !hasArchive,
          `Ambiguous update state: unowned staging directory ${stale.join(', ')}`);
        for (const name of stale) fs.rmSync(path.join(packs, name), { recursive: true, force: true });
        const installed = JSON.parse(regularFile(destination, 'INSTALL.json'));
        return { status: 'recovered-unchanged', profile, id, sha256: installed.sha256 };
      }
      return { status: 'no-recovery-needed', profile, id };
    }

    const stage = packDirectory(packs, receipt.stage);
    const archive = packDirectory(packs, receipt.archive);
    const destination = path.join(packs, id);
    const oldPack = path.join(archive, id);

    const stageExists = exists(stage);
    const archiveExists = exists(archive);
    const destinationExists = exists(destination);
    const archiveEntries = archiveExists ? fs.readdirSync(safeDirectory(archive)) : [];
    const oldPackExists = archiveEntries.length === 1 && archiveEntries[0] === id;
    requireThat(archiveEntries.length === 0 || oldPackExists, 'Unexpected contents in update archive');
    if (oldPackExists) {
      verifyPackDirectory(oldPack, profile, id, receipt.previousSha256, { rejectHardLinks: true });
    } else {
      requireThat(receipt.phase === 'prepared' && destinationExists, 'Update archive is missing the previous pack');
      verifyPackDirectory(destination, profile, id, receipt.previousSha256);
    }

    if (receipt.phase === 'prepared') {
      if (!oldPackExists) {
        if (stageExists) fs.rmSync(stage, { recursive: true, force: true });
        if (archiveExists) fs.rmdirSync(archive);
        removeUpdateReceipt(packs, id);
        return { status: 'recovered-unchanged', profile, id, sha256: receipt.previousSha256 };
      }
      if (!destinationExists && stageExists) {
        fs.renameSync(oldPack, destination);
        fs.rmSync(stage, { recursive: true, force: true });
        fs.rmdirSync(archive);
        removeUpdateReceipt(packs, id);
        return { status: 'recovered-restored', profile, id, sha256: receipt.previousSha256 };
      }
      requireThat(false, 'Ambiguous update state: prepared transaction has conflicting paths');
    }

    if (receipt.phase === 'archived') {
      if (!destinationExists && stageExists) {
        fs.renameSync(oldPack, destination);
        fs.rmSync(stage, { recursive: true, force: true });
        fs.rmdirSync(archive);
        removeUpdateReceipt(packs, id);
        return { status: 'recovered-restored', profile, id, sha256: receipt.previousSha256 };
      }
      if (destinationExists && !stageExists) {
        let candidateValid = false;
        try {
          verifyPack(target, profile, id, receipt.candidateSha256);
          candidateValid = true;
        } catch {
          candidateValid = false;
        }
        if (candidateValid) {
          removeUpdateReceipt(packs, id);
          return { status: 'recovered-committed', profile, id, sha256: receipt.candidateSha256, archived: oldPack };
        }
        fs.rmSync(destination, { recursive: true, force: true });
        fs.renameSync(oldPack, destination);
        fs.rmdirSync(archive);
        removeUpdateReceipt(packs, id);
        return { status: 'recovered-restored', profile, id, sha256: receipt.previousSha256 };
      }
      requireThat(false,
        'Ambiguous update state: archived transaction has conflicting paths');
    }

    if (receipt.phase === 'committed') {
      if (destinationExists && !stageExists) {
        let candidateValid = false;
        try {
          verifyPack(target, profile, id, receipt.candidateSha256);
          candidateValid = true;
        } catch {
          candidateValid = false;
        }
        requireThat(candidateValid, 'Tampered committed update state');
        removeUpdateReceipt(packs, id);
        return { status: 'recovered-committed', profile, id, sha256: receipt.candidateSha256, archived: oldPack };
      }
      requireThat(false, 'Ambiguous update state: committed transaction has conflicting paths');
    }

    throw new Error('Ambiguous update state');
}

export function recoverUpdate(target, profile, id) {
  requireId(id);
  resolveProfile(profile);
  const packs = managedPath(target, profile, false);
  return locked(packs, id, () => recoverPendingUpdate(packs, id, profile, target));
}

export function updatePack(plan, target, previousHash, expectedHash) {
  requireThat(typeof previousHash === 'string' && /^[a-f0-9]{64}$/.test(previousHash),
    'Update requires the exact installed SHA-256');
  requireThat(expectedHash === plan.sha256 && digest(JSON.stringify(plan.manifest)) === plan.sha256,
    'Update requires the exact candidate preview SHA-256');
  requireThat(!plan.manifest.blocked.length, 'Plan includes resources unsupported for passive installation');
  requireThat(previousHash !== plan.sha256, 'Candidate pack is identical to the installed hash');
  const { profile, id } = plan.manifest;
  requireId(id);
  resolveProfile(profile);
  const written = [...plan.payload.values()].map(({ meta }) => meta).sort(byPath);
  requireThat(JSON.stringify(written) === JSON.stringify(plan.manifest.files), 'Update payload differs from preview');
  for (const { bytes, meta } of plan.payload.values()) {
    requireThat(relativePath(meta.path).startsWith('resources/') && digest(bytes) === meta.sha256,
      'Update payload changed after preview');
  }
  const packs = managedPath(target, profile, true);
  return locked(packs, id, () => {
    const preexisting = recoverPendingUpdate(packs, id, profile, target);
    if (preexisting.status !== 'no-recovery-needed') {
      requireThat(preexisting.status === 'recovered-unchanged' &&
        preexisting.sha256 === previousHash,
        `Update recovery conflict: ${preexisting.status}`);
    }
    const destination = path.join(packs, id);
    requireThat(exists(destination), `No installed pack to update: ${id}`);
    const current = JSON.parse(regularFile(destination, 'INSTALL.json'));
    requireThat(current.sha256 === digest(JSON.stringify(current.manifest)), 'Current pack manifest hash is invalid');
    requireThat(current.sha256 === previousHash, 'Update requires the exact installed SHA-256');
    verifyPack(target, profile, id, current.sha256);

    const stageName = updateStageName(id, plan.sha256);
    const archiveName = updateArchiveName(id, plan.sha256);
    const stage = packDirectory(packs, stageName);
    const archive = packDirectory(packs, archiveName);
    const archived = path.join(archive, id);
    requireThat(!exists(stage) && !exists(archive), 'Ambiguous update staging state');
    fs.mkdirSync(stage);
    let preserveRecoveryState = false;
    try {
      for (const { bytes, meta } of plan.payload.values()) {
        const file = path.join(stage, meta.path);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, bytes, { flag: 'wx', mode: 0o644 });
      }
      fs.writeFileSync(path.join(stage, 'INSTALL.json'),
        JSON.stringify({ manifest: plan.manifest, sha256: plan.sha256 }, null, 2) + '\n',
        { flag: 'wx', mode: 0o644 });
      try {
        writeUpdateReceipt(packs, id, {
          version: 1, profile, id, previousSha256: previousHash,
          candidateSha256: plan.sha256, stage: stageName, archive: archiveName, phase: 'prepared',
        });
        fs.mkdirSync(archive);
        fs.renameSync(destination, archived);
        removeUpdateReceipt(packs, id);
        writeUpdateReceipt(packs, id, {
          version: 1, profile, id, previousSha256: previousHash,
          candidateSha256: plan.sha256, stage: stageName, archive: archiveName, phase: 'archived',
        });
        fs.renameSync(stage, destination);
        verifyPack(target, profile, id, plan.sha256);
        removeUpdateReceipt(packs, id);
        writeUpdateReceipt(packs, id, {
          version: 1, profile, id, previousSha256: previousHash,
          candidateSha256: plan.sha256, stage: stageName, archive: archiveName, phase: 'committed',
        });
        removeUpdateReceipt(packs, id);
        return { status: 'updated', profile, id, sha256: plan.sha256,
          previousSha256: current.sha256, destination, archived };
      } catch (error) {
        try {
          recoverPendingUpdate(packs, id, profile, target);
        } catch (recoveryError) {
          preserveRecoveryState = true;
          throw new Error(`${error.message}; Update recovery failed: ${recoveryError.message}`);
        }
        throw error;
      }
    } finally {
      if (!preserveRecoveryState && exists(stage)) fs.rmSync(stage, { recursive: true, force: true });
    }
  });
}

function main() {
  const rawArgs = process.argv.slice(2);
  if (!rawArgs.length || rawArgs[0] === '--help' || rawArgs[0] === '-h') {
    console.log(`Usage:
  npm run setup -- profiles
  npm run setup -- discover --profile <profile> [terms...] [--kind <kind>] [--limit <1-20>]
  npm run setup -- install --profile <profile> --id <pack-id> --target <workspace> [entry...]
  npm run setup -- install --profile <profile> --id <pack-id> --target <workspace> [entry...] --apply <PREVIEW_SHA256>
  npm run setup -- verify --profile <profile> --id <pack-id> --target <workspace> [--apply <INSTALLED_SHA256>]
  npm run setup -- update --profile <profile> --id <pack-id> --target <workspace> [entry...]
  npm run setup -- update --profile <profile> --id <pack-id> --target <workspace> [entry...] --apply <CANDIDATE_SHA256> --previous <INSTALLED_SHA256>
  npm run setup -- recover --profile <profile> --id <pack-id> --target <workspace>
  npm run setup -- rollback --profile <profile> --id <pack-id> --target <workspace> --apply <INSTALLED_SHA256>`);
    return;
  }
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    profile: { type: 'string' }, id: { type: 'string' }, target: { type: 'string' }, apply: { type: 'string' }, previous: { type: 'string' }, kind: { type: 'string' }, type: { type: 'string' }, limit: { type: 'string' },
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
  } else if (command === 'verify') {
    requireThat(values.target && values.profile && values.id, 'Specify target, profile and pack id');
    result = verifyPack(values.target, values.profile, values.id, values.apply);
  } else if (command === 'update') {
    requireThat(values.target && values.profile && values.id, 'Specify target, profile and pack id');
    const plan = createPlan(library, readIndex(library), { ...values, selections: args });
    result = preview(plan, values.target);
    if (values.apply) result = updatePack(plan, values.target, values.previous, values.apply);
  } else if (command === 'recover') {
    requireThat(values.target && values.profile && values.id, 'Specify target, profile and pack id');
    result = recoverUpdate(values.target, values.profile, values.id);
  } else if (command === 'rollback') {
    requireThat(values.target && values.apply && !args.length, 'Specify target and original install hash');
    result = rollback(values.target, values.profile, values.id, values.apply);
  } else throw new Error('Expected profiles, discover, install, verify, update, recover or rollback');
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
