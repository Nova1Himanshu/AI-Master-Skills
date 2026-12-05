import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parseDocument } from 'yaml';

export const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
export const digest = (value) => createHash('sha256').update(value).digest('hex');
export const requireThat = (condition, message) => {
  if (!condition) throw new Error(message);
};
export const validName = (name) => typeof name === 'string'
  && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) && name.length <= 64;
const filled = (value) => typeof value === 'string' && value.trim() === value && value.length > 0;
const stringList = (value) => Array.isArray(value) && value.every(filled);
const decoder = new TextDecoder('utf-8', { fatal: true });
export const decode = (bytes) => decoder.decode(bytes);

// Git object paths are read literally and never used as filesystem destinations.
export function upstreamPath(value) {
  requireThat(typeof value === 'string' && !/^[a-z]:|[\\\u0000-\u001f\u007f]/i.test(value)
    && value.split('/').every((part) => part && part !== '.' && part !== '..'),
  `Unsafe upstream Git path: ${JSON.stringify(value)}`);
  return value;
}

export function relativePath(value) {
  requireThat(filled(value) && (!/(?:^|\/)skill\.md$/i.test(value) || value === 'SKILL.md') && value.split('/').every((part) =>
    /^[^<>:"\\|?*\u0000-\u001f\u007f]+$/u.test(part) && !/[. ]$/.test(part)
    && !/^\.(git|github|codex|agents?)(?:$|\.)/i.test(part)
    && !/^\.(gitattributes|gitignore|gitmodules)$/i.test(part)
    && !/^(?:agents(?:\.override)?|claude(?:\.local)?|gemini|codex)\.md$/i.test(part)
    && !/^\.(?:claude|gemini|cursor)(?:$|\.)/i.test(part)
    && !/^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(part)),
  `Unsafe or nonportable relative path: ${JSON.stringify(value)}`);
  return value;
}

export function githubRepository(value) {
  const match = typeof value === 'string'
    && /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i.exec(value);
  requireThat(match && ![match[1], match[2]].some((part) => ['.', '..'].includes(part)),
    `Expected a GitHub repository URL: ${JSON.stringify(value)}`);
  return `https://github.com/${match[1].toLowerCase()}/${match[2].toLowerCase()}`;
}

export function frontmatter(content, filename) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/.exec(content);
  requireThat(match, `${filename}: missing YAML frontmatter`);
  const yaml = parseDocument(match[1]);
  requireThat(!yaml.errors.length && !yaml.warnings.length,
    `${filename}: ${[...yaml.errors, ...yaml.warnings].map(({ message }) => message).join(' / ')}`);
  const data = yaml.toJS({ maxAliasCount: 0 });
  requireThat(data && typeof data === 'object' && !Array.isArray(data), `${filename}: expected a mapping`);
  return { data, body: match[2] };
}

export function inventory(directory, prefix = '', seen = new Set()) {
  requireThat(fs.lstatSync(directory).isDirectory(), `${directory}: expected a real directory`);
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => compare(a.name, b.name))) {
    const relative = relativePath(prefix + entry.name);
    const portable = relative.normalize('NFC').toLowerCase();
    requireThat(!seen.has(portable), `Case or Unicode path collision: ${relative}`);
    seen.add(portable);
    requireThat(entry.isDirectory() || entry.isFile(), `Unsupported file type: ${relative}`);
    if (entry.isDirectory()) files.push(...inventory(path.join(directory, entry.name), relative + '/', seen));
    else files.push(relative);
  }
  return files;
}

export function validateProvenance(data, files) {
  const { kind, repository, commit, sourcePath, sourceKind, licenses, licenseFiles, dependencies, changes, validation, review } = data;
  requireThat(['vendored', 'dependency'].includes(kind), 'UPSTREAM.md: invalid kind');
  githubRepository(repository);
  requireThat(typeof commit === 'string' && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(commit),
    'UPSTREAM.md: an exact Git commit is required');
  if (sourcePath !== '.') upstreamPath(sourcePath);
  requireThat(sourceKind === undefined || sourceKind === 'tree' || (sourceKind === 'blob' && sourcePath !== '.'),
    'UPSTREAM.md: invalid source object kind');
  requireThat(stringList(licenses) && licenses.length, 'UPSTREAM.md: applicable licenses are required');
  requireThat(stringList(licenseFiles) && licenseFiles.every((file) => files.includes(relativePath(file)))
    && !licenseFiles.some((file) => ['SKILL.md', 'UPSTREAM.md'].includes(file))
    && (kind !== 'vendored' || licenseFiles.length), 'UPSTREAM.md: include the applicable license and notice files');
  requireThat(stringList(dependencies), 'UPSTREAM.md: list dependencies (use [] when there are none)');
  requireThat([changes, validation, review].every(filled), 'UPSTREAM.md: record changes, validation, and security review');
}

