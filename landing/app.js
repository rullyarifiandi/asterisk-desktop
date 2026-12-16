/* ==========================================================================
   Asterisk Desktop Landing Page — Interactive App, i18n, Motion & ⌘K
   ========================================================================== */

const RELEASE_URL = 'https://github.com/rullyarifiandi/asterisk-desktop/releases/tag/v0.3.25';
const REPO_URL = 'https://github.com/rullyarifiandi/asterisk-desktop';

/* ==================== BILINGUAL DICTIONARY (EN / ID) ==================== */
const DICT = {
  en: {
    skip: 'Skip to main content',
    'nav.engine': 'Engine',
    'nav.map': 'Project Map',
    'nav.features': 'Features',
    'nav.ecosystem': 'Ecosystem',
    'nav.themes': 'Themes',
    'nav.search': 'Quick jump',
    'nav.download': 'Download',
    'hero.badge': 'Asterisk Desktop v0.3.25 — macOS, Windows & Linux',
    'hero.title': 'Your entire local stack.<br><span class="amber-gradient-text">Zero Docker bloat.</span>',
    'hero.subtitle': 'One fast native workspace for local .test HTTPS sites, portable PHP, Node, Bun, Python & Go runtimes, PostgreSQL, Redis, Mailpit, live logs, and an integrated MCP AI bridge.',
    'hero.ctaPrimary': 'Download v0.3.25',
    'hero.ctaSecondary': 'View on GitHub',
    'hero.fact1': 'Runtimes & Services',
    'hero.fact2': 'Integrated Modules',
    'hero.fact3': 'Native Supervisor',
    'hero.fact4': 'No Account Required',
    'app.workspace': 'Workspace',
    'app.tryToggle': 'Click rows to toggle',
    'engine.eyebrow': 'NATIVE GO SUPERVISOR',
    'engine.title': 'Instant local stack without burning your battery.',
    'engine.lead': 'Asterisk runs portable native binaries managed directly by a lightweight Go supervisor daemon. No virtual machines, no Docker Desktop memory tax, no sync lag on macOS or Windows.',
    'engine.m1': 'Idle Supervisor RAM',
    'engine.m2': 'Cold Stack Boot',
    'engine.m3': 'Filesystem I/O Speed',
    'engine.p1': 'SHA-256 / SHA3 Verified Downloads',
    'engine.p2': '100% Offline-Ready Runtimes',
    'engine.p3': 'SQLite Local Profile',
    'map.eyebrow': 'DASHBOARD → PROJECT MAP',
    'map.title': 'See every site, port, and service wired together live.',
    'map.lead': 'Inspect how your local .test projects connect to Nginx or Caddy, PHP-FPM, PostgreSQL, Redis, and Mailpit. Click any node below to view live ports, memory, and status.',
    'features.eyebrow': '15 WORKSPACE MODULES',
    'features.title': 'Everything you switch windows for, unified in one place.',
    'features.lead': 'From zero-config .test HTTPS domains and pgvector databases to Mailpit, Var Dumps, AI MCP connections, and TypeScript extensions.',
    'tabs.sites': 'Sites & HTTPS',
    'tabs.databases': 'Databases',
    'tabs.devtools': 'Logs & Mailpit',
    'tabs.ai': 'AI & MCP',
    'tabs.extensions': 'Extensions v2',
    'tabs.deploy': 'SSH & Sharing',
    'eco.eyebrow': 'PORTABLE RUNTIMES & TOOLS',
    'eco.title': '56+ runtimes, databases, and tools — versioned per project.',
    'eco.all': 'All',
    'eco.web': 'Web',
    'eco.runtime': 'Runtimes',
    'eco.data': 'Databases',
    'eco.search': 'Search & Mail',
    'eco.ai': 'AI & Tools',
    'eco.framework': 'Frameworks',
    'themes.eyebrow': 'BUILT-IN THEME STUDIO',
    'themes.title': 'Crafted in Amber Glass — or make it yours.',
    'themes.lead': 'Asterisk ships with Amber Glass (Light & Dark) by default alongside Classic, Aqua, Editorial, Ledger, Arcade, Cyberpunk, and Sakuga presets — plus compact density, RTL, and reduced-motion support.',
    'dl.eyebrow': 'RELEASE v0.3.25 · FREE & LOCAL-FIRST',
    'dl.title': 'Ready to ditch local stack clutter?',
    'dl.lead': 'No sign-up, no telemetry, no Docker VM overhead. Grab Asterisk Desktop v0.3.25 for your platform and spin up your first .test site in seconds.',
    'dl.recommended': 'Detected OS',
    'dl.btnMac': 'Download for macOS →',
    'dl.btnWin': 'Download for Windows →',
    'dl.btnLinux': 'Download for Linux →',
    'footer.note': 'Local development environment manager crafted by Rully Arifiandi.',
    'footer.releases': 'Releases v0.3.25',
    'footer.extensions': 'Extensions',
    'footer.audit': 'License Audit',
    'footer.licenses': 'Licenses & Attribution',
    'footer.legal': 'Third-party runtimes, databases, and tools are distributed under their respective upstream open-source licenses (GPL, AGPLv3, BSD, MIT, Apache-2.0, PostgreSQL, PHP License, Public Domain). This product includes PHP software, freely available from <a href="http://www.php.net/software/" target="_blank" rel="noopener noreferrer">php.net/software/</a>. All trademarks belong to their respective owners.',
    'lic.eyebrow': 'COMPLIANCE & ATTRIBUTION',
    'lic.title': 'Open-Source & Runtime Licenses',
    'lic.intro': 'Asterisk Desktop orchestrates portable native binaries and upstream open-source components. Every runtime archive preserves its upstream license, copyright notice, and corresponding source availability where required.',
    'lic.phpHeading': 'PHP License Acknowledgement',
    'lic.agplNote': 'Matching source archives maintained',
    'lic.gplNote': 'Source availability preserved',
    'lic.permNote': 'Upstream notices retained',
    'lic.trademark': 'All third-party product names, logos, and brands are property of their respective owners. Their appearance on this page denotes compatibility and runtime support only, and does not imply endorsement.',
    'lic.btnAudit': 'Read Full License Audit →',
    'lic.btnCsv': 'Archive Inventory CSV →',
  },
  id: {
    skip: 'Lompat ke konten utama',
    'nav.engine': 'Mesin',
    'nav.map': 'Peta Proyek',
    'nav.features': 'Fitur',
    'nav.ecosystem': 'Ekosistem',
    'nav.themes': 'Tema',
    'nav.search': 'Cari cepat',
    'nav.download': 'Unduh',
    'hero.badge': 'Asterisk Desktop v0.3.25 — macOS, Windows & Linux',
    'hero.title': 'Seluruh stack lokal Anda.<br><span class="amber-gradient-text">Tanpa bloat Docker.</span>',
    'hero.subtitle': 'Satu workspace desktop native yang cepat untuk domain lokal .test HTTPS, runtime portabel PHP, Node, Bun, Python & Go, PostgreSQL, Redis, Mailpit, live log, hingga jembatan MCP AI bawaan.',
    'hero.ctaPrimary': 'Unduh v0.3.25',
    'hero.ctaSecondary': 'Lihat di GitHub',
    'hero.fact1': 'Runtime & Layanan',
    'hero.fact2': 'Modul Terpadu',
    'hero.fact3': 'Supervisor Native',
    'hero.fact4': 'Tanpa Login Akun',
    'app.workspace': 'Workspace',
    'app.tryToggle': 'Klik baris untuk toggle',
    'engine.eyebrow': 'SUPERVISOR GO NATIVE',
    'engine.title': 'Stack lokal instan tanpa menguras RAM dan baterai.',
    'engine.lead': 'Asterisk menjalankan binary native portabel yang dikelola langsung oleh daemon supervisor Go yang ringan. Tanpa VM, tanpa beban RAM Docker Desktop, dan tanpa lag sinkronisasi file.',
    'engine.m1': 'RAM Idle Supervisor',
    'engine.m2': 'Waktu Boot Stack',
    'engine.m3': 'Kecepatan I/O Disk',
    'engine.p1': 'Unduhan Terverifikasi SHA-256 / SHA3',
    'engine.p2': '100% Runtime Siap Offline',
    'engine.p3': 'Profil Lokal SQLite',
    'map.eyebrow': 'DASHBOARD → PETA PROYEK',
    'map.title': 'Lihat setiap situs, port, dan layanan terhubung secara langsung.',
    'map.lead': 'Pantau bagaimana proyek lokal .test Anda terhubung ke Nginx atau Caddy, PHP-FPM, PostgreSQL, Redis, dan Mailpit. Klik node di bawah untuk melihat port, memori, dan statusnya.',
    'features.eyebrow': '15 MODUL WORKSPACE',
    'features.title': 'Semua alat yang biasanya terpisah, kini menyatu rapi.',
    'features.lead': 'Mulai dari domain .test HTTPS otomatis dan database pgvector, hingga Mailpit, Var Dumps, koneksi AI MCP, dan platform ekstensi TypeScript.',
    'tabs.sites': 'Sites & HTTPS',
    'tabs.databases': 'Database',
    'tabs.devtools': 'Log & Mailpit',
    'tabs.ai': 'AI & MCP',
    'tabs.extensions': 'Ekstensi v2',
    'tabs.deploy': 'SSH & Sharing',
    'eco.eyebrow': 'RUNTIME & ALAT PORTABEL',
    'eco.title': '56+ runtime, database, dan alat — versi terpisah per proyek.',
    'eco.all': 'Semua',
    'eco.web': 'Web',
    'eco.runtime': 'Runtime',
    'eco.data': 'Database',
    'eco.search': 'Search & Mail',
    'eco.ai': 'AI & Alat',
    'eco.framework': 'Framework',
    'themes.eyebrow': 'THEME STUDIO BAWAAN',
    'themes.title': 'Dirancang dalam Amber Glass — atau sesuaikan gaya Anda.',
    'themes.lead': 'Asterisk hadir dengan preset bawaan Amber Glass (Light & Dark) bersama Classic, Aqua, Editorial, Ledger, Arcade, Cyberpunk, dan Sakuga — lengkap dengan compact density, RTL, dan reduced-motion.',
    'dl.eyebrow': 'RILIS v0.3.25 · GRATIS & LOCAL-FIRST',
    'dl.title': 'Siap tinggalkan kerumitan setup stack lokal?',
    'dl.lead': 'Tanpa registrasi, tanpa telemetri, tanpa overhead VM Docker. Unduh Asterisk Desktop v0.3.25 untuk sistem operasi Anda dan jalankan situs .test pertama dalam hitungan detik.',
    'dl.recommended': 'OS Terdeteksi',
    'dl.btnMac': 'Unduh untuk macOS →',
    'dl.btnWin': 'Unduh untuk Windows →',
    'dl.btnLinux': 'Unduh untuk Linux →',
    'footer.note': 'Pengelola lingkungan pengembangan lokal yang dikembangkan oleh Rully Arifiandi.',
    'footer.releases': 'Rilis v0.3.25',
    'footer.extensions': 'Ekstensi',
    'footer.audit': 'Audit Lisensi',
    'footer.licenses': 'Lisensi & Atribusi',
    'footer.legal': 'Seluruh runtime, database, dan alat pihak ketiga didistribusikan mengikuti lisensi open-source masing-masing (GPL, AGPLv3, BSD, MIT, Apache-2.0, PostgreSQL, PHP License, Public Domain). Produk ini mencakup perangkat lunak PHP yang tersedia bebas di <a href="http://www.php.net/software/" target="_blank" rel="noopener noreferrer">php.net/software/</a>. Seluruh merek dagang adalah milik pemegang haknya masing-masing.',
    'lic.eyebrow': 'KEPATUHAN & ATRIBUSI',
    'lic.title': 'Lisensi Open-Source & Runtime',
    'lic.intro': 'Asterisk Desktop mengelola binary native portabel dan komponen open-source upstream. Setiap arsip runtime mempertahankan berkas lisensi, pemberitahuan hak cipta, dan ketersediaan kode sumber sesuai ketentuan lisensinya.',
    'lic.phpHeading': 'Atribusi Resmi PHP License',
    'lic.agplNote': 'Arsip kode sumber padanan tetap dijaga',
    'lic.gplNote': 'Ketersediaan kode sumber tetap dijaga',
    'lic.permNote': 'Pemberitahuan lisensi upstream dipertahankan',
    'lic.trademark': 'Seluruh nama produk, logo, dan merek pihak ketiga adalah milik masing-masing pemegangnya. Pencantumannya di halaman ini hanya menunjukkan kompatibilitas dan dukungan runtime, bukan bentuk afiliasi atau dukungan resmi.',
    'lic.btnAudit': 'Baca Audit Lisensi Lengkap →',
    'lic.btnCsv': 'Inventaris Arsip CSV →',
  },
};

