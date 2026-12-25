const DICT = {
  en: {
    skip: "Skip to content",
    "rail.top": "Overview",
    "rail.cards": "Visual Cards",
    "rail.multi": "Multi-Paste",
    "rail.pinboards": "Pinboards",
    "rail.workflows": "Workflows",
    "rail.stack": "Search & Stack",
    "rail.shortcuts": "Shortcuts",
    "rail.privacy": "Privacy",
    "rail.download": "Download",
    "nav.cards": "Visual Cards",
    "nav.multi": "Multi-Paste",
    "nav.pinboards": "Pinboards",
    "nav.workflows": "Workflows",
    "nav.shortcuts": "Shortcuts",
    "nav.privacy": "Privacy",
    "nav.get": "Download",
    "hero.badge": "macOS 13+ Apple Silicon & Windows 10/11 x64",
    "hero.title": "The clipboard, as it should be.",
    "hero.lead":
      "Never lose a copied link, snippet, or screenshot again. Press ⇧⌘V on macOS or Ctrl+Shift+V on Windows, pick one or ten cards, press Enter, and paste straight into any app.",
    "hero.downloadMac": "Download macOS (.dmg)",
    "hero.downloadWin": "Download Windows (.exe)",
    "hero.scroll": "Scroll to explore",
    "cards.eyebrow": "Visual Clipboard History",
    "cards.title": "Everything you copy, turned into visual cards.",
    "cards.desc":
      "Forget plain text lists. Asterisk Paste recognizes what you copied and renders rich, scannable cards with source app badges and timestamps.",
    "cards.c1t": "Formatted or plain text",
    "cards.c1d": "Preserves structure and character counts. Press Shift+Enter anytime to paste clean plain text.",
    "cards.c2t": "Automatic URL banners",
    "cards.c2d": "Copied links automatically fetch page titles and Open Graph preview banners so you recognize them at a glance.",
    "cards.c3t": "Edge-to-edge previews",
    "cards.c3d": "Screenshots and graphics fill their cards cleanly with exact pixel dimensions and instant paste support.",
    "cards.c4t": "HEX swatches & files",
    "cards.c4d": "Copy #8844EE and get a live color swatch card. Copy Finder or Explorer files and re-paste them anywhere.",
    "metric.search": "FTS5 trigram search",
    "metric.sleep": "Adaptive background sleep",
    "metric.lang": "Languages + RTL",
    "metric.enc": "SQLCipher local vault",
    "multi.eyebrow": "Direct Multi-Paste",
    "multi.title": "Select multiple cards. Paste them in exact order.",
    "multi.desc":
      "Hold Shift with arrow keys or Cmd/Ctrl-click across cards to queue items with numbered badges. Press Enter once to paste directly into Excel, VS Code, or Slack using your chosen delimiter.",
    "multi.delimLabel": "Custom delimiter on Enter:",
    "multi.s1t": "Summon anywhere",
    "multi.s1d": "Press ⇧⌘V (macOS) or Ctrl+Shift+V (Windows) right inside your active app.",
    "multi.s2t": "Queue in order",
    "multi.s2d": "Hold Shift + Left/Right arrows to select 2, 5, or 10 cards sequentially.",
    "multi.s3t": "Press Enter once",
    "multi.s3d": "Focus returns to your previous app and pastes immediately with your delimiter.",
    "lib.eyebrow": "Pinboards & Library",
    "lib.title": "Organize permanent snippets. Virtualized for thousands of clips.",
    "lib.desc":
      "Keep templates, SQL queries, and brand assets in color-coded Pinboards. Powered by React Aria Virtualizer with 25-card auto-fetch so scrolling stays silky smooth at any history size.",
    "lib.f1t": "Per-pinboard Touch ID & Windows Hello",
    "lib.f1d": "Lock sensitive pinboards individually with your fingerprint or Windows Hello directly from the board menu.",
    "lib.f2t": "Auto-bump recently pasted",
    "lib.f2d": "Cards you just pasted float straight to #1 the next time you open Quick Panel.",
    "lib.f3t": "Smart storage retention",
    "lib.f3d": "Auto-clean history after 7, 30, 90, 120, 360 days, or keep forever with optional pinboard protection.",
    "wf.eyebrow": "Real-World Workflows",
    "wf.title": "Built for how you actually work every day.",
    "wf.desc":
      "Whether you write code, ship designs, reconcile spreadsheets, or answer customers, Asterisk Paste removes repetitive context switching.",
    "wf.b1tag": "Engineering",
    "wf.b1t": "Keep deploy commands, stack traces, and API tokens organized",
    "wf.b1d": "Search any snippet from weeks ago in under 1 ms with FTS5 trigram indexing. Keep production credentials safely tucked inside a biometric-locked pinboard.",
    "wf.b2tag": "Spreadsheets & Ops",
    "wf.b2t": "Multi-paste straight into Excel columns",
    "wf.b2d": "Set your delimiter to Tab or Newline, select five invoice IDs, press Enter, and fill five cells in one stroke.",
    "wf.b3tag": "Design",
    "wf.b3t": "Visual color swatches & Retina screenshots",
    "wf.b3d": "Copy HEX codes and Figma frames freely. Every image and swatch stays scannable in your visual shelf.",
    "wf.b4tag": "Writing & Support",
    "wf.b4t": "Reusable replies & Paste Stack queue",
    "wf.b4d": "Group canned responses in color-coded pinboards or queue several links into Paste Stack to paste them one by one into emails and docs.",
    "stack.eyebrow": "Instant Recall",
    "stack.title": "Sub-millisecond search & sequential Paste Stack.",
    "stack.desc":
      "Start typing the moment Quick Panel opens. Filter by text, link, image, file, color, date range, or source app. Need to fill a multi-field form? Copy items into Paste Stack and paste them sequentially.",
    "stack.m1t": "FTS5 Trigram Search",
    "stack.m1d": "Matches partial words, URLs, and code fragments across thousands of encrypted clips instantaneously.",
    "stack.m2t": "Paste Stack (FIFO Queue)",
    "stack.m2d": "Press ⇧⌘C or Ctrl+Shift+C to collect items into a live queue, then paste each item in order.",
    "stack.m3t": "Encrypted Portable Backups",
    "stack.m3d": "Export password-protected AES-GCM + Argon2 backups manually or on an automatic schedule.",
    "keys.eyebrow": "Keyboard-First & Always Ready",
    "keys.title": "Never reach for your mouse. Ready the moment you boot.",
    "keys.desc":
      "Asterisk Paste starts automatically at login by default (configurable in Settings) and stays persistent with near-zero CPU until you call it.",
    "keys.k1": "Open Quick Panel anywhere",
    "keys.k2": "Open or capture to Paste Stack",
    "keys.k3": "Select multiple cards in order",
    "keys.k4": "Direct paste into previous app",
    "keys.k5": "Paste as clean plain text",
    "keys.k6": "Instant quick-paste by slot",
    "keys.k7": "Focus search / toggle filters",
    "keys.k8": "Edit snippet before pasting",
    "priv.eyebrow": "Privacy & Localization",
    "priv.title": "Private by architecture. Silent in the background.",
    "priv.desc":
      "Zero cloud sync, zero telemetry, zero accounts. Your clipboard database is encrypted on disk with SQLCipher using a 256-bit key stored in macOS Keychain or Windows Credential Manager.",
    "priv.f1t": "Adaptive background sleep & Autostart",
    "priv.f1d": "Starts automatically at boot, backs off to ~0% CPU when idle, and wakes in 0 ms when you press your shortcut.",
    "priv.f2t": "Automatic password & OTP protection",
    "priv.f2d": "Respects macOS concealed markers and Windows privacy formats to ignore password managers and one-time codes.",
    "priv.f3t": "27 languages built in",
    "priv.f3d": "Instant lazy-loaded localization including full RTL layout support for Arabic, Hebrew, Urdu, and Persian.",
    "dl.title": "Download Asterisk Paste 0.1.7",
    "dl.sub": "macOS 13+ Apple Silicon (DMG) & Windows 10/11 x64 (Setup EXE)",
    "dl.btnMac": "macOS Apple Silicon (.dmg)",
    "dl.btnWin": "Windows 10/11 x64 (.exe)",
    "dl.copy": "Copy",
    "dl.copied": "Copied",
    "faq.label": "Quick answers",
    "faq.q1": "Does Asterisk Paste send my clipboard to any server?",
    "faq.a1": "Never. Everything stays encrypted locally on your device using SQLCipher AES-256. There is no cloud account and zero telemetry.",
    "faq.q2": "Does it start automatically when I turn on my computer?",
    "faq.a2": "Yes. Launch at startup is enabled by default on both macOS and Windows, and you can toggle it anytime in Settings under General.",
    "faq.q3": "How does direct paste on Enter work?",
    "faq.a3": "When you press Enter, Asterisk Paste writes your selected card(s) to the clipboard, returns focus to your previous app, and triggers Paste automatically.",
    "footer.top": "Back to top ↑",
  },
  id: {
    skip: "Loncat ke konten",
    "rail.top": "Ringkasan",
    "rail.cards": "Kartu Visual",
    "rail.multi": "Multi-Paste",
    "rail.pinboards": "Pinboard",
    "rail.workflows": "Alur Kerja",
    "rail.stack": "Cari & Stack",
    "rail.shortcuts": "Pintasan",
    "rail.privacy": "Privasi",
    "rail.download": "Unduh",
    "nav.cards": "Kartu Visual",
    "nav.multi": "Multi-Paste",
    "nav.pinboards": "Pinboard",
    "nav.workflows": "Alur Kerja",
    "nav.shortcuts": "Pintasan",
    "nav.privacy": "Privasi",
    "nav.get": "Unduh",
    "hero.badge": "macOS 13+ Apple Silicon & Windows 10/11 x64",
    "hero.title": "Clipboard, sebagaimana mestinya.",
    "hero.lead":
      "Tak pernah lagi kehilangan tautan, cuplikan, atau tangkapan layar yang sudah disalin. Tekan ⇧⌘V di macOS atau Ctrl+Shift+V di Windows, pilih satu atau sepuluh kartu, tekan Enter, dan langsung tempel ke aplikasi mana pun.",
    "hero.downloadMac": "Unduh macOS (.dmg)",
    "hero.downloadWin": "Unduh Windows (.exe)",
    "hero.scroll": "Gulir untuk menjelajah",
    "cards.eyebrow": "Riwayat Clipboard Visual",
    "cards.title": "Semua yang Anda salin, hadir sebagai kartu visual.",
    "cards.desc":
      "Lupakan daftar teks polos. Asterisk Paste mengenali setiap salinan dan menampilkannya sebagai kartu yang mudah dipindai lengkap dengan aplikasi sumber dan waktu.",
    "cards.c1t": "Teks berformat atau polos",
    "cards.c1d": "Menjaga struktur dan jumlah karakter. Tekan Shift+Enter kapan saja untuk menempel sebagai teks polos bersih.",
    "cards.c2t": "Banner URL otomatis",
    "cards.c2d": "Tautan yang disalin otomatis mengambil judul halaman dan banner Open Graph agar langsung dikenali.",
    "cards.c3t": "Pratinjau gambar penuh",
    "cards.c3d": "Screenshot dan gambar tampil penuh memenuhi kartu lengkap dengan resolusi piksel dan tempel instan.",
    "cards.c4t": "Warna HEX & berkas",
    "cards.c4d": "Salin #8844EE untuk melihat kartu warna langsung. Salin file Finder atau Explorer dan tempel ulang di mana saja.",
    "metric.search": "Pencarian trigram FTS5",
    "metric.sleep": "Adaptive sleep di background",
    "metric.lang": "Bahasa + RTL",
    "metric.enc": "Brankas lokal SQLCipher",
    "multi.eyebrow": "Multi-Paste Langsung",
    "multi.title": "Pilih banyak kartu. Tempel sesuai urutan.",
    "multi.desc":
      "Tahan Shift + tombol arah atau Cmd/Ctrl-klik beberapa kartu untuk mengantrekan pilihan bernomor. Tekan Enter sekali untuk langsung menempel ke Excel, VS Code, atau Slack dengan pemisah pilihan Anda.",
    "multi.delimLabel": "Pemisah kustom saat Enter:",
    "multi.s1t": "Panggil dari mana saja",
    "multi.s1d": "Tekan ⇧⌘V (macOS) atau Ctrl+Shift+V (Windows) langsung dari aplikasi yang sedang aktif.",
    "multi.s2t": "Antrekan berurutan",
    "multi.s2d": "Tahan Shift + Panah Kiri/Kanan untuk memilih 2, 5, atau 10 kartu secara berurutan.",
    "multi.s3t": "Tekan Enter sekali",
    "multi.s3d": "Fokus kembali ke aplikasi sebelumnya lalu langsung menempel dengan pemisah pilihan Anda.",
    "lib.eyebrow": "Pinboard & Library",
    "lib.title": "Rapikan cuplikan permanen. Tervirtualisasi untuk ribuan salinan.",
    "lib.desc":
      "Simpan template, query SQL, dan aset merek dalam Pinboard berwarna. Didukung React Aria Virtualizer dengan auto-fetch 25 kartu agar scroll selalu mulus.",
    "lib.f1t": "Touch ID & Windows Hello per pinboard",
    "lib.f1d": "Kunci pinboard sensitif satu per satu menggunakan sidik jari atau Windows Hello langsung dari menu pinboard.",
    "lib.f2t": "Kartu baru ditempel naik ke #1",
    "lib.f2d": "Kartu yang terakhir dipakai otomatis berada di urutan paling depan saat Quick Panel dibuka kembali.",
    "lib.f3t": "Retensi penyimpanan fleksibel",
    "lib.f3d": "Bersihkan otomatis setelah 7, 30, 90, 120, 360 hari, atau simpan selamanya dengan perlindungan pinboard.",
    "wf.eyebrow": "Alur Kerja Nyata",
    "wf.title": "Dirancang untuk pekerjaan Anda sehari-hari.",
    "wf.desc":
      "Baik menulis kode, merancang UI, mengolah spreadsheet, maupun membalas pelanggan, Asterisk Paste memangkas perpindahan jendela berulang.",
    "wf.b1tag": "Engineering",
    "wf.b1t": "Simpan perintah deploy, stack trace, dan token API dengan rapi",
    "wf.b1d": "Cari cuplikan berminggu-minggu lalu dalam <1 ms lewat indeks trigram FTS5. Simpan kredensial sensitif di pinboard terkunci biometrik.",
    "wf.b2tag": "Spreadsheet & Operasional",
    "wf.b2t": "Multi-paste langsung ke sel Excel",
    "wf.b2d": "Atur pemisah ke Tab atau Baris Baru, pilih lima nomor invoice, tekan Enter, dan isi lima sel sekaligus.",
    "wf.b3tag": "Desain",
    "wf.b3t": "Swatch warna visual & screenshot Retina",
    "wf.b3d": "Salin kode HEX dan frame Figma dengan bebas. Setiap gambar dan warna tetap rapi di rak visual Anda.",
    "wf.b4tag": "Menulis & Support",
    "wf.b4t": "Balasan siap pakai & antrean Paste Stack",
    "wf.b4d": "Kelompokkan template balasan dalam pinboard berwarna atau antrekan beberapa tautan di Paste Stack untuk ditempel satu per satu.",
    "stack.eyebrow": "Akses Instan",
    "stack.title": "Pencarian sub-milidetik & antrean Paste Stack.",
    "stack.desc":
      "Langsung ketik begitu Quick Panel terbuka. Saring menurut teks, tautan, gambar, file, warna, rentang waktu, atau aplikasi sumber. Butuh mengisi form banyak kolom? Kumpulkan di Paste Stack dan tempel berurutan.",
    "stack.m1t": "Pencarian Trigram FTS5",
    "stack.m1d": "Mencocokkan potongan kata, URL, dan fragmen kode di ribuan salinan terenkripsi secara instan.",
    "stack.m2t": "Paste Stack (Antrean FIFO)",
    "stack.m2d": "Tekan ⇧⌘C atau Ctrl+Shift+C untuk mengumpulkan salinan ke antrean aktif lalu menempelnya satu per satu.",
    "stack.m3t": "Cadangan Terenkripsi Portabel",
    "stack.m3d": "Ekspor cadangan berpassword AES-GCM + Argon2 secara manual maupun terjadwal otomatis.",
    "keys.eyebrow": "Keyboard-First & Siap Saat Startup",
    "keys.title": "Tanpa perlu menyentuh mouse. Aktif sejak perangkat menyala.",
    "keys.desc":
      "Asterisk Paste aktif otomatis saat perangkat menyala secara default (dapat diubah di Pengaturan) dan berjalan hening dengan konsumsi CPU mendekati nol.",
    "keys.k1": "Buka Quick Panel di mana saja",
    "keys.k2": "Buka atau tambah ke Paste Stack",
    "keys.k3": "Pilih banyak kartu berurutan",
    "keys.k4": "Tempel langsung ke aplikasi sebelumnya",
    "keys.k5": "Tempel sebagai teks polos bersih",
    "keys.k6": "Tempel cepat sesuai nomor urut",
    "keys.k7": "Fokus pencarian / buka filter",
    "keys.k8": "Edit cuplikan sebelum menempel",
    "priv.eyebrow": "Privasi & Lokalisasi",
    "priv.title": "Privat sejak arsitektur. Hening di latar belakang.",
    "priv.desc":
      "Tanpa cloud sync, tanpa telemetri, tanpa akun. Database clipboard terenkripsi di disk dengan SQLCipher menggunakan kunci 256-bit di Keychain macOS atau Windows Credential Manager.",
    "priv.f1t": "Adaptive background sleep & Autostart",
    "priv.f1d": "Otomatis menyala saat boot, menurunkan CPU hingga ~0% saat idle, dan bangun dalam 0 ms saat pintasan ditekan.",
    "priv.f2t": "Perlindungan otomatis kata sandi & OTP",
    "priv.f2d": "Menghormati penanda privasi macOS dan Windows agar password manager dan kode OTP tidak pernah tersimpan.",
    "priv.f3t": "27 bahasa bawaan",
    "priv.f3d": "Lokalisasi lazy-loaded instan termasuk dukungan penuh tata letak RTL untuk Arab, Ibrani, Urdu, dan Persia.",
    "dl.title": "Unduh Asterisk Paste 0.1.7",
    "dl.sub": "macOS 13+ Apple Silicon (DMG) & Windows 10/11 x64 (Setup EXE)",
    "dl.btnMac": "macOS Apple Silicon (.dmg)",
    "dl.btnWin": "Windows 10/11 x64 (.exe)",
    "dl.copy": "Salin",
    "dl.copied": "Disalin",
    "faq.label": "Pertanyaan singkat",
    "faq.q1": "Apakah Asterisk Paste mengirim clipboard saya ke server?",
    "faq.a1": "Tidak pernah. Semua data tetap terenkripsi lokal di perangkat Anda menggunakan SQLCipher AES-256. Tanpa akun cloud dan tanpa telemetri.",
    "faq.q2": "Apakah otomatis berjalan saat komputer menyala?",
    "faq.a2": "Ya. Fitur jalankan otomatis saat startup aktif secara default di macOS maupun Windows, dan bisa dimatikan kapan saja lewat Pengaturan → Umum.",
    "faq.q3": "Bagaimana cara kerja tempel langsung saat tekan Enter?",
    "faq.a3": "Saat Anda menekan Enter, Asterisk Paste menyalin kartu terpilih ke clipboard, mengembalikan fokus ke aplikasi sebelumnya, lalu memicu Paste secara otomatis.",
    "footer.top": "Kembali ke atas ↑",
  },
};