function validateLinks(body, file, files, upstream) {
  const prose = body.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[~`]*[ \t]*$/gm, '')
    .replace(/`+[^`\n]*`+/g, '');
  const links = /\]\(\s*(?:<([^>\n]+)>|([^\s)]+))|^ {0,3}\[[^\]\n]+\]:\s*(?:<([^>\n]+)>|(\S+))/gm;
  for (const match of prose.matchAll(links)) {
    const url = match.slice(1).find((value) => value !== undefined);
    if (url.startsWith('#') || /^(?:https?:|mailto:)/i.test(url)) continue;
    const target = decodeURIComponent(url.split(/[?#]/, 1)[0]);
    requireThat(!/^(?:[a-z][\w+.-]*:|\/|\\)/i.test(target), `${file}: nonportable link ${url}`);
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), target)).replace(/\/$/, '');
    const original = upstream.fileMap?.[file]?.sourcePath;
    const upstreamTarget = original && path.posix.normalize(path.posix.join(path.posix.dirname(original), target)).replace(/\/$/, '');
    const references = (entry) => entry === upstreamTarget || entry.startsWith(upstreamTarget + '/');
    const mapped = upstreamTarget && Object.values(upstream.fileMap).some(({ sourcePath }) => references(sourcePath));
    const omitted = upstreamTarget && upstream.catalog?.omittedResources?.some(({ sourcePath }) =>
      references(sourcePath) || upstreamTarget.startsWith(sourcePath + '/'));
    requireThat(resolved === '.' || files.includes(resolved) || files.some((entry) => entry.startsWith(resolved + '/')) || mapped || omitted,
      `${file}: missing local link target ${url}`);
  }
}

export const catalogKinds = ['skill', 'tool', 'knowledge', 'workflow', 'example', 'project'];
export const resourceTypes = [
  'instructions', 'script', 'template', 'documentation', 'license', 'workflow',
  'example', 'project', 'dependency', 'configuration', 'asset',
];
const record = (value) => value && typeof value === 'object' && !Array.isArray(value);

