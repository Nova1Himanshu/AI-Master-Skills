import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const files = [
  'README.md',
  'AGENTS.md',
  'START-HERE.md',
  'AIES.md',
  'AIES-ROUTER.md',
];
for (const entry of fs.readdirSync(path.join(root, 'docs'), { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.md')) files.push(`docs/${entry.name}`);
}
for (const entry of fs.readdirSync(path.join(root, 'frameworks'), { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.md')) files.push(`frameworks/${entry.name}`);
}

const linkPattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g;
const missing = [];

for (const relativeFile of files) {
  const file = path.join(root, relativeFile);
  if (!fs.existsSync(file)) {
    missing.push(`${relativeFile}: source file missing`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(linkPattern)) {
    let target = match[1].trim();
    if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1);
    if (!target || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target) ||
      target.startsWith('mailto:') || target.startsWith('data:')) continue;
    target = decodeURIComponent(target.split('#')[0].replaceAll('%5B', '[').replaceAll('%5D', ']'));
    const resolved = path.resolve(path.dirname(file), target);
    if (!resolved.startsWith(root) || !fs.existsSync(resolved)) {
      missing.push(`${relativeFile}: missing ${target}`);
    }
  }
}

if (missing.length) {
  console.error(`Documentation link check failed:\n- ${missing.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`Documentation links verified across ${files.length} Markdown file(s).`);
}
