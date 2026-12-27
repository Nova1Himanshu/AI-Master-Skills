import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { createNetworkPolicy } from './network.mjs';
import { comparePngFiles } from './visual.mjs';

const AXE_RULE_TO_DEFECT = new Map([
  ['image-alt', 'A11Y_IMAGE_ALT'],
  ['label', 'A11Y_FORM_LABEL'],
  ['color-contrast', 'A11Y_COLOR_CONTRAST'],
  ['button-name', 'A11Y_ICON_BUTTON_NAME'],
]);

function mapAxeRuleToDefectId(ruleId) {
  return AXE_RULE_TO_DEFECT.get(ruleId) || `A11Y_AXE_${ruleId.toUpperCase().replace(/[^A-Z0-9]+/g, '_')}`;
}

function describeElement(el) {
  return el.target?.join(' ') || '';
}

function sanitizeFileStem(value) {
  return String(value).replace(/[^a-z0-9-_]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'item';
}

async function waitForPageSettled(page) {
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  // Bounded pause so short synthetic timer errors (e.g. setTimeout 10ms) fire deterministically.
  await page.waitForTimeout(120);
}

async function runResponsiveChecks(page, route, viewports, screenshotsDir) {
  const findings = [];
  const snapshots = [];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

    const metrics = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scrollW = document.documentElement.scrollWidth;
      const overflowPx = Math.max(0, scrollW - vw);

      const isVisible = (el) => {
        const style = getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) return false;
        const rect = el.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2) return false;
        // Skip visually hidden skip links positioned off-screen
        if (rect.right <= 0 || rect.bottom <= 0) return false;
        return true;
      };

      const interactive = [...document.querySelectorAll('a, button, input, select, textarea')].filter(isVisible);
      const overlaps = [];
      for (let i = 0; i < interactive.length; i++) {
        const a = interactive[i];
        const ra = a.getBoundingClientRect();
        for (let j = i + 1; j < interactive.length; j++) {
          const b = interactive[j];
          if (a.contains(b) || b.contains(a)) continue;
          const rb = b.getBoundingClientRect();
          const ix = Math.max(0, Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left));
          const iy = Math.max(0, Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top));
          const area = ix * iy;
          if (area <= 64) continue;
          const minArea = Math.min(ra.width * ra.height, rb.width * rb.height);
          if (minArea > 0 && area / minArea > 0.1) {
            overlaps.push({
              a: a.id ? `#${a.id}` : (a.textContent || a.tagName).trim().slice(0, 40),
              b: b.id ? `#${b.id}` : (b.textContent || b.tagName).trim().slice(0, 40),
              overlapAreaPx: Math.round(area),
            });
          }
        }
      }

      return { vw, vh, scrollW, overflowPx, overlaps };
    });

    const shouldCapture = route.fixtureClass === 'defective' || route.id === 'home-clean' || vp.name === 'desktop';
    let screenshotFile = null;
    if (shouldCapture) {
      const name = `${sanitizeFileStem(route.id)}-${vp.name}.png`;
      screenshotFile = path.join(screenshotsDir, name);
      await page.screenshot({ path: screenshotFile, fullPage: true });
      snapshots.push({ viewport: vp.name, width: vp.width, height: vp.height, path: screenshotFile });
    }

    if (metrics.overflowPx > 1) {
      findings.push({
        routeId: route.id,
        defectId: `RESPONSIVE_OVERFLOW_${vp.name.toUpperCase()}`,
        category: 'responsive-layout',
        severity: 'high',
        viewport: vp.name,
        message: `Horizontal overflow of ${metrics.overflowPx}px (scrollWidth=${metrics.scrollW} > innerWidth=${metrics.vw}) at ${vp.width}x${vp.height}.`,
        repro: `Open ${route.path} at viewport ${vp.width}x${vp.height} and inspect horizontal scroll width.`,
        evidence: { scrollWidth: metrics.scrollW, innerWidth: metrics.vw, overflowPx: metrics.overflowPx },
        screenshot: screenshotFile,
      });
    }

    if (metrics.overlaps.length > 0) {
      findings.push({
        routeId: route.id,
        defectId: `RESPONSIVE_OVERLAP_${vp.name.toUpperCase()}`,
        category: 'responsive-layout',
        severity: 'high',
        viewport: vp.name,
        message: `Detected ${metrics.overlaps.length} overlapping interactive control pair(s) at ${vp.width}x${vp.height}.`,
        repro: `Open ${route.path} at viewport ${vp.width}x${vp.height} and compare interactive control bounding boxes.`,
        evidence: { overlaps: metrics.overlaps },
        screenshot: screenshotFile,
      });
    }
  }

  return { findings, snapshots };
}

