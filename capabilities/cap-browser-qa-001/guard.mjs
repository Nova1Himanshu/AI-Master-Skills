import fs from 'node:fs';
import path from 'node:path';
import { URL } from 'node:url';

const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '::1', '[::1]']);

export function isAllowedLocalUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return false;
  if (rawUrl.startsWith('data:') || rawUrl === 'about:blank') return true;
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  return LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase());
}

export function assertLocalUrl(rawUrl, context = 'target URL') {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid ${context}: ${rawUrl}`);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`Blocked ${context} with unsupported protocol "${parsed.protocol}". Only http/https loopback URLs are allowed.`);
  }
  if (!LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase())) {
    throw new Error(`Blocked non-local ${context} "${parsed.hostname}". CAP-BROWSER-QA-001 restricts execution to local synthetic apps (127.0.0.1 / localhost / ::1).`);
  }
  if (parsed.username || parsed.password) throw new Error('Blocked URL credentials');
  return parsed.toString();
}

export function isSameOrigin(rawUrl, baseUrl) {
  try {
    return new URL(rawUrl).origin === new URL(baseUrl).origin;
  } catch {
    return false;
  }
}

export const APPROVED_BROWSER_CANDIDATES = [
  { name: 'chrome', path: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' },
  { name: 'chrome', path: 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe' },
  { name: 'edge', path: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' },
  { name: 'edge', path: 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe' },
];

export function resolveApprovedBrowser(preferred = 'auto') {
  if (preferred && preferred !== 'auto') {
    if (path.isAbsolute(preferred)) {
      if (!fs.existsSync(preferred)) {
        throw new Error(`Requested browser executable not found: ${preferred}`);
      }
      return { name: path.basename(preferred, path.extname(preferred)), path: preferred };
    }
    const found = APPROVED_BROWSER_CANDIDATES.find(
      (c) => c.name === preferred.toLowerCase() && fs.existsSync(c.path),
    );
    if (!found) {
      throw new Error(`Approved system browser "${preferred}" not found on host.`);
    }
    return found;
  }
  const found = APPROVED_BROWSER_CANDIDATES.find((c) => fs.existsSync(c.path));
  if (!found) {
    throw new Error('No approved system Chrome or Edge browser found. Pass --browser <executable-path>.');
  }
  return found;
}

export function resolveDepsDir(repoRoot, explicitDir) {
  const candidates = [
    explicitDir,
    process.env.CAP_BROWSER_QA_DEPS,
    path.join(repoRoot, 'capability-runs', 'cap-browser-qa-001', 'deps'),
  ].filter(Boolean);
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'node_modules', 'playwright-core'))) {
      return dir;
    }
  }
  throw new Error(
    `playwright-core dependencies not found. Checked: ${candidates.join(', ')}. Install into capability-runs/cap-browser-qa-001/deps (on D:).`,
  );
}
