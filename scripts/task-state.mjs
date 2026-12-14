import { readFileSync, statSync } from 'node:fs';
import { check } from './task-schema.mjs';
import { TaskRegistry } from './task-registry.mjs';
import { withContentionRetry } from './task-scheduling.mjs';

const [command, db, taskId, input, ...extra] = process.argv.slice(2);
const options = {
  init: 0, create: 1, list: 0, show: 1, agents: 0, 'agent-put': 1, claim: 2, schedule: 2, checkpoint: 2, stop: 2, verify: 2, return: 2, approve: 2, doctor: 1, export: 0, restore: 1,
};

function json(file, maxBytes = 128 * 1024) {
  const fileInfo = statSync(file);
  check(fileInfo.isFile() && fileInfo.size <= maxBytes, 'Input must be a bounded regular JSON file');
  return JSON.parse(readFileSync(file, 'utf8'));
}

try {
  check(Object.hasOwn(options, command) && db && !extra.length && Number(Boolean(taskId)) + Number(Boolean(input)) === options[command],
    'Usage: task-state COMMAND DATABASE [TASK_ID] [JSON_FILE]; create, restore and agent-put take JSON_FILE in place of TASK_ID');
  function retryUpdate(operation) {
    const request = json(input);
    return withContentionRetry(retries => operation(request, retries));
  }
  const registry = new TaskRegistry(db, { initialize: command === 'init' });
  try {
    const run = {
      init: () => ({ initialized: true }),
      create: () => registry.create(json(taskId)),
      list: () => registry.list(),
      show: () => registry.show(taskId),
      agents: () => registry.agents(),
      'agent-put': () => registry.putAgent(json(taskId)),
      claim: () => registry.claim(taskId, json(input)),
      schedule: () => retryUpdate((value, retries) => registry.schedule(taskId, value, retries)),
      checkpoint: () => retryUpdate((value, retries) => registry.checkpoint(taskId, value, retries)),
      stop: () => registry.confirmStop(taskId, json(input)),
      verify: () => registry.verify(taskId, json(input)),
      return: () => registry.returnForCorrection(taskId, json(input)),
      approve: () => registry.approve(taskId, json(input)),
      doctor: () => registry.doctor(taskId),
      export: () => registry.export(),
      restore: () => registry.restore(json(taskId, 128 * 1024 * 1024)),
    };
    const result = await run[command]();
    console.log(JSON.stringify(result, null, 2));
    if (command === 'doctor' && (result.error || result.stale)) process.exitCode = 1;
  } finally {
    registry.close();
  }
} catch (error) {
  // Never echo malformed JSON fragments or supplied secrets.
  console.error(error instanceof SyntaxError ? 'Invalid JSON'
    : error.registryBeginBusy ? 'Registry busy before update; read the current task or agent revision before retrying'
    : error.message);
  process.exitCode = 1;
}
