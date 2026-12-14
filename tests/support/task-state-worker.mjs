import { DatabaseSync } from 'node:sqlite';
import { TaskRegistry } from '../../scripts/task-registry.mjs';

const registry = new TaskRegistry(process.argv[2]);
process.send({ ready: true });
process.once('message', ({ operation, updates, interrupt }) => {
  if (interrupt) {
    const execute = DatabaseSync.prototype.exec;
    DatabaseSync.prototype.exec = function (sql) {
      if (sql === 'COMMIT') {
        process.send({ staged: true });
        // Synchronous commit is paused after the update while its transaction is open.
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 30000);
        throw new Error('Expected termination before commit');
      }
      return execute.call(this, sql);
    };
  }
  const results = updates.map(({ id, input }) => {
    const start = performance.now();
    try {
      return { id, revision: registry[operation](id, input).revision, ms: performance.now() - start };
    } catch (error) {
      return { id, error: error.message, ms: performance.now() - start };
    }
  });
  registry.close();
  process.send({ results }, () => process.disconnect());
});