async function runKeyboardChecks(page, route, screenshotFile) {
  const findings = [];
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.evaluate(() => {
    if (document.activeElement && document.activeElement !== document.body) {
      document.activeElement.blur();
    }
    window.scrollTo(0, 0);
  });

  // 1. Check unreachable clickable non-interactive elements
  const unreachable = await page.evaluate(() => {
    const out = [];
    const candidates = document.querySelectorAll('div, span, li, p, td, section, article');
    for (const el of candidates) {
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) continue;
      const hasOnClick = el.hasAttribute('onclick');
      if (!hasOnClick) continue;
      const role = (el.getAttribute('role') || '').toLowerCase();
      const tabindex = el.getAttribute('tabindex');
      const isFocusable = tabindex !== null && Number(tabindex) >= 0;
      const hasKeyHandler = el.hasAttribute('onkeydown') || el.hasAttribute('onkeyup') || el.hasAttribute('onkeypress');
      const nativeInteractive = el.closest('a[href], button, input, select, textarea, summary');
      if (!nativeInteractive && (!isFocusable || role !== 'button' && role !== 'link' || !hasKeyHandler)) {
        out.push({
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          text: (el.textContent || '').trim().slice(0, 40),
          role: role || null,
          tabindex,
          hasKeyHandler,
        });
      }
    }
    return out;
  });

  if (unreachable.length > 0) {
    findings.push({
      routeId: route.id,
      defectId: 'KB_UNREACHABLE_CLICKABLE',
      category: 'keyboard-accessibility',
      severity: 'serious',
      viewport: 'desktop',
      message: `Found ${unreachable.length} clickable non-native element(s) missing keyboard focus/activation semantics.`,
      repro: `Open ${route.path} and attempt to Tab to and activate ${unreachable.map((u) => (u.id ? `#${u.id}` : u.text)).join(', ')}.`,
      evidence: { elements: unreachable },
      screenshot: screenshotFile,
    });
  }

  // 2. Capture unfocused styles for visible focusable controls in <main>
  const baselineStyles = await page.evaluate(() => {
    const map = {};
    const els = document.querySelectorAll('main a[href], main button, main input, main select, main textarea, main summary');
    els.forEach((el, idx) => {
      if (!el.dataset.qaKey) el.dataset.qaKey = `qa-${idx}`;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      if (style.display === 'none' || style.visibility === 'hidden' || rect.width < 2 || rect.height < 2) return;
      map[el.dataset.qaKey] = {
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        text: (el.textContent || el.getAttribute('aria-label') || el.getAttribute('placeholder') || '').trim().slice(0, 40),
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
        outlineColor: style.outlineColor,
        boxShadow: style.boxShadow,
        borderColor: style.borderColor,
        backgroundColor: style.backgroundColor,
      };
    });
    return map;
  });

  // 3. Check form controls lacking an explicit label / aria-label / aria-labelledby (placeholder-only is a WCAG 3.3.2 defect)
  const unlabeledInputs = await page.evaluate(() => {
    const out = [];
    const controls = document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]), select, textarea');
    for (const el of controls) {
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) continue;
      const hasExplicitLabel = el.id && Boolean(document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
      const hasWrappingLabel = Boolean(el.closest('label'));
      const hasAriaLabel = Boolean((el.getAttribute('aria-label') || '').trim());
      const hasAriaLabelledBy = Boolean((el.getAttribute('aria-labelledby') || '').trim());
      if (!hasExplicitLabel && !hasWrappingLabel && !hasAriaLabel && !hasAriaLabelledBy) {
        out.push({
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          placeholder: el.getAttribute('placeholder') || null,
        });
      }
    }
    return out;
  });

  if (unlabeledInputs.length > 0) {
    findings.push({
      routeId: route.id,
      defectId: 'A11Y_FORM_LABEL',
      category: 'accessibility',
      severity: 'critical',
      viewport: 'desktop',
      message: `Form control(s) lack a proper <label>, aria-label, or aria-labelledby (placeholder alone is insufficient): ${unlabeledInputs.map((i) => (i.id ? `#${i.id}` : i.tag)).join(', ')}.`,
      repro: `Open ${route.path} and inspect ${unlabeledInputs[0].id ? `#${unlabeledInputs[0].id}` : unlabeledInputs[0].tag} for an associated <label> element (note: axe-core 4.x accepts non-empty placeholder in its label rule).`,
      evidence: { elements: unlabeledInputs, detectedBy: 'dom-label-association-check' },
      screenshot: screenshotFile,
    });
  }

  // 4. Real Tab traversal to check focus-visible indicators AND detect Tab focus traps
  const visited = [];
  const missingFocus = new Map();
  let trapDetected = null;

  for (let step = 0; step < 32; step++) {
    await page.keyboard.press('Tab');
    const active = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body || el === document.documentElement) {
        return { isBody: true, key: 'BODY', label: 'BODY', inMain: false };
      }
      const style = getComputedStyle(el);
      return {
        isBody: false,
        key: el.dataset.qaKey || (el.id ? `#${el.id}` : `${el.tagName}:${(el.textContent || '').trim().slice(0, 20)}`),
        id: el.id || null,
        tag: el.tagName.toLowerCase(),
        label: el.id ? `#${el.id}` : (el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 32),
        inMain: Boolean(el.closest('main')),
        isSkipLink: el.classList.contains('skip-link'),
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
        outlineColor: style.outlineColor,
        boxShadow: style.boxShadow,
        borderColor: style.borderColor,
        backgroundColor: style.backgroundColor,
      };
    });

    if (active.isBody) {
      if (visited.length > 0) break;
      continue;
    }

    visited.push({ key: active.key, label: active.label });

    if (active.inMain && !active.isSkipLink && baselineStyles[active.key]) {
      const base = baselineStyles[active.key];
      const hasOutline = active.outlineStyle !== 'none' && parseFloat(active.outlineWidth) >= 1;
      const outlineChanged = active.outlineWidth !== base.outlineWidth || active.outlineColor !== base.outlineColor || active.outlineStyle !== base.outlineStyle;
      const shadowChanged = active.boxShadow !== base.boxShadow && active.boxShadow !== 'none';
      const borderChanged = active.borderColor !== base.borderColor;
      const bgChanged = active.backgroundColor !== base.backgroundColor;
      if (!hasOutline && !outlineChanged && !shadowChanged && !borderChanged && !bgChanged) {
        missingFocus.set(active.key, { id: active.id, tag: active.tag, label: active.label });
      }
    }

    // Detect 2-element (or 1-element) Tab loop repeated 3 full cycles (6 presses)
    if (visited.length >= 6) {
      const tail = visited.slice(-6);
      const uniqueKeys = new Set(tail.map((t) => t.key));
      if (uniqueKeys.size <= 2) {
        trapDetected = {
          cycle: [...new Set(tail.map((t) => t.label))],
          tail: tail.map((t) => t.label),
          steps: step + 1,
        };
        break;
      }
    }
  }

  if (missingFocus.size > 0) {
    const items = [...missingFocus.values()];
    findings.push({
      routeId: route.id,
      defectId: 'KB_MISSING_FOCUS_INDICATOR',
      category: 'keyboard-accessibility',
      severity: 'serious',
      viewport: 'desktop',
      message: `Element(s) lacked any visible focus indicator delta on keyboard Tab: ${items.map((i) => i.label).join(', ')}.`,
      repro: `Open ${route.path} and press Tab until ${items[0].label} is focused; observe missing outline, shadow, border, or background indicator.`,
      evidence: { elements: items },
      screenshot: screenshotFile,
    });
  }

  if (trapDetected) {
    findings.push({
      routeId: route.id,
      defectId: 'KB_FOCUS_TRAP',
      category: 'keyboard-accessibility',
      severity: 'critical',
      viewport: 'desktop',
      message: `Keyboard Tab focus trap detected cycling between ${trapDetected.cycle.join(' <-> ')}.`,
      repro: `Open ${route.path} and press Tab repeatedly; focus remains trapped on ${trapDetected.cycle.join(' / ')}.`,
      evidence: trapDetected,
      screenshot: screenshotFile,
    });
  }

  // Exercise both boundaries from the single control in the notice.
  let dialogCheck = null;
  if (route.id === 'clean-interactive') {
    await page.click('#open-hours-btn');
    const dialogVisible = await page.isVisible('#hours-dialog');
    const inside = () => page.evaluate(() => Boolean(document.activeElement?.closest('#hours-dialog')));
    const focusInside = await inside();
    await page.keyboard.press('Tab');
    const forwardContained = await inside();
    await page.keyboard.press('Shift+Tab');
    const reverseContained = await inside();
    await page.keyboard.press('Escape');
    const closedAfterEsc = !(await page.isVisible('#hours-dialog'));
    const focusReturned = await page.evaluate(() => document.activeElement?.id === 'open-hours-btn');
    // Forced colors suppresses the normal focus shadow on this control.
    await page.emulateMedia({ forcedColors: 'active' });
    let forcedColorsFocus;
    try {
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      forcedColorsFocus = await page.evaluate(() => {
        const button = document.querySelector('#open-hours-btn');
        const style = getComputedStyle(button);
        return button.matches(':focus-visible') && style.outlineStyle !== 'none' &&
          parseFloat(style.outlineWidth) >= 1 && style.outlineColor !== 'transparent';
      });
    } finally {
      await page.emulateMedia({ forcedColors: null });
    }
    dialogCheck = { dialogVisible, focusInside, forwardContained, reverseContained, closedAfterEsc, focusReturned, forcedColorsFocus };
    if (!Object.values(dialogCheck).every(Boolean)) {
      findings.push({
        routeId: route.id,
        defectId: 'KB_DIALOG_BEHAVIOR',
        category: 'keyboard-accessibility',
        severity: 'high',
        viewport: 'desktop',
        message: 'Check notice opening, focus containment, Escape, focus restoration and forced-colors outline.',
        repro: `Open ${route.path}, activate #open-hours-btn, press Tab and Shift+Tab, then Escape and verify focus returns.`,
        evidence: dialogCheck,
        screenshot: screenshotFile,
      });
    }
  }

  return { findings, tabSteps: visited.length, dialogCheck };
}

