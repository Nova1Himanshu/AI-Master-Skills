import http from 'node:http';
import { URL } from 'node:url';

export const BOOKS = [
  { id: 'bk-101', title: 'Field Guide to River Bridges', author: 'M. Lindholm', category: 'Engineering', shelf: 'E-12', available: true },
  { id: 'bk-102', title: 'Quiet Gardens of Winter', author: 'S. Takahashi', category: 'Botany', shelf: 'B-04', available: true },
  { id: 'bk-103', title: 'Algorithms on Paper', author: 'R. Deshmukh', category: 'Computing', shelf: 'C-08', available: true },
  { id: 'bk-104', title: 'Maps of Inland Seas', author: 'C. Okafor', category: 'History', shelf: 'H-21', available: false },
  { id: 'bk-105', title: 'Small Towns, Clear Signals', author: 'E. Alvarez', category: 'Engineering', shelf: 'E-05', available: true },
  { id: 'bk-106', title: 'Bread Without Rush', author: 'T. Brennan', category: 'Culinary', shelf: 'K-02', available: true },
];

const BASE_CSS = `
  :root {
    --bg: #f6f7f9;
    --surface: #ffffff;
    --ink: #1b2430;
    --muted: #505c6b;
    --accent: #1b4d7a;
    --accent-hover: #143b5e;
    --accent-soft: #e7f0f8;
    --border: #cfd6df;
    --ok-bg: #e8f5ee;
    --ok-ink: #165233;
    --warn-bg: #fdf1e6;
    --warn-ink: #7d360c;
  }
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--ink); background: var(--bg); line-height: 1.5; }
  .skip-link { position: absolute; left: -9999px; top: 0; background: var(--accent); color: #fff; padding: 0.6rem 1rem; z-index: 1000; }
  .skip-link:focus { left: 0.5rem; top: 0.5rem; outline: 3px solid #f0b429; outline-offset: 2px; }
  a { color: var(--accent); }
  a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, summary:focus-visible {
    outline: 3px solid #b45309;
    outline-offset: 2px;
  }
  .site-header { background: #142b44; color: #fff; border-bottom: 3px solid #d97706; }
  .wrap { max-width: 1040px; margin: 0 auto; padding: 0 1rem; }
  .header-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.85rem 0; }
  .brand { font-weight: 700; font-size: 1.1rem; color: #fff; text-decoration: none; }
  .site-nav { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; }
  .site-nav a { color: #e6eef7; text-decoration: none; font-weight: 500; padding: 0.25rem 0.4rem; border-radius: 4px; }
  .site-nav a:hover, .site-nav a[aria-current="page"] { background: rgba(255,255,255,0.16); color: #fff; }
  main { padding: 1.5rem 0 2.5rem; min-height: 60vh; }
  .hero { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 1.5rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; align-items: center; }
  .hero h1 { margin: 0 0 0.5rem; font-size: clamp(1.5rem, 3vw, 2.1rem); line-height: 1.2; }
  .hero p { margin: 0 0 1rem; color: var(--muted); }
  .hero-art img { display: block; width: 100%; max-width: 320px; height: auto; border-radius: 8px; border: 1px solid var(--border); margin: 0 auto; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; background: var(--accent); color: #fff; border: 2px solid var(--accent); border-radius: 6px; padding: 0.55rem 1rem; font-size: 0.95rem; font-weight: 600; cursor: pointer; text-decoration: none; min-height: 40px; }
  .btn:hover { background: var(--accent-hover); border-color: var(--accent-hover); }
  .btn-secondary { background: #fff; color: var(--accent); border: 2px solid var(--accent); }
  .btn-secondary:hover { background: var(--accent-soft); }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-top: 1.25rem; }
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; }
  .card h2, .card h3 { margin: 0 0 0.4rem; font-size: 1.1rem; }
  .meta { color: var(--muted); font-size: 0.9rem; margin: 0.2rem 0; }
  .controls { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: flex-end; background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; margin-bottom: 1rem; }
  .field { display: flex; flex-direction: column; gap: 0.3rem; flex: 1 1 200px; min-width: 0; }
  label { font-weight: 600; font-size: 0.92rem; }
  input[type="text"], input[type="email"], select { font: inherit; padding: 0.5rem 0.65rem; border: 1px solid #6b7785; border-radius: 6px; background: #fff; color: var(--ink); min-height: 40px; width: 100%; }
  .status-banner { padding: 0.75rem 1rem; border-radius: 6px; margin-top: 1rem; font-weight: 500; }
  .status-ok { background: var(--ok-bg); color: var(--ok-ink); border: 1px solid #8fc9a8; }
  .status-warn { background: var(--warn-bg); color: var(--warn-ink); border: 1px solid #e5b287; }
  .field-error { color: #9b1c1c; font-size: 0.88rem; min-height: 1.2em; }
  .badge { display: inline-block; padding: 0.15rem 0.5rem; border-radius: 999px; font-size: 0.78rem; font-weight: 600; background: var(--accent-soft); color: var(--accent); }
  .badge-out { background: #f3e5e5; color: #7f1d1d; }
  .site-footer { border-top: 1px solid var(--border); background: var(--surface); color: var(--muted); padding: 1rem 0; font-size: 0.88rem; }
  .footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem; }
  .visual-card { background: #ffffff; border: 2px solid #1b4d7a; border-radius: 10px; overflow: hidden; max-width: 760px; }
  .visual-card-banner { background: #1b4d7a; color: #ffffff; padding: 1.5rem 1.75rem; }
  .visual-card-banner h1 { margin: 0 0 0.35rem; font-size: 1.75rem; }
  .visual-card-banner p { margin: 0; color: #e2edf8; }
  .visual-card-body { padding: 1.5rem 1.75rem; display: flex; flex-direction: column; gap: 1rem; }
  .visual-card-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
`;

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function layout({ title, currentPath, body, extraHead = '', extraScript = '' }) {
  const navItems = [
    ['/', 'Home'],
    ['/catalog', 'Catalog'],
    ['/reserve', 'Reserve'],
    ['/fixtures/clean-interactive', 'Hours & FAQ'],
  ];
  const nav = navItems.map(([href, label]) => {
    const current = href === currentPath ? ' aria-current="page"' : '';
    return `<a href="${href}"${current}>${label}</a>`;
  }).join('\n        ');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} — Cedarbrook Community Library</title>
  <style>${BASE_CSS}</style>
  ${extraHead}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/">Cedarbrook Library (Synthetic)</a>
      <nav class="site-nav" aria-label="Primary">
        ${nav}
      </nav>
    </div>
  </header>
  <main id="main-content" class="wrap">
    ${body}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <span>Cedarbrook Community Library — local synthetic QA fixture (no real user data).</span>
      <span>Hours: Tue–Sun 09:00–18:00</span>
    </div>
  </footer>
  ${extraScript}
