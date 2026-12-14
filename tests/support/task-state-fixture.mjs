import { execFileSync, fork } from 'node:child_process';
import { once } from 'node:events';

export const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], {
  encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'],
}).trim();

export function worker(file, args = []) {
  const child = fork(new URL('./task-state-worker.mjs', import.meta.url), [file, ...args], { execArgv: [], stdio: ['ignore', 'ignore', 'inherit', 'ipc'] });
  let settled = false;
  const closed = once(child, 'exit').finally(() => { settled = true; });
  function receive(onProgress) {
    return new Promise((resolve, reject) => {
      const cleanup = () => {
        child.off('message', message);
        child.off('exit', exit);
        child.off('error', error);
      };
      const message = value => {
        if (value.acquired && onProgress) {
          onProgress();
          return;
        }
        cleanup();
        resolve(value);
      };
      const error = cause => { cleanup(); reject(cause); };
      const exit = code => error(new Error('Worker exited before reply: ' + code));
      child.on('message', message);
      child.once('exit', exit);
      child.once('error', error);
    });
  }
  const ready = receive();
  return {
    ready,
    closed,
    request(payload, onProgress) {
      const response = receive(onProgress);
      child.send(payload);
      return response;
    },
    stop() { if (!settled) child.kill('SIGKILL'); return closed; },
  };
}

export const checkpoint = {
  completed: ['Prepared deterministic fixture'], remaining: ['Verify the fixture'],
  blockers: ['Provider quota exhausted'], nextAction: 'Run the fixture verification', evidence: [],
};

export function heldCheckpoint(record, overrides = {}) {
  return {
    revision: record.revision, agent: record.lastAgent, attempt: record.attempt,
    status: 'blocked', leaseMs: 0, candidate: record.candidate, checkpoint, ...overrides,
  };
}
