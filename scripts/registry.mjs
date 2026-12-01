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

export function relativePath(value) {
  requireThat(filled(value) && value.split('/').every((part) =>
    /^[\p{L}\p{N}_.+@ ()-]+$/u.test(part) && !/[. ]$/.test(part)
    && !/^\.(git|github|codex|agents)(?:$|\.)/i.test(part)
    && !/^\.(gitattributes|gitignore|gitmodules)$/i.test(part)
    && !/^agents(?:\.override)?\.md$/i.test(part)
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
  const { kind, repository, commit, sourcePath, licenses, licenseFiles, dependencies, changes, validation, review } = data;
  requireThat(['vendored', 'dependency'].includes(kind), 'UPSTREAM.md: invalid kind');
  githubRepository(repository);
  requireThat(typeof commit === 'string' && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(commit),
    'UPSTREAM.md: an exact Git commit is required');
  if (sourcePath !== '.') relativePath(sourcePath);
  requireThat(stringList(licenses) && licenses.length, 'UPSTREAM.md: applicable licenses are required');
  requireThat(stringList(licenseFiles) && licenseFiles.every((file) => files.includes(relativePath(file)))
    && !licenseFiles.some((file) => ['SKILL.md', 'UPSTREAM.md'].includes(file))
    && (kind !== 'vendored' || licenseFiles.length), 'UPSTREAM.md: include the applicable license and notice files');
  requireThat(stringList(dependencies), 'UPSTREAM.md: list dependencies (use [] when there are none)');
  requireThat([changes, validation, review].every(filled), 'UPSTREAM.md: record changes, validation, and security review');
}

function validateLinks(body, file, files) {
  const prose = body.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[~`]*[ \t]*$/gm, '')
    .replace(/`+[^`\n]*`+/g, '');
  const links = /\]\(\s*(?:<([^>\n]+)>|([^\s)]+))|^ {0,3}\[[^\]\n]+\]:\s*(?:<([^>\n]+)>|(\S+))/gm;
  for (const match of prose.matchAll(links)) {
    const url = match.slice(1).find((value) => value !== undefined);
    if (url.startsWith('#') || /^(?:https?:|mailto:)/i.test(url)) continue;
    const target = decodeURIComponent(url.split(/[?#]/, 1)[0]);
    requireThat(!/^(?:[a-z][\w+.-]*:|\/|\\)/i.test(target), `${file}: nonportable link ${url}`);
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), target)).replace(/\/$/, '');
    requireThat(resolved === '.' || files.includes(resolved) || files.some((entry) => entry.startsWith(resolved + '/')),
      `${file}: missing local link target ${url}`);
  }
}

export function readSkill(directory, name) {
  requireThat(validName(name), `Invalid skill name: ${name}`);
  relativePath(name);
  const files = inventory(directory);
  const read = (file) => {
    requireThat(files.includes(file), `Missing ${file}`);
    return frontmatter(decode(fs.readFileSync(path.join(directory, file))), file);
  };
  const { data, body } = read('SKILL.md');
  requireThat(data.name === name && typeof data.description === 'string' && data.description.trim() && body.trim(),
    'SKILL.md: expected matching name, description, and body');
  const upstream = read('UPSTREAM.md').data;
  validateProvenance(upstream, files);
  for (const file of files.filter((entry) => /\.md$/i.test(entry) && !upstream.licenseFiles.includes(entry))) {
    validateLinks(file === 'SKILL.md' ? body : decode(fs.readFileSync(path.join(directory, file))), file, files);
  }
  return {
    name,
    path: `skills/${name}/SKILL.md`,
    description: data.description.trim(),
    upstream,
    bodyHash: digest(body.trim().replace(/\s+/g, ' ')),
  };
}

export function loadRegistry(root, candidate) {
  const directory = path.join(root, 'skills');
  requireThat(fs.lstatSync(directory).isDirectory(), 'skills must be a real directory');
  const skills = [];
  const errors = [];
  const sources = new Map();
  const bodies = new Map();
  const existing = fs.readdirSync(directory).sort(compare);
  const names = candidate ? [...existing, candidate.name] : existing;
  requireThat(!candidate || !existing.some((name) => name.toLowerCase() === candidate.name),
    `Skill already exists: ${candidate?.name}`);
  for (const name of names) {
    try {
      const { bodyHash, ...skill } = candidate?.name === name ? candidate : readSkill(path.join(directory, name), name);
      const { repository, sourcePath, kind } = skill.upstream;
      const source = `${githubRepository(repository)}/${sourcePath}`;
      requireThat(!bodies.has(bodyHash), `skill instructions duplicate ${bodies.get(bodyHash)}`);
      requireThat(kind !== 'vendored' || !sources.has(source), `upstream skill path duplicates ${sources.get(source)}`);
      bodies.set(bodyHash, name);
      if (kind === 'vendored') sources.set(source, name);
      skills.push(skill);
    } catch (error) {
      errors.push(`${name}: ${error.message}`);
    }
  }
  requireThat(!errors.length, errors.join('\n'));
  return skills;
}