</body>
</html>`;
}

function svgCover(label, bg, accent) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200" role="img" aria-label="${escapeHtml(label)}">
  <rect width="320" height="200" fill="${bg}"/>
  <rect x="20" y="20" width="280" height="160" rx="8" fill="none" stroke="${accent}" stroke-width="4"/>
  <rect x="44" y="54" width="60" height="92" rx="4" fill="${accent}"/>
  <rect x="122" y="64" width="150" height="14" rx="3" fill="#ffffff"/>
  <rect x="122" y="90" width="120" height="10" rx="3" fill="#dce7f2"/>
  <rect x="122" y="112" width="96" height="10" rx="3" fill="#dce7f2"/>
  <text x="44" y="170" fill="#ffffff" font-family="system-ui, sans-serif" font-size="13">${escapeHtml(label)}</text>
</svg>`;
}

function svgDivider() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="8" viewBox="0 0 120 8">
  <rect width="120" height="4" y="2" rx="2" fill="#d97706"/>
</svg>`;
}

function renderCatalogScript({ brokenFilter = false } = {}) {
  return `<script>
  (function() {
    const books = ${JSON.stringify(BOOKS)};
    const form = document.getElementById('filter-form');
    const queryInput = document.getElementById('search-query');
    const categorySelect = document.getElementById('search-category');
    const list = document.getElementById('book-results');
    const count = document.getElementById('result-count');
    function render(items) {
      count.textContent = items.length === 1 ? 'Showing 1 book' : 'Showing ' + items.length + ' books';
      if (!items.length) {
        list.innerHTML = '<div class="card" role="status"><p>No books match your search. Try clearing the filter.</p></div>';
        return;
      }
      list.innerHTML = items.map(function(b) {
        const badge = b.available
          ? '<span class="badge">Available</span>'
          : '<span class="badge badge-out">Checked out</span>';
        return '<article class="card" data-book-id="' + b.id + '">' +
          '<h2>' + b.title + '</h2>' +
          '<p class="meta">' + b.author + ' · ' + b.category + ' · Shelf ' + b.shelf + '</p>' +
          '<p>' + badge + '</p>' +
          '<a class="btn btn-secondary" href="/reserve?book=' + b.id + '">Reserve</a>' +
          '</article>';
      }).join('');
    }
    function applyFilter(event) {
      if (event) event.preventDefault();
      if (${brokenFilter ? 'true' : 'false'}) {
        render(books);
        return;
      }
      const q = (queryInput.value || '').trim().toLowerCase();
      const cat = categorySelect.value;
      const filtered = books.filter(function(b) {
        const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
        const matchC = !cat || b.category === cat;
        return matchQ && matchC;
      });
      render(filtered);
    }
    form.addEventListener('submit', applyFilter);
    queryInput.addEventListener('input', applyFilter);
    categorySelect.addEventListener('change', applyFilter);
    render(books);
  })();
  </script>`;
}

function renderReserveScript({ brokenSubmit = false } = {}) {
  return `<script>
  (function() {
    const books = ${JSON.stringify(BOOKS)};
    const params = new URLSearchParams(window.location.search);
    const select = document.getElementById('book-id');
    const pre = params.get('book');
    if (pre && books.some(function(b) { return b.id === pre; })) select.value = pre;
    const form = document.getElementById('reserve-form');
    const nameInput = document.getElementById('reader-name');
    const emailInput = document.getElementById('reader-email');
    const nameErr = document.getElementById('name-error');
    const emailErr = document.getElementById('email-error');
    const status = document.getElementById('reserve-status');
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      nameErr.textContent = '';
      emailErr.textContent = '';
      const name = (nameInput.value || '').trim();
      const email = (emailInput.value || '').trim();
      let valid = true;
      if (!name) {
        nameErr.textContent = 'Enter a reader display name.';
        valid = false;
      }
      if (!email || !/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)) {
        emailErr.textContent = 'Enter a valid synthetic email address.';
        valid = false;
      }
      if (!valid) {
        status.hidden = true;
        if (nameErr.textContent) nameInput.focus();
        else emailInput.focus();
        return;
      }
      if (${brokenSubmit ? 'true' : 'false'}) {
        // Intentional functional defect: silent no-op instead of confirming reservation.
        return;
      }
      const chosen = books.find(function(b) { return b.id === select.value; });
      const code = 'CBL-' + select.value.slice(-3).toUpperCase() + '-42';
      status.className = 'status-banner status-ok';
      status.textContent = 'Reservation confirmed: ' + code + ' for ' + (chosen ? chosen.title : select.value) + '.';
      status.hidden = false;
      status.focus();
    });
  })();
  </script>`;
}

function pageHome() {
  return layout({
    title: 'Home',
    currentPath: '/',
    body: `
    <section class="hero">
      <div>
        <h1>Explore the Synthetic Book Collection</h1>
        <p>Browse our fictional neighborhood library catalog, filter by topic, and place a sample hold with zero real patron data.</p>
        <div class="visual-card-actions">
          <a class="btn" href="/catalog">Browse Catalog</a>
          <a class="btn btn-secondary" href="/reserve">Place a Hold</a>
        </div>
      </div>
      <div class="hero-art">
        <img src="/assets/cover-home.svg" alt="Stylized Cedarbrook Library book cover illustration" width="320" height="200">
      </div>
    </section>
    <section class="grid" aria-label="Library services">
      <article class="card">
        <h2>Fast Catalog Filtering</h2>
        <p class="meta">Search by title, author, or subject with live screen-reader announcements.</p>
        <a href="/catalog">Open Catalog</a>
      </article>
      <article class="card">
        <h2>Simple Reservations</h2>
        <p class="meta">Accessible inline form validation and immediate hold confirmation codes.</p>
        <a href="/reserve">Open Reservation Form</a>
      </article>
      <article class="card">
        <h2>Hours &amp; Policies</h2>
        <p class="meta">Check opening times, accessibility notes, and keyboard shortcuts.</p>
        <a href="/fixtures/clean-interactive">Read Hours &amp; FAQ</a>
      </article>
    </section>`,
  });
}

function pageCatalog({ defective = false } = {}) {
  return layout({
    title: defective ? 'Defective Journey Fixture' : 'Catalog',
    currentPath: defective ? '/fixtures/defective-journey' : '/catalog',
    body: `
    <h1>${defective ? 'Book Catalog (Defective Journey Fixture)' : 'Book Catalog'}</h1>
    <p class="meta">Filter synthetic library holdings by title, author, or subject.</p>
    <form id="filter-form" class="controls" aria-label="Catalog filters">
      <div class="field">
        <label for="search-query">Search books</label>
        <input id="search-query" name="q" type="text" placeholder="e.g. Bridges">
      </div>
      <div class="field">
        <label for="search-category">Category</label>
        <select id="search-category" name="category">
          <option value="">All categories</option>
          <option value="Engineering">Engineering</option>
          <option value="Botany">Botany</option>
          <option value="Computing">Computing</option>
          <option value="History">History</option>
          <option value="Culinary">Culinary</option>
        </select>
      </div>
      <button class="btn" type="submit">Apply Filter</button>
    </form>
    <p id="result-count" class="meta" aria-live="polite">Showing ${BOOKS.length} books</p>
    <div id="book-results" class="grid"></div>
    ${defective ? `
    <section class="card" style="margin-top: 1.5rem;">
      <h2>Quick Hold (Defective Submit)</h2>
      <form id="reserve-form" novalidate>
        <div class="grid">
          <div class="field">
            <label for="book-id">Book</label>
            <select id="book-id" name="bookId">
              ${BOOKS.map((b) => `<option value="${b.id}">${escapeHtml(b.title)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="reader-name">Reader display name</label>
            <input id="reader-name" name="name" type="text">
            <span id="name-error" class="field-error" role="alert"></span>
          </div>
          <div class="field">
            <label for="reader-email">Synthetic email</label>
            <input id="reader-email" name="email" type="email">
            <span id="email-error" class="field-error" role="alert"></span>
          </div>
        </div>
        <button class="btn" type="submit" style="margin-top:0.75rem;">Submit Reservation</button>
      </form>
      <div id="reserve-status" class="status-banner" tabindex="-1" hidden aria-live="polite"></div>
    </section>` : ''}`,
    extraScript: renderCatalogScript({ brokenFilter: defective }) + (defective ? renderReserveScript({ brokenSubmit: true }) : ''),
  });
}

