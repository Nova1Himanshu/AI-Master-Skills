import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [baseline, output] = process.argv.slice(2);
if (!baseline || !output) throw new Error('Provide a clean baseline checkout and a new output file');
const git = (...args) => execFileSync('git', ['-C', baseline, ...args], { encoding: 'utf8' }).trim();
const contract = JSON.parse(fs.readFileSync(new URL('./contract.json', import.meta.url), 'utf8'));
assert.equal(git('rev-parse', 'HEAD'), contract.baseline);
assert.equal(git('status', '--porcelain'), '');
const { adaptive } = await import(pathToFileURL(path.resolve(baseline, 'scripts/specialists.mjs')).href);
const routes = Object.fromEntries(contract.tasks.map(task => [task.id, adaptive(task.query, 'dynamic')]));
fs.writeFileSync(output, JSON.stringify({ commit: contract.baseline, routes }, null, 2) + '\n', { flag: 'wx' });