async function runNavigationAndAssetChecks(page, route, network, screenshotFile) {
  const findings = [];
  const brokenImages = await page.evaluate(() => {
    return [...document.querySelectorAll('img')]
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => ({ src: img.getAttribute('src'), alt: img.getAttribute('alt') }));
  });

  if (brokenImages.length > 0) {
    findings.push({
      routeId: route.id,
      defectId: 'BROKEN_IMAGE_404',
      category: 'broken-navigation',
      severity: 'medium',
      viewport: 'desktop',
      message: `Broken image asset(s) detected: ${brokenImages.map((i) => i.src).join(', ')}.`,
      repro: `Open ${route.path} and inspect image loading state.`,
      evidence: { brokenImages },
      screenshot: screenshotFile,
    });
  }

  const anchors = await page.evaluate(() => {
    return [...document.querySelectorAll('a[href]')].map((a) => ({
      href: a.getAttribute('href'),
      text: (a.textContent || '').trim().slice(0, 50),
    }));
  });

  const brokenLinks = [];
  for (const a of anchors) {
    const href = (a.href || '').trim();
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;
    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (id) {
        const exists = await page.evaluate((targetId) => Boolean(document.getElementById(targetId)), id);
        if (!exists) brokenLinks.push({ href, text: a.text, status: 'missing-anchor' });
      }
      continue;
    }
    let resolved;
    try {
      resolved = new URL(href, page.url()).toString();
    } catch {
      brokenLinks.push({ href, text: a.text, status: 'invalid-url' });
      continue;
    }
    const status = await network.linkStatus(resolved);
    if (status === 'blocked') continue;
    if (typeof status !== 'number' || status >= 400) {
      brokenLinks.push({ href, resolved, text: a.text, status });
    }
  }

  if (brokenLinks.length > 0) {
    findings.push({
      routeId: route.id,
      defectId: 'BROKEN_LINK_404',
      category: 'broken-navigation',
      severity: 'high',
      viewport: 'desktop',
      message: `Broken internal link(s): ${brokenLinks.map((l) => `${l.href} (${l.status})`).join(', ')}.`,
      repro: `Open ${route.path} and navigate to ${brokenLinks[0].href}.`,
      evidence: { brokenLinks },
      screenshot: screenshotFile,
    });
  }

  return findings;
}

