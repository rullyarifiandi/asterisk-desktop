// Interactive showcases for Laravel Visual Architecture, Browser Studio, Agents & MCP, and Platform Control.

export const archState = {
  laravelTab: "canvas",
  focusModel: "User",
  relType: "1:N",
  routeFilter: "all",
  browserTab: "doctor",
  cssFixed: false,
  scenario: "500",
  mcpScope: "developer",
  mcpApproved: false,
  platformTab: "workspaces",
  trayRedis: true,
};

function renderBullets(items) {
  return `<ul class="feature-bullets">
    ${items
      .map(
        (b) => `<li>
      <span class="bullet-check" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </span>
      <span>${b}</span>
    </li>`,
      )
      .join("")}
  </ul>`;
}

export function getLaravelArchView(tabKey, isId) {
  const models = {
    User: {
      links: ["Order", "Payment"],
      meta: "PK id · 3 relations · casts: email_verified_at",
      edges: "User 1:N Order · User 1:N Payment",
    },
    Order: {
      links: ["User", "OrderItem", "Payment"],
      meta: "PK id · FK user_id · casts: total_idr, paid_at",
      edges: "Order N:1 User · Order 1:N OrderItem · Order 1:1 Payment",
    },
    OrderItem: {
      links: ["Order"],
      meta: "PK id · FK order_id · casts: qty, unit_price",
      edges: "OrderItem N:1 Order",
    },
    Payment: {
      links: ["Order", "User"],
      meta: "PK uuid · FK order_id · casts: settled_at, meta:array",
      edges: "Payment 1:1 Order · Payment N:1 User",
    },
  };
  const activeModel = models[archState.focusModel] || models.User;

  const relDiffs = {
    "1:1": {
      src: "public function profile(): HasOne\n{\n    return $this->hasOne(Profile::class);\n}",
      inv: "public function user(): BelongsTo\n{\n    return $this->belongsTo(User::class);\n}",
    },
    "1:N": {
      src: "public function orders(): HasMany\n{\n    return $this->hasMany(Order::class);\n}",
      inv: "public function user(): BelongsTo\n{\n    return $this->belongsTo(User::class);\n}",
    },
    "N:1": {
      src: "public function buyer(): BelongsTo\n{\n    return $this->belongsTo(User::class, 'buyer_id');\n}",
      inv: "public function purchases(): HasMany\n{\n    return $this->hasMany(Order::class, 'buyer_id');\n}",
    },
    "N:N": {
      src: "public function teams(): BelongsToMany\n{\n    return $this->belongsToMany(Team::class, 'team_user');\n}",
      inv: "public function users(): BelongsToMany\n{\n    return $this->belongsToMany(User::class, 'team_user');\n}",
    },
  };
  const diff = relDiffs[archState.relType] || relDiffs["1:N"];

  const routes = [
    { method: "POST", uri: "/api/orders", mw: "auth:sanctum", handler: "OrderController@store", cov: "100% Tested" },
    { method: "GET", uri: "/api/orders/{id}", mw: "auth:sanctum", handler: "OrderController@show", cov: "OpenAPI ✓" },
    { method: "POST", uri: "/webhooks/payment", mw: "throttle:api", handler: "PaymentWebhook@handle", cov: "Draft Ready" },
    { method: "GET", uri: "/dashboard", mw: "verified", handler: "DashboardController@index", cov: "Inertia v3" },
  ];

  const views = {
    canvas: {
      eyebrow: isId ? "KANVAS MODEL ELOQUENT · AST PHP" : "ELOQUENT MODEL CANVAS · PHP AST",
      title: isId
        ? "Visualisasikan ratusan model Eloquent tanpa menjalankan bootstrap proyek."
        : "Map hundreds of Eloquent models via PHP AST — no bootstrap needed.",
      desc: isId
        ? "Asterisk memindai app/Models secara statis hingga 600 model lalu menampilkannya di kanvas React Flow interaktif. Beralih antara mode Fokus untuk satu model atau mode Semua, periksa $fillable, primary key, dan tambahkan cast dengan pratinjau PHP."
        : "Asterisk statically parses up to 600 models in app/Models onto an interactive React Flow canvas. Switch between Focus and All modes, inspect $fillable attributes and keys, or insert typed casts with live PHP diff review.",
      bullets: isId
        ? [
            "Mode Fokus & Semua dengan peta kecil otomatis mulai dari 8 model",
            "Inspektor $fillable, primary key, cast & klik nama metode untuk membuka sumber",
            "Pemindaian AST aman tanpa mengeksekusi kode proyek",
          ]
        : [
            "Focus & All canvas modes with automatic minimap for 8+ models",
            "Inspect $fillable, keys, casts & click any relation method to jump to source",
            "Safe static PHP AST scanning without bootstrapping application code",
          ],
      mock: `<div class="feature-mock">
        <div class="mock-row">
          <strong class="mono">app/Models · 4 focused</strong>
          <button type="button" class="detail-link" data-screenshot="model-map.png">${isId ? "Lihat kanvas asli ↗" : "Real canvas ↗"}</button>
        </div>
        <div class="arch-canvas-grid">
          ${Object.keys(models)
            .map((name) => {
              const isFocus = archState.focusModel === name;
              const isLinked = activeModel.links.includes(name);
              return `<button type="button" class="arch-node ${isFocus ? "is-focus" : isLinked ? "is-linked" : ""}" data-eloquent-model="${name}" aria-pressed="${isFocus}">
                <div class="arch-node-head"><span>${name}</span><span class="mono accent-text" style="font-size:0.68rem">${isFocus ? "FOCUS" : isLinked ? "LINKED" : "MODEL"}</span></div>
                <span class="arch-node-meta">${models[name].meta}</span>
              </button>`;
            })
            .join("")}
        </div>
        <div class="mock-row mono" style="font-size:0.74rem">
          <span class="accent-text">${activeModel.edges}</span>
          <span class="muted">AST Verified</span>
        </div>
      </div>`,
    },
    relations: {
      eyebrow: isId ? "EDITOR RELASI VISUAL & PRATINJAU DIFF PHP" : "VISUAL RELATIONSHIP EDITOR & PHP DIFF",
      title: isId
        ? "Tarik garis antar model, tinjau kode PHP di kedua berkas, lalu terapkan."
        : "Draw a link between models, preview both PHP files, and apply atomically.",
      desc: isId
        ? "Hubungkan dua kartu model, pilih kardinalitas 1:1, 1:N, N:1, atau N:N, sesuaikan nama metode, lalu periksa pratinjau PHP lengkap sebelum menulis. Dilengkapi penulisan atomik dua berkas, jurnal pemulihan, penghapusan relasi aman, dan Undo satu klik."
        : "Connect two model cards, choose 1:1, 1:N, N:1, or N:N cardinality, customize method names, and review exact PHP insertions before saving. Includes atomic two-file writes, crash recovery journal, safe relation deletion, and one-click Undo.",
      bullets: isId
        ? [
            "Pratinjau diff kedua berkas model dengan validasi konflik trait & kelas induk",
            "Tambahkan cast (boolean, decimal:2, immutable_datetime, collection, dll.) tanpa merusak definisi lama",
            "Penulisan atomik dengan token pratinjau 5 menit dan Undo satu klik selama sesi",
          ]
        : [
            "Two-file PHP diff preview with parent class & trait collision checks",
            "Add typed casts (boolean, decimal:2, immutable_datetime, collection) cleanly",
            "Atomic file replacement with 5-minute preview tokens and instant session Undo",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <div class="card-pills" role="group" aria-label="Relationship cardinality">
            ${["1:1", "1:N", "N:1", "N:N"]
              .map(
                (r) =>
                  `<button type="button" class="tunnel-pill ${archState.relType === r ? "is-active" : ""}" data-rel-type="${r}" aria-pressed="${archState.relType === r}">${r}</button>`,
              )
              .join("")}
          </div>
          <button type="button" class="detail-link" data-screenshot="model-edit.png">${isId ? "Tampilan editor ↗" : "Editor screen ↗"}</button>
        </div>
        <pre class="code-diff"><span class="log-dim">// + app/Models/User.php (${archState.relType})</span>
<span class="diff-add">+ ${diff.src.replaceAll("\n", "\n+ ")}</span>

<span class="log-dim">// + Inverse model preview</span>
<span class="diff-add">+ ${diff.inv.replaceAll("\n", "\n+ ")}</span></pre>
        <div class="mock-row mono" style="font-size:0.74rem">
          <span class="hash-pill">✓ Atomic write · Undo ready</span>
          <span class="muted">PHP Lint Passed</span>
        </div>
      </div>`,
    },
    routes: {
      eyebrow: isId ? "DIAGRAM RUTE LARAVEL & CAKUPAN API" : "LARAVEL ROUTE FLOW & API COVERAGE",
      title: isId
        ? "Lacak setiap rute dari metode HTTP & middleware ke controller dan tes."
        : "Trace every route from HTTP verb & middleware through controller & test coverage.",
      desc: isId
        ? "Saring seluruh rute Laravel menurut middleware untuk melihat rantai eksekusi dengan jernih. Periksa endpoint mana yang sudah tercakup di OpenAPI dan koleksi API, lalu buat draf tes Pest atau PHPUnit langsung dari respons nyata."
        : "Filter Laravel routes by middleware to visualize the full request pipeline at a glance. Spot endpoints missing OpenAPI specs or API collection tests, and scaffold Pest or PHPUnit feature tests straight from live payloads.",
      bullets: isId
        ? [
            "Filter middleware instan untuk membedah grup rute API, Sanctum & web",
            "Cakupan API menggabungkan rute, OpenAPI, FormRequest, dan trafik 24 jam terakhir",
            "Generator tes Pest & PHPUnit terverifikasi sintaks sebelum ditulis ke tests/Feature",
          ]
        : [
            "Instant middleware filtering across API, Sanctum, throttle & web route groups",
            "API Coverage unifies routes, OpenAPI, FormRequests, and 24-hour live traffic",
            "Syntax-verified Pest & PHPUnit test generator with explicit file-write approval",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <div class="card-pills" role="group" aria-label="Middleware filter">
            ${["all", "auth:sanctum", "throttle:api", "verified"]
              .map(
                (mw) =>
                  `<button type="button" class="tunnel-pill ${archState.routeFilter === mw ? "is-active" : ""}" data-route-mw="${mw}" aria-pressed="${archState.routeFilter === mw}">${mw === "all" ? (isId ? "Semua" : "All") : mw}</button>`,
              )
              .join("")}
          </div>
          <button type="button" class="detail-link" data-screenshot="routes.png">${isId ? "Diagram rute ↗" : "Route map ↗"}</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px">
          ${routes
            .map((r) => {
              const dim = archState.routeFilter !== "all" && r.mw !== archState.routeFilter;
              return `<div class="route-flow-row ${dim ? "is-dim" : ""}">
                <span class="method-pill ${r.method === "POST" ? "method-post" : "method-get"}">${r.method}</span>
                <div class="mono" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                  <strong>${r.uri}</strong> <span class="muted">→ ${r.mw} → ${r.handler}</span>
                </div>
                <span class="state-chip state-chip--running" style="font-size:0.68rem">${r.cov}</span>
              </div>`;
            })
            .join("")}
        </div>
      </div>`,
    },
  };

  return views[tabKey] || views.canvas;
}

export function getBrowserStudioView(tabKey, isId) {
  const scenarioCopy = {
    "500": {
      badge: "HTTP 500 · Isolated Mock",
      body: isId
        ? "Simulasi galat server 500 pada POST /checkout — 0 operasi tulis masuk ke database lokal."
        : "Simulated HTTP 500 on POST /checkout — zero write operations reach your local database.",
    },
    loading: {
      badge: "Loading · Skeleton State",
      body: isId
        ? "Tahan respons API agar skeleton loader & layout shift bisa diperiksa dengan tenang."
        : "Hold API responses indefinitely to verify skeleton loaders and zero layout shift.",
    },
    empty: {
      badge: "Empty · 0 Records",
      body: isId
        ? "Uji tampilan empty state untuk daftar kosong tanpa menghapus data pengembangan."
        : "Inspect empty states cleanly without wiping or mutating your local database.",
    },
    slow: {
      badge: "Slow 3G · 4 Mbps / 70ms",
      body: isId
        ? "Ukur LCP, CLS, dan ketahanan tombol saat jaringan lambat dan CPU diperlambat."
        : "Measure LCP, CLS, and double-submit protection under throttled networks.",
    },
    offline: {
      badge: "Offline · Disconnected",
      body: isId
        ? "Verifikasi pesan fallback offline & antrean pemulihan antarmuka."
        : "Verify offline fallback messaging and graceful UI recovery states.",
    },
    rtl: {
      badge: "RTL · High Contrast · 1.25×",
      body: isId
        ? "Uji arah baca kanan-ke-kiri, kontras tinggi, dan skala teks besar dalam satu klik."
        : "Audit right-to-left mirroring, high contrast, and enlarged text scaling in one click.",
    },
  };
  const sc = scenarioCopy[archState.scenario] || scenarioCopy["500"];

  const views = {
    doctor: {
      eyebrow: isId ? "BROWSER TOOLBAR & LAYOUT DOCTOR" : "BROWSER TOOLBAR & LAYOUT DOCTOR",
      title: isId
        ? "Temukan overflow di 34 lebar layar & uji perbaikan CSS sebelum disimpan."
        : "Catch overflow across 34 widths & preview CSS fixes in isolation.",
      desc: isId
        ? "Aktifkan Browser Toolbar opsional tanpa menyentuh kode proyek. Layout Doctor memindai puluhan breakpoint dalam kombinasi EN/ID dan Light/Dark, lalu memuat usulan perbaikan CSS di browser terisolasi berdampingan sebelum Anda menyetujuinya."
        : "Enable the optional Browser Toolbar without editing a line of project code. Layout Doctor scans breakpoints across EN/ID and Light/Dark combinations, then renders proposed CSS fixes side-by-side in an isolated browser before applying.",
      bullets: isId
        ? [
            "Audit otomatis overflow horizontal, elemen terpotong, gambar rusak & kontrol tanpa label (axe)",
            "Pratinjau Sebelum/Sesudah sinkron scroll untuk memverifikasi perbaikan CSS secara aman",
            "Smart Live Reload menyegarkan CSS, gambar, font & video tanpa kehilangan posisi scroll",
          ]
        : [
            "Automated checks for horizontal overflow, clipped nodes, broken images & axe accessibility",
            "Scroll-synced Before/After isolated CSS fix preview with explicit Apply / Discard",
            "Smart Live Reload hot-swaps CSS, images, fonts & video while preserving scroll position",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <strong class="mono" style="font-size:0.78rem">Layout Doctor · 390 × 844</strong>
          <button type="button" class="detail-link" data-screenshot="layout-doctor-preview.webp">${isId ? "Tampilan asli ↗" : "Real diff ↗"}</button>
        </div>
        <div class="doctor-viewport">
          <div class="doctor-chrome mono">
            <span>.checkout-cta-row</span>
            <span class="${archState.cssFixed ? "hash-pill" : "method-pill method-post"}">
              ${archState.cssFixed ? "0 px overflow ✓" : "+134 px overflow"}
            </span>
          </div>
          <div class="doctor-frame">
            <div class="doctor-box ${archState.cssFixed ? "is-fixed" : ""}">
              <span class="mono" style="font-size:0.75rem">${archState.cssFixed ? "flex-wrap: wrap; min-width: 0;" : "white-space: nowrap; width: 480px;"}</span>
              <strong style="font-size:0.76rem">${archState.cssFixed ? "Clean" : "Clipped →"}</strong>
            </div>
          </div>
        </div>
        <div class="sftp-toolbar">
          <button type="button" class="sftp-action-btn sftp-action-btn--primary" data-toggle-css-fix aria-pressed="${archState.cssFixed}">
            ${archState.cssFixed ? (isId ? "Ulangi Overflow" : "Reset Overflow") : isId ? "Pratinjau Perbaikan CSS" : "Preview CSS Fix"}
          </button>
          <button type="button" class="detail-link" data-screenshot="browser.webp">Browser Toolbar ↗</button>
        </div>
      </div>`,
    },
    scenarios: {
      eyebrow: isId ? "SKENARIO EDGE-CASE & RECORD/REPLAY" : "EDGE-CASE SCENARIOS & RECORD/REPLAY",
      title: isId
        ? "Uji galat 500, koneksi lambat, RTL & putar ulang 50 aksi browser."
        : "Simulate 500s, slow links, RTL & replay 50 recorded browser actions.",
      desc: isId
        ? "Jalankan sesi Chromium terisolasi tanpa menyentuh cookie utama untuk menguji Loading, Empty, 401/403/404/422/500, Slow, Offline, hingga dataset besar. Rekam urutan klik di toolbar lalu putar ulang kapan saja dengan satu tombol."
        : "Spin up an isolated Chromium context with zero writes to real backends to test Loading, Empty, 401/403/404/422/500, Slow, Offline, and large datasets. Record click flows right from the toolbar and replay up to 50 steps.",
      bullets: isId
        ? [
            "Skenario isolasi penuh memblokir request eksternal agar pengujian selalu deterministik",
            "Simpan hingga 40 skenario dan 50 aksi rekaman per proyek (nilai input sensitif tidak disimpan)",
            "Uji peran Admin, User & Guest sekaligus memakai aturan Mock API aktif",
          ]
        : [
            "Isolated contexts block external traffic for deterministic edge-case verification",
            "Save up to 40 scenarios & 50 recorded actions per project without storing sensitive inputs",
            "Test Admin, User & Guest roles seamlessly with active Mock API rules",
          ],
      mock: `<div class="feature-mock">
        <div class="scenario-grid" role="group" aria-label="Browser edge-case scenarios">
          ${[
            ["500", "HTTP 500"],
            ["loading", "Loading"],
            ["empty", "Empty"],
            ["slow", "Slow 3G"],
            ["offline", "Offline"],
            ["rtl", "RTL + A11y"],
          ]
            .map(
              ([k, label]) =>
                `<button type="button" class="scenario-chip ${archState.scenario === k ? "is-active" : ""}" data-browser-scenario="${k}" aria-pressed="${archState.scenario === k}">${label}</button>`,
            )
            .join("")}
        </div>
        <div class="mock-row">
          <strong class="mono accent-text">${sc.badge}</strong>
          <span class="state-chip state-chip--running">Isolated Context</span>
        </div>
        <p style="margin:0;font-size:0.84rem;color:var(--muted);line-height:1.55">${sc.body}</p>
        <div class="mock-row mono" style="font-size:0.74rem">
          <span>Record &amp; Replay · 12 / 50 actions</span>
          <span class="accent-text">0 backend writes</span>
        </div>
      </div>`,
    },
    review: {
      eyebrow: isId ? "BANDINGKAN BRANCH, HOSTING & PRATINJAU QR LAN" : "BRANCH DIFF, HOSTING SIMULATOR & LAN QR",
      title: isId
        ? "Bandingkan branch visual, uji rewrite produksi & buka di ponsel via QR."
        : "Compare visual branches, simulate hosting rules & scan LAN QR on phones.",
      desc: isId
        ? "Tetapkan baseline visual sebelum berpindah branch Git untuk melihat selisih piksel, CLS, endpoint, dan kolom database. Uji clean URL, aturan redirect/SPA, lalu bagikan pratinjau langsung ke ponsel di Wi-Fi lokal lewat QR sementara 10 menit."
        : "Set a visual baseline before switching Git branches to compare screenshots, CLS, routes, and schema diffs. Validate clean URLs, SPA fallbacks, and 404s in Hosting Simulator, or open a 10-minute LAN QR preview on real phones.",
      bullets: isId
        ? [
            "Branch Comparison membandingkan gambar, waktu muat, layout shift, rute & skema",
            "Hosting Simulator menguji clean URL, subfolder, aturan redirect & 404 sebelum deploy",
            "Mobile Device Preview via kode QR lokal 10 menit (maks. 400 berkas / 50 MB) tanpa internet",
          ]
        : [
            "Branch Comparison diffs screenshots, load times, CLS, endpoints & schema columns",
            "Hosting Simulator checks clean URLs, rewrites, subfolder paths & SPA 404s locally",
            "10-minute LAN QR Mobile Preview lets you test on real phones over local Wi-Fi",
          ],
      mock: `<div class="feature-mock">
        <div class="mock-row"><strong>Branch Comparison · feat/checkout</strong><span class="state-chip state-chip--running">CLS -0.04</span></div>
        <div class="mock-row"><strong>Hosting Simulator</strong><span class="mono">Clean URL · SPA · 404 OK</span></div>
        <div class="mock-row"><strong>LAN QR Mobile Preview</strong><span class="mono accent-text">http://192.168.1.24:4189/r/9a2f · 10m</span></div>
        <div class="mock-row"><strong>Agent Web Report (MCP)</strong><span class="mono muted">Sanitized · 10m revocable token</span></div>
      </div>`,
    },
  };

  return views[tabKey] || views.doctor;
}

export function getAgentsMcpMarkup(isId) {
  const scopes = {
    readonly: {
      count: "34 / 95 tools",
      desc: isId
        ? "Hanya baca status layanan, log proyek, skema, dan diagnosis Doctor — nol aksi tulis."
        : "Read-only inspection of services, logs, schemas, and Doctor diagnostics — zero mutations.",
      badge: "SAFE READ",
    },
    developer: {
      count: "72 / 95 tools",
      desc: isId
        ? "Kontrol rutin layanan, pengujian, pembuatan proyek terkelola, dan draf cron dengan pratinjau."
        : "Routine service control, test runs, managed scaffolding, and draft cron planning with previews.",
      badge: "PROJECT SCOPED",
    },
    custom: {
      count: "18 / 95 tools",
      desc: isId
        ? "Pilih izin per operasi secara granular untuk setiap klien MCP dan proyek tertentu."
        : "Grant granular per-operation permissions tailored to a specific MCP client and project.",
      badge: "GRANULAR",
    },
    full: {
      count: "95 / 95 tools",
      desc: isId
        ? "Akses katalog penuh lintas 16 kelompok — tindakan berisiko tetap meminta konfirmasi manusia."
        : "Full 16-group catalog access — destructive or stateful changes still enforce human approval.",
      badge: "GUARDED FULL",
    },
  };
  const sc = scopes[archState.mcpScope] || scopes.developer;

  return `
    <div>
      <span class="eyebrow">${isId ? "KATALOG 95 TOOL · IZIN PER PROYEK" : "95-TOOL CATALOG · PER-PROJECT SCOPING"}</span>
      <h3 style="margin:0 0 12px;font-size:clamp(1.3rem,2.1vw,1.72rem);font-weight:800;letter-spacing:-0.025em;line-height:1.18">
        ${isId ? "Hubungkan agen AI ke stack lokal Anda dengan pagar kendali manusia." : "Connect AI coding agents to your local stack with human-in-the-loop guardrails."}
      </h3>
      <p style="margin:0;color:var(--muted);font-size:0.95rem;line-height:1.65">
        ${
          isId
            ? "Pasangkan Claude Code, Codex CLI, Cursor, Antigravity, atau ChatGPT melalui bridge MCP lokal (asterisk-dev mcp & mcp-http). Setiap klien mendapat kunci unik, batas proyek, pratinjau 5 menit, dan persetujuan yang kedaluwarsa otomatis dalam 2 menit."
            : "Pair Claude Code, Codex CLI, Cursor, Antigravity, or ChatGPT through Asterisk's local MCP bridge (asterisk-dev mcp & loopback mcp-http). Every client gets an isolated key, project boundary, 5-minute preview tokens, and 2-minute expiring approvals."
        }
      </p>
      ${renderBullets(
        isId
          ? [
              "95 tool dalam 16 kelompok + 8 resource umum, 6 template proyek & 7 prompt",
              "Pause Access global, Rotate Key & Revoke instan dengan riwayat 500 aktivitas (14 hari)",
              "Alur dua tahap plan_* → apply_* memastikan agen tidak pernah menulis data tanpa persetujuan",
            ]
          : [
              "95 tools across 16 groups + 8 shared resources, 6 project templates & 7 prompts",
              "Instant global Pause Access, Rotate Key & Revoke with a 500-entry (14-day) audit timeline",
              "Two-step plan_* → apply_* workflow guarantees zero unreviewed mutations",
            ],
      )}
    </div>
    <div class="feature-mock">
      <div class="sftp-toolbar">
        <strong class="mono" style="font-size:0.78rem">Agents → Connections · MCP</strong>
        <div style="display:flex;gap:10px">
          <button type="button" class="detail-link" data-screenshot="agents.webp">Overview ↗</button>
          <button type="button" class="detail-link" data-screenshot="agents-approval.webp">${isId ? "Persetujuan ↗" : "Approval ↗"}</button>
        </div>
      </div>
      <div class="scope-grid" role="group" aria-label="MCP permission scopes">
        ${[
          ["readonly", "Read Only"],
          ["developer", "Developer"],
          ["custom", "Custom"],
          ["full", "Full Control"],
        ]
          .map(
            ([k, label]) =>
              `<button type="button" class="scope-pill ${archState.mcpScope === k ? "is-active" : ""}" data-mcp-scope="${k}" aria-pressed="${archState.mcpScope === k}">${label}</button>`,
          )
          .join("")}
      </div>
      <div class="mock-row">
        <div>
          <strong class="mono accent-text">${sc.count}</strong>
          <div class="row-meta">${sc.desc}</div>
        </div>
        <span class="state-chip state-chip--running">${sc.badge}</span>
      </div>
      <div class="mock-row">
        <div>
          <strong>plan_cron · commerce.test</strong>
          <div class="mono row-meta">laravel:schedule (* * * * *) · TTL 01:48</div>
        </div>
        <button type="button" class="sftp-action-btn ${archState.mcpApproved ? "" : "sftp-action-btn--primary"}" data-mcp-approve>
          ${archState.mcpApproved ? (isId ? "✓ Disetujui · Tercatat" : "✓ Approved · Logged") : isId ? "Setujui Tugas" : "Approve Task"}
        </button>
      </div>
      <output class="run-result mono" role="status" aria-live="polite">
        ${
          archState.mcpApproved
            ? isId
              ? "Activity #419 · Codex CLI disetujui untuk commerce.test · mode " + sc.badge
              : "Activity #419 · Codex CLI approved for commerce.test · " + sc.badge
            : isId
              ? "Menunggu tinjauan manusia · 0 aksi otomatis"
              : "Awaiting human review · 0 unapproved writes"
        }
      </output>
    </div>
  `;
}

export function getPlatformView(tabKey, isId) {
  const views = {
    workspaces: {
      eyebrow: isId ? "WORKSPACES, INSTANCES & SMART START" : "WORKSPACES, INSTANCES & SMART START",
      title: isId
        ? "Jalankan banyak proyek & instance database paralel tanpa bentrok port."
        : "Run multi-project Workspaces & isolated database instances side-by-side.",
      desc: isId
        ? "Kelompokkan API, frontend, dan worker ke dalam Workspaces dengan urutan dependensi otomatis (DAG). Buat beberapa instance PostgreSQL, MySQL, MariaDB, Redis, atau MinIO dengan direktori data & port terisolasi, lengkap dengan pemantau anggaran CPU/RAM 7 hari."
        : "Group APIs, frontends, and workers into dependency-ordered Workspaces with Smart Start. Run multiple isolated PostgreSQL, MySQL, MariaDB, Redis, or MinIO instances simultaneously with separate data directories, ports, and 7-day resource budgets.",
      bullets: isId
        ? [
            "Supervisor Go native mengelola proses langsung tanpa overhead VM atau Docker",
            "Deteksi sesi terputus (Interrupted Session) memulihkan proses secara aman setelah restart",
            "CLI pendamping (doctor, workspaces, instances, resources) saat Desktop aktif",
          ]
        : [
            "Native Go supervisor controls local processes directly with zero Docker/VM overhead",
            "Interrupted Session recovery restores running workspace stacks cleanly after crashes",
            "Companion CLI commands (doctor, workspaces, instances, resources) while Desktop is active",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <strong class="mono" style="font-size:0.78rem">Workspace · Commerce Stack</strong>
          <button type="button" class="detail-link" data-screenshot="platform-workspaces.webp">${isId ? "Tampilan asli ↗" : "Real screen ↗"}</button>
        </div>
        <div class="mock-row"><div><strong>01 · api.commerce.test</strong><div class="mono row-meta">Prerequisite · PG17 (:5432) + Redis (:6379)</div></div><span class="state-chip state-chip--running">Ready</span></div>
        <div class="mock-row"><div><strong>02 · shop.commerce.test</strong><div class="mono row-meta">Depends on #01 · Next.js 15 + Bun 1.2</div></div><span class="state-chip state-chip--running">Started</span></div>
        <div class="mock-row"><div><strong>03 · staging-pg-isolated</strong><div class="mono row-meta">Isolated Instance · PG17 (:5439) · 0 conflicts</div></div><span class="mono accent-text">Isolated</span></div>
        <div class="mock-row"><span class="muted">7-day Resource Budget</span><span class="mono">CPU 2.4% · RAM 214 MB</span></div>
      </div>`,
    },
    doctor: {
      eyebrow: isId ? "DOCTOR, ENVIRONMENT LOCK & SNAPSHOT V2" : "DOCTOR, ENVIRONMENT LOCK & SNAPSHOTS V2",
      title: isId
        ? "Diagnosis mendalam, kunci versi asterisk.lock & snapshot AES-256-GCM."
        : "Deep readiness checks, asterisk.lock pinning & AES-256-GCM snapshots.",
      desc: isId
        ? "Doctor memisahkan kesiapan aplikasi dari sekadar status proses — memeriksa DNS, sertifikat HTTPS, port, koneksi SQL, PING cache, hingga worker. Pin versi runtime di asterisk.lock, buat Git Worktree dengan database terpisah, dan simpan Development Snapshot v2 terenkripsi."
        : "Doctor separates true application readiness from raw process liveness — validating DNS, HTTPS certificates, ports, SQL credentials, cache PING, and workers. Pin runtimes in asterisk.lock, spawn Git Worktrees with isolated databases, and export AES-256-GCM Snapshots v2.",
      bullets: isId
        ? [
            "Review Fix & Undo Fix mencegah perubahan konfigurasi yang tidak diinginkan",
            "Local Secrets menyimpan nilai rahasia di penyimpanan aman OS khusus proses Asterisk",
            "Ekspor diagnostik ter-sanitasi tanpa membocorkan .env, jalur lokal, atau kredensial",
          ]
        : [
            "Review Fix & Undo Fix let you apply and revert environment repairs safely",
            "Local Secrets inject OS-keychain values strictly into Asterisk-launched project processes",
            "Sanitized diagnostic JSON export strips secrets, local paths, and raw logs",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <strong class="mono" style="font-size:0.78rem">Doctor · commerce.test</strong>
          <button type="button" class="detail-link" data-screenshot="platform-doctor.webp">${isId ? "Tampilan Doctor ↗" : "Doctor screen ↗"}</button>
        </div>
        <div class="mock-row"><span>HTTPS TLS 1.3 + *.test DNS</span><span class="hash-pill">✓ HTTP 200</span></div>
        <div class="mock-row"><span>PostgreSQL 17 + Redis PING</span><span class="hash-pill">✓ 1.4 ms</span></div>
        <div class="mock-row"><span>asterisk.lock · SHA-256 Runtime Pin</span><span class="mono accent-text">Verified</span></div>
        <div class="mock-row"><span>Snapshot v2 · AES-256-GCM + scrypt</span><span class="mono muted">Ready · Portable</span></div>
      </div>`,
    },
    tray: {
      eyebrow: isId ? "KONTROL MENU BAR & TRAY CEPAT" : "NATIVE MENU BAR & TRAY CONTROLS",
      title: isId
        ? "Kendalikan semua layanan & buka situs lokal tanpa membuka jendela utama."
        : "Start services and open local sites straight from your menu bar.",
      desc: isId
        ? "Panel tray mengikuti tema, aksen, kepadatan, dan bahasa aplikasi utama. Nyalakan atau hentikan seluruh layanan yang memenuhi syarat, pantau port, serta buka situs .test lengkap dengan favicon asli proyek langsung dari bilah menu."
        : "The quick tray mirrors your active theme, accent, density, and language. Start or stop all eligible services, check active ports, and launch .test sites complete with each project's real favicon without opening the main window.",
      bullets: isId
        ? [
            "Tombol Start all & Stop all bersama daftar status layanan langsung",
            "Favicon proyek lokal otomatis terbaca meski server sedang berhenti",
            "Menutup jendela menjaga sesi Servers, tunnel, dan transfer tetap berjalan di tray",
          ]
        : [
            "Start all & Stop all controls alongside per-service status and ports",
            "Reads local project favicons automatically even when a site is stopped",
            "Closing the main window keeps Servers sessions, tunnels, and transfers alive",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <strong class="mono" style="font-size:0.78rem">Menu Bar Tray · Amber Glass</strong>
          <button type="button" class="detail-link" data-screenshot="tray.png">${isId ? "Lihat tray asli ↗" : "Real tray ↗"}</button>
        </div>
        <div class="mock-row">
          <div><strong>Nginx 1.27</strong><div class="mono row-meta">:80 / :443 · Shared web server</div></div>
          <span class="state-chip state-chip--running">Running</span>
        </div>
        <div class="mock-row">
          <div><strong>Redis 7.4</strong><div class="mono row-meta">:6379 · Queue &amp; Streams</div></div>
          <button type="button" class="svc-toggle-btn ${archState.trayRedis ? "" : "svc-toggle-btn--start"}" data-tray-redis>
            ${archState.trayRedis ? "Stop" : "Start"}
          </button>
        </div>
        <div class="mock-row">
          <div><strong>https://commerce.test</strong><div class="mono row-meta">Project favicon · Click to launch</div></div>
          <span class="mono accent-text">Open ↗</span>
        </div>
      </div>`,
    },
  };

  return views[tabKey] || views.workspaces;
}

export function renderArchMarkup(data) {
  return `
    <div>
      <span class="eyebrow">${data.eyebrow}</span>
      <h3 style="margin:0 0 12px;font-size:clamp(1.3rem,2.1vw,1.72rem);font-weight:800;letter-spacing:-0.025em;line-height:1.18">${data.title}</h3>
      <p style="margin:0;color:var(--muted);font-size:0.95rem;line-height:1.65">${data.desc}</p>
      ${renderBullets(data.bullets)}
    </div>
    ${data.mock}
  `;
}
