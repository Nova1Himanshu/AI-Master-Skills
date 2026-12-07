import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { authorizeIntent } from './contracts.mjs';
import { digest, relativePath, requireThat } from '../scripts/registry.mjs';

const allowedRunners = new Set([process.execPath]);
const allowedResourceTypes = new Set(['script', 'example']);

/**
 * Authorize and execute an existing verified catalog tool/example without
 * activating archived scripts, hooks, or host configurations automatically.
 *
 * @param {object} params
 * @param {string} params.root Repository root path
 * @param {Array<object>} params.index Parsed SKILL_INDEX.json skills array
 * @param {string} params.entryName Catalog entry name
 * @param {string} params.resourcePath Relative path inside skills/<entryName>/
 * @param {string} params.cwd Explicit working directory for execution
 * @param {object} params.request Intent request passed to authorizeIntent
 * @param {object} params.grant Explicit human/host grant including confirmed: true and scriptSha256
 * @param {Array<string>} [params.args] Arguments passed to the runner
 * @param {string} [params.runner] Executable path (defaults to process.execPath)
 * @param {number} [params.timeoutMs] Execution timeout in ms (default 10000)
 */
export function runVerifiedTool({
  root,
  index,
  entryName,
  resourcePath,
  cwd,
  request,
  grant,
  args = [],
  runner = process.execPath,
  timeoutMs = 10000,
}) {
  requireThat(grant && grant.confirmed === true, 'Explicit human confirmation (grant.confirmed === true) is required');
  requireThat(authorizeIntent(request, grant) === 'authorized', 'Tool execution denied by portable intent contract');
  requireThat(allowedRunners.has(runner), `Unsupported tool runner: ${runner}`);

  const entry = index.find((item) => item.name === entryName);
  requireThat(entry, `Unknown catalog entry: ${entryName}`);
  requireThat(entry.verification?.status === 'tested', `Entry ${entryName} is not verified as tested`);

  const rel = relativePath(resourcePath);
  const resource = entry.resources.find((item) => item.path === rel);
  requireThat(resource, `Unknown resource ${entryName}/${rel}`);
  requireThat(allowedResourceTypes.has(resource.type), `Resource type ${resource.type} cannot be executed automatically`);

  const fullPath = path.resolve(root, 'skills', entryName, rel);
  const stat = fs.lstatSync(fullPath);
  requireThat(stat.isFile() && !stat.isSymbolicLink(), `Unsafe tool file: ${rel}`);
  const bytes = fs.readFileSync(fullPath);
  const actualSha256 = digest(bytes);
  requireThat(grant.scriptSha256 === actualSha256, 'Tool SHA-256 does not match the approved grant digest');

  const resolvedCwd = fs.realpathSync(path.resolve(cwd));
  requireThat(fs.lstatSync(resolvedCwd).isDirectory(), 'Execution cwd must be an existing directory');

  const stdout = execFileSync(runner, [fullPath, ...args], {
    cwd: resolvedCwd,
    encoding: 'utf8',
    timeout: timeoutMs,
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  return {
    status: 'executed',
    entry: entryName,
    resource: rel,
    sha256: actualSha256,
    stdout,
  };
}