function pageReserve() {
  return layout({
    title: 'Reserve a Book',
    currentPath: '/reserve',
    body: `
    <h1>Reserve a Book</h1>
    <p class="meta">Use synthetic reader details only (for example, <code>reader@example.test</code>).</p>
    <form id="reserve-form" class="card" novalidate style="max-width: 600px;">
      <div class="field" style="margin-bottom:0.85rem;">
        <label for="book-id">Select book</label>
        <select id="book-id" name="bookId">
          ${BOOKS.map((b) => `<option value="${b.id}">${escapeHtml(b.title)} (${escapeHtml(b.shelf)})</option>`).join('')}
        </select>
      </div>
      <div class="field" style="margin-bottom:0.85rem;">
        <label for="reader-name">Reader display name</label>
        <input id="reader-name" name="name" type="text" autocomplete="off">
        <span id="name-error" class="field-error" role="alert"></span>
      </div>
      <div class="field" style="margin-bottom:1rem;">
        <label for="reader-email">Synthetic email</label>
        <input id="reader-email" name="email" type="email" autocomplete="off">
        <span id="email-error" class="field-error" role="alert"></span>
      </div>
      <button class="btn" type="submit">Submit Reservation</button>
      <div id="reserve-status" class="status-banner" tabindex="-1" hidden aria-live="polite"></div>
    </form>`,
    extraScript: renderReserveScript(),
  });
}