function resourceType(file, upstream) {
  if (upstream.licenseFiles.includes(file)) return 'license';
  if (file === 'SKILL.md') return 'instructions';
  if (upstream.fileMap?.[file]?.sourcePath.toLowerCase().startsWith('.github/workflows/')) return 'workflow';
  if (/^(?:examples|evals)\//i.test(file)) return 'example';
  if (/^(?:templates)\/|template\./i.test(file)) return 'template';
  if (/^(?:package(?:-lock)?\.json|requirements[^/]*\.txt|pyproject\.toml|Cargo\.(?:toml|lock))$/i.test(path.posix.basename(file))) return 'dependency';
  if (/^scripts\/|\.(?:[cm]?[jt]s|tsx|py|sh|ps1|rb|lua|luau|gd)$/i.test(file)) return 'script';
  if (/\.md$/i.test(file)) return 'documentation';
  if (/\.(?:ya?ml|json|toml|ini)$/i.test(file)) return 'configuration';
  return 'asset';
}

function readCatalog(upstream, files) {
  const { fileMap, catalog = {} } = upstream;
  requireThat(record(catalog), 'UPSTREAM.md: catalog must be a mapping');
  const {
    kind = 'skill', description, capabilities = [], compatibility = [],
    entryPoints = kind === 'skill' ? ['SKILL.md'] : [], verification = 'unverified',
    omittedResources, resources = {},
  } = catalog;
  requireThat(catalogKinds.includes(kind) && (description === undefined ? kind === 'skill' : filled(description)),
    'Catalog requires a valid kind and a description for non-skill entries');
  requireThat(stringList(capabilities) && stringList(compatibility), 'Catalog capabilities and compatibility must be string arrays');
  requireThat(stringList(entryPoints) && entryPoints.length && new Set(entryPoints).size === entryPoints.length
    && entryPoints.every((file) => file !== 'UPSTREAM.md' && files.includes(relativePath(file)) && !upstream.licenseFiles.includes(file)),
  'Catalog entry points must be unique existing resource paths');
  requireThat(kind !== 'skill' || entryPoints.includes('SKILL.md'), 'Native skill entry points must include SKILL.md');
  requireThat(kind === 'skill' || !files.includes('SKILL.md'), 'Non-skill entries must keep SKILL.md under a non-discoverable resource name');
  requireThat(['unverified', 'static', 'tested'].includes(verification), 'Invalid catalog verification status');
  requireThat(record(resources) && Object.entries(resources).every(([file, details]) =>
    files.includes(relativePath(file)) && record(details)
    && (details.type === undefined || resourceTypes.includes(details.type))
    && (details.description === undefined || filled(details.description))
    && (details.capabilities === undefined || stringList(details.capabilities))
    && (details.requires === undefined || (stringList(details.requires) && details.requires.every((target) =>
      target !== file && target !== 'UPSTREAM.md' && files.includes(relativePath(target)))))
    && (details.licenses === undefined || (stringList(details.licenses) && details.licenses.every((license) =>
      upstream.licenses.includes(license))))), 'Invalid catalog resource metadata');
  if (fileMap !== undefined) {
    requireThat(record(fileMap) && Object.entries(fileMap).every(([file, details]) => file !== 'UPSTREAM.md'
      && files.includes(relativePath(file)) && record(details) && upstreamPath(details.sourcePath)
      && ['100644', '100755'].includes(details.mode) && /^[0-9a-f]{64}$/.test(details.sha256)), 'Invalid upstream file map');
    requireThat(files.every((file) => file === 'UPSTREAM.md' || Object.hasOwn(fileMap, file) || file === 'SKILL.md'),
      'Catalog contains files missing from the upstream file map');
  }
  requireThat(omittedResources === undefined || (Array.isArray(omittedResources)
    && omittedResources.every((item) => record(item) && upstreamPath(item.sourcePath) && filled(item.reason))
    && new Set(omittedResources.map((item) => item.sourcePath)).size === omittedResources.length
    && omittedResources.every((item) => !Object.values(fileMap ?? {}).some(({ sourcePath }) => item.sourcePath === sourcePath))),
  'Invalid or already retained omitted resource');
  const entries = files.filter((file) => file !== 'UPSTREAM.md').map((file) => {
    const override = Object.hasOwn(resources, file) ? resources[file] : {};
    const source = Object.hasOwn(fileMap ?? {}, file) ? fileMap[file] : null;
    return { path: file, type: override.type ?? resourceType(file, upstream),
      description: override.description ?? '', capabilities: override.capabilities ?? [],
      requires: override.requires ?? [], licenses: override.licenses ?? [], source };
  });
  return {
    kind, description, capabilities, compatibility, entryPoints, resources: entries,
    resourceTypes: [...new Set(entries.map(({ type }) => type))].sort(compare),
    verification: { status: verification, registry: 'passed', summary: upstream.validation },
    omittedResources: omittedResources ?? [],
    omissionsRecorded: omittedResources !== undefined,
  };
}

export function readSkill(directory, name) {
  requireThat(validName(name), `Invalid skill name: ${name}`);
  relativePath(name);
  const files = inventory(directory);
  const read = (file) => {
    requireThat(files.includes(file), `Missing ${file}`);
    return frontmatter(decode(fs.readFileSync(path.join(directory, file))), file);
  };
  const upstream = read('UPSTREAM.md').data;
  validateProvenance(upstream, files);
  const catalog = readCatalog(upstream, files);
  const { catalog: _catalog, fileMap: _fileMap, ...provenance } = upstream;
  const native = catalog.kind === 'skill';
  const { data, body } = native ? read('SKILL.md') : {};
  if (native) requireThat(data.name === name && typeof data.description === 'string' && data.description.trim() && body.trim(),
    'SKILL.md: expected matching name, description, and body');
  for (const file of files.filter((entry) => /\.md$/i.test(entry) && !upstream.licenseFiles.includes(entry))) {
    validateLinks(native && file === 'SKILL.md' ? body : decode(fs.readFileSync(path.join(directory, file))), file, files, upstream);
  }
  return {
    ...catalog,
    name,
    path: `skills/${name}/${catalog.entryPoints[0]}`,
    description: catalog.description ?? data.description.trim(),
    dependencies: upstream.dependencies,
    upstream: provenance,
    bodyHash: native ? digest(body.trim().replace(/\s+/g, ' ')) : null,
  };
}

export function loadRegistry(root, candidate) {
  const directory = path.join(root, 'skills');
  requireThat(fs.lstatSync(directory).isDirectory(), 'skills must be a real directory');
  const policyPath = path.join(root, 'catalog-activation.json');
  const referenceOnly = fs.existsSync(policyPath) ? JSON.parse(fs.readFileSync(policyPath, 'utf8')) : {};
  requireThat(record(referenceOnly) && Object.entries(referenceOnly).every(([name, reason]) => validName(name) && filled(reason)),
    'catalog-activation.json must map skill names to review reasons');
  const skills = [];
  const errors = [];
  const sources = new Map();
  const bodies = new Map();
  const existing = fs.readdirSync(directory).sort(compare);
  const names = candidate ? [...existing, candidate.name] : existing;
  requireThat(Object.keys(referenceOnly).every((name) => names.includes(name)),
    'catalog-activation.json refers to an absent entry');
  requireThat(!candidate || !existing.some((name) => name.toLowerCase() === candidate.name),
    `Skill already exists: ${candidate?.name}`);
  for (const name of names) {
    try {
      const { bodyHash, ...skill } = candidate?.name === name ? candidate : readSkill(path.join(directory, name), name);
      const { repository, sourcePath, kind } = skill.upstream;
      const source = `${githubRepository(repository)}/${sourcePath}`;
      requireThat(!bodyHash || !bodies.has(bodyHash), `skill instructions duplicate ${bodies.get(bodyHash)}`);
      requireThat(kind !== 'vendored' || !sources.has(source), `upstream skill path duplicates ${sources.get(source)}`);
      if (bodyHash) bodies.set(bodyHash, name);
      if (kind === 'vendored') sources.set(source, name);
      const reason = Object.hasOwn(referenceOnly, name) ? referenceOnly[name] : undefined;
      skills.push({ ...skill, activation: skill.kind === 'skill' && !reason ? 'manual' : 'reference',
        ...(reason ? { activationReason: reason } : {}) });
    } catch (error) {
      errors.push(`${name}: ${error.message}`);
    }
  }
  requireThat(!errors.length, errors.join('\n'));
  return skills;
}
