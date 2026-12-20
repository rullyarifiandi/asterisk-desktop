/* ==========================================================================
   Asterisk Desktop 0.76 "APEL ROYAL" — Luxury Orchestration,
   Scroll Choreography, Interactive Workbenches, i18n & ⌘K
   ========================================================================== */

import { DICT } from './language.js?v=076&setup=1';
import { initMarks } from './mark.js';
import { initMedia, mediaLabels, syncMotion, syncThemeMedia } from './media.js?v=076&setup=1';
import { renderRelease } from './release.js?v=076&setup=2';
import { collections, dataTools, enhancePanels } from './workbench.js';
import { serversState, getSftpView, getTerminalOpsView, renderWorkbenchMarkup } from './sections/servers.js?v=076';
import { archState, getLaravelArchView, getBrowserStudioView, getAgentsMcpMarkup, getPlatformView, renderArchMarkup } from './sections/architecture.js?v=076';
import { dbScaleState, scaleGridPanel, largeImportPanel } from './sections/database-scale.js?v=076';

const REPO_URL = 'https://github.com/rullyarifiandi/asterisk-desktop';

let currentLang = document.documentElement.getAttribute('data-lang') || 'en';
let currentTheme = document.documentElement.getAttribute('data-theme') || 'amber-dark';
let currentAppView = 'dashboard';
let currentLaravelStep = 0;
let laravelPickedAt;
function pickLaravelStep(step) {
  laravelPickedAt = window.scrollY;
  renderLaravelStage(step);
}
let currentApiTab = 'collections';
let currentDbTab = 'explorer';
let ecoVisible = false;
let heroApiSentCount = 0;
let selectedSchemaTable = 'orders';
let selectedOctaneDriver = 'frankenphp';
let laravelN1Fixed = false;
const dbToolsState = { pgvector: true, postgis: true };

const servicesState = [
  { id: 'nginx', name: 'Nginx', version: '1.27.4', port: '80 / 443', ram: 18, tone: '#34d399', running: true, role: 'Web Server' },
  { id: 'php', name: 'PHP-FPM', version: '8.4.5', port: '9084', ram: 42, tone: '#f59847', running: true, role: 'Runtime' },
  { id: 'postgresql', name: 'PostgreSQL', version: '17.4', port: '5432', ram: 76, tone: '#60a5fa', running: true, role: 'Database · pgvector' },
  { id: 'redis', name: 'Redis', version: '7.4.2', port: '6379', ram: 11, tone: '#ff6028', running: true, role: 'Cache & Streams' },
  { id: 'mailpit', name: 'Mailpit', version: '1.23.0', port: '1025 / 8025', ram: 37, tone: '#2dd4bf', running: true, role: 'SMTP Catcher' },
  { id: 'ollama', name: 'Ollama', version: '0.6.2', port: '11434', ram: 190, tone: '#f4bd76', running: false, role: 'Local AI Models' },
];

const sitesData = [
  { domain: 'commerce.test', stack: 'Laravel 12 · Octane FrankenPHP · PHP 8.4', route: 'https://commerce.test', status: 'Running', tls: 'mkcert TLS 1.3' },
  { domain: 'studio.test', stack: 'Next.js 15 · Bun 1.2', route: 'https://studio.test', status: 'Running', tls: 'mkcert TLS 1.3' },
  { domain: 'api.internal.test', stack: 'Go 1.25 · PostgreSQL 17 · OTLP', route: 'https://api.internal.test', status: 'Running', tls: 'mkcert TLS 1.3' },
  { domain: 'blog.test', stack: 'WordPress 6.7 · PHP 8.3', route: 'https://blog.test', status: 'Stopped', tls: 'mkcert TLS 1.3' },
];

/* ==================== INLINE SVG LOADER (CACHED) ==================== */
const svgCache = new Map();

async function getIconSvg(name) {
  if (svgCache.has(name)) return svgCache.get(name);
  try {
    const res = await fetch(`./assets/icons/${name}.svg`);
    if (!res.ok) throw new Error('missing');
    const txt = await res.text();
    svgCache.set(name, txt);
    return txt;
  } catch {
    return '<svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="9" r="6"/></svg>';
  }
}

async function hydrateStaticIcons(parent = document) {
  const slots = parent.querySelectorAll('[data-svg-icon]');
  await Promise.all(
    Array.from(slots).map(async (el) => {
      el.innerHTML = await getIconSvg(el.dataset.svgIcon);
    }),
  );
}

/* ==================== UNIVERSAL GPU SLIDING PILL INDICATOR ==================== */
function syncSlidingTabs(container) {
  if (!container) return;
  const pill = container.querySelector('.sliding-pill');
  const active = container.querySelector('.wb-tab.is-active');
  if (!pill || !active) return;
  const w = active.offsetWidth;
  const h = active.offsetHeight;
  if (!w || !h) return;
  container.classList.add('has-pill');
  pill.style.width = `${w}px`;
  pill.style.height = `${h}px`;
  pill.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  pill.style.opacity = '1';
}

function syncAllSlidingTabs() {
  document.querySelectorAll('.sliding-tabs').forEach(syncSlidingTabs);
}

/* ==================== BLUR-BRIDGED PANEL SWAP ==================== */
const panelTimers = new WeakMap();
function swapPanel(panel, draw, animate) {
  clearTimeout(panelTimers.get(panel));
  const finish = () => {
    draw();
    panel.classList.remove('is-swapping');
    panelTimers.delete(panel);
  };
  if (!animate || syncMotion()) return finish();
  panel.classList.add('is-swapping');
  panelTimers.set(panel, setTimeout(finish, 125));
}

/* ==================== LANGUAGE & THEME ==================== */
function applyLanguage(lang, persist = false) {
  currentLang = lang === 'id' ? 'id' : 'en';
  document.documentElement.setAttribute('lang', currentLang);
  document.documentElement.setAttribute('data-lang', currentLang);
  if (persist) {
    try { localStorage.setItem('asterisk-landing-lang', currentLang); } catch {}
  }

  const pack = DICT[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (pack[key] !== undefined) el.textContent = pack[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (pack[key] !== undefined) el.innerHTML = pack[key];
  });

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.setLang === currentLang);
    btn.setAttribute('aria-pressed', String(btn.dataset.setLang === currentLang));
  });

  renderSftpStage(serversState.sftpTab, false);
  renderTerminalStage(serversState.termTab, false);
  renderLaravelArchStage(archState.laravelTab, false);
  renderLaravelStage(currentLaravelStep, false);
  renderApiStudio(currentApiTab, false);
  renderDbStudio(currentDbTab, false);
  renderBrowserStage(archState.browserTab, false);
  renderAgentsStage(false);
  renderPlatformStage(archState.platformTab, false);
  renderNodeInspector(selectedNodeId);
  renderRelease(currentLang);
  mediaLabels();
  renderAppPane(currentAppView, false);
  requestAnimationFrame(syncAllSlidingTabs);
}

function applyTheme(theme, persist = false) {
  currentTheme = theme === 'amber-light' ? 'amber-light' : 'amber-dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', currentTheme === 'amber-light' ? '#F9F7F2' : '#151412');
  if (persist) {
    try { localStorage.setItem('asterisk-landing-theme', currentTheme); } catch {}
  }
  syncThemeMedia();
  renderSftpStage(serversState.sftpTab, false);
}

/* ==================== 01. INTERACTIVE HERO APP FRAME (8 VIEWS) ==================== */
function updateHeaderCounters() {
  const running = servicesState.filter((s) => s.running);
  const countEl = document.getElementById('app-running-count');
  const chipEl = document.getElementById('sidebar-svc-chip');
  if (countEl) countEl.textContent = `${running.length} running`;
  if (chipEl) chipEl.textContent = String(running.length);
}

