import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { catalogVersion, discover, readIndex } from './discover.mjs';
import { importSkill } from './import.mjs';
import { githubRepository, inventory, loadRegistry, requireThat } from './registry.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const start = '<!-- skill-index:start -->';
const end = '<!-- skill-index:end -->';
const usage = `Usage:
  node scripts/skills.mjs validate
  node scripts/skills.mjs index [--check]
  node scripts/skills.mjs discover [terms...] [--kind <kind>] [--type <resource-type>] [--compatibility <tag>] [--limit <1-20>]
  node scripts/skills.mjs inspect <name>
  node scripts/skills.mjs import <manifest.json> <upstream-checkout> [--apply <fingerprint>]
  node scripts/skills.mjs sync (<name> | --all) [--target <skills-directory>] [--apply]`;
const linkPath = (value) => value.split('/').map(encodeURIComponent).join('/');

function tableCell(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/[\\|`*_[\]]/g, '\\$&').replace(/\s+/g, ' ');
}

function writeIndexFile(filename, generated, check) {
  const current = fs.existsSync(filename) ? fs.readFileSync(filename, 'utf8') : '';
  if (generated === current.replace(/\r\n/g, '\n')) return;
  requireThat(!check, `${path.basename(filename)} is stale. Run npm run index:generate.`);
  const temporary = `${filename}.${randomUUID()}.tmp`;
  try {
    fs.writeFileSync(temporary, generated, { flag: 'wx' });
    fs.renameSync(temporary, filename);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

function index(root, skills, check) {
  const catalogFile = path.join(root, 'docs', 'catalog.md');
  requireThat(fs.existsSync(catalogFile), 'docs/catalog.md requires a catalog generation target');
  const text = fs.readFileSync(catalogFile, 'utf8').replace(/\r\n/g, '\n');
  requireThat(text.split(start).length === 2 && text.split(end).length === 2 && text.indexOf(start) < text.indexOf(end),
    'docs/catalog.md requires one ordered pair of skill-index markers');
  const rows = [
    '| Entry | Kind | Activation | Use it for | Upstream pin | Licenses | Validation |',
    '| --- | --- | --- | --- | --- | --- | --- |',
  ];
  for (const { name, path: skillPath, description, upstream, kind, activation } of skills) {
    const { repository, commit, sourcePath, sourceKind, licenses, validation } = upstream;
    const source = githubRepository(repository);
    const pinned = sourcePath === '.' ? `${source}/commit/${commit}`
      : `${source}/${sourceKind ?? 'tree'}/${commit}/${linkPath(sourcePath)}`;
    rows.push(`| [${name}](<../${linkPath(skillPath)}>) | ${kind} | ${activation} | ${tableCell(description)} | [${commit.slice(0, 12)}](<${pinned}>) | ${tableCell(licenses.join(', '))} | ${tableCell(validation)} |`);
  }
  writeIndexFile(path.join(root, 'SKILL_INDEX.json'), JSON.stringify({ version: catalogVersion, skills }, null, 2) + '\n', check);
  writeIndexFile(catalogFile, text.slice(0, text.indexOf(start) + start.length) + '\n' + rows.join('\n') + '\n'
    + text.slice(text.indexOf(end)), check);
  console.log(`Indexes ${check ? 'verified' : 'generated'} for ${skills.length} skill(s).`);
}

function within(location, parent) {
  const relative = path.relative(parent, location);
  return relative === '' || (!path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep));
}

function sync(root, skills, [selection, ...options]) {
  const selected = skills.find(({ name }) => name === selection);
  requireThat(selected?.kind !== 'skill' || selected.activation !== 'reference',
    `Reference-only skill: ${selection}. Review its catalog record before considering activation.`);
  const native = skills.filter(({ activation }) => activation === 'manual');
  const chosen = selection === '--all' ? native : native.filter(({ name }) => name === selection);
  requireThat(selection === '--all' || chosen.length, `Unknown native skill: ${selection ?? '(missing)'}`);
  let apply = false;
  let destination;
  while (options.length) {
    const option = options.shift();
    if (option === '--apply' && !apply) apply = true;
    else if (option === '--target' && !destination) {
      destination = options.shift();
      requireThat(destination && !destination.startsWith('--'), '--target requires a directory');
    } else throw new Error(`Invalid sync option: ${option}`);
  }
  const target = path.resolve(destination ?? path.join(process.env.CODEX_HOME || path.join(os.homedir(), '.codex'), 'skills'));
  const repo = fs.realpathSync(root);
  const targetExists = fs.existsSync(target);
  // Resolve the closest existing ancestor before creating directories through it.
  let ancestor = target;
  while (!fs.existsSync(ancestor)) ancestor = path.dirname(ancestor);
  const resolvedTarget = path.resolve(fs.realpathSync(ancestor), path.relative(ancestor, target));
  requireThat(!within(resolvedTarget, repo) && !within(repo, resolvedTarget), 'Sync target must be separate from this repository');
  if (targetExists) requireThat(fs.lstatSync(target).isDirectory(), 'Sync target must be a real directory');
  const installed = new Map((targetExists ? fs.readdirSync(target) : []).map((name) => [name.toLowerCase(), name]));
  const pending = [];
  for (const { name } of chosen) {
    const source = path.join(root, 'skills', name);
    const files = inventory(source);
    const prior = installed.get(name);
    if (prior !== undefined) {
      const existing = path.join(target, prior);
      requireThat(prior === name && fs.lstatSync(existing).isDirectory(), `Existing skill conflicts with ${name}: ${existing}`);
      const existingFiles = inventory(existing);
      requireThat(existingFiles.length === files.length && files.every((file) => existingFiles.includes(file)
        && fs.readFileSync(path.join(source, file)).equals(fs.readFileSync(path.join(existing, file)))),
      `Existing skill differs: ${existing}`);
      console.log(`Already synchronized: ${existing}`);
      continue;
    }
    pending.push({ source, files, output: path.join(target, name) });
  }
  for (const { source, files, output } of pending) {
    if (!apply) {
      console.log(`Would install: ${output}`);
      continue;
    }
    fs.mkdirSync(target, { recursive: true });
    fs.mkdirSync(output);
    try {
      // Copy the entry point last so Codex only discovers a complete skill.
      for (const file of [...files.filter((entry) => entry !== 'SKILL.md'), 'SKILL.md']) {
        const outputFile = path.join(output, file);
        fs.mkdirSync(path.dirname(outputFile), { recursive: true });
        const sourceFile = path.join(source, file);
        fs.copyFileSync(sourceFile, outputFile, fs.constants.COPYFILE_EXCL);
        if (process.platform !== 'win32') fs.chmodSync(outputFile, fs.statSync(sourceFile).mode & 0o777);
      }
    } catch (error) {
      fs.rmSync(output, { recursive: true, force: true });
      throw error;
    }
    console.log(`Installed: ${output}`);
  }
}

try {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'validate' && args.length === 0) {
    console.log(`Validated ${loadRegistry(root).length} skill(s). No duplicates found.`);
  } else if (command === 'index' && (!args.length || (args.length === 1 && args[0] === '--check'))) {
    index(root, loadRegistry(root), args.length > 0);
  } else if (command === 'discover') {
    const options = { ...Object.fromEntries(['kind', 'type', 'compatibility', 'limit'].map((name) => [name, { type: 'string' }])), any: { type: 'boolean' } };
    console.log(JSON.stringify(discover(readIndex(root), parseArgs({ args, options, allowPositionals: true })), null, 2));
  } else if (command === 'inspect' && args.length === 1) {
    const entry = readIndex(root).find(({ name }) => name === args[0]);
    requireThat(entry, `Unknown catalog entry: ${args[0]}`);
    console.log(JSON.stringify(entry, null, 2));
  } else if (command === 'import' && (args.length === 2 || (args.length === 4 && args[2] === '--apply'))) {
    importSkill(root, args[0], args[1], args[3]);
  } else if (command === 'sync') {
    sync(root, loadRegistry(root), args);
  } else if (command === '--help' || !command) {
    console.log(usage);
  } else {
    throw new Error(usage);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