function pageCleanInteractive() {
  return layout({
    title: 'Hours & FAQ',
    currentPath: '/fixtures/clean-interactive',
    extraHead: `<style>
      .shadow-focus:focus-visible { outline: none; box-shadow: 0 0 0 3px #b45309; }
      @media (forced-colors: active) {
        .shadow-focus:focus-visible { outline: 3px solid Highlight; outline-offset: 3px; }
      }
      #hours-dialog { padding: 0; border: 0; border-radius: 10px; max-width: calc(100% - 2rem); }
      #hours-dialog::backdrop { background: rgba(16,24,40,0.55); }
      .dialog-panel { background: #fff; color: var(--ink); border-radius: 10px; max-width: 440px; width: 100%; padding: 1.25rem; border: 2px solid var(--accent); }
    </style>`,
    body: `
    <h1>Hours &amp; Frequently Asked Questions</h1>
    <img src="/assets/divider.svg" alt="" width="120" height="8" style="display:block; margin-bottom:0.75rem;">
    <p class="meta">Jump to <a href="#faq-section">FAQ section</a> or open the accessible hours summary dialog below.</p>
    <section class="card" style="margin-top:1rem;">
      <h2>Opening Hours</h2>
      <p>Tuesday through Sunday: 09:00–18:00. Closed Mondays.</p>
      <p style="color:#596573;">Note: Automated checks alone do not verify semantic alt-text quality or screen-reader UX.</p>
      <button id="open-hours-btn" class="btn shadow-focus" type="button">Show Holiday Notice</button>
    </section>
    <section id="faq-section" class="card" style="margin-top:1rem;">
      <h2>FAQ</h2>
      <details>
        <summary>How long are synthetic holds kept?</summary>
        <p class="meta">Demo holds stay active in the current browser view only and are not stored on any server.</p>
      </details>
      <details style="margin-top:0.5rem;">
        <summary>Are keyboard shortcuts supported?</summary>
        <p class="meta">Press Tab to move through controls, Enter/Space to activate, and Escape to close dialogs.</p>
      </details>
    </section>
    <dialog id="hours-dialog" aria-modal="true" aria-labelledby="hours-dialog-title">
      <div class="dialog-panel">
        <h2 id="hours-dialog-title">Holiday Notice</h2>
        <p>Cedarbrook Library synthetic demo remains open for local testing every day of the year.</p>
        <button id="close-hours-btn" class="btn" type="button">Close Notice</button>
      </div>
    </dialog>`,
    extraScript: `<script>
    (function() {
      const openBtn = document.getElementById('open-hours-btn');
      const closeBtn = document.getElementById('close-hours-btn');
      const dialog = document.getElementById('hours-dialog');
      openBtn.addEventListener('click', () => dialog.showModal());
      closeBtn.addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => openBtn.focus());
      dialog.addEventListener('keydown', function(e) {
        // Close is the only tabbable control in this notice.
        if (e.key === 'Tab') {
          e.preventDefault();
          closeBtn.focus();
        }
      });
    })();
    </script>`,
  });
}

