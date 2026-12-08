import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = path.resolve(import.meta.dirname, '..');

test('profiles.json contains codex, claude-code and antigravity profiles with string delivery and documentedNativeSkillPath', () => {
  const profilesPath = path.join(REPO_ROOT, 'portability', 'profiles.json');
  assert(fs.existsSync(profilesPath), 'profiles.json must exist');

  const profiles = JSON.parse(fs.readFileSync(profilesPath, 'utf8'));

  for (const name of ['codex', 'claude-code', 'antigravity']) {
    assert(profiles[name], `${name} profile must exist`);
    assert.strictEqual(typeof profiles[name].delivery, 'string', `${name} delivery must be a string`);
    assert.strictEqual(
      typeof profiles[name].documentedNativeSkillPath,
      'string',
      `${name} documentedNativeSkillPath must be a string`
    );
  }
});

test('docs/cap-orchestration-001.md exists', () => {
  assert(fs.existsSync(path.join(REPO_ROOT, 'docs', 'cap-orchestration-001.md')), 'cap-orchestration-001.md must exist');
});

test('docs/orchestration/run-template.md exists', () => {
  assert(
    fs.existsSync(path.join(REPO_ROOT, 'docs', 'orchestration', 'run-template.md')),
    'run-template.md must exist'
  );
});