/* ==================== STATE ==================== */
let currentLang = document.documentElement.getAttribute('data-lang') || 'en';
let currentTheme = document.documentElement.getAttribute('data-theme') || 'amber-dark';
let currentAppView = 'dashboard';
let currentFeatureTab = 'sites';
let currentEcoCat = 'all';

const servicesState = [
  { id: 'nginx', name: 'Nginx', version: '1.27.4', port: '80 / 443', ram: 18, tone: '#34d399', running: true, role: 'Web Server' },
  { id: 'php', name: 'PHP-FPM', version: '8.4.5', port: '9084', ram: 42, tone: '#f59847', running: true, role: 'Runtime' },
  { id: 'postgresql', name: 'PostgreSQL', version: '17.4', port: '5432', ram: 76, tone: '#60a5fa', running: true, role: 'Database · pgvector' },
  { id: 'redis', name: 'Redis', version: '7.4.2', port: '6379', ram: 11, tone: '#ff6028', running: true, role: 'Cache & Queue' },
  { id: 'mailpit', name: 'Mailpit', version: '1.23.0', port: '1025 / 8025', ram: 37, tone: '#2dd4bf', running: true, role: 'SMTP Catcher' },
  { id: 'ollama', name: 'Ollama', version: '0.6.2', port: '11434', ram: 190, tone: '#f4bd76', running: false, role: 'Local AI Models' },
];

