import fs from 'node:fs';
import path from 'node:path';
import { relativePath, requireThat } from './registry.mjs';

export const maxBytes = 2 * 1024 * 1024;

export function safeDirectory(directory) {
  const resolved = path.resolve(directory);
  // Walk every ancestor so symlinks and NTFS junctions fail closed even when
  // Windows 8.3 short-path aliases (e.g. RUNNER~1) differ from native long names.
  let current = resolved;
  while (true) {
    const stat = fs.lstatSync(current);
    requireThat(stat.isDirectory() && !stat.isSymbolicLink(), 'Expected a real directory without linked ancestors');
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  const real = fs.realpathSync.native(resolved);
  const canonical = process.platform === 'win32'
    ? fs.realpathSync(resolved).toLowerCase() === resolved.toLowerCase() &&
      real.slice(0, 2).toLowerCase() === resolved.slice(0, 2).toLowerCase()
    : real === resolved;
  requireThat(canonical, 'Expected a real directory without linked ancestors');
  return real;
}

export function regularFile(base, name, { rejectHardLinks = false } = {}) {
  const relative = relativePath(name);
  const file = path.join(base, relative);
  safeDirectory(path.dirname(file));
  const stat = fs.lstatSync(file);
  requireThat(stat.isFile() && !stat.isSymbolicLink() && stat.size <= maxBytes, `Unsafe file or size: ${name}`);
  requireThat(!rejectHardLinks || stat.nlink === 1, `Unexpected hard link in pack: ${name}`);
  return fs.readFileSync(file);
}

export function exists(file) {
  try { fs.lstatSync(file); return true; } catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}
