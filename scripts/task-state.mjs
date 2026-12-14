import { readFileSync, statSync } from 'node:fs';
import { check } from './task-schema.mjs';
import { TaskRegistry } from './task-registry.mjs';

const [command, db, taskId, input, ...extra] = process.argv.slice(2);
const options = {
  init: 0, create: 1, list: 0, show: 1, claim: 2, checkpoint: 2, verify: 2, return: 2, approve: 2, doctor: 1, export: 0, restore: 1,
};

function json(file, maxBytes = 128 * 1024) {
  const fileInfo = statSync(file);
  check(fileInfo.isFile() && fileInfo.size <= maxBytes, 'Input must be a bounded regular JSON file');
  return JSON.parse(readFileSync(file, 'utf8'));
}

try {
  check(Object.hasOwn(options, command) && db && !extra.length && Number(Boolean(taskId)) + Number(Boolean(input)) === options[command],
    'Usage: task-state COMMAND DATABASE [TASK_ID] [JSON_FILE]; create and restore take JSON_FILE in place of TASK_ID');
  const registry = new TaskRegistry(db, { initialize: command === 'init' });
  try {
    const run = {
      init: () => ({ initialized: true }),
      create: () => registry.create(json(taskId)),
      list: () => registry.list(),
      show: () => registry.show(taskId),
      claim: () => registry.claim(taskId, json(input)),
      checkpoint: () => registry.checkpoint(taskId, json(input)),
      verify: () => registry.verify(taskId, json(input)),
      return: () => registry.returnForCorrection(taskId, json(input)),
      approve: () => registry.approve(taskId, json(input)),
      doctor: () => registry.doctor(taskId),
      export: () => registry.export(),
      restore: () => registry.restore(json(taskId, 128 * 1024 * 1024)),
    };
    const result = run[command]();
    console.log(JSON.stringify(result, null, 2));
    if (command === 'doctor' && (result.error || result.stale)) process.exitCode = 1;
  } finally {
    registry.close();
  }
} catch (error) {
  // Never echo malformed JSON fragments or supplied secrets.
  console.error(error instanceof SyntaxError ? 'Invalid JSON' : error.message);
  process.exitCode = 1;
}