const sitesData = [
  { domain: 'commerce.test', stack: 'Laravel 12 · PHP 8.4', route: 'https://commerce.test', status: 'Running', tls: 'mkcert TLS 1.3' },
  { domain: 'studio.test', stack: 'Next.js 15 · Bun 1.2', route: 'https://studio.test', status: 'Running', tls: 'mkcert TLS 1.3' },
  { domain: 'api.internal.test', stack: 'Go 1.25 · PostgreSQL 17', route: 'https://api.internal.test', status: 'Running', tls: 'mkcert TLS 1.3' },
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

async function hydrateStaticIcons() {
  const slots = document.querySelectorAll('[data-svg-icon]');
  await Promise.all(
    Array.from(slots).map(async (el) => {
      el.innerHTML = await getIconSvg(el.dataset.svgIcon);
    }),
  );
}

/* ==================== LANGUAGE (AUTO-DETECT + TOGGLE) ==================== */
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
    if (pack[key]) el.textContent = pack[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (pack[key]) el.innerHTML = pack[key];
  });

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.setLang === currentLang);
  });

  renderFeatureTab(currentFeatureTab, false);
  renderNodeInspector(selectedNodeId);
  applyDetectedOsLabel();
}

/* ==================== THEME (AMBER DARK / LIGHT) ==================== */
function applyTheme(theme, persist = false) {
  currentTheme = theme === 'amber-light' ? 'amber-light' : 'amber-dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', currentTheme === 'amber-light' ? '#F9F7F2' : '#151412');
  if (persist) {
    try { localStorage.setItem('asterisk-landing-theme', currentTheme); } catch {}
  }
}

/* ==================== OS AUTO-DETECTION ==================== */
let detectedOs = 'mac';

function detectUserOS() {
  const ua = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || '').toLowerCase();
  if (ua.includes('win')) return 'win';
  if (ua.includes('linux') || ua.includes('x11')) return 'linux';
  return 'mac';
}

