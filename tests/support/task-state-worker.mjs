import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const benchmarkRoot = process.argv[3];
const metrics = benchmarkRoot ? await import('./task-benchmark-metrics.mjs') : null;
const { TaskRegistry } = benchmarkRoot
  ? await import(pathToFileURL(path.join(benchmarkRoot, 'scripts/task-registry.mjs')))
  : await import('../../scripts/task-registry.mjs');

const registry = new TaskRegistry(process.argv[2]);
process.send({ ready: true });
process.once('message', ({ operation, updates, interrupt, notifyLock }) => {
  if (interrupt || notifyLock) {
    const execute = DatabaseSync.prototype.exec;
    DatabaseSync.prototype.exec = function (sql) {
      if (interrupt && sql === 'COMMIT') {
        process.send({ staged: true });
        // Synchronous commit is paused after the update while its transaction is open.
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 30000);
        throw new Error('Expected termination before commit');
      }
      const result = execute.call(this, sql);
      if (notifyLock && sql === 'BEGIN IMMEDIATE') process.send({ acquired: true });
      return result;
    };
  }
  const finish = metrics?.startMetrics();
  const results = updates.map(({ id, input }) => {
    const start = performance.now();
    try {
      const result = registry[operation](id, input);
      return { id, revision: (result.record ?? result).revision, ms: performance.now() - start };
    } catch (error) {
      return { id, error: error.message, ...(benchmarkRoot && { errcode: error.errcode }), ms: performance.now() - start };
    }
  });
  registry.close();
  process.send({ results, ...(finish && { metrics: finish() }) }, () => process.disconnect());
});
