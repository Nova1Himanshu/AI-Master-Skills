import fs from 'node:fs';
import assert from 'node:assert/strict';

export function linkDirectory(target, link) {
  try {
    fs.symlinkSync(target, link, process.platform === 'win32' ? 'junction' : 'dir');
  } catch (error) {
    if (!['EPERM', 'EACCES'].includes(error.code)) throw error;
    throw new Error(`Directory-link fixture denied (${error.code}). Run the security tests in a test workspace that permits ${process.platform === 'win32' ? 'NTFS junctions' : 'directory symlinks'}.`, { cause: error });
  }
  assert.ok(fs.lstatSync(link).isSymbolicLink(), 'fixture must exercise a real directory link');
}