function applyDetectedOsLabel() {
  const labelEl = document.getElementById('hero-download-label');
  const osNames = { mac: 'macOS', win: 'Windows', linux: 'Linux' };
  if (labelEl) {
    labelEl.textContent =
      currentLang === 'id'
        ? `Unduh untuk ${osNames[detectedOs]} (v0.3.25)`
        : `Download for ${osNames[detectedOs]} (v0.3.25)`;
  }

  document.querySelectorAll('.os-card').forEach((card) => {
    const match = card.dataset.os === detectedOs;
    card.classList.toggle('is-recommended', match);
    const badge = card.querySelector('.os-rec-badge');
    if (badge) badge.hidden = !match;
  });
}

/* ==================== 1. INTERACTIVE HERO APP FRAME ==================== */
function updateHeaderCounters() {
  const running = servicesState.filter((s) => s.running);
  const totalRam = running.reduce((sum, s) => sum + s.ram, 0) + 48; // +48 MB Go supervisor
  const countEl = document.getElementById('app-running-count');
  const ramEl = document.getElementById('app-total-ram');
  const chipEl = document.getElementById('sidebar-svc-chip');
  if (countEl) countEl.textContent = `${running.length} running`;
  if (ramEl) ramEl.textContent = `${totalRam} MB`;
  if (chipEl) chipEl.textContent = String(running.length);
}

function renderAppPane(view, animate = true) {
  currentAppView = view;
  const pane = document.getElementById('app-pane');
  const crumb = document.getElementById('app-breadcrumb');
  if (!pane) return;

  const titles = { dashboard: 'Dashboard', sites: 'Sites', services: 'Services', mailpit: 'Mailpit', logs: 'Logs' };
  if (crumb) crumb.textContent = titles[view] || 'Dashboard';

  const draw = () => {
    const runningCount = servicesState.filter((s) => s.running).length;
    const totalRam = servicesState.filter((s) => s.running).reduce((sum, s) => sum + s.ram, 0) + 48;

    if (view === 'dashboard') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Local Stack Overview</h3>
            <p class="pane-sub">Go supervisor healthy · Wildcard .test DNS active</p>
          </div>
          <span class="state-chip state-chip--running"><span class="status-dot"></span> All healthy</span>
        </div>
        <div class="stat-strip">
          <div class="stat-tile"><div class="stat-tile-label">Active Services</div><div class="stat-tile-val mono">${runningCount} / ${servicesState.length}</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Total Memory</div><div class="stat-tile-val mono">${totalRam} MB</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Local Sites</div><div class="stat-tile-val mono">3 HTTPS</div></div>
          <div class="stat-tile"><div class="stat-tile-label">Web Server</div><div class="stat-tile-val mono">Nginx 1.27</div></div>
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
    } else if (view === 'services') {
      pane.innerHTML = `
        <div class="pane-head">
          <div>
            <h3>Services &amp; Portable Runtimes</h3>
            <p class="pane-sub">Click Start / Stop to test live supervisor state</p>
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
                <span class="row-title">Verify your email address — commerce.test</span>
                <span class="row-meta mono">to: dev@commerce.test · 12s ago · HTML + Plain</span>
              </div>
            </div>
            <span class="state-chip state-chip--running">200 OK</span>
          </div>
          <div class="app-row">
            <div class="app-row-left">
              <span class="row-mark" style="--row-tone:#2dd4bf"><span class="mono" style="font-size:11px;font-weight:700">SMTP</span></span>
              <div>
                <span class="row-title">Invoice #INV-2026-0842 paid</span>
                <span class="row-meta mono">to: billing@studio.test · 4m ago · 1 attachment</span>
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
            <p class="pane-sub">Unified stdout/stderr across web servers, workers &amp; runtimes</p>
          </div>
          <span class="state-chip state-chip--running"><span class="status-dot"></span> Tailing</span>
        </div>
        <pre class="log-viewer"><span class="log-dim">22:31:04.108</span> <span class="log-amber">[supervisor]</span> started nginx@1.27.4 on :80, :443 (pid 48102, 18 MB)
<span class="log-dim">22:31:04.142</span> <span class="log-amber">[supervisor]</span> started php-fpm@8.4.5 on 127.0.0.1:9084 (pid 48119)
<span class="log-dim">22:31:04.219</span> <span class="log-ok">[https]</span>      trusted mkcert wildcard certificate for *.test
<span class="log-dim">22:31:04.301</span> <span class="log-ok">[postgres]</span>   ready on :5432 (extensions: pgvector, postgis)
<span class="log-dim">22:31:05.014</span> <span class="log-amber">[mcp-bridge]</span> client connected: scoped to commerce.test (read/logs)
<span class="log-dim">22:31:06.482</span> <span class="log-ok">[nginx]</span>      GET https://commerce.test/api/products 200 14.2ms</pre>
      `;
    }

    updateHeaderCounters();
  };

  if (!animate) {
    draw();
    return;
  }

  pane.classList.add('is-swapping');
  setTimeout(() => {
    draw();
    pane.classList.remove('is-swapping');
  }, 115);
}

