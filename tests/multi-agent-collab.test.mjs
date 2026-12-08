import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const CLAUDE_ROOT = 'D:\\AI-Master-Skills\\.cap-collab-001\\claude';
const REPO_ROOT = 'D:\\AI-Master-Skills\\.cap-collab-001';

test('profiles.json contains codex, claude-code and antigravity profiles with string delivery and documentedNativeSkillPath', () => {
  const profilesPath = path.join(CLAUDE_ROOT, 'portability', 'profiles.json');
  assert(fs.existsSync(profilesPath), 'profiles.json must exist');

  const profiles = JSON.parse(fs.readFileSync(profilesPath, 'utf8'));

  // Verify codex profile
  assert(profiles.codex, 'codex profile must exist');
  assert.strictEqual(typeof profiles.codex.delivery, 'string', 'codex delivery must be a string');
  assert.strictEqual(typeof profiles.codex.documentedNativeSkillPath, 'string', 'codex documentedNativeSkillPath must be a string');

  // Verify claude-code profile
  assert(profiles['claude-code'], 'claude-code profile must exist');
  assert.strictEqual(typeof profiles['claude-code'].delivery, 'string', 'claude-code delivery must be a string');
  assert.strictEqual(typeof profiles['claude-code'].documentedNativeSkillPath, 'string', 'claude-code documentedNativeSkillPath must be a string');

  // Verify antigravity profile
  assert(profiles.antigravity, 'antigravity profile must exist');
  assert.strictEqual(typeof profiles.antigravity.delivery, 'string', 'antigravity delivery must be a string');
  assert.strictEqual(typeof profiles.antigravity.documentedNativeSkillPath, 'string', 'antigravity documentedNativeSkillPath must be a string');
});

test('docs/cap-orchestration-001.md exists', () => {
  // Check in candidate directory relative to repo root
  const candidatePath = path.join(REPO_ROOT, 'candidate', 'docs', 'cap-orchestration-001.md');
  assert(fs.existsSync(candidatePath), 'candidate cap-orchestration-001.md must exist');

  // Check in claude directory
  const claudePath = path.join(CLAUDE_ROOT, 'docs', 'cap-orchestration-001.md');
  assert(fs.existsSync(claudePath), 'claude cap-orchestration-001.md must exist');
});

test('docs/orchestration/run-template.md exists', () => {
  // Check in candidate directory relative to repo root
  const candidatePath = path.join(REPO_ROOT, 'candidate', 'docs', 'orchestration', 'run-template.md');
  assert(fs.existsSync(candidatePath), 'candidate run-template.md must exist');

  // Check in claude directory
  const claudePath = path.join(CLAUDE_ROOT, 'docs', 'orchestration', 'run-template.md');
  assert(fs.existsSync(claudePath), 'claude run-template.md must exist');
});