function applyLang(lang) {
  const code = lang === "id" ? "id" : "en";
  document.documentElement.lang = code;
  document.documentElement.dataset.lang = code;
  try {
    localStorage.setItem("asterisk-landing-lang", code);
  } catch {}
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const key = el.getAttribute("data-i18n");
    if (DICT[code][key]) el.textContent = DICT[code][key];
  }
  for (const btn of document.querySelectorAll("[data-set-lang]")) {
    btn.classList.toggle("is-active", btn.getAttribute("data-set-lang") === code);
  }
}

applyLang(document.documentElement.dataset.lang || "en");

for (const btn of document.querySelectorAll("[data-set-lang]")) {
  btn.addEventListener("click", () => applyLang(btn.getAttribute("data-set-lang")));
}

const themeToggle = document.getElementById("theme-toggle");
themeToggle?.addEventListener("click", () => {
  const next =
    document.documentElement.getAttribute("data-theme") === "violet-light"
      ? "violet-dark"
      : "violet-light";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("asterisk-paste-theme", next);
  } catch {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "violet-light" ? "#faf8ff" : "#0a0714");
});

// Hero entrance stagger
requestAnimationFrame(() => {
  document.querySelectorAll("[data-enter]").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-in"), i * 90);
  });
});

// Scroll reveals
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Scroll progress bar, parallax orbs/hero & chapter spy
const progressBar = document.getElementById("progress-bar");
const heroStage = document.getElementById("hero-stage");
const orb1 = document.getElementById("orb-1");
const orb2 = document.getElementById("orb-2");
const orb3 = document.getElementById("orb-3");
const sections = [...document.querySelectorAll("[data-section]")];
const railDots = [...document.querySelectorAll("[data-rail]")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const scrollY = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) progressBar.style.width = Math.min(100, (scrollY / max) * 100) + "%";

    if (!reduced) {
      if (heroStage && scrollY < 1000) {
        const p = scrollY / 1000;
        heroStage.style.transform = `translate3d(0, ${Math.round(p * -22)}px, 0) scale(${(1 - p * 0.03).toFixed(4)})`;
      }
      if (orb1) orb1.style.transform = `translate3d(-50%, ${Math.round(scrollY * 0.1)}px, 0)`;
      if (orb2) orb2.style.transform = `translate3d(0, ${Math.round(scrollY * -0.08)}px, 0)`;
      if (orb3) orb3.style.transform = `translate3d(0, ${Math.round(scrollY * 0.05)}px, 0)`;
    }

    let current = "top";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
        current = sec.getAttribute("data-section") || current;
      }
    }
    for (const dot of railDots) {
      dot.classList.toggle("is-active", dot.getAttribute("data-rail") === current);
    }
    for (const link of navAnchors) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
    }
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Interactive delimiter demo
const delimOut = document.getElementById("delim-out");
const sampleItems = ["Deploy release", "heroui.com/docs", "INV-2026-0841"];
for (const btn of document.querySelectorAll("#delim-pills .delim-btn")) {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#delim-pills .delim-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const sep = btn.getAttribute("data-sep") || "\\n";
    if (delimOut) delimOut.textContent = sampleItems.join(sep);
  });
}