/* ==================== 3. INTERACTIVE PROJECT MAP ==================== */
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
      en: 'Portable native PHP runtime with isolated FPM pool. Switch versions per project (8.1–8.4) without breaking global PATH or Composer.',
      id: 'Runtime PHP native portabel dengan pool FPM terisolasi. Ganti versi per proyek (8.1–8.4) tanpa merusak PATH global atau Composer.',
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
      en: 'Local PostgreSQL cluster with one-click pgvector and PostGIS extension toggles directly from Services → PostgreSQL → Extensions.',
      id: 'Cluster PostgreSQL lokal dengan tombol aktivasi cepat ekstensi pgvector dan PostGIS langsung dari Services → PostgreSQL → Extensions.',
    },
    kv: [
      ['Port', '127.0.0.1:5432'],
      ['Memory', '76 MB'],
      ['Extensions', 'pgvector, PostGIS'],
      ['Tools', 'pgAdmin / Adminer'],
    ],
  },
  redis: {
    name: 'Redis 7.4.2',
    badge: 'CACHE & QUEUE',
    desc: {
      en: 'Low-latency in-memory store backing Laravel queues, sessions, and Horizon workers managed directly inside Asterisk.',
      id: 'Penyimpanan in-memory berlatensi rendah untuk queue, session, dan worker yang dikelola langsung di dalam Asterisk.',
    },
    kv: [
      ['Port', '127.0.0.1:6379'],
      ['Memory', '11 MB'],
      ['Alternative', 'Valkey / Memcached'],
      ['Status', 'Healthy'],
    ],
  },
  mailpit: {
    name: 'Mailpit 1.23.0',
    badge: 'EMAIL CATCHER',
    desc: {
      en: 'Captures every outgoing local SMTP email automatically so you can inspect HTML templates, links, and attachments inside Asterisk.',
      id: 'Menangkap seluruh email SMTP lokal secara otomatis agar Anda bisa memeriksa tampilan HTML, tautan, dan lampiran langsung di dalam Asterisk.',
    },
    kv: [
      ['SMTP Port', ':1025'],
      ['Web UI', ':8025'],
      ['Memory', '37 MB'],
      ['Leak Risk', '0% Local Only'],
    ],
  },
};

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
}

