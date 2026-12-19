// Interactive Servers, Dual-Pane SFTP, Terminal, Tunnels, VPS & Deployments showcases.

export const serversState = {
  sftpTab: "dual",
  selectedLocal: "release-0.76.tar.gz",
  transferPct: 68,
  transferStatus: "active", // active | paused | verified
  resumedOnce: false,
  vaultLocked: false,
  autoLockMin: 5,
  remoteUploaded: false,
  termTab: "terminal",
  broadcastOn: false,
  termTheme: "amber",
  tunnelMode: "jump",
  ipReviewed: false,
  deployed: false,
};

const TERM_THEMES = {
  amber: { bg: "oklch(0.155 0.006 80)", fg: "oklch(0.93 0.01 80)", dot: "#f59847" },
  obsidian: { bg: "#101214", fg: "#e5e7eb", dot: "#60a5fa" },
  forest: { bg: "#0f1714", fg: "#d1fae5", dot: "#34d399" },
  sand: { bg: "#f6f2ea", fg: "#231f1b", dot: "#d97706" },
  copper: { bg: "#1a1310", fg: "#fde8d7", dot: "#ff6028" },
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

export function getSftpView(tabKey, isId, isLight) {
  const shot = isLight ? "servers-sftp-light.webp" : "servers-sftp-dark.webp";

  const localFiles = [
    { name: "release-0.76.tar.gz", size: "148 MB", ext: "TGZ", tone: "#f59847" },
    { name: "nginx.commerce.conf", size: "4.2 KB", ext: "CFG", tone: "#34d399" },
    { name: "schema-seed.sql", size: "18.6 MB", ext: "SQL", tone: "#60a5fa" },
  ];

  const remoteFiles = [
    { name: "current/", size: "dir", ext: "DIR", tone: "#f4bd76" },
    { name: "docker-free.service", size: "1.8 KB", ext: "SVC", tone: "#2dd4bf" },
    ...(serversState.transferStatus === "verified"
      ? [{ name: serversState.selectedLocal, size: "SHA-256 ✓", ext: "NEW", tone: "#34d399" }]
      : []),
  ];

  const pct =
    serversState.transferStatus === "verified"
      ? 100
      : serversState.transferStatus === "paused"
        ? 62
        : serversState.transferPct;

  const views = {
    dual: {
      eyebrow: isId ? "SFTP DUA PANEL & FINDER" : "DUAL-PANE SFTP & OS DRAG",
      title: isId
        ? "Seret berkas antar lokal, VPS, hingga lintas server."
        : "Move files between local folders, VPS hosts, or server-to-server.",
      desc: isId
        ? "Panel kiri dan kanan dapat menunjuk ke komputer lokal maupun dua host SSH berbeda sekaligus. Dilengkapi breadcrumb jalur, Cmd/Ctrl+L, filter cepat Cmd/Ctrl+F, izin berkas, dan dukungan drag-and-drop native Finder File Promises di macOS."
        : "Point either pane at your local filesystem or two separate SSH hosts. Navigate with clickable path segments, Cmd/Ctrl+L address entry, Cmd/Ctrl+F filtering, permissions, and native macOS AppKit Finder file promises.",
      bullets: isId
        ? [
            "Mode Lokal ↔ SSH dan Server ↔ Server langsung dalam satu antarmuka",
            "Seleksi banyak berkas (Shift/Cmd+klik, Cmd+A) dengan ikon otomatis per tipe file",
            "Pembuatan folder, ubah nama, chmod, dan pratinjau properti instan",
          ]
        : [
            "Local ↔ Remote and Server ↔ Server transfers inside one dual-pane view",
            "Multi-select (Shift/Cmd+click, Cmd+A) with smart file-type icons",
            "New folders, rename, chmod permissions, and instant file properties",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <strong class="mono" style="font-size:0.78rem">Local ↔ prod-sg-01.asterisk</strong>
          <button type="button" class="detail-link" data-screenshot="${shot}">${isId ? "Tampilan asli ↗" : "Real screen ↗"}</button>
        </div>
        <div class="sftp-dual">
          <div class="sftp-pane">
            <div class="sftp-pane-head mono">
              <span>~/builds/commerce</span>
              <span class="muted">LOCAL</span>
            </div>
            ${localFiles
              .map(
                (f) => `<button type="button" class="sftp-file ${serversState.selectedLocal === f.name ? "is-selected" : ""}" data-sftp-select="${f.name}" aria-pressed="${serversState.selectedLocal === f.name}">
                  <span class="sftp-file-left"><span class="file-ext" style="--ext-tone:${f.tone}">${f.ext}</span><span>${f.name}</span></span>
                  <span class="mono muted" style="font-size:0.68rem">${f.size}</span>
                </button>`,
              )
              .join("")}
          </div>
          <div class="sftp-pane">
            <div class="sftp-pane-head mono">
              <span>/srv/app/releases</span>
              <span class="accent-text">SSH :22</span>
            </div>
            ${remoteFiles
              .map(
                (f) => `<div class="sftp-file" style="cursor:default">
                  <span class="sftp-file-left"><span class="file-ext" style="--ext-tone:${f.tone}">${f.ext}</span><span>${f.name}</span></span>
                  <span class="mono muted" style="font-size:0.68rem">${f.size}</span>
                </div>`,
              )
              .join("")}
          </div>
        </div>
        <div class="sftp-toolbar">
          <button type="button" class="sftp-action-btn sftp-action-btn--primary" data-sftp-upload>
            ${isId ? "Unggah →" : "Upload →"} ${serversState.selectedLocal}
          </button>
          <span class="hash-pill" aria-live="polite">
            ${
              serversState.transferStatus === "verified"
                ? isId
                  ? "✓ SHA-256 Cocok · Tersalin"
                  : "✓ SHA-256 Verified · Uploaded"
                : isId
                  ? "Siap kirim · SFTP Internal"
                  : "Ready · Native SFTP"
            }
          </span>
        </div>
      </div>`,
    },
    transfers: {
      eyebrow: isId ? "ANTREAN TRANSFER TAHAN PUTUS" : "RESILIENT 2 GiB TRANSFER QUEUE",
      title: isId
        ? "Koneksi putus di tengah transfer 2 GiB? Lanjutkan tanpa ulang dari nol."
        : "Dropped mid-transfer on a 2 GiB archive? Resume right where it stopped.",
      desc: isId
        ? "Setiap tugas transfer menyimpan progres terenkripsi dan file parsial .part. Ketika jaringan terputus atau aplikasi dibuka ulang, Asterisk memverifikasi profil, sidik jari server, dan ukuran byte lalu melanjutkan otomatis dengan verifikasi akhir SHA-256."
        : "Every transfer persists encrypted checkpoints and atomic .part chunks. On disconnects or app restarts, Asterisk re-verifies the host fingerprint, destination path, and written offset before resuming and validating end-to-end SHA-256 integrity.",
      bullets: isId
        ? [
            "Hingga 2 transfer paralel dengan jeda sambung ulang otomatis (backoff)",
            "Teruji pada arsip 2 GiB (Lokal → SSH → SSH → Lokal) dengan hasil SHA-256 identik",
            "Panel Attention menangani konflik berkas (Lanjutkan, Mulai Ulang, Simpan Keduanya, Ganti)",
          ]
        : [
            "Up to 2 concurrent streams with automatic reconnect backoff",
            "Verified across 2 GiB Local → SSH → SSH → Local transfers with identical SHA-256",
            "Attention panel resolves conflicts cleanly (Resume, Restart, Keep Both, Replace)",
          ],
      mock: `<div class="feature-mock">
        <div class="mock-row">
          <div>
            <strong>backup-commerce-2GiB.sql.zst</strong>
            <div class="mono row-meta">prod-sg-01 → prod-eu-02 · .asterisk-9f2a.part</div>
          </div>
          <span class="state-chip ${serversState.transferStatus === "paused" ? "state-chip--stopped" : "state-chip--running"} mono">
            ${serversState.transferStatus === "paused" ? "Interrupted · 62%" : pct === 100 ? "100% Verified" : pct + "% Live"}
          </span>
        </div>
        <div class="transfer-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="transfer-fill" style="transform:scaleX(${(pct / 100).toFixed(2)})"></div>
        </div>
        <div class="mock-row mono" style="font-size:0.75rem">
          <span>${serversState.transferStatus === "paused" ? "1.33 / 2.15 GB · Checkpoint saved" : pct === 100 ? "2.15 / 2.15 GB · 30.2s loopback" : "1.46 / 2.15 GB · 68.4 MB/s"}</span>
          <span class="${pct === 100 ? "hash-pill" : "muted"}">${pct === 100 ? "sha256: 9a4f…e21c ✓" : "AES-256-GCM"}</span>
        </div>
        <div class="sftp-toolbar">
          <button type="button" class="sftp-action-btn" data-sftp-disconnect>
            ${serversState.transferStatus === "paused" ? (isId ? "▶ Lanjutkan (Resume)" : "▶ Resume Transfer") : isId ? "⚡ Simulasi Putus Jaringan" : "⚡ Simulate Disconnect"}
          </button>
          <span class="mono muted" style="font-size:0.73rem">${serversState.resumedOnce ? (isId ? "Dipulihkan dari checkpoint" : "Recovered from checkpoint") : "2 slots · SHA-256"}</span>
        </div>
      </div>`,
    },
    vault: {
      eyebrow: isId ? "BRANKAS AES-256-GCM & TOUCH ID" : "AES-256-GCM VAULT & TOUCH ID",
      title: isId
        ? "Kredensial terenkripsi penuh, kunci Ed25519 & cadangan .astsrv."
        : "Encrypted credentials, Ed25519 keys & portable .astsrv backups.",
      desc: isId
        ? "Seluruh katalog server, progres transfer, dan rekaman sesi dienkripsi AES-256-GCM dengan verifikasi scrypt dan penyimpanan kunci OS. Buka kunci cepat dengan Touch ID di Mac, plus Auto-Lock otomatis saat jendela tersembunyi."
        : "Your entire server catalog, transfer checkpoints, and session recordings are sealed with AES-256-GCM, scrypt passphrase verification, and native OS keychain protection. Unlock instantaneously with Touch ID on macOS.",
      bullets: isId
        ? [
            "Generator kunci Ed25519 bawaan, pemasangan kunci publik terkonfirmasi & fallback OpenSSH/FIDO",
            "Verifikasi ketat sidik jari host & jump host — otomatis memblokir perubahan kunci tak terduga",
            "Ekspor cadangan terenkripsi .astsrv berfrasa sandi terpisah untuk berpindah perangkat",
          ]
        : [
            "Built-in Ed25519 key generator, confirmed public-key install & OpenSSH certificate path",
            "Strict host & jump-host fingerprint verification halting unexpected key changes",
            "Passphrase-protected .astsrv encrypted archives for clean device migration",
          ],
      mock: `<div class="feature-mock">
        <div class="mock-row">
          <div>
            <strong>servers-v1 · AES-256-GCM</strong>
            <div class="mono row-meta">scrypt · OS Keychain · Touch ID ready</div>
          </div>
          <button type="button" class="pill-toggle ${serversState.vaultLocked ? "" : "is-on"}" data-vault-lock aria-pressed="${!serversState.vaultLocked}">
            ${serversState.vaultLocked ? (isId ? "TERKUNCI" : "LOCKED") : isId ? "TERBUKA" : "UNLOCKED"}
          </button>
        </div>
        <div class="mock-row">
          <span class="muted">Ed25519 Identity</span>
          <span class="mono accent-text">SHA256:k9mP…4xQ8 (id_ed25519)</span>
        </div>
        <div class="mock-row">
          <span class="muted">${isId ? "Auto Lock saat idle" : "Idle Auto-Lock"}</span>
          <span class="mono">${serversState.autoLockMin} min · OS screen lock</span>
        </div>
        <div class="mock-row">
          <span class="muted">${isId ? "Arsip Cadangan" : "Encrypted Backup"}</span>
          <span class="mono">workspace-2026.astsrv (0600)</span>
        </div>
      </div>`,
    },
    edit: {
      eyebrow: isId ? "EDIT JARAK JAUH & PENJAGA KONFLIK" : "REMOTE EDIT & CONFLICT GUARD",
      title: isId
        ? "Sunting konfigurasi server dengan pemeriksaan konflik otomatis."
        : "Edit remote server configs safely with conflict detection.",
      desc: isId
        ? "Buka berkas teks jarak jauh hingga 4 MiB di editor lokal Anda. Sebelum mengunggah perubahan, Asterisk membandingkan isi server terkini terhadap versi awal agar suntingan rekan tidak pernah tertimpa secara diam-diam."
        : "Open remote text files up to 4 MiB in your preferred editor. Before uploading changes, Asterisk verifies the live remote file against your original baseline and replaces it atomically via OpenSSH rename.",
      bullets: isId
        ? [
            "Perbandingan hash isi server sebelum Upload Changes untuk mencegah konflik",
            "Penggantian berkas atomik melalui ekstensi rename OpenSSH",
            "Tombol Discard membersihkan salinan lokal sementara dalam satu klik",
          ]
        : [
            "Live remote hash check before Upload Changes prevents silent overwrites",
            "Atomic file replacement powered by OpenSSH rename extensions",
            "One-click Discard cleans up temporary local working copies cleanly",
          ],
      mock: `<div class="feature-mock">
        <div class="mock-row">
          <strong class="mono">/etc/nginx/sites-enabled/commerce.conf</strong>
          <span class="state-chip state-chip--running">${serversState.remoteUploaded ? (isId ? "Terunggah" : "Uploaded") : "UTF-8 · 3.4 KB"}</span>
        </div>
        <pre class="code-diff"><span class="log-dim"># Verified baseline hash matches remote host</span>
  proxy_read_timeout 60s;
<span class="diff-del">- client_max_body_size 16M;</span>
<span class="diff-add">+ client_max_body_size 128M;</span></pre>
        <div class="sftp-toolbar">
          <button type="button" class="sftp-action-btn sftp-action-btn--primary" data-remote-upload>
            ${serversState.remoteUploaded ? (isId ? "✓ Diperbarui Atomik" : "✓ Atomic Rename Complete") : isId ? "Upload Changes" : "Upload Changes"}
          </button>
          <span class="mono muted" style="font-size:0.72rem">OpenSSH posix-rename@openssh.com</span>
        </div>
      </div>`,
    },
  };

  return views[tabKey] || views.dual;
}

export function getTerminalOpsView(tabKey, isId) {
  const th = TERM_THEMES[serversState.termTheme] || TERM_THEMES.amber;
  const tunnelDetails = {
    jump: {
      hops: ["Local Mac", "bastion.corp:22", "internal-gw:2222", "app-prod-01:22"],
      meta: isId ? "Rantai SSH hingga 8 hop · Deteksi siklus otomatis" : "Up to 8-hop SSH chains · Automatic cycle detection",
    },
    local: {
      hops: ["127.0.0.1:15432", "SSH Tunnel", "prod-db.internal:5432"],
      meta: isId ? "Local Forwarding terikat ke 127.0.0.1 untuk keamanan lokal" : "Local port forwarding bound strictly to 127.0.0.1",
    },
    socks5: {
      hops: ["Browser / CLI", "SOCKS5 :1080", "bastion-sg-01", "VPC Private Net"],
      meta: isId ? "Proksi SOCKS5 dinamis lokal + dukungan HTTP CONNECT" : "Dynamic local SOCKS5 proxy + HTTP CONNECT support",
    },
    mosh: {
      hops: ["Asterisk PTY", "Mosh UDP :60001", "Roaming VPS"],
      meta: isId ? "Mosh tahan ganti Wi-Fi, plus Telnet & Serial PTY (baud/parity)" : "Roaming-resilient Mosh UDP, plus Telnet & Serial PTY",
    },
  };
  const tun = tunnelDetails[serversState.tunnelMode] || tunnelDetails.jump;

  const views = {
    terminal: {
      eyebrow: isId ? "PTY NATIVE · ASTERISK ZSH · BROADCAST" : "NATIVE PTY · ASTERISK ZSH · BROADCAST",
      title: isId
        ? "Terminal cepat dengan split panel, Broadcast & saran jalur SFTP."
        : "Fast split-pane terminal with Broadcast & live SFTP path suggestions.",
      desc: isId
        ? "Ditenagai PTY native dan xterm.js dengan profil bawaan Asterisk · Zsh tanpa menyentuh ~/.zshrc Anda. Buka banyak tab, pisah panel, simpan tata letak, cari keluaran (Cmd+F), dan aktifkan Broadcast ke beberapa server sekaligus dengan pengaman tempel."
        : "Built on native PTY and xterm.js with a zero-touch Asterisk · Zsh profile that never modifies your ~/.zshrc. Split panes, detach windows, save layouts, search output (Cmd+F), and broadcast commands safely across hosts.",
      bullets: isId
        ? [
            "Ctrl+Space menampilkan saran jalur. Pilih dengan ↑ atau ↓ lalu tekan Enter, atau tekan Tab untuk melengkapi teks tanpa menjalankan perintah.",
            "5 tema tampilan langsung, font, jarak baris, gaya kursor, serta tinjauan tempel multi-baris",
            "Rekaman sesi terenkripsi dengan retensi 30 hari yang bisa dicari & dikecualikan per host",
          ]
        : [
            "Press Ctrl+Space for path suggestions. Use ↑ or ↓ and Enter, or press Tab to complete the text without running the command.",
            "5 live terminal themes, font/cursor controls, and multi-line paste safety review",
            "Searchable 30-day encrypted session logs with per-host recording exclusions",
          ],
      mock: `<div class="feature-mock">
        <div class="sftp-toolbar">
          <div class="term-theme-row" role="group" aria-label="Terminal themes">
            ${Object.entries(TERM_THEMES)
              .map(
                ([k, v]) =>
                  `<button type="button" class="term-swatch ${serversState.termTheme === k ? "is-active" : ""}" data-term-theme="${k}" style="background:${v.dot}" aria-label="Terminal theme ${k}" aria-pressed="${serversState.termTheme === k}"></button>`,
              )
              .join("")}
            <span class="mono muted" style="font-size:0.7rem;margin-left:4px">Asterisk · Zsh</span>
          </div>
          <button type="button" class="sftp-action-btn ${serversState.broadcastOn ? "sftp-action-btn--primary" : ""}" data-toggle-broadcast aria-pressed="${serversState.broadcastOn}">
            ${serversState.broadcastOn ? (isId ? "● Broadcast Aktif (2)" : "● Broadcast Live (2)") : isId ? "Aktifkan Broadcast" : "Enable Broadcast"}
          </button>
        </div>
        <div class="terminal-split">
          <div class="term-pane ${serversState.broadcastOn ? "is-broadcast" : ""}" style="--term-bg:${th.bg};--term-fg:${th.fg}">
            <div class="term-head"><span>prod-sg-01 · zsh</span><span>${serversState.broadcastOn ? "SYNC" : "PTY #1"}</span></div>
            <div><span style="color:#f59847">❯</span> cd /srv/app/cu<span style="opacity:.55">rrent/</span></div>
            <div class="term-suggest">Ctrl+Space · SFTP: current/ · releases/ · shared/</div>
            <div><span style="color:#34d399">✓</span> ${serversState.broadcastOn ? "php artisan queue:restart" : "uptime → 42d · load 0.14"}</div>
          </div>
          <div class="term-pane ${serversState.broadcastOn ? "is-broadcast" : ""}" style="--term-bg:${th.bg};--term-fg:${th.fg}">
            <div class="term-head"><span>prod-sg-02 · zsh</span><span>${serversState.broadcastOn ? "SYNC" : "PTY #2"}</span></div>
            <div><span style="color:#f59847">❯</span> ${serversState.broadcastOn ? "php artisan queue:restart" : "tail -f storage/logs/laravel.log"}</div>
            <div style="opacity:.82">${serversState.broadcastOn ? "Broadcasting signal to 4 workers…" : "[200] POST /api/orders 11.4ms"}</div>
            <div><span style="color:#34d399">✓</span> ${serversState.broadcastOn ? "Synced across 2 panes" : "Recording · 30d AES-256"}</div>
          </div>
        </div>
      </div>`,
    },
    tunnels: {
      eyebrow: isId ? "SSH TUNNEL, JUMP CHAIN & PROTOKOL" : "SSH TUNNELS, JUMP CHAINS & PROTOCOLS",
      title: isId
        ? "Forwarding lokal, SOCKS5, rantai 8 jump host hingga Mosh & Serial."
        : "Local/remote tunnels, SOCKS5, 8-hop jump chains, Mosh & Serial.",
      desc: isId
        ? "Kelola tunnel lokal, remote forwarding, dan proksi SOCKS5 dinamis dari satu panel. Bangun rute multi-lompatan hingga 8 bastion host dengan verifikasi sidik jari tiap hop serta dukungan Mosh, Telnet, dan perangkat Serial."
        : "Orchestrate local forwarding, remote tunnels, and dynamic SOCKS5 proxies in one panel. Chain up to 8 bastion jump hosts with per-hop fingerprint verification alongside Mosh, Telnet, and Serial PTY devices.",
      bullets: isId
        ? [
            "Local, Remote & Dynamic SOCKS5 forwarding tetap hidup di background tray",
            "Rantai jump host sampai 8 server dengan deteksi loop otomatis",
            "Dukungan proksi HTTP CONNECT / SOCKS5 tanpa menanam kredensial di URL",
          ]
        : [
            "Local, Remote & Dynamic SOCKS5 tunnels stay alive smoothly in the tray",
            "Up to 8-hop jump host chains with built-in cycle rejection",
            "HTTP CONNECT & SOCKS5 upstream proxies with clean credential isolation",
          ],
      mock: `<div class="feature-mock">
        <div class="tunnel-pills" role="group" aria-label="Tunnel modes">
          <button type="button" class="tunnel-pill ${serversState.tunnelMode === "jump" ? "is-active" : ""}" data-tunnel-mode="jump">8-Hop Jump</button>
          <button type="button" class="tunnel-pill ${serversState.tunnelMode === "local" ? "is-active" : ""}" data-tunnel-mode="local">Local Forward</button>
          <button type="button" class="tunnel-pill ${serversState.tunnelMode === "socks5" ? "is-active" : ""}" data-tunnel-mode="socks5">SOCKS5</button>
          <button type="button" class="tunnel-pill ${serversState.tunnelMode === "mosh" ? "is-active" : ""}" data-tunnel-mode="mosh">Mosh / Serial</button>
        </div>
        <div class="tunnel-chain">
          ${tun.hops
            .map(
              (h, i) =>
                `${i > 0 ? '<span class="tunnel-arrow" aria-hidden="true">→</span>' : ""}<div class="tunnel-hop"><span class="mono muted" style="font-size:0.64rem">HOP 0${i + 1}</span><strong class="mono">${h}</strong></div>`,
            )
            .join("")}
        </div>
        <div class="mock-row">
          <span class="muted" style="font-size:0.8rem">${tun.meta}</span>
          <span class="state-chip state-chip--running">Active</span>
        </div>
      </div>`,
    },
    vps: {
      eyebrow: isId ? "INVENTARIS CLOUD VPS & IMPOR KLIEN" : "CLOUD VPS INVENTORY & CLIENT IMPORT",
      title: isId
        ? "Sinkronkan AWS, DigitalOcean & Azure, atau impor dari OpenSSH."
        : "Sync AWS, DigitalOcean & Azure hosts, or import from OpenSSH.",
      desc: isId
        ? "Hubungkan akun baca inventaris AWS EC2, Lightsail, DigitalOcean, dan Azure untuk menyegarkan daftar host secara berkala. Perubahan alamat IP selalu meminta Review IP sebelum mengganti tujuan. Tersedia impor pratinjau dari OpenSSH, known_hosts, CSV, PuTTY, SecureCRT, dan MobaXterm."
        : "Connect read-only inventory credentials for AWS EC2, Lightsail, DigitalOcean, and Azure with scheduled refresh and explicit Review IP prompts on address changes. Preview-import existing catalogs from OpenSSH, known_hosts, CSV, PuTTY, SecureCRT, and MobaXterm.",
      bullets: isId
        ? [
            "Grup mewariskan pengguna, port, identitas, jump host, folder SFTP & kebijakan log",
            "Kredensial API penyedia disimpan terpisah dari identitas login SSH",
            "Snippet bervariabel ({{host}}, {{user}}, {{environment}}) dengan pratinjau aman sebelum eksekusi",
          ]
        : [
            "Host groups inherit user, port, identity, jump host, SFTP root & recording rules",
            "Cloud API read tokens stay isolated from SSH login identities",
            "Templated snippets ({{host}}, {{user}}, {{environment}}) with safe pre-run preview",
          ],
      mock: `<div class="feature-mock">
        <div class="mock-row">
          <div><strong>AWS EC2 · ap-southeast-1</strong><div class="mono row-meta">6 instances synced · interval 30m</div></div>
          <span class="state-chip state-chip--running">Synced</span>
        </div>
        <div class="mock-row">
          <div><strong>DigitalOcean · SGP1</strong><div class="mono row-meta">commerce-worker-02 · 128.199.42.19</div></div>
          <button type="button" class="sftp-action-btn" data-review-ip>
            ${serversState.ipReviewed ? (isId ? "✓ IP Disetujui" : "✓ IP Approved") : isId ? "Tinjau IP Baru" : "Review IP"}
          </button>
        </div>
        <div class="mock-row">
          <div><strong>Azure VM · Southeast Asia</strong><div class="mono row-meta">Read-only RBAC · 3 VMs</div></div>
          <span class="mono muted">0 conflicts</span>
        </div>
        <div class="mock-row">
          <span class="muted">Import ready</span>
          <span class="mono accent-text">~/.ssh/config · CSV · PuTTY · MobaXterm</span>
        </div>
      </div>`,
    },
    deploy: {
      eyebrow: isId ? "DEPLOYMENT, FILE PROYEK & DB-OVER-SSH" : "DEPLOYMENTS, PROJECT FILES & DB-OVER-SSH",
      title: isId
        ? "Tautkan proyek ke server, edit kode langsung & buka DB via SSH."
        : "Link projects to servers, edit project files & query DB over SSH.",
      desc: isId
        ? "Setiap proyek di Sites dapat ditautkan ke host Staging atau Production lengkap dengan direktori shell dan root SFTP khusus. Jalankan deployment terkonfirmasi, sunting berkas proyek di Sites → Files, atau sambungkan DB Studio lewat tunnel SSH hanya-baca."
        : "Link any project in Sites to Staging or Production targets with dedicated shell and SFTP directories. Run reviewed deployments, edit local project trees side-by-side in Sites → Files, or inspect remote databases in DB Studio through a read-only SSH tunnel.",
      bullets: isId
        ? [
            "Sites → proyek → Files: pohon folder & editor UTF-8 berdampingan (Cmd/Ctrl+S)",
            "Verifikasi ulang target, lingkungan & perintah sebelum deployment dijalankan",
            "Integrasi langsung DB Studio melalui profil Servers dengan tunnel mandiri",
          ]
        : [
            "Sites → project → Files: side-by-side folder tree & UTF-8 code editor (Cmd/Ctrl+S)",
            "Re-verifies target host, environment & command before executing deployments",
            "Direct DB Studio integration via Servers profiles using isolated read-only SSH tunnels",
          ],
      mock: `<div class="feature-mock">
        <div class="mock-row">
          <div><strong>commerce.test → Staging</strong><div class="mono row-meta">Shell: /srv/app/current · SFTP: /uploads</div></div>
          <span class="state-chip state-chip--running">Linked</span>
        </div>
        <pre class="code-diff"><span class="log-dim"># Verified target: deploy@staging.commerce (SHA256 ✓)</span>
<span class="log-amber">→</span> git pull --ff-only && php artisan migrate --force
<span class="log-ok">✓</span> ${serversState.deployed ? "Exit 0 · Deployed in 4.8s · Logged" : "Awaiting confirmation · Ready"}</pre>
        <div class="sftp-toolbar">
          <button type="button" class="sftp-action-btn sftp-action-btn--primary" data-run-deploy>
            ${serversState.deployed ? (isId ? "✓ Deploy Selesai" : "✓ Deployed") : isId ? "Konfirmasi & Deploy" : "Review & Deploy"}
          </button>
          <span class="mono muted" style="font-size:0.72rem">DB Studio SSH Tunnel · Read-Only</span>
        </div>
      </div>`,
    },
  };

  return views[tabKey] || views.terminal;
}

export function renderWorkbenchMarkup(data) {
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