// Shortcuts macOS / Windows switcher
function selectKeyOs(os) {
  const key = os === "win" ? "win" : "mac";
  for (const btn of document.querySelectorAll("[data-key-os]")) {
    btn.classList.toggle("is-active", btn.getAttribute("data-key-os") === key);
  }
  for (const kbd of document.querySelectorAll("#shortcut-grid kbd")) {
    const val = kbd.getAttribute("data-" + key);
    if (val) kbd.textContent = val;
  }
}
for (const btn of document.querySelectorAll("[data-key-os]")) {
  btn.addEventListener("click", () => selectKeyOs(btn.getAttribute("data-key-os")));
}

// Checksum platform switcher & OS highlight
const SHA_BY_OS = {
  mac: "42ab485adb74d88817f9c12df139f5f1b41b3e6a83582c1e9d5dd372706de775",
  win: "860fe02427b7f86ccb1274af47fa2df37892ac0179f5e22d97df541e24dad6bf",
};
const copyBtn = document.getElementById("copy-sha");
const shaText = document.getElementById("sha-text");
function selectShaOs(os) {
  const key = os === "win" ? "win" : "mac";
  if (shaText) shaText.textContent = SHA_BY_OS[key];
  for (const btn of document.querySelectorAll("[data-sha-os]")) {
    btn.classList.toggle("is-active", btn.getAttribute("data-sha-os") === key);
  }
}
for (const btn of document.querySelectorAll("[data-sha-os]")) {
  btn.addEventListener("click", () => selectShaOs(btn.getAttribute("data-sha-os")));
}
if (/Windows/i.test(navigator.userAgent)) {
  selectShaOs("win");
  selectKeyOs("win");
  for (const [m, w] of [["hero-dl-mac", "hero-dl-win"], ["dl-mac", "dl-win"]]) {
    const macEl = document.getElementById(m);
    const winEl = document.getElementById(w);
    if (macEl && winEl) {
      macEl.classList.replace("btn-primary", "btn-ghost");
      winEl.classList.replace("btn-ghost", "btn-primary");
    }
  }
}
copyBtn?.addEventListener("click", async () => {
  if (!shaText) return;
  try {
    await navigator.clipboard.writeText(shaText.textContent || "");
    const lang = document.documentElement.dataset.lang === "id" ? "id" : "en";
    copyBtn.textContent = DICT[lang]["dl.copied"];
    setTimeout(() => {
      copyBtn.textContent = DICT[lang]["dl.copy"];
    }, 1500);
  } catch {}
});