/* ==================== 4. DEEP FEATURE SHOWCASE ==================== */
const FEATURE_TABS = {
  sites: {
    eyebrow: { en: 'SITES & LOCAL HTTPS', id: 'SITES & HTTPS LOKAL' },
    title: { en: 'Zero-config .test domains with trusted HTTPS.', id: 'Domain .test instan dengan HTTPS tepercaya.' },
    desc: {
      en: 'Spin up Laravel, Next.js, React, WordPress, or 19+ scaffolded projects with automatic wildcard DNS, mkcert certificates, custom HTTPS routes, and isolated runtime versions.',
      id: 'Jalankan proyek Laravel, Next.js, React, WordPress, atau 19+ template instan lengkap dengan DNS wildcard otomatis, sertifikat mkcert, rute HTTPS khusus, dan versi runtime terisolasi.',
    },
    bullets: {
      en: [
        'One-click Web Server swap between Nginx, Caddy, and Apache with automatic rollback',
        'Per-site PHP, Node.js, Bun, Deno, or Python version pinning',
        'Built-in Live Reload, rewrite rules, Reverb WebSockets, and Queue/Cron managers',
      ],
      id: [
        'Ganti Web Server antara Nginx, Caddy, dan Apache dalam satu klik dengan rollback otomatis',
        'Pengaturan versi PHP, Node.js, Bun, Deno, atau Python terpisah per situs',
        'Live Reload bawaan, aturan rewrite, WebSocket Reverb, serta pengelola Queue & Cron',
      ],
    },
    mock: `
      <div class="feature-mock">
        <div class="mock-row"><strong>https://commerce.test</strong><span class="state-chip state-chip--running">TLS 1.3 Trusted</span></div>
        <div class="mock-row"><span class="muted">Runtime</span><span class="mono">PHP 8.4.5 · Node 22.14</span></div>
        <div class="mock-row"><span class="muted">Custom Routes</span><span class="mono">/api → :8081 · /ws → Reverb</span></div>
        <div class="mock-row"><span class="muted">Workers</span><span class="mono">queue:work · schedule:work</span></div>
      </div>
    `,
  },
  databases: {
    eyebrow: { en: 'DATABASES & OBJECT STORAGE', id: 'DATABASE & PENYIMPANAN OBJEK' },
    title: { en: 'PostgreSQL with pgvector, MySQL, Redis, MinIO & more.', id: 'PostgreSQL + pgvector, MySQL, Redis, MinIO & lainnya.' },
    desc: {
      en: 'Install and run multiple database engines side by side with verified checksums, automatic random local passwords, snapshot backups, and bundled Adminer / pgAdmin / phpMyAdmin.',
      id: 'Pasang dan jalankan berbagai mesin database berdampingan dengan verifikasi checksum, sandi acak lokal otomatis, cadangan snapshot, serta Adminer / pgAdmin / phpMyAdmin.',
    },
    bullets: {
      en: [
        'One-click pgvector & PostGIS activation per PostgreSQL database',
        'PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, Redis, Valkey, Memcached',
        'Local S3-compatible storage with MinIO & RustFS plus Meilisearch / Typesense',
      ],
      id: [
        'Aktivasi satu klik pgvector & PostGIS pada setiap database PostgreSQL',
        'PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, Redis, Valkey, Memcached',
        'Penyimpanan kompatibel S3 lokal dengan MinIO & RustFS plus Meilisearch / Typesense',
      ],
    },
    mock: `
      <div class="feature-mock">
        <div class="mock-row"><strong>PostgreSQL 17.4</strong><span class="mono accent-text">pgvector · PostGIS</span></div>
        <div class="mock-row"><strong>Redis 7.4.2 / Valkey</strong><span class="mono">:6379 · 11 MB</span></div>
        <div class="mock-row"><strong>MinIO S3 Local</strong><span class="mono">:9000 · buckets ready</span></div>
        <div class="mock-row"><strong>Typesense / Meilisearch</strong><span class="state-chip state-chip--running">Indexed</span></div>
      </div>
    `,
  },
  devtools: {
    eyebrow: { en: 'LOGS, DUMPS & MAILPIT', id: 'LOG, DUMPS & MAILPIT' },
    title: { en: 'Debug requests, dumps, emails, and cron jobs in one glance.', id: 'Debug request, dumps, email, dan cron dalam satu tampilan.' },
    desc: {
      en: 'Stop juggling five terminal tabs. Inspect live supervisor logs, structured PHP/Laravel Var Dumps, captured Mailpit emails, and scheduled cron jobs right inside Asterisk.',
      id: 'Berhenti berpindah-pindah lima tab terminal. Pantau live log supervisor, Var Dumps terstruktur, email lokal Mailpit, dan jadwal cron langsung dari dalam Asterisk.',
    },
    bullets: {
      en: [
        'Unified focusable log viewer for services, sites, and background workers',
        'Dedicated Dumps & Mailpit panels with instant search and filtering',
        'Integrated Xterm terminal with project-scoped PATH synchronization',
      ],
      id: [
        'Penampil log terpadu untuk layanan, situs, dan background worker',
        'Panel khusus Dumps & Mailpit dengan pencarian dan filter instan',
        'Terminal Xterm terintegrasi dengan sinkronisasi PATH per proyek',
      ],
    },
    mock: `
      <div class="feature-mock">
        <div class="mock-row"><strong>Mailpit Inbox</strong><span class="state-chip state-chip--running">3 unread · :1025</span></div>
        <div class="mock-row"><strong>Var Dumps Inspector</strong><span class="mono">OrderController.php:84</span></div>
        <div class="mock-row"><strong>Cron Scheduler</strong><span class="mono">*/5 * * * * · Next 02:14</span></div>
        <div class="mock-row"><strong>Resource Monitor</strong><span class="mono">CPU 1.8% · RAM 184 MB</span></div>
      </div>
    `,
  },
  ai: {
    eyebrow: { en: 'AI AGENTS & MCP BRIDGE', id: 'AGEN AI & JEMBATAN MCP' },
    title: { en: 'Give your AI coding assistants safe access to your local stack.', id: 'Beri asisten AI akses aman ke stack lokal Anda.' },
    desc: {
      en: 'Asterisk includes a built-in MCP Bridge (Agents → Connections) so AI editors can inspect logs, check running services, or run approved tasks — strictly scoped per project with explicit approval.',
      id: 'Asterisk dilengkapi MCP Bridge bawaan (Agents → Connections) agar editor AI dapat memeriksa log, status layanan, atau menjalankan tugas yang disetujui — dibatasi ketat per proyek.',
    },
    bullets: {
      en: [
        'Pair MCP clients with project-scoped permissions & human approval gates',
        'Run local LLMs with Ollama alongside Codex and OpenCode CLI tools',
        'Zero external cloud sync — all keys and context stay on your machine',
      ],
      id: [
        'Pasangkan klien MCP dengan izin per proyek & konfirmasi persetujuan eksplisit',
        'Jalankan LLM lokal dengan Ollama bersama alat CLI Codex dan OpenCode',
        'Tanpa sinkronisasi cloud eksternal — seluruh kunci dan konteks tetap di mesin Anda',
      ],
    },
    mock: `
      <div class="feature-mock">
        <div class="mock-row"><strong>MCP Bridge Server</strong><span class="state-chip state-chip--running">Connected</span></div>
        <div class="mock-row"><span class="muted">Scoped Project</span><span class="mono">commerce.test</span></div>
        <div class="mock-row"><span class="muted">Local LLM Runtime</span><span class="mono">Ollama · :11434</span></div>
        <div class="mock-row"><span class="muted">Approval Policy</span><span class="mono accent-text">Confirm writes</span></div>
      </div>
    `,
  },
  extensions: {
    eyebrow: { en: 'EXTENSION PLATFORM v2', id: 'PLATFORM EKSTENSI v2' },
    title: { en: 'Extend Asterisk with TypeScript plugins — no login needed.', id: 'Perluas Asterisk dengan plugin TypeScript — tanpa login.' },
    desc: {
      en: 'Sync official plugins directly from GitHub inside Tools → Extensions, or craft your own workspace modules with the Extension Platform v2 TypeScript SDK.',
      id: 'Sinkronkan plugin resmi langsung dari GitHub di Tools → Extensions, atau bangun modul workspace Anda sendiri menggunakan SDK TypeScript Extension Platform v2.',
    },
    bullets: {
      en: [
        'Project Guard, Data Masking & Database Seeder Studio out of the box',
        'Local Payment Sandbox & GitHub Integration plugins',
        'One-click GitHub release sync without signing into any store account',
      ],
      id: [
        'Project Guard, Data Masking & Database Seeder Studio siap pakai',
        'Plugin Payment Sandbox lokal & Integrasi GitHub',
        'Sinkronisasi rilis GitHub satu klik tanpa perlu akun toko aplikasi',
      ],
    },
    mock: `
      <div class="feature-mock">
        <div class="mock-row"><strong>Project Guard</strong><span class="state-chip state-chip--running">Installed</span></div>
        <div class="mock-row"><strong>Database Seeder Studio</strong><span class="state-chip state-chip--running">Installed</span></div>
        <div class="mock-row"><strong>Data Masking</strong><span class="mono">PII Safe</span></div>
        <div class="mock-row"><strong>Payment Sandbox</strong><span class="mono">Webhooks Local</span></div>
      </div>
    `,
  },
  deploy: {
    eyebrow: { en: 'SERVERS, TUNNELS & SNAPSHOTS', id: 'SERVER, TUNNEL & SNAPSHOT' },
    title: { en: 'Share local previews or deploy over SSH without leaving the app.', id: 'Bagikan pratinjau lokal atau deploy via SSH tanpa keluar aplikasi.' },
    desc: {
      en: 'Expose any local .test site over HTTPS via Cloudflare Tunnels, manage SSH/SFTP deployment targets, and take portable snapshots of your entire environment.',
      id: 'Bagikan situs .test lokal melalui HTTPS dengan Cloudflare Tunnel, kelola target deployment SSH/SFTP, dan buat snapshot portabel untuk seluruh lingkungan Anda.',
    },
    bullets: {
      en: [
        'Instant Cloudflare Tunnel sharing for client demos and webhook testing',
        'Built-in portable OpenSSH, SFTP, and rclone server deployment tools',
        'Environment Doctor, port conflict resolver, and offline runtime libraries',
      ],
      id: [
        'Berbagi pratinjau instan lewat Cloudflare Tunnel untuk demo klien & uji webhook',
        'Alat deployment OpenSSH portabel, SFTP, dan rclone bawaan',
        'Environment Doctor, deteksi konflik port, dan pustaka runtime offline',
      ],
    },
    mock: `
      <div class="feature-mock">
        <div class="mock-row"><strong>Cloudflare Tunnel</strong><span class="mono accent-text">*.trycloudflare.com</span></div>
        <div class="mock-row"><strong>SSH Deployment</strong><span class="mono">prod-eu-1 · OpenSSH</span></div>
        <div class="mock-row"><strong>Environment Doctor</strong><span class="state-chip state-chip--running">0 Conflicts</span></div>
        <div class="mock-row"><strong>Offline Archive</strong><span class="mono">Portable .tar.gz</span></div>
      </div>
    `,
  },
};