function pageVisualFixture({ regressed = false } = {}) {
  const bannerStyle = regressed
    ? 'background:#8b1e3f; padding:2.2rem 1.75rem;'
    : '';
  const subtitle = regressed
    ? ''
    : '<p>Consistent layout, balanced contrast, and predictable call-to-action alignment.</p>';
  const btnStyle = regressed
    ? 'margin-left:140px; background:#b45309; border-color:#b45309;'
    : '';
  return layout({
    title: regressed ? 'Visual Fixture (Regressed)' : 'Visual Fixture (Baseline)',
    currentPath: regressed ? '/fixtures/visual-regressed' : '/fixtures/visual-clean',
    body: `
    <article class="visual-card" id="visual-target">
      <div class="visual-card-banner" style="${bannerStyle}">
        <h1>Library Membership Card</h1>
        ${subtitle}
      </div>
      <div class="visual-card-body">
        <p>Borrow up to 12 synthetic books across Engineering, Botany, Computing, History, and Culinary shelves.</p>
        <div class="visual-card-actions">
          <a class="btn" style="${btnStyle}" href="/catalog">Start Browsing</a>
          <a class="btn btn-secondary" href="/reserve">Reserve a Title</a>
        </div>
      </div>
    </article>`,
  });
}

function pageDefectiveResponsive() {
  return layout({
    title: 'Responsive Defect Fixture',
    currentPath: '/fixtures/defective-responsive',
    extraHead: `<style>
      .rigid-panel { width: 920px; background: #fff; border: 2px solid #9b1c1c; border-radius: 8px; padding: 1.25rem; }
      .action-bar { position: relative; min-height: 52px; margin-top: 1rem; }
      @media (max-width: 500px) {
        .action-bar .btn-overlap-a { position: absolute; left: 0; top: 0; width: 160px; z-index: 2; }
        .action-bar .btn-overlap-b { position: absolute; left: 48px; top: 10px; width: 160px; z-index: 1; }
      }
    </style>`,
    body: `
    <h1>Monthly Reading Summary (Defective Responsive Fixture)</h1>
    <div class="rigid-panel">
      <p>This container uses a fixed <code>920px</code> width so it fits at 1280×720 desktop but overflows at 768×1024 tablet and 390×844 mobile.</p>
      <div class="action-bar">
        <button class="btn btn-overlap-a" type="button">Download CSV</button>
        <button class="btn btn-secondary btn-overlap-b" type="button">Share Summary</button>
      </div>
    </div>`,
  });
}