function renderAppPane(view, animate = true) {
  currentAppView = view;
  const pane = document.getElementById('app-pane');
  const crumb = document.getElementById('app-breadcrumb');
  if (!pane) return;

  const titles = {
    dashboard: 'Dashboard',
    servers: 'Servers & SFTP',
    sites: 'Sites',
    services: 'Services',
    api: 'API Studio',
    database: 'DB Studio · 3M Rows',
    mailpit: 'Mailpit',
    logs: 'Logs',
  };
  if (crumb) crumb.textContent = titles[view] || 'Dashboard';

  const draw = () => {
    const runningCount = servicesState.filter((s) => s.running).length;
    const totalRam = servicesState.filter((s) => s.running).reduce((sum, s) => sum + s.ram, 0);

    if (view === 'dashboard') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Local &amp; Remote Stack Overview</h3>
            <p class="pane-sub">Go supervisor healthy · *.test DNS active · Servers Vault unlocked</p>
          </div>
          <span class="state-chip state-chip--running"><span class="status-dot"></span> All healthy</span>
        </div>
        <div class="stat-strip">
          <div class="stat-tile"><div class="stat-tile-label">Active Services</div><div class="stat-tile-val mono">${runningCount} / ${servicesState.length}</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Memory · demo</div><div class="stat-tile-val mono">${totalRam} MB</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Servers &amp; SFTP</div><div class="stat-tile-val mono">3 SSH Hosts</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Edition</div><div class="stat-tile-val mono">0.76 ROYAL</div></div>
        </div>
        <div class="app-rows">
          ${servicesState.slice(0, 4).map((s) => `
            <div class="app-row">
              <div class="app-row-left">
                <span class="row-mark" style="--row-tone:${s.tone}"><span class="mono" style="font-size:11px;font-weight:700">${s.name.slice(0, 2).toUpperCase()}</span></span>
                <div>
                  <span class="row-title">${s.name} <span class="mono muted" style="font-weight:500">${s.version}</span></span>
                  <span class="row-meta mono">:${s.port} · ${s.running ? s.ram + ' MB' : '0 MB'} · ${s.role}</span>
                </div>
              </div>
              <div class="app-row-right">
                <span class="state-chip ${s.running ? 'state-chip--running' : 'state-chip--stopped'}">${s.running ? 'Running' : 'Stopped'}</span>
                <button type="button" class="svc-toggle-btn ${s.running ? '' : 'svc-toggle-btn--start'}" data-toggle-svc="${s.id}">${s.running ? 'Stop' : 'Start'}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (view === 'servers') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Servers · SSH, SFTP &amp; Transfers</h3>
            <p class="pane-sub">AES-256-GCM vault unlocked · Dual-pane SFTP &amp; 8-hop jump ready</p>
          </div>
          <span class="state-chip state-chip--running">Touch ID Unlocked</span>
        </div>
        <div class="app-rows">
          <div class="app-row">
            <div class="app-row-left">
              <span class="row-mark" style="--row-tone:#ff6028"><span class="mono" style="font-size:11px;font-weight:700">SG</span></span>
              <div>
                <span class="row-title">prod-sg-01.commerce</span>
                <span class="row-meta mono">deploy@128.199.42.19:22 · SFTP /srv/app/current · Ed25519</span>
              </div>
            </div>
            <span class="state-chip state-chip--running">SFTP Ready</span>
          </div>
          <div class="app-row">
            <div class="app-row-left">
              <span class="row-mark" style="--row-tone:#2dd4bf"><span class="mono" style="font-size:11px;font-weight:700">EU</span></span>
              <div>
                <span class="row-title">staging-eu-02.commerce</span>
                <span class="row-meta mono">via bastion.corp → 2-hop SSH · DB Tunnel :15432</span>
              </div>
            </div>
            <span class="state-chip state-chip--running">Tunnel Live</span>
          </div>
          <div class="app-row">
            <div class="app-row-left">
              <span class="row-mark" style="--row-tone:#60a5fa"><span class="mono" style="font-size:11px;font-weight:700">TX</span></span>
              <div>
                <span class="row-title">backup-2GiB.sql.zst</span>
                <span class="row-meta mono">prod-sg-01 → local · SHA-256 Verified · Resumable</span>
              </div>
            </div>
            <span class="mono accent-text" style="font-size:0.78rem">100% ✓</span>
          </div>
        </div>
      `;
    } else if (view === 'services') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Services &amp; Isolated Instances</h3>
            <p class="pane-sub">Click Start / Stop to test live Go supervisor state</p>
          </div>
          <span class="mono pane-sub">${runningCount} active</span>
        </div>
        <div class="app-rows">
          ${servicesState.map((s) => `
            <div class="app-row">
              <div class="app-row-left">
                <span class="row-mark" style="--row-tone:${s.tone}"><span class="mono" style="font-size:11px;font-weight:700">${s.name.slice(0, 2).toUpperCase()}</span></span>
                <div>
                  <span class="row-title">${s.name} <span class="mono muted">${s.version}</span></span>
                  <span class="row-meta mono">Port ${s.port} · ${s.role}</span>
                </div>
              </div>
              <div class="app-row-right">
                <span class="mono row-meta">${s.running ? s.ram + ' MB' : '—'}</span>
                <span class="state-chip ${s.running ? 'state-chip--running' : 'state-chip--stopped'}">${s.running ? 'Running' : 'Stopped'}</span>
                <button type="button" class="svc-toggle-btn ${s.running ? '' : 'svc-toggle-btn--start'}" data-toggle-svc="${s.id}">${s.running ? 'Stop' : 'Start'}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (view === 'sites') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Local .test Sites</h3>
            <p class="pane-sub">Automatic mkcert HTTPS &amp; isolated runtime per project</p>
          </div>
          <span class="state-chip state-chip--running">DNS *.test → 127.0.0.1</span>
        </div>
        <div class="app-rows">
          ${sitesData.map((site) => `
            <div class="app-row">
              <div class="app-row-left">
                <span class="row-mark" style="--row-tone:#60a5fa"><span class="mono" style="font-size:11px;font-weight:700">HTTPS</span></span>
                <div>
                  <span class="row-title">${site.domain}</span>
                  <span class="row-meta mono">${site.stack} · ${site.tls}</span>
                </div>
              </div>
              <div class="app-row-right">
                <span class="state-chip ${site.status === 'Running' ? 'state-chip--running' : 'state-chip--stopped'}">${site.status}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (view === 'api') {
      const ms = (11.8 + (heroApiSentCount % 4) * 1.4).toFixed(1);
      const reqId = `req_94f2${81 + heroApiSentCount}`;
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>API Studio · commerce.test</h3>
            <p class="pane-sub">OAuth 2.0 PKCE · Contract Check · Correlated with Laravel Inspector</p>
          </div>
          <button type="button" class="svc-toggle-btn svc-toggle-btn--start" data-hero-send-api>Send Request ↵</button>
        </div>
        <div class="app-rows">
          <div class="app-row">
            <div class="app-row-left">
              <span class="method-pill method-post">POST</span>
              <span class="mono" style="font-size:0.8rem">https://commerce.test/api/orders</span>
            </div>
            <div class="app-row-right">
              <span class="state-chip state-chip--running mono">201 Created · ${ms}ms</span>
            </div>
          </div>
        </div>
        <pre class="code-diff">{
  "id": 1042,
  <span class="diff-add">"status": "paid",</span>
  "total": 275000,
  "currency": "IDR"
}</pre>
        <span class="row-meta mono">Request Inspector · ${reqId}</span>
      `;
    } else if (view === 'database') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>PostgreSQL 17 · commerce_local</h3>
            <p class="pane-sub">3M-row virtual grid · pgvector &amp; PostGIS · Safe transactions</p>
          </div>
          <span class="state-chip state-chip--running mono">4.1 ms · 4 rows</span>
        </div>
        <div class="sql-table-wrap">
          <table class="sql-table">
            <thead>
              <tr><th>id</th><th>email</th><th>plan</th><th>embedding</th><th>status</th></tr>
            </thead>
            <tbody>
              <tr><td>101</td><td>nadia@example.test</td><td>pro_annual</td><td class="accent-text">vector(1536)</td><td>active</td></tr>
              <tr><td>102</td><td>bima@studio.test</td><td>team_seat</td><td class="accent-text">vector(1536)</td><td>active</td></tr>
              <tr><td>103</td><td>sari@api.test</td><td>starter</td><td class="accent-text">vector(1536)</td><td>trial</td></tr>
              <tr><td>104</td><td>raka@commerce.test</td><td>enterprise</td><td class="accent-text">vector(1536)</td><td>active</td></tr>
            </tbody>
          </table>
        </div>
      `;
    } else if (view === 'mailpit') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Mailpit Local Inbox</h3>
            <p class="pane-sub">Zero leaked test emails · SMTP 127.0.0.1:1025</p>
          </div>
          <span class="mono pane-sub">3 captured</span>
        </div>
        <div class="app-rows">
          <div class="app-row">
            <div class="app-row-left">
              <span class="row-mark" style="--row-tone:#2dd4bf"><span class="mono" style="font-size:11px;font-weight:700">SMTP</span></span>
              <div>
                <span class="row-title">Receipt for order #1042</span>
                <span class="row-meta mono">to: nadia@example.test · 12s ago · HTML + Plain</span>
              </div>
            </div>
            <span class="state-chip state-chip--running">200 OK</span>
          </div>
          <div class="app-row">
            <div class="app-row-left">
              <span class="row-mark" style="--row-tone:#2dd4bf"><span class="mono" style="font-size:11px;font-weight:700">SMTP</span></span>
              <div>
                <span class="row-title">Invoice #INV-2026-1042 paid</span>
                <span class="row-meta mono">to: nadia@example.test · 4m ago · 1 attachment</span>
              </div>
            </div>
            <span class="state-chip state-chip--running">200 OK</span>
          </div>
          <div class="app-row">
            <div class="app-row-left">
              <span class="row-mark" style="--row-tone:#2dd4bf"><span class="mono" style="font-size:11px;font-weight:700">SMTP</span></span>
              <div>
                <span class="row-title">Password reset notification</span>
                <span class="row-meta mono">to: admin@api.internal.test · 18m ago</span>
              </div>
            </div>
            <span class="state-chip state-chip--running">200 OK</span>
          </div>
        </div>
      `;
    } else if (view === 'logs') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Supervisor Live Stream</h3>
            <p class="pane-sub">Unified stdout/stderr across web servers, SFTP, workers &amp; OTLP</p>
          </div>
          <span class="state-chip state-chip--running"><span class="status-dot"></span> Tailing</span>
        </div>
        <pre class="log-viewer"><span class="log-dim">22:31:04.108</span> <span class="log-amber">[supervisor]</span> started nginx@1.27.4 on :80, :443 (pid 48102, 18 MB)
<span class="log-dim">22:31:04.142</span> <span class="log-amber">[sftp]</span>       verified sha256 on prod-sg-01:/srv/app/release-0.76.tar.gz
<span class="log-dim">22:31:04.219</span> <span class="log-ok">[reverb]</span>     WSS proxy active at wss://commerce.test/app
<span class="log-dim">22:31:04.301</span> <span class="log-ok">[postgres]</span>   ready on :5432 (extensions: pgvector, postgis)
<span class="log-dim">22:31:05.014</span> <span class="log-amber">[otlp]</span>       trace 8f3a1c captured (5 spans · 24.6ms · 0 errors)
<span class="log-dim">22:31:06.482</span> <span class="log-ok">[laravel]</span>    POST /api/orders 201 11.8ms (4 SQL queries)</pre>
      `;
    }

    updateHeaderCounters();
  };

  swapPanel(pane, draw, animate);
}

/* ==================== 02 & 03. SERVERS, SFTP & TERMINAL SHOWCASES ==================== */
function renderSftpStage(tabKey, animate = true) {
  serversState.sftpTab = tabKey;
  const stage = document.getElementById('sftp-stage');
  if (!stage) return;
  const isId = currentLang === 'id';
  const isLight = currentTheme === 'amber-light';
  const data = getSftpView(tabKey, isId, isLight);
  swapPanel(stage, () => {
    stage.innerHTML = renderWorkbenchMarkup(data);
  }, animate);
}

function renderTerminalStage(tabKey, animate = true) {
  serversState.termTab = tabKey;
  const stage = document.getElementById('term-stage');
  if (!stage) return;
  const isId = currentLang === 'id';
  const data = getTerminalOpsView(tabKey, isId);
  swapPanel(stage, () => {
    stage.innerHTML = renderWorkbenchMarkup(data);
  }, animate);
}

/* ==================== 04, 08, 09, 10. ARCHITECTURE, BROWSER, AGENTS, PLATFORM ==================== */
function renderLaravelArchStage(tabKey, animate = true) {
  archState.laravelTab = tabKey;
  const stage = document.getElementById('larch-stage');
  if (!stage) return;
  const data = getLaravelArchView(tabKey, currentLang === 'id');
  swapPanel(stage, () => {
    stage.innerHTML = renderArchMarkup(data);
  }, animate);
}

function renderBrowserStage(tabKey, animate = true) {
  archState.browserTab = tabKey;
  const stage = document.getElementById('browser-stage');
  if (!stage) return;
  const data = getBrowserStudioView(tabKey, currentLang === 'id');
  swapPanel(stage, () => {
    stage.innerHTML = renderArchMarkup(data);
  }, animate);
}

function renderAgentsStage(animate = false) {
  const stage = document.getElementById('agents-stage');
  if (!stage) return;
  swapPanel(stage, () => {
    stage.innerHTML = getAgentsMcpMarkup(currentLang === 'id');
  }, animate);
}

function renderPlatformStage(tabKey, animate = true) {
  archState.platformTab = tabKey;
  const stage = document.getElementById('platform-stage');
  if (!stage) return;
  const data = getPlatformView(tabKey, currentLang === 'id');
  swapPanel(stage, () => {
    stage.innerHTML = renderArchMarkup(data);
  }, animate);
}

/* ==================== 05. LARAVEL PRECISION SPINE & DRAMATIC STAGE ==================== */
function layoutLaravelTimelineSpine() {
  const container = document.getElementById('laravel-story-steps');
  const track = document.getElementById('laravel-rail-track');
  if (!container || !track) return;
  const orbs = container.querySelectorAll('.story-orb');
  if (orbs.length < 2) return;

  const cr = container.getBoundingClientRect();
  const first = orbs[0].getBoundingClientRect();
  const last = orbs[orbs.length - 1].getBoundingClientRect();
  const centerX = first.left - cr.left + first.width / 2;
  const startY = first.top - cr.top + first.height / 2;
  const endY = last.top - cr.top + last.height / 2;

  track.style.left = `${centerX.toFixed(1)}px`;
  track.style.top = `${startY.toFixed(1)}px`;
  track.style.height = `${Math.max(0, endY - startY).toFixed(1)}px`;
}

function renderLaravelStage(stepIndex, animate = true) {
  currentLaravelStep = stepIndex;
  const body = document.getElementById('laravel-stage-body');
  const crumb = document.getElementById('laravel-stage-crumb');
  const wrap = document.getElementById('laravel-stage-wrap');
  const prog = document.getElementById('laravel-stage-progress');
  if (!body) return;

  const isId = currentLang === 'id';
  const crumbs = [
    'LaravelSpace / commerce.test · Runtime',
    'LaravelTools / Octane & Reverb Setup',
    'LaravelSpace / Request Waterfall & N+1',
    'LaravelSpace / Runners, Mailpit & Dumps',
  ];
  if (crumb) crumb.textContent = crumbs[stepIndex] || crumbs[0];
  if (wrap) wrap.dataset.chapter = String(stepIndex);
  if (prog) prog.style.transform = `scaleX(${(stepIndex + 1) / 4})`;

  document.querySelectorAll('[data-story-step]').forEach((el) => {
    const idx = Number(el.dataset.storyStep);
    el.classList.toggle('is-active', idx === stepIndex);
    el.classList.toggle('is-past', idx < stepIndex);
  });
  document.querySelectorAll('[data-laravel-jump]').forEach((btn) => {
    const selected = Number(btn.dataset.laravelJump) === stepIndex;
    btn.classList.toggle('is-active', selected);
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(selected));
    btn.setAttribute('aria-label', crumbs[Number(btn.dataset.laravelJump)]);
  });

  const octaneMeta = {
    frankenphp: { label: 'FrankenPHP', workers: '4 workers · HTTP/3' },
    swoole: { label: 'Swoole', workers: '8 coroutines · TCP' },
    roadrunner: { label: 'RoadRunner', workers: '4 Go workers' },
  };
  const oct = octaneMeta[selectedOctaneDriver] || octaneMeta.frankenphp;

  const views = [
    `
      <div class="pane-head">
        <div>
          <h3>commerce.test · Laravel 12.x</h3>
          <p class="pane-sub">${isId ? 'DNS *.test otomatis · Sertifikat TLS 1.3 tepercaya' : 'Automatic *.test DNS · Trusted TLS 1.3 certificate'}</p>
        </div>
        <span class="state-chip state-chip--running"><span class="status-dot"></span> HTTPS Ready</span>
      </div>
      <div class="stat-strip">
        <div class="stat-tile"><div class="stat-tile-label">PHP Runtime</div><div class="stat-tile-val mono">8.4.5 FPM</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Node / Vite</div><div class="stat-tile-val mono">22.14 LTS</div></div>
        <div class="stat-tile"><div class="stat-tile-label">Package Mgr</div><div class="stat-tile-val mono">Composer 2.8</div></div>
      </div>
      <div class="app-rows">
        <div class="app-row">
          <div><span class="row-title">https://commerce.test</span><span class="row-meta mono">Nginx 1.27 → PHP-FPM :9084 · mkcert trusted</span></div>
          <span class="state-chip state-chip--running">200 OK</span>
        </div>
        <div class="app-row">
          <div><span class="row-title">Environment Readiness</span><span class="row-meta mono">.env synced · APP_KEY valid · DB_PORT=5432</span></div>
          <span class="state-chip state-chip--running">Passed</span>
        </div>
        <div class="app-row">
          <div><span class="row-title">Isolated Project PATH</span><span class="row-meta mono">php, composer, pie, artisan scoped to project</span></div>
          <span class="mono row-meta">0 conflicts</span>
        </div>
      </div>
    `,
    `
      <div class="pane-head">
        <div>
          <h3>Laravel Octane &amp; Reverb</h3>
          <p class="pane-sub">${isId ? 'Pilih driver Octane · Backup otomatis .env & config' : 'Switch Octane driver · Automatic .env & config backup'}</p>
        </div>
        <div class="octane-switcher" role="group" aria-label="Octane driver">
          <button type="button" class="octane-btn ${selectedOctaneDriver === 'frankenphp' ? 'is-active' : ''}" data-octane-driver="frankenphp">FrankenPHP</button>
          <button type="button" class="octane-btn ${selectedOctaneDriver === 'swoole' ? 'is-active' : ''}" data-octane-driver="swoole">Swoole</button>
          <button type="button" class="octane-btn ${selectedOctaneDriver === 'roadrunner' ? 'is-active' : ''}" data-octane-driver="roadrunner">RR</button>
        </div>
      </div>
      <div class="app-rows">
        <div class="app-row">
          <div>
            <span class="row-title">laravel/octane · ${oct.label}</span>
            <span class="row-meta mono">${oct.workers} · Zero-restart worker pool</span>
          </div>
          <span class="state-chip state-chip--running">Active</span>
        </div>
        <div class="app-row">
          <div>
            <span class="row-title">laravel/reverb · WebSockets</span>
            <span class="row-meta mono">Proxy: wss://commerce.test/app → 127.0.0.1:8080</span>
          </div>
          <span class="state-chip state-chip--running">Connected</span>
        </div>
        <div class="app-row">
          <div>
            <span class="row-title">Pre-Setup Snapshot</span>
            <span class="row-meta mono">.env · bootstrap/app.php · config/reverb.php</span>
          </div>
          <span class="mono accent-text" style="font-size:0.75rem">Saved (0600)</span>
        </div>
      </div>
      <pre class="log-viewer"><span class="log-ok">✓</span> Backup created: backups/commerce-setup-9f2a/
<span class="log-amber">→</span> php artisan octane:install --server=${selectedOctaneDriver} --no-interaction
<span class="log-amber">→</span> php artisan install:broadcasting --reverb --without-node
<span class="log-ok">✓</span> ${oct.label} + Reverb WSS proxy healthy</pre>
    `,
    `
      <div class="pane-head">
        <div>
          <h3>GET /api/orders · Request Waterfall</h3>
          <p class="pane-sub">${isId ? 'Contoh rekaman SQL dan render Inertia.js' : 'Sample SQL trace and Inertia.js render'}</p>
        </div>
        <span class="mono" style="font-weight:700;font-size:0.86rem;color:${laravelN1Fixed ? 'var(--success)' : 'var(--accent-text)'}">${laravelN1Fixed ? '7.6 ms · 3 SQL' : '18.4 ms · 16 SQL'}</span>
      </div>
      <div class="alert-banner ${laravelN1Fixed ? 'alert-banner--ok' : ''}">
        <div>
          <strong>${laravelN1Fixed ? (isId ? '✓ N+1 Teratasi via Eager Loading' : '✓ N+1 Resolved via Eager Loading') : (isId ? '⚠ Dugaan N+1 Query Terdeteksi (14×)' : '⚠ Suspected N+1 Query Detected (14×)')}</strong>
          <div class="mono muted" style="font-size:0.73rem;margin-top:3px">${laravelN1Fixed ? "Order::with('items')->latest()->paginate(15) · OrderController.php:62" : 'SELECT * FROM order_items WHERE order_id = ? · OrderController.php:62'}</div>
        </div>
        <button type="button" class="svc-toggle-btn ${laravelN1Fixed ? '' : 'svc-toggle-btn--start'}" data-toggle-n1 style="white-space:nowrap">${laravelN1Fixed ? (isId ? 'Ulangi N+1' : 'Simulate N+1') : (isId ? "Terapkan with('items')" : "Fix with('items')")}</button>
      </div>
      <div class="wf-list">
        <div class="wf-row"><span class="mono">Middleware · Auth</span><div class="wf-track"><div class="wf-bar" style="--wf-start:2%;--wf-len:12%;--wf-color:#60a5fa;--wf-delay:0ms"></div></div><span class="mono muted">2.1 ms</span></div>
        <div class="wf-row"><span class="mono">SQL · orders</span><div class="wf-track"><div class="wf-bar" style="--wf-start:15%;--wf-len:14%;--wf-color:#34d399;--wf-delay:70ms"></div></div><span class="mono muted">2.4 ms</span></div>
        ${laravelN1Fixed
          ? `<div class="wf-row"><span class="mono" style="color:var(--success)">SQL · items (×1)</span><div class="wf-track"><div class="wf-bar" style="--wf-start:30%;--wf-len:11%;--wf-color:#34d399;--wf-delay:130ms"></div></div><span class="mono" style="color:var(--success)">1.2 ms</span></div>
             <div class="wf-row"><span class="mono">Inertia · Render</span><div class="wf-track"><div class="wf-bar" style="--wf-start:42%;--wf-len:14%;--wf-color:#ff6028;--wf-delay:190ms"></div></div><span class="mono muted">1.9 ms</span></div>`
          : `<div class="wf-row"><span class="mono" style="color:var(--warning)">SQL · items (×14)</span><div class="wf-track"><div class="wf-bar" style="--wf-start:30%;--wf-len:48%;--wf-color:#fbbf24;--wf-delay:130ms"></div></div><span class="mono" style="color:var(--warning)">9.8 ms</span></div>
             <div class="wf-row"><span class="mono">Inertia · Render</span><div class="wf-track"><div class="wf-bar" style="--wf-start:79%;--wf-len:19%;--wf-color:#ff6028;--wf-delay:190ms"></div></div><span class="mono muted">4.1 ms</span></div>`
        }
      </div>
      <div class="mock-row"><button class="detail-link" data-screenshot="trace">Request Inspector ↗</button><span class="mono accent-text">Demo · ${laravelN1Fixed ? '16 → 3 SQL' : '16 SQL'}</span></div>
    `,
    `
      <div class="pane-head">
        <div>
          <h3>Runners, Mailpit &amp; Var Dumps</h3>
          <p class="pane-sub">${isId ? 'Satu workspace menggantikan 6 tab terminal terpisah' : 'One unified panel replacing 6 separate terminal tabs'}</p>
        </div>
        <span class="state-chip state-chip--running">4 Runners Live</span>
      </div>
      <div class="app-rows">
        <div class="app-row">
          <div><span class="row-title">php artisan queue:work --tries=3</span><span class="row-meta mono">Redis queue · 24 MB · 142 jobs processed</span></div>
          <span class="state-chip state-chip--running">Running</span>
        </div>
        <div class="app-row">
          <div><span class="row-title">php artisan schedule:work</span><span class="row-meta mono">Cron runner · Next: invoices:sync in 42s</span></div>
          <span class="state-chip state-chip--running">Running</span>
        </div>
        <div class="app-row">
          <div><span class="row-title">Vite HMR Dev Server</span><span class="row-meta mono">https://commerce.test · Hot reload active</span></div>
          <span class="state-chip state-chip--running">Running</span>
        </div>
      </div>
      <div class="mock-row">
        <div><strong>Var Dump</strong> <span class="mono muted">CheckoutService.php:118</span></div>
        <span class="mono accent-text">{ total: 275000, currency: "IDR" }</span>
      </div>
      <div class="mock-row">
        <div><button class="detail-link" data-screenshot="mail">Mailpit ↗</button> <span class="mono muted">Order #1042 Confirmed → nadia@example.test</span></div>
        <span class="state-chip state-chip--running">Captured</span>
      </div>
    `,
  ];

  swapPanel(body, () => {
    body.innerHTML = views[stepIndex] || views[0];
  }, animate);
}

/* ==================== 06. API, BROKERS & OTLP STUDIO WORKBENCH ==================== */
function renderApiStudio(tabKey, animate = true) {
  currentApiTab = tabKey;
  const stage = document.getElementById('api-studio-stage');
  if (!stage) return;
  const isId = currentLang === 'id';

  const content = {
    collections: collections(isId),
    client: {
      eyebrow: 'MULTI-PROTOCOL + AUTH + DIFF',
      title: isId ? 'HTTP, GraphQL, WS, SSE & gRPC dengan JSON Baseline Diff.' : 'HTTP, GraphQL, WS, SSE & gRPC with JSON Baseline Diff.',
      desc: isId
        ? 'Kirim request multi-tab lintas proyek dengan OAuth 2.0 PKCE, Cookie Jar terisolasi, unggahan multipart, dan generator kode (cURL, JS, PHP, Python, Go). Bandingkan perubahan JSON terhadap baseline secara instan.'
        : 'Run multi-tab requests across projects with OAuth 2.0 PKCE, isolated Cookie Jar, multipart uploads, and code snippets (cURL, JS, PHP, Python, Go). Diff response JSON against saved baselines in one click.',
      bullets: isId
        ? [
            'Dukungan penuh HTTP, GraphQL, WebSocket, SSE reconnect & gRPC (.proto unary/streaming)',
            'OAuth 2.0 Client Credentials & Auth Code PKCE + brankas variabel terenkripsi',
            'Korelasi ID debug langsung ke Laravel Request Inspector (query SQL & N+1)',
          ]
        : [
            'Native HTTP, GraphQL, WebSocket, SSE auto-reconnect & gRPC (.proto unary/streaming)',
            'OAuth 2.0 Client Credentials & Auth Code PKCE + encrypted environment vault',
            'Direct debug ID correlation jumping straight into Laravel Request Inspector',
          ],
      mock: `
        <div class="feature-mock">
          <div class="mock-row">
            <div style="display:flex;align-items:center;gap:8px"><span class="method-pill method-post">POST</span><strong class="mono">/api/v1/orders</strong></div>
            <span class="state-chip state-chip--running mono">200 OK · 13.4ms</span>
          </div>
          <div class="mock-row">
            <div style="display:flex;align-items:center;gap:8px"><span class="method-pill method-grpc">gRPC</span><strong class="mono">Inventory.ReserveStock</strong></div>
            <span class="mono muted">Stream · 12 msgs</span>
          </div>
          <div class="mock-row">
            <div style="display:flex;align-items:center;gap:8px"><span class="method-pill method-sse">SSE</span><strong class="mono">/events/order-status</strong></div>
            <span class="mono accent-text">Live · id: 482</span>
          </div>
          <pre class="code-diff">// Compare JSON vs Baseline (2 diffs)
  "status": "paid",
<span class="diff-del">- "discount": 0,</span>
<span class="diff-add">+ "discount": 25000,</span>
<span class="diff-add">+ "trace_id": "req_94f281" // Inspect in Laravel ↗</span></pre>
        </div>
      `,
    },
    runner: {
      eyebrow: 'VISUAL TEST BUILDER & OPENAPI',
      title: isId ? 'Ubah respons API menjadi skenario uji.' : 'Turn an API response into a test.',
      desc: isId
        ? 'Pilih nilai dari JSON untuk membuat pemeriksaan JSONPath. Gunakan hasil request sebelumnya untuk menguji langkah selanjutnya dalam alur checkout.'
        : 'Select a value in a response to create a JSONPath assertion. Pass results from one request to the next to test an entire checkout flow.',
      bullets: isId
        ? [
            'Periksa cakupan API dari rute Laravel dan OpenAPI',
            'Siapkan Mock API dan pantau perubahan kontrak',
            'Buat tes Pest atau PHPUnit dan periksa efeknya di Mailpit',
          ]
        : [
            'Check API coverage against Laravel routes and OpenAPI',
            'Set up a mock API and track changes to its contract',
            'Generate Pest or PHPUnit tests and check side effects in Mailpit',
          ],
      mock: `
        <div class="feature-mock">
          <div class="mock-row"><strong>Checkout Suite · 16 steps (2 roles)</strong><span class="state-chip state-chip--running mono">16/16 PASS</span></div>
          <div class="mock-row"><span class="mono">1. POST /login → extract $.token</span><span class="state-chip state-chip--running">200</span></div>
          <div class="mock-row"><span class="mono">2. POST /api/orders → Checkout</span><span class="state-chip state-chip--running">201</span></div>
          <div class="mock-row"><span class="mono">3. Assert Mailpit + Redis + Cleanup</span><span class="state-chip state-chip--running">OK</span></div>
          <pre class="code-diff"><span class="log-dim">$</span> node scripts/api-test.cjs checkout.json \\
    --run-local --data roles.csv --contract openapi.yaml --junit
<span class="log-ok">✓</span> 16 passed, 0 failed · 0 contract violations · exit 0</pre>
        </div>
      `,
    },
    brokers: {
      eyebrow: isId ? 'INSPEKTOR MESSAGE BROKER' : 'MESSAGE BROKER INSPECTOR',
      title: isId ? 'Pantau & publish ke Redis Streams, NATS, MQTT, RabbitMQ & Kafka.' : 'Inspect & publish to Redis Streams, NATS, MQTT, RabbitMQ & Kafka.',
      desc: isId
        ? 'Periksa panjang antrean, consumer group lag, pesan pending, dan dead-letter exchange langsung dari API → Brokers. Kirim pesan uji atau siapkan replay draft dengan tinjauan persetujuan aman.'
        : 'Inspect stream length, consumer group lag, pending entries, and dead-letter exchanges right inside API → Brokers. Publish test payloads or prepare replay drafts with explicit safety confirmation.',
      bullets: isId
        ? [
            'Redis Streams (XINFO groups, pending, lag & XADD) dan NATS Core pub/sub',
            'MQTT (QoS 0/1), RabbitMQ Management queues & Kafka REST Proxy partitions',
            'Riwayat 10 payload terakhir per sesi dengan tombol Prepare Replay satu klik',
          ]
        : [
            'Redis Streams (XINFO groups, pending, lag & XADD) and NATS Core pub/sub',
            'MQTT (QoS 0/1), RabbitMQ Management queues & Kafka REST Proxy partitions',
            'Session history of last 10 payloads with one-click Prepare Replay drafts',
          ],
      mock: `
        <div class="feature-mock">
          <div class="mock-row"><strong>Redis Streams · orders:events</strong><span class="state-chip state-chip--running mono">lag: 0 · 20 entries</span></div>
          <div class="mock-row"><strong>NATS Core · billing.paid</strong><span class="mono accent-text">127.0.0.1:4222</span></div>
          <div class="mock-row"><strong>RabbitMQ · notifications.dlx</strong><span class="mono muted">ready: 2 · unack: 0</span></div>
          <div class="mock-row"><strong>Kafka REST · checkout-v1</strong><span class="mono muted">3 partitions · leader 1</span></div>
          <pre class="code-diff"><span class="log-amber">XADD</span> orders:events * payload '{"order":"ord_1042","state":"paid"}'
<span class="log-ok">✓</span> Reviewed &amp; published to 127.0.0.1:6379 (id: 17975253-0)</pre>
        </div>
      `,
    },
    otel: {
      eyebrow: 'LOAD TEST & OTLP DISTRIBUTED TRACING',
      title: isId ? 'Uji beban lokal & lacak trace microservices lewat OTLP bawaan.' : 'Run local load tests & trace microservices with a built-in OTLP receiver.',
      desc: isId
        ? 'Uji performa port lokal (virtual users, RPS, p95 latensi + korelasi CPU/RAM database) serta tangkap span OpenTelemetry OTLP (JSON/Protobuf) lintas layanan Express, Laravel, FastAPI, Gin, NestJS, hingga Spring Boot.'
        : 'Benchmark loopback ports (virtual users, RPS, p95 latency + DB CPU/RAM sampling) and capture OpenTelemetry OTLP spans (JSON/Protobuf) across Express, Laravel, FastAPI, Gin, NestJS, and Spring Boot.',
      bullets: isId
        ? [
            'Receiver HTTP OTLP terintegrasi per Workspace (retensi 2.000 span / 100 trace terbaru)',
            'Menandai kegagalan rantai (mis. 503 di Payment) & missing parent span secara visual',
            'Riwayat Load Test menampilkan selisih delta latensi dibandingkan run sebelumnya',
          ]
        : [
            'Built-in per-Workspace OTLP HTTP receiver (2,000 spans / latest 100 traces in memory)',
            'Highlights downstream failures (e.g. 503 on Payment) and missing parent spans clearly',
            'Load Test history tracks latency deltas against your baseline run automatically',
          ],
      mock: `
        <div class="feature-mock">
          <div class="mock-row"><strong>OTLP Trace #8f3a1c · 5 services</strong><span class="state-chip state-chip--running mono">24.6 ms · 0 err</span></div>
          <div class="wf-list">
            <div class="wf-row"><span class="mono">gateway (Nginx)</span><div class="wf-track"><div class="wf-bar" style="--wf-start:0%;--wf-len:100%;--wf-color:#f4bd76"></div></div><span class="mono muted">24.6 ms</span></div>
            <div class="wf-row"><span class="mono">auth-svc (Go)</span><div class="wf-track"><div class="wf-bar" style="--wf-start:6%;--wf-len:18%;--wf-color:#34d399"></div></div><span class="mono muted">4.2 ms</span></div>
            <div class="wf-row"><span class="mono">order-svc (Laravel)</span><div class="wf-track"><div class="wf-bar" style="--wf-start:25%;--wf-len:44%;--wf-color:#ff6028"></div></div><span class="mono muted">10.8 ms</span></div>
            <div class="wf-row"><span class="mono">payment-svc</span><div class="wf-track"><div class="wf-bar" style="--wf-start:70%;--wf-len:22%;--wf-color:#60a5fa"></div></div><span class="mono muted">5.5 ms</span></div>
            <div class="wf-row"><span class="mono">notify-worker</span><div class="wf-track"><div class="wf-bar" style="--wf-start:92%;--wf-len:8%;--wf-color:#2dd4bf"></div></div><span class="mono muted">1.9 ms</span></div>
          </div>
          <div class="mock-row"><span class="muted">Load Test · 8 VU · 20 RPS</span><span class="mono accent-text">p95 14.2 ms (-3.1 ms) · CPU 4.2%</span></div>
        </div>
      `,
    },
  };

  const data = content[tabKey] || content.collections;
  swapPanel(stage, () => {
    stage.innerHTML = renderWorkbenchMarkup(data);
  }, animate);
}

/* ==================== 07. DB STUDIO & 3M-ROW ENGINE WORKBENCH ==================== */
function renderDbStudio(tabKey, animate = true) {
  currentDbTab = tabKey;
  const stage = document.getElementById('db-studio-stage');
  if (!stage) return;
  const isId = currentLang === 'id';

  const schemaDdl = {
    users: 'ALTER TABLE public.users\n  ADD COLUMN last_login_at TIMESTAMPTZ DEFAULT NOW();',
    orders: 'ALTER TABLE public.orders\n  ADD CONSTRAINT fk_orders_user\n  FOREIGN KEY (user_id) REFERENCES public.users(id);',
    order_items: 'ALTER TABLE public.order_items\n  ADD CONSTRAINT fk_items_order\n  FOREIGN KEY (order_id) REFERENCES public.orders(id);',
    doc_embeddings: 'CREATE INDEX idx_doc_vec\n  ON public.doc_embeddings\n  USING hnsw (embedding vector_cosine_ops);',
  };

  const schemaRelations = {
    users: [{ label: '← public.orders.user_id', target: 'orders' }, { label: '← public.doc_embeddings', target: 'doc_embeddings' }],
    orders: [{ label: 'FK → public.users(id)', target: 'users' }, { label: '← public.order_items.order_id', target: 'order_items' }],
    order_items: [{ label: 'FK → public.orders(id)', target: 'orders' }],
    doc_embeddings: [{ label: 'FK → public.users(id)', target: 'users' }],
  };
  const relatedTargets = new Set((schemaRelations[selectedSchemaTable] || []).map((r) => r.target));
  const cardCls = (name) =>
    name === selectedSchemaTable ? 'is-linked' : relatedTargets.has(name) ? 'is-related' : '';

  const content = {
    explorer: {
      eyebrow: 'SQL EDITOR & EXPLORER',
      title: isId ? 'Dari kueri pertama hingga rencana eksekusi.' : 'From your first query to the execution plan.',
      desc: isId
        ? 'Tulis beberapa pernyataan SQL dengan IntelliSense berbasis skema aktif (CTE, JOIN, alias), periksa rencana eksekusi, lalu pilih commit atau rollback dalam transaksi aman.'
        : 'Use schema-aware SQL IntelliSense (CTEs, JOINs, aliases) across multiple statements. Inspect execution plans and decide whether to commit or roll back inside safe transactions.',
      bullets: isId
        ? [
            'Saran kolom, navigasi definisi, rencana eksekusi & pemulihan draf otomatis',
            'Seret tabel untuk menyalin lintas mesin database lokal (SQLite, PG, MySQL, MariaDB)',
            'Tinjau DDL, indeks, dan batasan sebelum transfer tabel dijalankan',
          ]
        : [
            'Schema-aware autocomplete, definition jump, EXPLAIN plans & draft recovery',
            'Drag tables to copy across database engines (SQLite, PostgreSQL, MySQL, MariaDB)',
            'Preview DDL, indexes and constraints before transferring data',
          ],
      mock: `
        <div class="feature-mock">
          <div class="mock-row">
            <strong>PostgreSQL 17.4 · commerce_local</strong>
            <span class="state-chip state-chip--running mono">SELECT · orders</span>
          </div>
          <div class="sql-table-wrap">
            <table class="sql-table">
              <thead><tr><th>id</th><th>order_no</th><th>user_id</th><th>total_idr</th><th>state</th></tr></thead>
              <tbody>
                <tr><td>1042</td><td>INV-2026-1042</td><td class="erd-fk">101</td><td>275,000</td><td style="color:var(--success)">paid</td></tr>
                <tr><td>1043</td><td>INV-2026-1043</td><td class="erd-fk">102</td><td>1,250,000</td><td style="color:var(--success)">paid</td></tr>
                <tr><td>1044</td><td>INV-2026-1044</td><td class="erd-fk">104</td><td>320,000</td><td style="color:var(--warning)">pending</td></tr>
              </tbody>
            </table>
          </div>
          <div class="mock-row"><button class="detail-link" data-screenshot="sql">SQL Editor ↗</button><button class="svc-toggle-btn" data-query>▶ SELECT #1042</button></div>
        </div>
      `,
    },
    scale: scaleGridPanel(isId),
    import: largeImportPanel(isId),
    schema: {
      eyebrow: 'VISUAL SCHEMA & VIRTUAL FOREIGN KEYS',
      title: isId ? 'Telusuri relasi, gambar virtual FK & pratinjau DDL.' : 'Trace foreign keys, draw virtual links & preview DDL.',
      desc: isId
        ? 'Klik tabel di bawah untuk melihat relasi Primary Key & Foreign Key, tambahkan relasi virtual per koneksi tanpa mengubah skema database asli, serta tinjau SQL ALTER TABLE sebelum disimpan.'
        : 'Click any table card to inspect Primary Key & Foreign Key links, save virtual relationships per connection without altering production schemas, and preview ALTER TABLE DDL cleanly.',
      bullets: isId
        ? [
            'Kanvas React Flow seragam membaca foreign key nyata dan menyimpan relasi virtual',
            'Deteksi perubahan skema otomatis (Save schema → diff kolom & indeks)',
            'Pratinjau DDL SQL bersih untuk penambahan kolom, relasi, maupun indeks pgvector',
          ]
        : [
            'React Flow schema graph reads real foreign keys and stores per-connection virtual links',
            'Automatic schema drift tracking (Save schema → column & index diff chips)',
            'Clean SQL DDL preview for adding columns, foreign keys, or vector indexes',
          ],
      mock: `
        <div class="feature-mock">
          <div class="sftp-toolbar">
            <span class="mono muted" style="font-size:0.74rem">public.* · Virtual FK ready</span>
            <div style="display:flex;gap:10px">
              <button type="button" class="detail-link" data-screenshot="foreign-keys.png">FK Canvas ↗</button>
              <button type="button" class="detail-link" data-screenshot="db-schema-graph.webp">ERD Graph ↗</button>
            </div>
          </div>
          <div class="erd-grid">
            <button type="button" class="erd-card ${cardCls('users')}" data-schema-table="users" aria-pressed="${selectedSchemaTable === 'users'}">
              <div class="erd-head"><span>public.users</span><span class="erd-pk">PK</span></div>
              <div class="erd-col"><span class="erd-pk">id</span><span>BIGSERIAL</span></div>
              <div class="erd-col"><span>email</span><span>VARCHAR</span></div>
              <div class="erd-col"><span>plan</span><span>TEXT</span></div>
            </button>
            <button type="button" class="erd-card ${cardCls('orders')}" data-schema-table="orders" aria-pressed="${selectedSchemaTable === 'orders'}">
              <div class="erd-head"><span>public.orders</span><span class="erd-fk">FK → users</span></div>
              <div class="erd-col"><span class="erd-pk">id</span><span>BIGSERIAL</span></div>
              <div class="erd-col"><span class="erd-fk">user_id</span><span>BIGINT</span></div>
              <div class="erd-col"><span>total_idr</span><span>INTEGER</span></div>
            </button>
            <button type="button" class="erd-card ${cardCls('order_items')}" data-schema-table="order_items" aria-pressed="${selectedSchemaTable === 'order_items'}">
              <div class="erd-head"><span>public.order_items</span><span class="erd-fk">FK → orders</span></div>
              <div class="erd-col"><span class="erd-pk">id</span><span>BIGSERIAL</span></div>
              <div class="erd-col"><span class="erd-fk">order_id</span><span>BIGINT</span></div>
              <div class="erd-col"><span>qty</span><span>INTEGER</span></div>
            </button>
            <button type="button" class="erd-card ${cardCls('doc_embeddings')}" data-schema-table="doc_embeddings" aria-pressed="${selectedSchemaTable === 'doc_embeddings'}">
              <div class="erd-head"><span>public.doc_embeddings</span><span class="accent-text">pgvector</span></div>
              <div class="erd-col"><span class="erd-pk">id</span><span>UUID</span></div>
              <div class="erd-col"><span class="erd-fk">user_id</span><span>BIGINT</span></div>
              <div class="erd-col"><span>embedding</span><span>VECTOR(1536)</span></div>
            </button>
          </div>
          <div class="erd-relation-bar">
            <span class="mono muted">${isId ? 'Relasi aktif:' : 'Active relations:'}</span>
            ${(schemaRelations[selectedSchemaTable] || []).map((rel) => `
              <button type="button" class="erd-jump-btn" data-schema-table="${rel.target}">${rel.label}</button>
            `).join('')}
          </div>
          <pre class="code-diff"><span class="log-dim">-- Live DDL Preview (public.${selectedSchemaTable})</span>
<span class="log-amber">${schemaDdl[selectedSchemaTable] || schemaDdl.orders}</span></pre>
        </div>
      `,
    },
    data: dataTools(isId),
    ops: {
      eyebrow: 'POSTGRESQL · EXTENSIONS & BACKUP',
      title: isId ? 'Kelola pgvector, PostGIS, dan cadangan lokal.' : 'Manage pgvector, PostGIS and local backups.',
      desc: isId
        ? 'Aktifkan ekstensi PostgreSQL per database dari panel Services. Simpan cadangan sebelum migrasi dan pulihkan saat diperlukan.'
        : 'Enable PostgreSQL extensions for individual databases in Services. Take a backup before a migration and restore it when needed.',
      bullets: isId
        ? [
            'Gunakan pgvector (HNSW/IVFFlat) untuk pencarian vektor AI lokal',
            'Olah data geografis langsung dengan PostGIS',
            'Buat dan pulihkan cadangan dengan pg_dump dan pg_restore',
          ]
        : [
            'Run local AI vector searches with pgvector (HNSW/IVFFlat)',
            'Query geographic & spatial data with PostGIS',
            'Back up and restore cleanly with pg_dump and pg_restore',
          ],
      mock: `
        <div class="feature-mock">
          <div class="ext-switch-row">
            <div><strong>pgvector (HNSW / IVFFlat)</strong><div class="mono row-meta">AI embeddings · PostgreSQL 17</div></div>
            <button type="button" class="pill-toggle ${dbToolsState.pgvector ? 'is-on' : ''}" data-pg-module="pgvector">${dbToolsState.pgvector ? 'ENABLED' : 'OFF'}</button>
          </div>
          <div class="ext-switch-row">
            <div><strong>PostGIS Spatial Engine</strong><div class="mono row-meta">Geography &amp; Geometry queries</div></div>
            <button type="button" class="pill-toggle ${dbToolsState.postgis ? 'is-on' : ''}" data-pg-module="postgis">${dbToolsState.postgis ? 'ENABLED' : 'OFF'}</button>
          </div>
          <div class="mock-row"><span class="mono muted">Latest pg_dump:</span><span class="mono accent-text">commerce_local-20261219.dump (14.2 MB)</span></div>
        </div>
      `,
    },
  };

  const data = content[tabKey] || content.explorer;
  swapPanel(stage, () => {
    stage.innerHTML = renderWorkbenchMarkup(data);
  }, animate);
}

/* ==================== 11. INTERACTIVE PROJECT MAP ==================== */
let selectedNodeId = 'site';

const TOPOLOGY_NODES = {
  site: {
    name: 'commerce.test',
    badge: 'HTTPS SITE',
    desc: {
      en: 'Active Laravel 12 project served over trusted local HTTPS with automatic .test wildcard DNS and isolated PHP 8.4 runtime.',
      id: 'Proyek Laravel 12 aktif melalui HTTPS lokal tepercaya dengan DNS wildcard .test otomatis dan runtime PHP 8.4 terisolasi.',
    },
    kv: [
      ['URL', 'https://commerce.test'],
      ['Certificate', 'mkcert TLS 1.3'],
      ['Web Proxy', 'Nginx 1.27.4'],
      ['Live Reload', 'Enabled'],
    ],
  },
  nginx: {
    name: 'Nginx 1.27.4',
    badge: 'WEB SERVER',
    desc: {
      en: 'Primary local reverse proxy handling HTTP/2, TLS termination, WebSocket upgrades (Reverb), and custom per-site routes. Switchable to Caddy or Apache in one click.',
      id: 'Reverse proxy lokal utama untuk HTTP/2, terminasi TLS, WebSocket (Reverb), dan rute khusus per situs. Bisa diganti ke Caddy atau Apache dalam satu klik.',
    },
    kv: [
      ['Ports', ':80 / :443'],
      ['Memory', '18 MB'],
      ['Alternatives', 'Caddy / Apache'],
      ['Supervisor', 'Go Daemon'],
    ],
  },
  php: {
    name: 'PHP-FPM 8.4.5',
    badge: 'PORTABLE RUNTIME',
    desc: {
      en: 'Portable native PHP runtime with isolated FPM pool. Switch versions per project (8.1–8.5) without breaking global PATH or Composer.',
      id: 'Runtime PHP native portabel dengan pool FPM terisolasi. Ganti versi per proyek (8.1–8.5) tanpa merusak PATH global atau Composer.',
    },
    kv: [
      ['Socket / Port', '127.0.0.1:9084'],
      ['Memory', '42 MB'],
      ['Package Mgr', 'Composer + PIE'],
      ['Checksum', 'Verified SHA-256'],
    ],
  },
  postgres: {
    name: 'PostgreSQL 17.4',
    badge: 'DATABASE',
    desc: {
      en: 'Local PostgreSQL cluster with built-in 3M-row SQL Grid, Visual Schema Designer, and one-click pgvector & PostGIS toggles.',
      id: 'Cluster PostgreSQL lokal lengkap dengan SQL Grid 3 juta baris, Visual Schema Designer, serta aktivasi 1-klik pgvector & PostGIS.',
    },
    kv: [
      ['Port', '127.0.0.1:5432'],
      ['Memory', '76 MB'],
      ['PostgreSQL', 'pgvector, PostGIS'],
      ['Explorer', 'SQL Grid + ERD'],
    ],
  },
  redis: {
    name: 'Redis 7.4.2',
    badge: 'CACHE & STREAMS',
    desc: {
      en: 'Low-latency in-memory store backing Laravel queues, Horizon, sessions, and Redis Streams inspected right inside API → Brokers.',
      id: 'Penyimpanan in-memory berlatensi rendah untuk queue Laravel, Horizon, session, dan Redis Streams yang dapat dipantau di API → Brokers.',
    },
    kv: [
      ['Port', '127.0.0.1:6379'],
      ['Memory', '11 MB'],
      ['Alternative', 'Valkey / Memcached'],
      ['Broker UI', 'Redis Streams'],
    ],
  },
  mailpit: {
    name: 'Mailpit 1.23.0',
    badge: 'EMAIL CATCHER',
    desc: {
      en: 'Captures every outgoing local SMTP email automatically so you can inspect HTML templates, links, and assert emails inside API Test Runner.',
      id: 'Menangkap seluruh email SMTP lokal otomatis agar Anda bisa memeriksa HTML, tautan, serta menguji email di API Test Runner.',
    },
    kv: [
      ['SMTP Port', ':1025'],
      ['Web UI', ':8025'],
      ['Memory', '37 MB'],
      ['Leak Risk', '0% Local Only'],
    ],
  },
};

const TOPOLOGY_CONNECTIONS = [
  { from: 'site', to: 'nginx', color: '#FF6028', dur: '2.4s', begin: '0s', r: 3.5 },
  { from: 'nginx', to: 'php', color: '#F4BD76', dur: '2.7s', begin: '0.25s', r: 3.1 },
  { from: 'nginx', to: 'postgres', color: '#60A5FA', dur: '3.0s', begin: '0.7s', r: 3.1 },
  { from: 'nginx', to: 'redis', color: '#FF6028', dur: '2.6s', begin: '1.05s', r: 3.1 },
  { from: 'nginx', to: 'mailpit', color: '#34D399', dur: '3.2s', begin: '0.45s', r: 3.1 },
];

function layoutProjectMapConnectors() {
  const stage = document.getElementById('topology-stage');
  const svg = document.getElementById('topology-svg');
  const gridG = document.getElementById('topo-grid');
  const edgesG = document.getElementById('topo-edges');
  const anchorsG = document.getElementById('topo-anchors');
  const pulsesG = document.getElementById('topo-pulses');
  if (!stage || !svg || !edgesG || !anchorsG || !pulsesG) return;

  if (window.innerWidth <= 768) {
    edgesG.innerHTML = '';
    anchorsG.innerHTML = '';
    pulsesG.innerHTML = '';
    return;
  }

  const sr = stage.getBoundingClientRect();
  const w = Math.max(1, Math.round(sr.width));
  const h = Math.max(1, Math.round(sr.height));
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

  if (gridG) {
    let gridPath = '';
    const step = 72;
    for (let x = step; x < w; x += step) gridPath += `M${x} 0V${h}`;
    for (let y = step; y < h; y += step) gridPath += `M0 ${y}H${w}`;
    gridG.innerHTML = `<path d="${gridPath}" stroke="currentColor" stroke-dasharray="2 6"/>`;
  }

  const rects = {};
  stage.querySelectorAll('.topo-node[data-node]').forEach((el) => {
    const r = el.getBoundingClientRect();
    rects[el.dataset.node] = {
      left: r.left - sr.left,
      right: r.right - sr.left,
      cy: r.top - sr.top + r.height / 2,
    };
  });

  const edgeHtml = [];
  const anchorHtml = [];
  const pulseHtml = [];

  for (const conn of TOPOLOGY_CONNECTIONS) {
    const a = rects[conn.from];
    const b = rects[conn.to];
    if (!a || !b) continue;

    const x1 = Number(a.right.toFixed(1));
    const y1 = Number(a.cy.toFixed(1));
    const x2 = Number(b.left.toFixed(1));
    const y2 = Number(b.cy.toFixed(1));
    const dx = Math.max(28, (x2 - x1) * 0.52);
    const d = `M ${x1} ${y1} C ${(x1 + dx).toFixed(1)} ${y1}, ${(x2 - dx).toFixed(1)} ${y2}, ${x2} ${y2}`;

    const active = selectedNodeId === conn.from || selectedNodeId === conn.to;
    const cls = active ? 'is-active-edge' : '';
    edgeHtml.push(`<path class="topo-edge ${cls}" data-from="${conn.from}" data-to="${conn.to}" d="${d}"/>`);
    anchorHtml.push(`<circle class="topo-anchor ${cls}" cx="${x1}" cy="${y1}" r="3.2"/>`);
    anchorHtml.push(`<circle class="topo-anchor ${cls}" cx="${x2}" cy="${y2}" r="3.2"/>`);
    pulseHtml.push(
      `<circle r="${conn.r}" fill="${conn.color}"><animateMotion dur="${conn.dur}" begin="${conn.begin}" repeatCount="indefinite" path="${d}"/></circle>`,
    );
  }

  edgesG.innerHTML = edgeHtml.join('');
  anchorsG.innerHTML = anchorHtml.join('');
  pulsesG.innerHTML = pulseHtml.join('');
}

function renderNodeInspector(nodeId) {
  selectedNodeId = nodeId;
  const box = document.getElementById('node-inspector');
  const data = TOPOLOGY_NODES[nodeId] || TOPOLOGY_NODES.site;
  if (!box) return;

  box.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
      <span class="node-badge node-badge--amber">${data.badge}</span>
      <span class="state-chip state-chip--running"><span class="status-dot"></span> Online</span>
    </div>
    <div>
      <h3 style="margin:0 0 6px;font-size:1.18rem;font-weight:800;letter-spacing:-0.02em">${data.name}</h3>
      <p style="margin:0;font-size:0.88rem;color:var(--muted);line-height:1.58">${data.desc[currentLang]}</p>
    </div>
    <div class="inspector-kv">
      ${data.kv.map(([k, v]) => `
        <div class="kv-box">
          <span class="kv-label">${k}</span>
          <span class="kv-val mono">${v}</span>
        </div>
      `).join('')}
    </div>
  `;
  layoutProjectMapConnectors();
}

/* ==================== 12. ECOSYSTEM WALL ==================== */
const ECOSYSTEM_ITEMS = [
  { name: 'Nginx', icon: 'logo-nginx', cat: 'web', tone: '#34d399' },
  { name: 'Caddy', icon: 'logo-caddy', cat: 'web', tone: '#34d399' },
  { name: 'Apache', icon: 'logo-apache', cat: 'web', tone: '#f59847' },
  { name: 'FrankenPHP', icon: 'logo-frankenphp', cat: 'web', tone: '#2dd4bf' },
  { name: 'PHP', icon: 'logo-php', cat: 'runtime', tone: '#60a5fa' },
  { name: 'Node.js', icon: 'logo-nodejs', cat: 'runtime', tone: '#34d399' },
  { name: 'Bun', icon: 'logo-bun', cat: 'runtime', tone: '#f4bd76' },
  { name: 'Deno', icon: 'logo-deno', cat: 'runtime', tone: '#94a3b8' },
  { name: 'Python', icon: 'logo-python', cat: 'runtime', tone: '#facc15' },
  { name: 'Go', icon: 'logo-go', cat: 'runtime', tone: '#38bdf8' },
  { name: 'Rust', icon: 'logo-rust', cat: 'runtime', tone: '#ff6028' },
  { name: 'PostgreSQL', icon: 'logo-postgresql', cat: 'data', tone: '#60a5fa' },
  { name: 'MySQL', icon: 'logo-mysql', cat: 'data', tone: '#38bdf8' },
  { name: 'MariaDB', icon: 'logo-mariadb', cat: 'data', tone: '#f59847' },
  { name: 'MongoDB', icon: 'logo-mongodb', cat: 'data', tone: '#34d399' },
  { name: 'SQLite', icon: 'logo-sqlite', cat: 'data', tone: '#60a5fa' },
  { name: 'Redis', icon: 'logo-redis', cat: 'data', tone: '#ff6028' },
  { name: 'Valkey', icon: 'logo-valkey', cat: 'data', tone: '#60a5fa' },
  { name: 'Memcached', icon: 'logo-memcached', cat: 'data', tone: '#34d399' },
  { name: 'MinIO', icon: 'logo-minio', cat: 'data', tone: '#ff6028' },
  { name: 'RustFS', icon: 'logo-rustfs', cat: 'data', tone: '#f59847' },
  { name: 'Mailpit', icon: 'logo-mailpit', cat: 'search', tone: '#2dd4bf' },
  { name: 'Meilisearch', icon: 'logo-meilisearch', cat: 'search', tone: '#ff6028' },
  { name: 'Typesense', icon: 'logo-typesense', cat: 'search', tone: '#f59847' },
  { name: 'OpenSearch', icon: 'logo-opensearch', cat: 'search', tone: '#38bdf8' },
  { name: 'RabbitMQ', icon: 'logo-rabbitmq', cat: 'search', tone: '#ff6028' },
  { name: 'Mercure', icon: 'logo-mercure', cat: 'search', tone: '#2dd4bf' },
  { name: 'Ollama', icon: 'logo-ollama', cat: 'ai', tone: '#f4bd76' },
  { name: 'Codex', icon: 'logo-codex', cat: 'ai', tone: '#34d399' },
  { name: 'OpenCode', icon: 'logo-opencode', cat: 'ai', tone: '#f59847' },
  { name: 'Cloudflare', icon: 'logo-cloudflare', cat: 'ai', tone: '#ff6028' },
  { name: 'Composer', icon: 'logo-composer', cat: 'ai', tone: '#f4bd76' },
  { name: 'pnpm', icon: 'logo-pnpm', cat: 'ai', tone: '#f59847' },
  { name: 'Git & GitHub', icon: 'logo-github', cat: 'ai', tone: '#94a3b8' },
  { name: 'mkcert', icon: 'logo-mkcert', cat: 'ai', tone: '#34d399' },
  { name: 'OpenSSH', icon: 'logo-openssh', cat: 'ai', tone: '#f4bd76' },
  { name: 'Laravel', icon: 'logo-laravel', cat: 'framework', tone: '#ff6028' },
  { name: 'Next.js', icon: 'logo-nextjs', cat: 'framework', tone: '#94a3b8' },
  { name: 'React', icon: 'logo-react', cat: 'framework', tone: '#38bdf8' },
  { name: 'WordPress', icon: 'logo-wordpress', cat: 'framework', tone: '#60a5fa' },
  { name: 'CodeIgniter', icon: 'logo-codeigniter', cat: 'framework', tone: '#ff6028' },
  { name: 'Flarum', icon: 'logo-flarum', cat: 'framework', tone: '#f59847' },
];

function renderEcosystemGrid(cat = 'all', animate = false) {
  const grid = document.getElementById('eco-grid');
  if (!grid) return;

  const list = cat === 'all' ? ECOSYSTEM_ITEMS : ECOSYSTEM_ITEMS.filter((i) => i.cat === cat);
  const useAnim = animate && !syncMotion();

  grid.innerHTML = list
    .map(
      (item, idx) => `
      <div class="eco-tile ${useAnim ? 'is-entering' : ''}" style="--tile-tone:${item.tone}${useAnim ? `;animation-delay:${Math.min(idx * 22, 220)}ms` : ''}">
        <span class="eco-icon" data-svg-icon="${item.icon}" aria-hidden="true"></span>
        <div>
          <span class="eco-name">${item.name}</span>
          <span class="eco-cat mono">${item.cat}</span>
        </div>
      </div>
    `,
    )
    .join('');
  if (ecoVisible) hydrateStaticIcons(grid);
}

/* ==================== GLOBAL ⌘K COMMAND PALETTE ==================== */
let cmdIndex = 0;

function getCommands() {
  const isId = currentLang === 'id';
  return [
    { label: isId ? 'Unduh Asterisk 0.76 "APEL ROYAL"' : 'Download Asterisk 0.76 "APEL ROYAL"', hint: '#download', run: () => document.getElementById('download')?.scrollIntoView() },
    { label: DICT[currentLang]['hero.ctaPrimary'], hint: 'Demo', run: () => document.getElementById('start-demo')?.click() },
    { label: DICT[currentLang]['hero.ctaExplore'], hint: '0:36', run: () => document.querySelector('[data-film]')?.click() },
    { label: isId ? 'Ganti Tema (Amber Dark / Light)' : 'Toggle Theme (Amber Dark / Light)', hint: currentTheme, run: () => applyTheme(currentTheme === 'amber-dark' ? 'amber-light' : 'amber-dark', true) },
    { label: isId ? 'Ganti Bahasa ke English (EN)' : 'Switch Language to Bahasa Indonesia (ID)', hint: currentLang.toUpperCase(), run: () => applyLanguage(currentLang === 'en' ? 'id' : 'en', true) },
    { label: isId ? 'Servers & SFTP Dua Panel (Transfer 2 GiB, Vault)' : 'Servers & Dual-Pane SFTP (2 GiB Transfers, Vault)', hint: '#servers-sftp', run: () => document.getElementById('servers-sftp')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Terminal PTY, Broadcast, SSH Tunnel & Cloud VPS' : 'PTY Terminal, Broadcast, SSH Tunnels & Cloud VPS', hint: '#terminal-ops', run: () => document.getElementById('terminal-ops')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Arsitektur Laravel (Kanvas Eloquent & Rute)' : 'Laravel Visual Architecture (Eloquent Canvas & Routes)', hint: '#laravel-architecture', run: () => document.getElementById('laravel-architecture')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Laravel Runtime (Octane, Reverb, N+1, Mailpit)' : 'Laravel Runtime (Octane, Reverb, N+1, Mailpit)', hint: '#laravel', run: () => document.getElementById('laravel')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'API Studio, Koleksi, Message Brokers & OTLP' : 'API Studio, Collections, Brokers & OTLP', hint: '#api-studio', run: () => document.getElementById('api-studio')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'DB Studio (Grid 3 Juta Baris, Impor CSV/XLSX, ERD)' : 'DB Studio (3M-Row Grid, Large Import, ERD)', hint: '#database-studio', run: () => document.getElementById('database-studio')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Browser Toolbar, Layout Doctor & Skenario Uji' : 'Browser Toolbar, Layout Doctor & Scenarios', hint: '#browser-studio', run: () => document.getElementById('browser-studio')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Agents AI & Jembatan 95 Tool MCP' : 'AI Agents & 95-Tool MCP Bridge', hint: '#agents-mcp', run: () => document.getElementById('agents-mcp')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Go Supervisor, Workspaces, Doctor & Tray' : 'Go Supervisor, Workspaces, Doctor & Tray', hint: '#platform-engine', run: () => document.getElementById('platform-engine')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Peta Proyek Interaktif' : 'Interactive Project Map', hint: '#project-map', run: () => document.getElementById('project-map')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Ekosistem Runtime & Alat' : 'Portable Runtimes Ecosystem', hint: '#ecosystem', run: () => document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Theme Studio' : 'Theme Studio', hint: '#themes', run: () => document.getElementById('themes')?.scrollIntoView({ behavior: 'auto' }) },
    { label: isId ? 'Lisensi Open-Source & Runtime' : 'Open-Source & Runtime Licenses', hint: 'Attribution', run: () => openLicensesModal() },
    { label: 'GitHub Repository (rullyarifiandi/asterisk-desktop)', hint: 'External', run: () => window.open(REPO_URL, '_blank', 'noopener') },
  ];
}

function openCmdPalette() {
  const backdrop = document.getElementById('cmd-backdrop');
  const input = document.getElementById('cmd-input');
  if (!backdrop || !input) return;
  backdrop.showModal();
  input.value = '';
  cmdIndex = 0;
  renderCmdList('');
  input.focus();
}

function closeCmdPalette() {
  document.getElementById('cmd-backdrop')?.close();
}

function openLicensesModal() {
  document.getElementById('license-backdrop')?.showModal();
}

function closeLicensesModal() {
  document.getElementById('license-backdrop')?.close();
}

function renderCmdList(query) {
  const listEl = document.getElementById('cmd-list');
  if (!listEl) return;
  const q = query.trim().toLowerCase();
  const filtered = getCommands().filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  if (cmdIndex >= filtered.length) cmdIndex = Math.max(0, filtered.length - 1);

  listEl.innerHTML = filtered
    .map(
      (c, idx) => `
      <button type="button" class="cmd-item ${idx === cmdIndex ? 'is-active' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdIndex}">
        <span>${c.label}</span>
        <span class="cmd-item-hint">${c.hint}</span>
      </button>
    `,
    )
    .join('');

  listEl.querySelectorAll('.cmd-item').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      closeCmdPalette();
      filtered[idx]?.run();
    });
  });

  listEl._filtered = filtered;
  listEl.querySelector('.is-active')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}

/* ==================== SCROLL NAVIGATION & TEXT RIBBONS ==================== */
function initScrollChoreography() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const frame = document.getElementById('live-app-frame');
  const ribbon1 = document.getElementById('ribbon-track-1');
  const ribbon2 = document.getElementById('ribbon-track-2');
  const ribbonRows = [ribbon1, ribbon2].filter(Boolean).map((row) => ({ row, labels: [...row.children] }));
  function fillRibbons() {
    for (const { row, labels } of ribbonRows) {
      const repeats = row.childElementCount / labels.length;
      const period = row.offsetWidth / repeats;
      if (!period) continue;
      const total = Math.max(2, Math.ceil((innerWidth * 1.4 + innerHeight) / period));
      for (let i = repeats; i < total; i++) row.append(...labels.map((label) => label.cloneNode(true)));
    }
  }
  fillRibbons();
  document.fonts.ready.then(fillRibbons);
  window.addEventListener('resize', fillRibbons, { passive: true });

  const ambientCanvas = document.getElementById('ambient-canvas');
  const storySteps = Array.from(document.querySelectorAll('[data-story-step]'));
  const moodSections = Array.from(document.querySelectorAll('main > section'));
  const railDots = Array.from(document.querySelectorAll('[data-rail]'));
  const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));

  const navSectionMap = {
    'servers-sftp': 'servers-sftp',
    'terminal-ops': 'servers-sftp',
    'laravel-architecture': 'laravel-architecture',
    laravel: 'laravel-architecture',
    'api-studio': 'api-studio',
    'database-studio': 'database-studio',
    'browser-studio': 'browser-studio',
    'agents-mcp': 'browser-studio',
    'platform-engine': 'platform-engine',
    'project-map': 'platform-engine',
    ecosystem: 'platform-engine',
    themes: 'platform-engine',
  };

  let ticking = false;

  const update = () => {
    ticking = false;
    const reduced = syncMotion();
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || 900;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const progress = Math.min(1, Math.max(0, scrollY / docHeight));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (!reduced) {
      const top = frame.parentElement.getBoundingClientRect().top;
      const amount = (1 - Math.min(1, Math.max(0, (vh * 0.88 - top) / (vh * 0.62)))) ** 3;
      frame.style.transform = `rotateX(${amount * 7.5}deg) scale(${1 - amount * 0.038}) translateY(${14 * amount}px)`;
      if (ribbon1 && ribbon2) {
        const row = ribbon1.parentElement.getBoundingClientRect();
        const delta = vh / 2 - row.top - row.height / 2;
        const ribbonShift = Math.min(vh, Math.max(-vh, delta)) * 0.42;
        ribbon1.style.setProperty('--ribbon-x', `${ribbonShift.toFixed(1)}px`);
        ribbon2.style.setProperty('--ribbon-x', `${ribbonShift.toFixed(1)}px`);
      }
    }

    if (storySteps.length && !reduced) {
      const targetY = vh * 0.44;
      const track = document.getElementById('laravel-rail-track');
      const railFill = document.getElementById('laravel-rail-fill');
      const beamHead = document.getElementById('laravel-beam-head');
      if (track && railFill) {
        const tr = track.getBoundingClientRect();
        const beamP = tr.height > 1 ? Math.min(1, Math.max(0, (targetY - tr.top) / tr.height)) : 0;
        railFill.style.transform = `scaleY(${beamP.toFixed(4)})`;
        if (beamHead) {
          beamHead.style.top = `${(beamP * 100).toFixed(2)}%`;
          beamHead.style.opacity = beamP > 0.005 && beamP < 0.998 ? '1' : '0';
        }
      }

      if (Math.abs(scrollY - laravelPickedAt) > 110) laravelPickedAt = undefined;
      if (window.innerWidth > 1024 && laravelPickedAt === undefined) {
        let bestIdx = currentLaravelStep;
        let bestDist = Infinity;
        const container = document.getElementById('laravel-story');
        if (container) {
          const cRect = container.getBoundingClientRect();
          if (cRect.top < vh * 0.72 && cRect.bottom > vh * 0.2) {
            storySteps.forEach((step, idx) => {
              const orb = step.querySelector('.story-orb') || step;
              const r = orb.getBoundingClientRect();
              const mid = r.top + r.height / 2;
              const dist = Math.abs(mid - targetY);
              if (dist < bestDist) {
                bestDist = dist;
                bestIdx = idx;
              }
            });
            if (bestIdx !== currentLaravelStep) {
              renderLaravelStage(bestIdx, true);
            }
          }
        }
      }
    }

    let activeId = 'top';
    let activeMood = 'amber';
    const pivot = vh * 0.38;
    for (const sec of moodSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= pivot && r.bottom >= pivot) {
        activeId = sec.id || 'top';
        activeMood = sec.dataset.mood || 'amber';
        break;
      }
    }
    if (ambientCanvas && ambientCanvas.dataset.mood !== activeMood) {
      ambientCanvas.dataset.mood = activeMood;
    }
    railDots.forEach((dot) => dot.classList.toggle('is-active', dot.dataset.rail === activeId));
    const navTarget = navSectionMap[activeId] || '';
    navLinks.forEach((link) => link.classList.toggle('is-current', link.dataset.navSection === navTarget));
  };

  const requestTick = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  initMarks();
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  update();
}

/* ==================== CARD SPOTLIGHT & SCROLL REVEALS ==================== */
function initSpotlightCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (syncMotion()) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

function initScrollReveals() {
  const blocks = document.querySelectorAll('.reveal-block');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    blocks.forEach((b) => b.classList.add('is-revealed'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -50px 0px', threshold: 0.05 },
  );
  blocks.forEach((b) => io.observe(b));
}

/* ==================== TAB GROUP HELPER ==================== */
function wireTabGroup(attr, onSelect) {
  const buttons = document.querySelectorAll(`[${attr}]`);
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.sliding-tabs');
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      syncSlidingTabs(container);
      onSelect(btn.getAttribute(attr));
    });
  });
}

/* ==================== WIRE ALL EVENTS ON BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initMedia();
  enhancePanels();
  applyLanguage(currentLang, false);
  applyTheme(currentTheme, false);
  hydrateStaticIcons();

  renderEcosystemGrid('all', false);
  const grid = document.getElementById('eco-grid');
  const iconObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    iconObserver.disconnect();
    ecoVisible = true;
    hydrateStaticIcons(grid);
  }, { rootMargin: '480px' });
  iconObserver.observe(grid);

  initSpotlightCards();
  initScrollReveals();
  initScrollChoreography();

  const syncLayouts = () => {
    syncAllSlidingTabs();
    layoutProjectMapConnectors();
    layoutLaravelTimelineSpine();
  };
  requestAnimationFrame(syncLayouts);
  window.addEventListener('resize', syncLayouts);
  if (document.fonts?.ready) document.fonts.ready.then(syncLayouts);

  const topoStage = document.getElementById('topology-stage');
  if (topoStage && 'ResizeObserver' in window) {
    new ResizeObserver(() => layoutProjectMapConnectors()).observe(topoStage);
  }
  const laravelStepsWrap = document.getElementById('laravel-story-steps');
  if (laravelStepsWrap && 'ResizeObserver' in window) {
    new ResizeObserver(() => layoutLaravelTimelineSpine()).observe(laravelStepsWrap);
  }

  for (const list of document.querySelectorAll('[role=tablist]')) {
    list.addEventListener('keydown', (event) => {
      const tabs = [...list.querySelectorAll('[role=tab]')];
      const i = tabs.indexOf(event.target);
      if (i < 0) return;
      const next = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (typeof next !== 'number') return;
      event.preventDefault();
      const tab = tabs[(next + tabs.length) % tabs.length];
      tab.focus();
      tab.click();
    });
  }

  // Language & Theme switchers
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang, true));
  });
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'amber-dark' ? 'amber-light' : 'amber-dark', true);
  });

  // Mobile drawer
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileBtn?.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    mobileBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Interactive Hero App Frame
  document.querySelectorAll('[data-app-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-app-view]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderAppPane(btn.dataset.appView, true);
    });
  });
  document.getElementById('app-pane')?.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle-svc]');
    if (toggleBtn) {
      const svc = servicesState.find((s) => s.id === toggleBtn.dataset.toggleSvc);
      if (!svc) return;
      svc.running = !svc.running;
      renderAppPane(currentAppView, false);
      return;
    }
    if (e.target.closest('[data-hero-send-api]')) {
      heroApiSentCount += 1;
      renderAppPane('api', false);
    }
  });

  // Wire all sliding workbench tab groups
  wireTabGroup('data-sftp-tab', (key) => renderSftpStage(key, true));
  wireTabGroup('data-term-tab', (key) => renderTerminalStage(key, true));
  wireTabGroup('data-larch-tab', (key) => renderLaravelArchStage(key, true));
  wireTabGroup('data-api-tab', (key) => renderApiStudio(key, true));
  wireTabGroup('data-db-tab', (key) => renderDbStudio(key, true));
  wireTabGroup('data-browser-tab', (key) => renderBrowserStage(key, true));
  wireTabGroup('data-platform-tab', (key) => renderPlatformStage(key, true));

  // Interactive Servers & SFTP controls
  document.getElementById('sftp-stage')?.addEventListener('click', (e) => {
    const fileBtn = e.target.closest('[data-sftp-select]');
    if (fileBtn) {
      serversState.selectedLocal = fileBtn.dataset.sftpSelect;
      serversState.transferStatus = 'active';
      renderSftpStage('dual', false);
      return;
    }
    if (e.target.closest('[data-sftp-upload]')) {
      serversState.transferStatus = 'verified';
      renderSftpStage('dual', false);
      return;
    }
    if (e.target.closest('[data-sftp-disconnect]')) {
      if (serversState.transferStatus === 'paused') {
        serversState.transferStatus = 'verified';
        serversState.transferPct = 100;
        serversState.resumedOnce = true;
      } else {
        serversState.transferStatus = 'paused';
      }
      renderSftpStage('transfers', false);
      return;
    }
    if (e.target.closest('[data-vault-lock]')) {
      serversState.vaultLocked = !serversState.vaultLocked;
      renderSftpStage('vault', false);
      return;
    }
    if (e.target.closest('[data-remote-upload]')) {
      serversState.remoteUploaded = !serversState.remoteUploaded;
      renderSftpStage('edit', false);
    }
  });

  // Interactive Terminal, Tunnels, VPS & Deploy controls
  document.getElementById('term-stage')?.addEventListener('click', (e) => {
    const swatch = e.target.closest('[data-term-theme]');
    if (swatch) {
      serversState.termTheme = swatch.dataset.termTheme;
      renderTerminalStage('terminal', false);
      return;
    }
    if (e.target.closest('[data-toggle-broadcast]')) {
      serversState.broadcastOn = !serversState.broadcastOn;
      renderTerminalStage('terminal', false);
      return;
    }
    const tunBtn = e.target.closest('[data-tunnel-mode]');
    if (tunBtn) {
      serversState.tunnelMode = tunBtn.dataset.tunnelMode;
      renderTerminalStage('tunnels', false);
      return;
    }
    if (e.target.closest('[data-review-ip]')) {
      serversState.ipReviewed = !serversState.ipReviewed;
      renderTerminalStage('vps', false);
      return;
    }
    if (e.target.closest('[data-run-deploy]')) {
      serversState.deployed = !serversState.deployed;
      renderTerminalStage('deploy', false);
    }
  });

  // Interactive Laravel Architecture controls
  document.getElementById('larch-stage')?.addEventListener('click', (e) => {
    const mBtn = e.target.closest('[data-eloquent-model]');
    if (mBtn) {
      archState.focusModel = mBtn.dataset.eloquentModel;
      renderLaravelArchStage('canvas', false);
      return;
    }
    const rBtn = e.target.closest('[data-rel-type]');
    if (rBtn) {
      archState.relType = rBtn.dataset.relType;
      renderLaravelArchStage('relations', false);
      return;
    }
    const mwBtn = e.target.closest('[data-route-mw]');
    if (mwBtn) {
      archState.routeFilter = mwBtn.dataset.routeMw;
      renderLaravelArchStage('routes', false);
    }
  });

  // Interactive Laravel Runtime Scrollytelling
  document.querySelectorAll('[data-story-step]').forEach((stepEl) => {
    const activate = () => {
      pickLaravelStep(Number(stepEl.dataset.storyStep));
      if (window.innerWidth <= 1024) {
        document.getElementById('laravel-stage-wrap')?.scrollIntoView({ block: 'center' });
      }
    };
    stepEl.addEventListener('click', activate);
    stepEl.querySelector('.story-card')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
  document.querySelectorAll('[data-laravel-jump]').forEach((btn) => {
    btn.addEventListener('click', () => pickLaravelStep(Number(btn.dataset.laravelJump)));
  });
  document.getElementById('laravel-stage-body')?.addEventListener('click', (e) => {
    const octBtn = e.target.closest('[data-octane-driver]');
    if (octBtn) {
      selectedOctaneDriver = octBtn.dataset.octaneDriver;
      renderLaravelStage(1, false);
      return;
    }
    if (e.target.closest('[data-toggle-n1]')) {
      laravelN1Fixed = !laravelN1Fixed;
      renderLaravelStage(2, false);
    }
  });

  // Interactive DB Studio controls (including 3M-row scrubber & import conflict policy)
  const dbStage = document.getElementById('db-studio-stage');
  dbStage?.addEventListener('click', (e) => {
    const schemaCard = e.target.closest('[data-schema-table]');
    if (schemaCard) {
      selectedSchemaTable = schemaCard.dataset.schemaTable;
      renderDbStudio('schema', false);
      return;
    }
    const extBtn = e.target.closest('[data-pg-module]');
    if (extBtn) {
      const key = extBtn.dataset.pgModule;
      dbToolsState[key] = !dbToolsState[key];
      renderDbStudio('ops', false);
      return;
    }
    const polBtn = e.target.closest('[data-import-policy]');
    if (polBtn) {
      dbScaleState.widthPolicy = polBtn.dataset.importPolicy;
      renderDbStudio('import', false);
    }
  });
  dbStage?.addEventListener('input', (e) => {
    if (e.target.matches('[data-row-scrubber]')) {
      dbScaleState.rowPos = Math.max(1, Number(e.target.value));
      const wrap = e.target.closest('.scrubber-box');
      if (wrap) {
        const fmt = (n) => n.toLocaleString('en-US');
        const start = Math.min(2999998, dbScaleState.rowPos);
        wrap.querySelector('output').textContent = '#' + fmt(dbScaleState.rowPos);
        const rows = [start, start + 1, start + 2];
        const cells = wrap.querySelectorAll('tbody tr');
        cells.forEach((tr, idx) => {
          const td = tr.querySelector('td');
          if (td) td.textContent = fmt(rows[idx]);
        });
      }
    }
  });

  // Interactive Browser Studio controls
  document.getElementById('browser-stage')?.addEventListener('click', (e) => {
    if (e.target.closest('[data-toggle-css-fix]')) {
      archState.cssFixed = !archState.cssFixed;
      renderBrowserStage('doctor', false);
      return;
    }
    const scBtn = e.target.closest('[data-browser-scenario]');
    if (scBtn) {
      archState.scenario = scBtn.dataset.browserScenario;
      renderBrowserStage('scenarios', false);
    }
  });

  // Interactive Agents & MCP controls
  document.getElementById('agents-stage')?.addEventListener('click', (e) => {
    const scopeBtn = e.target.closest('[data-mcp-scope]');
    if (scopeBtn) {
      archState.mcpScope = scopeBtn.dataset.mcpScope;
      renderAgentsStage(false);
      return;
    }
    if (e.target.closest('[data-mcp-approve]')) {
      archState.mcpApproved = !archState.mcpApproved;
      renderAgentsStage(false);
    }
  });

  // Interactive Platform & Tray controls
  document.getElementById('platform-stage')?.addEventListener('click', (e) => {
    if (e.target.closest('[data-tray-redis]')) {
      archState.trayRedis = !archState.trayRedis;
      renderPlatformStage('tray', false);
    }
  });

  // Interactive Project Map nodes
  document.querySelectorAll('[data-node]').forEach((nodeBtn) => {
    nodeBtn.addEventListener('click', () => {
      document.querySelectorAll('[data-node]').forEach((n) => n.classList.remove('is-selected'));
      nodeBtn.classList.add('is-selected');
      renderNodeInspector(nodeBtn.dataset.node);
    });
  });

  // Ecosystem filter pills
  document.querySelectorAll('[data-eco-cat]').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-eco-cat]').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      renderEcosystemGrid(pill.dataset.ecoCat, true);
    });
  });

  // Theme Studio live preset previewer
  document.querySelectorAll('[data-preview-theme]').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('[data-preview-theme]').forEach((s) => s.classList.remove('is-active'));
      swatch.classList.add('is-active');
      const preview = document.getElementById('studio-preview');
      if (preview) {
        preview.dataset.studio = swatch.dataset.previewTheme;
        const captures = { amber: 'Default-Dark', aqua: 'aqua-Light', editorial: 'editorial-Light', cyberpunk: 'cyberpunk-Dark' };
        preview.querySelector('[data-screenshot]').dataset.screenshot = 'theme-' + captures[preview.dataset.studio];
      }
    });
  });

  // Command Palette (⌘K / Ctrl+K) & Licenses Modal
  document.getElementById('open-cmd')?.addEventListener('click', openCmdPalette);
  document.getElementById('footer-cmd-btn')?.addEventListener('click', openCmdPalette);
  document.getElementById('open-licenses-btn')?.addEventListener('click', openLicensesModal);
  document.getElementById('close-licenses-btn')?.addEventListener('click', closeLicensesModal);
  document.getElementById('license-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'license-backdrop') closeLicensesModal();
  });
  document.getElementById('cmd-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'cmd-backdrop') closeCmdPalette();
  });

  const cmdInput = document.getElementById('cmd-input');
  cmdInput?.addEventListener('input', (e) => {
    cmdIndex = 0;
    renderCmdList(e.target.value);
  });

  document.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]:not(#cmd-backdrop)')) return;
    if (e.key === 'Escape' && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.focus();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const backdrop = document.getElementById('cmd-backdrop');
      if (!backdrop?.open) openCmdPalette();
      else closeCmdPalette();
      return;
    }

    const backdrop = document.getElementById('cmd-backdrop');
    if (!backdrop?.open) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeCmdPalette();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const listEl = document.getElementById('cmd-list');
      const items = listEl?._filtered || [];
      if (!items.length) return;
      cmdIndex = e.key === 'ArrowDown' ? (cmdIndex + 1) % items.length : (cmdIndex - 1 + items.length) % items.length;
      renderCmdList(cmdInput?.value || '');
    } else if (e.key === 'Enter' && e.target === cmdInput) {
      e.preventDefault();
      const listEl = document.getElementById('cmd-list');
      const items = listEl?._filtered || [];
      if (items[cmdIndex]) {
        closeCmdPalette();
        items[cmdIndex].run();
      }
    }
  });
});