function moveTabIndicator(activeBtn) {
  const indicator = document.getElementById('feature-tab-indicator');
  if (!indicator || !activeBtn) return;
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

function renderFeatureTab(tabKey, animate = true) {
  currentFeatureTab = tabKey;
  const stage = document.getElementById('feature-stage');
  const data = FEATURE_TABS[tabKey] || FEATURE_TABS.sites;
  if (!stage) return;

  const draw = () => {
    stage.innerHTML = `
      <div>
        <span class="eyebrow">${data.eyebrow[currentLang]}</span>
        <h3 style="margin:0 0 12px;font-size:clamp(1.35rem,2.2vw,1.8rem);font-weight:800;letter-spacing:-0.025em;line-height:1.18">${data.title[currentLang]}</h3>
        <p style="margin:0;color:var(--muted);font-size:0.96rem;line-height:1.65">${data.desc[currentLang]}</p>
        <ul class="feature-bullets">
          ${data.bullets[currentLang].map((b) => `
            <li>
              <span class="bullet-check" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span>${b}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      ${data.mock}
    `;
  };

  if (!animate) {
    draw();
    return;
  }

  stage.classList.add('is-swapping');
  setTimeout(() => {
    draw();
    stage.classList.remove('is-swapping');
  }, 115);
}

/* ==================== 5. 56+ ECOSYSTEM WALL ==================== */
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

async function renderEcosystemGrid(cat = 'all') {
  currentEcoCat = cat;
  const grid = document.getElementById('eco-grid');
  if (!grid) return;

  const list = cat === 'all' ? ECOSYSTEM_ITEMS : ECOSYSTEM_ITEMS.filter((i) => i.cat === cat);
  const icons = await Promise.all(list.map((item) => getIconSvg(item.icon)));

  grid.innerHTML = list
    .map(
      (item, idx) => `
      <div class="eco-tile" style="--tile-tone:${item.tone}">
        <span class="eco-icon">${icons[idx]}</span>
        <div>
          <span class="eco-name">${item.name}</span>
          <span class="eco-cat mono">${item.cat}</span>
        </div>
      </div>
    `,
    )
    .join('');
}

/* ==================== 7. GLOBAL ⌘K COMMAND PALETTE ==================== */
let cmdIndex = 0;

function getCommands() {
  const isId = currentLang === 'id';
  return [
    { label: isId ? 'Unduh Asterisk Desktop v0.3.25' : 'Download Asterisk Desktop v0.3.25', hint: 'GitHub Release', run: () => window.open(RELEASE_URL, '_blank', 'noopener') },
    { label: isId ? 'Ganti Tema (Amber Dark / Light)' : 'Toggle Theme (Amber Dark / Light)', hint: currentTheme, run: () => applyTheme(currentTheme === 'amber-dark' ? 'amber-light' : 'amber-dark', true) },
    { label: isId ? 'Ganti Bahasa ke English (EN)' : 'Switch Language to Bahasa Indonesia (ID)', hint: currentLang.toUpperCase(), run: () => applyLanguage(currentLang === 'en' ? 'id' : 'en', true) },
    { label: isId ? 'Lompat ke Mesin Supervisor Go' : 'Jump to Go Supervisor Engine', hint: '#performance', run: () => document.getElementById('performance')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: isId ? 'Lompat ke Peta Proyek Interaktif' : 'Jump to Interactive Project Map', hint: '#project-map', run: () => document.getElementById('project-map')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: isId ? 'Lompat ke 15 Modul Fitur' : 'Jump to 15 Workspace Features', hint: '#features', run: () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: isId ? 'Lompat ke Ekosistem 56+ Runtime' : 'Jump to 56+ Runtimes Ecosystem', hint: '#ecosystem', run: () => document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: isId ? 'Lompat ke Theme Studio' : 'Jump to Theme Studio', hint: '#themes', run: () => document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: isId ? 'Buka Lisensi Open-Source & Runtime' : 'Open Open-Source & Runtime Licenses', hint: 'Attribution', run: () => openLicensesModal() },
    { label: 'GitHub Repository (rullyarifiandi/asterisk-desktop)', hint: 'External', run: () => window.open(REPO_URL, '_blank', 'noopener') },
  ];
}

function openCmdPalette() {
  const backdrop = document.getElementById('cmd-backdrop');
  const input = document.getElementById('cmd-input');
  if (!backdrop || !input) return;
  backdrop.hidden = false;
  input.value = '';
  cmdIndex = 0;
  renderCmdList('');
  setTimeout(() => input.focus(), 20);
}

function closeCmdPalette() {
  const backdrop = document.getElementById('cmd-backdrop');
  if (backdrop) backdrop.hidden = true;
}

function openLicensesModal() {
  const modal = document.getElementById('license-backdrop');
  if (modal) modal.hidden = false;
}

function closeLicensesModal() {
  const modal = document.getElementById('license-backdrop');
  if (modal) modal.hidden = true;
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
      filtered[idx]?.run();
      closeCmdPalette();
    });
  });

  listEl._filtered = filtered;
}

/* ==================== SPRING-DAMPED GLASS SPOTLIGHT & SCROLL REVEAL ==================== */
function initSpotlightCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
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
    { rootMargin: '0px 0px -64px 0px', threshold: 0.08 },
  );
  blocks.forEach((b) => io.observe(b));
}

/* ==================== WIRE ALL EVENTS ON BOOT ==================== */
document.addEventListener('DOMContentLoaded', () => {
  detectedOs = detectUserOS();
  applyLanguage(currentLang, false);
  applyTheme(currentTheme, false);
  hydrateStaticIcons();
  renderAppPane('dashboard', false);
  renderNodeInspector('site');
  renderFeatureTab('sites', false);
  renderEcosystemGrid('all');
  initSpotlightCards();
  initScrollReveals();

  // Position sliding feature tab indicator cleanly after fonts load
  const syncIndicator = () => {
    const activeTab = document.querySelector('.feature-tab.is-active');
    if (activeTab) moveTabIndicator(activeTab);
  };
  requestAnimationFrame(syncIndicator);
  window.addEventListener('resize', syncIndicator);
  if (document.fonts?.ready) document.fonts.ready.then(syncIndicator);

  // Language switcher
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang, true));
  });

  // Theme switcher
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

  // Interactive Hero App Frame navigation + Start/Stop toggles
  document.querySelectorAll('[data-app-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-app-view]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderAppPane(btn.dataset.appView, true);
    });
  });

  document.getElementById('app-pane')?.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle-svc]');
    if (!toggleBtn) return;
    const svc = servicesState.find((s) => s.id === toggleBtn.dataset.toggleSvc);
    if (!svc) return;
    svc.running = !svc.running;
    renderAppPane(currentAppView, false);
  });

  // Interactive Project Map nodes
  document.querySelectorAll('[data-node]').forEach((nodeBtn) => {
    nodeBtn.addEventListener('click', () => {
      document.querySelectorAll('[data-node]').forEach((n) => n.classList.remove('is-selected'));
      nodeBtn.classList.add('is-selected');
      renderNodeInspector(nodeBtn.dataset.node);
    });
  });

  // Deep Feature Tabs
  document.querySelectorAll('[data-feature-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      document.querySelectorAll('[data-feature-tab]').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tabBtn.classList.add('is-active');
      tabBtn.setAttribute('aria-selected', 'true');
      moveTabIndicator(tabBtn);
      renderFeatureTab(tabBtn.dataset.featureTab, true);
    });
  });

  // Ecosystem filter pills
  document.querySelectorAll('[data-eco-cat]').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-eco-cat]').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      renderEcosystemGrid(pill.dataset.ecoCat);
    });
  });

  // Theme Studio live preset previewer
  document.querySelectorAll('[data-preview-theme]').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      document.querySelectorAll('[data-preview-theme]').forEach((s) => s.classList.remove('is-active'));
      swatch.classList.add('is-active');
      const preview = document.getElementById('studio-preview');
      if (preview) preview.setAttribute('data-studio', swatch.dataset.previewTheme);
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
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const licBackdrop = document.getElementById('license-backdrop');
    if (licBackdrop && !licBackdrop.hidden && e.key === 'Escape') {
      e.preventDefault();
      closeLicensesModal();
      return;
    }

    const backdrop = document.getElementById('cmd-backdrop');
      if (backdrop?.hidden) openCmdPalette();
      else closeCmdPalette();
      return;
    }

    const licBackdrop = document.getElementById('license-backdrop');
    if (licBackdrop && !licBackdrop.hidden && e.key === 'Escape') {
      e.preventDefault();
      closeLicensesModal();
      return;
    }

    const backdrop = document.getElementById('cmd-backdrop');
    if (!backdrop || backdrop.hidden) return;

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
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const listEl = document.getElementById('cmd-list');
      const items = listEl?._filtered || [];
      if (items[cmdIndex]) {
        items[cmdIndex].run();
        closeCmdPalette();
      }
    }
  });
});