function pageDefectiveA11y() {
  return layout({
    title: 'Accessibility Defect Fixture',
    currentPath: '/fixtures/defective-a11y',
    extraHead: `<style>
      .low-contrast { color: #b8bcc2; background: #ffffff; padding: 0.4rem 0; }
      .no-focus:focus, .no-focus:focus-visible { outline: none; box-shadow: none; }
      .fake-btn { display: inline-block; padding: 0.5rem 0.9rem; background: #1b4d7a; color: #fff; border-radius: 6px; cursor: pointer; }
      .trap-box { margin-top: 1rem; padding: 1rem; background: #fff; border: 1px dashed #6b7785; border-radius: 8px; }
    </style>`,
    body: `
    <h1>Accessibility Audit Target (Defective Fixture)</h1>
    <div class="card">
      <h2>Seeded WCAG &amp; Keyboard Defects</h2>
      <img src="/assets/cover-home.svg" width="240" height="150">
      <p class="low-contrast">This muted status note intentionally fails minimum color contrast (approx 1.9:1 on white).</p>
      <div style="margin:0.75rem 0;">
        <input id="unlabeled-search" type="text" placeholder="Search without label">
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.75rem; align-items:center; margin-top:0.75rem;">
        <button id="unnamed-icon-btn" class="btn" type="button">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </button>
        <button id="no-focus-btn" class="btn no-focus" type="button">No Focus Ring</button>
        <div id="unreachable-div" class="fake-btn" onclick="this.dataset.clicked='true'">Clickable Div</div>
      </div>
      <div class="trap-box" id="trap-widget">
        <label for="trap-a">Trap input A</label>
        <input id="trap-a" type="text" value="alpha">
        <label for="trap-b" style="margin-top:0.5rem; display:block;">Trap input B</label>
        <input id="trap-b" type="text" value="beta">
      </div>
    </div>`,
    extraScript: `<script>
    (function() {
      const a = document.getElementById('trap-a');
      const b = document.getElementById('trap-b');
      function trap(e, target) {
        if (e.key === 'Tab') { e.preventDefault(); target.focus(); }
      }
      a.addEventListener('keydown', function(e) { trap(e, b); });
      b.addEventListener('keydown', function(e) { trap(e, a); });
    })();
    </script>`,
  });
}

