import fs from 'node:fs';
import childProcess from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import { DatabaseSync } from 'node:sqlite';

const ms = ns => Number(ns) / 1e6;
let gitCalls = 0;
let gitNs = 0n;
let beginMs = [];
const spawn = childProcess.spawnSync;
const execute = DatabaseSync.prototype.exec;

// Only loaded by the opt-in benchmark, before importing the measured code.
childProcess.spawnSync = function (command, ...args) {
  if (command !== 'git') return spawn.call(this, command, ...args);
  const start = process.hrtime.bigint();
  try { return spawn.call(this, command, ...args); }
  finally {
    gitCalls++;
    gitNs += process.hrtime.bigint() - start;
  }
};
syncBuiltinESMExports();
DatabaseSync.prototype.exec = function (sql) {
  if (sql !== 'BEGIN IMMEDIATE') return execute.call(this, sql);
  const start = process.hrtime.bigint();
  try { return execute.call(this, sql); }
  finally { beginMs.push(ms(process.hrtime.bigint() - start)); }
};

function procIo() {
  if (process.platform !== 'linux') return null;
  return Object.fromEntries(fs.readFileSync('/proc/self/io', 'utf8').trim().split('\n').map(line => {
    const [key, value] = line.split(': ');
    return [key, Number(value)];
  }));
}

export function startMetrics() {
  gitCalls = 0;
  gitNs = 0n;
  beginMs = [];
  const io = procIo();
  const cpu = process.cpuUsage();
  return () => {
    const usage = process.resourceUsage();
    const memory = process.memoryUsage();
    const afterIo = procIo();
    const elapsedCpu = process.cpuUsage(cpu);
    return {
      cpuMs: (elapsedCpu.user + elapsedCpu.system) / 1000,
      rssBytes: memory.rss, heapBytes: memory.heapUsed, peakRssKiB: usage.maxRSS,
      io: io && Object.fromEntries(['rchar', 'wchar', 'read_bytes', 'write_bytes'].map(key => [key, afterIo[key] - io[key]])),
      gitCalls, gitMs: ms(gitNs), beginMs,
    };
  };
}