async function runFunctionalJourneys(page, route, targetUrl, screenshotsDir) {
  const findings = [];
  if (route.id !== 'catalog-clean' && route.id !== 'reserve-clean' && route.id !== 'defective-journey') {
    return findings;
  }

  await page.setViewportSize({ width: 1280, height: 720 });

  if (route.id === 'catalog-clean' || route.id === 'defective-journey') {
    await page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
    await waitForPageSettled(page);
    await page.fill('#search-query', 'Bridges');
    await page.click('#filter-form button[type="submit"]');
    const visibleIds = await page.$$eval('#book-results [data-book-id]', (els) => els.map((e) => e.getAttribute('data-book-id')));
    const expectedIds = ['bk-101'];
    const ok = visibleIds.length === 1 && visibleIds[0] === expectedIds[0];
    if (!ok) {
      const shot = path.join(screenshotsDir, `${sanitizeFileStem(route.id)}-journey-filter-fail.png`);
      await page.screenshot({ path: shot, fullPage: true });
      findings.push({
        routeId: route.id,
        defectId: 'JOURNEY_FILTER_BROKEN',
        category: 'functional-journey',
        severity: 'high',
        viewport: 'desktop',
        message: `Searching for "Bridges" returned [${visibleIds.join(', ')}] instead of [bk-101].`,
        repro: `Open ${route.path}, enter "Bridges" in #search-query, click "Apply Filter", observe result cards.`,
        evidence: { expectedIds, observedIds: visibleIds },
        screenshot: shot,
      });
    }
  }

  if (route.id === 'reserve-clean' || route.id === 'defective-journey') {
    await page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
    await waitForPageSettled(page);

    if (route.id === 'reserve-clean') {
      // Negative validation step first
      await page.click('#reserve-form button[type="submit"]');
      const nameErr = (await page.textContent('#name-error') || '').trim();
      const emailErr = (await page.textContent('#email-error') || '').trim();
      const statusHidden = await page.$eval('#reserve-status', (el) => el.hidden);
      if (!nameErr || !emailErr || !statusHidden) {
        findings.push({
          routeId: route.id,
          defectId: 'JOURNEY_VALIDATION_BROKEN',
          category: 'functional-journey',
          severity: 'high',
          viewport: 'desktop',
          message: 'Empty reservation submit failed to show inline validation errors while keeping confirmation hidden.',
          repro: `Open ${route.path} and click Submit Reservation with blank fields.`,
          evidence: { nameErr, emailErr, statusHidden },
          screenshot: null,
        });
      }
    }

    await page.fill('#reader-name', 'Ada Reader');
    await page.fill('#reader-email', 'reader@example.test');
    await page.click('#reserve-form button[type="submit"]');
    const statusState = await page.$eval('#reserve-status', (el) => ({
      hidden: el.hidden,
      text: (el.textContent || '').trim(),
    }));
    const confirmed = !statusState.hidden && statusState.text.includes('Reservation confirmed:');
    if (!confirmed) {
      const shot = path.join(screenshotsDir, `${sanitizeFileStem(route.id)}-journey-reserve-fail.png`);
      await page.screenshot({ path: shot, fullPage: true });
      findings.push({
        routeId: route.id,
        defectId: 'JOURNEY_RESERVE_NO_CONFIRM',
        category: 'functional-journey',
        severity: 'high',
        viewport: 'desktop',
        message: 'Valid reservation submission failed to display the confirmation banner.',
        repro: `Open ${route.path}, fill "Ada Reader" / "reader@example.test", click "Submit Reservation".`,
        evidence: statusState,
        screenshot: shot,
      });
    }
  }

  return findings;
}