function pageDefectiveConsoleNav() {
  return layout({
    title: 'Console & Navigation Defect Fixture',
    currentPath: '/fixtures/defective-console-nav',
    body: `
    <h1>Runtime &amp; Navigation Target (Defective Fixture)</h1>
    <div class="card">
      <p>This page intentionally triggers a console error, an uncaught ReferenceError, a failed HTTP 500 fetch, a broken internal link, and a missing image.</p>
      <img src="/assets/missing-cover.svg" alt="Missing book cover preview" width="220" height="140">
      <p><a href="/fixtures/does-not-exist">Branch Map (Broken 404 Link)</a></p>
      <p id="fetch-result" class="meta">Checking branch status…</p>
    </div>`,
    extraScript: `<script>
    console.error('Failed to hydrate widget state (synthetic defect)');
    fetch('/api/nonexistent-status').then(function(r) {
      document.getElementById('fetch-result').textContent = 'Status endpoint returned HTTP ' + r.status;
    }).catch(function() {
      document.getElementById('fetch-result').textContent = 'Status endpoint failed';
    });
    setTimeout(function() {
      // Intentional uncaught pageerror defect
      nonExistentSyntheticWidgetInit();
    }, 10);
    </script>`,
  });
}

function send(res, status, contentType, body) {
  res.writeHead(status, {
    'Content-Type': contentType,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-ancestors 'none'",
  });
  res.end(body);
}

export function createLibraryServer() {
  const routes = new Map([
    ['/', () => ['text/html; charset=utf-8', pageHome()]],
    ['/catalog', () => ['text/html; charset=utf-8', pageCatalog({ defective: false })]],
    ['/reserve', () => ['text/html; charset=utf-8', pageReserve()]],
    ['/fixtures/clean-interactive', () => ['text/html; charset=utf-8', pageCleanInteractive()]],
    ['/fixtures/visual-clean', () => ['text/html; charset=utf-8', pageVisualFixture({ regressed: false })]],
    ['/fixtures/visual-regressed', () => ['text/html; charset=utf-8', pageVisualFixture({ regressed: true })]],
    ['/fixtures/defective-journey', () => ['text/html; charset=utf-8', pageCatalog({ defective: true })]],
    ['/fixtures/defective-responsive', () => ['text/html; charset=utf-8', pageDefectiveResponsive()]],
    ['/fixtures/defective-a11y', () => ['text/html; charset=utf-8', pageDefectiveA11y()]],
    ['/fixtures/defective-console-nav', () => ['text/html; charset=utf-8', pageDefectiveConsoleNav()]],
    ['/assets/cover-home.svg', () => ['image/svg+xml; charset=utf-8', svgCover('Cedarbrook Reading Guide', '#1b4d7a', '#d97706')]],
    ['/assets/divider.svg', () => ['image/svg+xml; charset=utf-8', svgDivider()]],
  ]);

  const server = http.createServer((req, res) => {
    const parsed = new URL(req.url || '/', 'http://127.0.0.1');
    if (parsed.pathname === '/api/books') {
      send(res, 200, 'application/json; charset=utf-8', JSON.stringify(BOOKS));
      return;
    }
    if (parsed.pathname === '/api/nonexistent-status') {
      send(res, 500, 'application/json; charset=utf-8', JSON.stringify({ error: 'synthetic-500-defect' }));
      return;
    }
    const handler = routes.get(parsed.pathname);
    if (!handler) {
      send(res, 404, 'text/html; charset=utf-8', layout({
        title: 'Not Found',
        currentPath: parsed.pathname,
        body: `<h1>404 — Page not found</h1><p>No synthetic route exists for <code>${escapeHtml(parsed.pathname)}</code>.</p><a class="btn" href="/">Return Home</a>`,
      }));
      return;
    }
    const [type, body] = handler();
    send(res, 200, type, body);
  });

  return server;
}

export async function startLibraryServer(port = 0) {
  const server = createLibraryServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  return {
    server,
    baseUrl,
    port: addr.port,
    close: () => new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
}