export async function runBrowserQa({
  manifest,
  baseUrl,
  outDir,
  baselineDir,
  browserInfo,
  depsDir,
}) {
  const blockedExternalRequests = [];
  const network = createNetworkPolicy(baseUrl, blockedExternalRequests);
  const targets = manifest.routes.map(route => network.target(route.path, `route ${route.id}`));
  const req = createRequire(path.join(depsDir, 'package.json'));
  const { chromium } = req('playwright-core');
  const axeScriptPath = req.resolve('axe-core/axe.min.js');

  const screenshotsDir = path.join(outDir, 'screenshots');
  const diffsDir = path.join(outDir, 'diffs');
  const effectiveBaselineDir = baselineDir || path.join(outDir, 'baselines');
  fs.mkdirSync(screenshotsDir, { recursive: true });
  fs.mkdirSync(diffsDir, { recursive: true });
  fs.mkdirSync(effectiveBaselineDir, { recursive: true });
  const profileDir = fs.mkdtempSync(path.join(outDir, 'browser-profile-'));

  const startedAt = new Date().toISOString();
  const findings = [];
  const routeSummaries = [];
  const axeIncompleteSummary = [];
  const visualComparisons = [];

  const proxy = await network.startProxy();
  let context;
  try {
    context = await chromium.launchPersistentContext(profileDir, {
      proxy: proxy.settings,
      serviceWorkers: 'block',
      executablePath: browserInfo.path,
      headless: true,
      viewport: { width: 1280, height: 720 },
      reducedMotion: 'reduce',
      args: [
        '--disable-extensions',
        '--disable-background-networking',
        '--disable-component-update',
        '--no-first-run',
        '--disable-sync',
      ],
    });

    // Early rejection for diagnostics. Redirects also pass through the proxy.
    await context.routeWebSocket('**/*', socket => {
      blockedExternalRequests.push(socket.url());
      return socket.close();
    });
    await context.route('**/*', (routeObj) => {
      const reqUrl = routeObj.request().url();
      if (network.allows(reqUrl)) {
        return routeObj.continue();
      }
      return routeObj.abort('blockedbyclient');
    });

    const page = context.pages()[0] || await context.newPage();
    page.setDefaultTimeout(10000);

    for (const [index, route] of manifest.routes.entries()) {
      const url = targets[index];
      const consoleErrors = [];
      const pageErrors = [];
      const httpFailures = [];

      const onConsole = (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text();
          // Chromium emits a duplicate console error for 4xx/5xx network responses; keep separate.
          if (/^Failed to load resource: the server responded with a status of \d{3}/.test(text)) return;
          consoleErrors.push(text);
        }
      };
      const onPageError = (err) => pageErrors.push(err.message || String(err));
      const onResponse = (res) => {
        if (res.status() >= 400) {
          httpFailures.push({ url: res.url(), status: res.status(), resourceType: res.request().resourceType() });
        }
      };

      page.on('console', onConsole);
      page.on('pageerror', onPageError);
      page.on('response', onResponse);

      try {
        await page.setViewportSize({ width: 1280, height: 720 });
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        await waitForPageSettled(page);

        const desktopShot = path.join(screenshotsDir, `${sanitizeFileStem(route.id)}-desktop.png`);

        // Capture visual fixture comparisons first (before any focus/scroll mutations)
        let visualResult = null;
        if (route.visualBaseline) {
          const baselinePath = path.join(effectiveBaselineDir, `${route.visualBaseline}.png`);
          const targetEl = page.locator('#visual-target');
          const actualShot = path.join(screenshotsDir, `${sanitizeFileStem(route.id)}-visual.png`);
          if (!fs.existsSync(baselinePath) && route.fixtureClass === 'correct') {
            await targetEl.screenshot({ path: baselinePath });
          }
          // Fresh reload to verify clean-repeat determinism as well as regression detection
          if (route.fixtureClass === 'correct') {
            await page.reload({ waitUntil: 'domcontentloaded' });
            await waitForPageSettled(page);
          }
          await targetEl.screenshot({ path: actualShot });
          const diffPath = path.join(diffsDir, `diff-${sanitizeFileStem(route.id)}.png`);
          visualResult = comparePngFiles(baselinePath, actualShot, diffPath, depsDir, {
            threshold: 0.1,
            maxDiffRatio: 0.005,
          });
          visualComparisons.push({ routeId: route.id, baselinePath, actualShot, ...visualResult });
          if (visualResult.regressed) {
            findings.push({
              routeId: route.id,
              defectId: 'VISUAL_REGRESSION',
              category: 'visual-regression',
              severity: 'medium',
              viewport: 'desktop',
              message: `Visual diff ratio ${(visualResult.diffRatio * 100).toFixed(2)}% exceeds threshold ${(visualResult.maxDiffRatio * 100).toFixed(2)}% (${visualResult.diffPixels}/${visualResult.totalPixels} px).`,
              repro: `Compare ${route.path} (#visual-target) against baseline ${path.basename(baselinePath)}.`,
              evidence: {
                diffPixels: visualResult.diffPixels,
                totalPixels: visualResult.totalPixels,
                diffRatio: visualResult.diffRatio,
                dimensionMismatch: visualResult.dimensionMismatch,
              },
              screenshot: diffPath,
            });
          }
        }

        // Responsive checks across desktop, tablet, mobile
        const responsive = await runResponsiveChecks(page, route, manifest.viewports, screenshotsDir);
        findings.push(...responsive.findings);

        // Reload clean desktop state for axe-core & keyboard audit
        await page.setViewportSize({ width: 1280, height: 720 });
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        await waitForPageSettled(page);
        if (!fs.existsSync(desktopShot)) {
          await page.screenshot({ path: desktopShot, fullPage: true });
        }

        // Console / runtime / HTTP network failures (from initial clean load)
        // Collect only unique occurrences seen during this route visit
        const hasConsole = consoleErrors.length > 0;
        const hasPageError = pageErrors.length > 0;
        const failedFetches = httpFailures.filter((h) => h.resourceType === 'fetch' || h.resourceType === 'xhr');

        if (hasConsole) {
          findings.push({
            routeId: route.id,
            defectId: 'CONSOLE_ERROR',
            category: 'console-runtime',
            severity: 'high',
            viewport: 'desktop',
            message: `Console error(s): ${[...new Set(consoleErrors)].join(' | ')}`,
            repro: `Open ${route.path} with DevTools console open.`,
            evidence: { consoleErrors: [...new Set(consoleErrors)] },
            screenshot: desktopShot,
          });
        }
        if (hasPageError) {
          findings.push({
            routeId: route.id,
            defectId: 'PAGE_ERROR',
            category: 'console-runtime',
            severity: 'high',
            viewport: 'desktop',
            message: `Uncaught page error(s): ${[...new Set(pageErrors)].join(' | ')}`,
            repro: `Open ${route.path} and wait ~120ms for scheduled scripts to execute.`,
            evidence: { pageErrors: [...new Set(pageErrors)] },
            screenshot: desktopShot,
          });
        }
        if (failedFetches.length > 0) {
          const uniqueFetchLabels = [...new Set(failedFetches.map((f) => `${new URL(f.url).pathname} (${f.status})`))];
          findings.push({
            routeId: route.id,
            defectId: 'FAILED_FETCH_500',
            category: 'network-error',
            severity: 'high',
            viewport: 'desktop',
            message: `Failed XHR/fetch request(s): ${uniqueFetchLabels.join(', ')}`,
            repro: `Open ${route.path} and inspect Network panel for failing API calls.`,
            evidence: { failedFetches: uniqueFetchLabels },
            screenshot: desktopShot,
          });
        }

        // Automated WCAG checks via local axe-core
        await page.addScriptTag({ path: axeScriptPath });
        const axeResults = await page.evaluate(async () => {
          return window.axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
          });
        });

        for (const v of axeResults.violations) {
          const mappedId = mapAxeRuleToDefectId(v.id);
          if (findings.some((f) => f.routeId === route.id && f.defectId === mappedId)) continue;
          findings.push({
            routeId: route.id,
            defectId: mapAxeRuleToDefectId(v.id),
            category: 'accessibility',
            severity: v.impact || 'moderate',
            viewport: 'desktop',
            axeRule: v.id,
            message: `axe-core [${v.id}] (${v.impact}): ${v.help} (${v.nodes.length} node(s)).`,
            repro: `Open ${route.path} and run axe-core rule "${v.id}" targeting ${v.nodes.map(describeElement).join(', ')}.`,
            evidence: {
              ruleId: v.id,
              impact: v.impact,
              helpUrl: v.helpUrl,
              nodes: v.nodes.map((n) => ({ target: n.target, html: n.html.slice(0, 180) })),
            },
            screenshot: desktopShot,
          });
        }

        if (axeResults.incomplete.length > 0) {
          axeIncompleteSummary.push({
            routeId: route.id,
            count: axeResults.incomplete.length,
            rules: axeResults.incomplete.map((inc) => ({ id: inc.id, help: inc.help, nodes: inc.nodes.length })),
          });
        }

        // Navigation & image checks
        const navFindings = await runNavigationAndAssetChecks(page, route, network, desktopShot);
        findings.push(...navFindings);

        // Keyboard accessibility checks (runs on fresh DOM state before journeys mutate focus)
        const kb = await runKeyboardChecks(page, route, desktopShot);
        findings.push(...kb.findings);

        // Functional journeys
        const journeyFindings = await runFunctionalJourneys(page, route, url, screenshotsDir);
        findings.push(...journeyFindings);

        routeSummaries.push({
          routeId: route.id,
          path: route.path,
          fixtureClass: route.fixtureClass,
          desktopScreenshot: desktopShot,
          snapshots: responsive.snapshots,
          axeViolations: axeResults.violations.length,
          axeIncomplete: axeResults.incomplete.length,
          tabSteps: kb.tabSteps,
          dialogCheck: kb.dialogCheck,
          visualComparison: visualResult,
        });
      } finally {
        page.off('console', onConsole);
        page.off('pageerror', onPageError);
        page.off('response', onResponse);
      }
    }

  } finally {
    proxy.close();
    await context?.close();
  }

  return {
    schemaVersion: 1,
    startedAt,
    finishedAt: new Date().toISOString(),
    environment: {
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch,
      browser: browserInfo,
      baseUrl,
      syntheticDataOnly: true,
      externalNetworkBlocked: true,
    },
    blockedExternalRequests,
    visualComparisons,
    axeIncompleteSummary,
    routeSummaries,
    findings,
  };
}
