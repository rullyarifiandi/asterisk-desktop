const DICT = {
  en: {
    skip: "Skip to content",
    "nav.multi": "Multi-Paste",
    "nav.library": "Library",
    "nav.privacy": "Privacy",
    "nav.download": "Download",
    "nav.get": "Download macOS",
    "hero.badge": "macOS 13+ Apple Silicon, 6.9 MB native",
    "hero.title": "Your macOS clipboard, ready in one keystroke.",
    "hero.lead":
      "Open Quick Panel with ⇧⌘V, pick one or ten items, press Enter, and paste directly into Excel, VS Code, or any app. Encrypted locally with SQLCipher.",
    "hero.download": "Download DMG v0.1.5",
    "hero.explore": "See it in action",
    "metric.search": "FTS5 trigram search",
    "metric.sleep": "Adaptive background sleep",
    "metric.lang": "Languages + RTL",
    "metric.enc": "SQLCipher + Keychain",
    "multi.title": "Select multiple cards. Paste them in order.",
    "multi.desc":
      "Hold Shift with arrow keys or Cmd-click across cards to queue items in exact order. Press Enter once to paste directly into Excel rows, Slack, or your editor using your preferred delimiter.",
    "multi.delimLabel": "Custom delimiter on Enter:",
    "lib.title": "Rich previews, virtualized to thousands of clips.",
    "lib.desc":
      "URLs automatically render with Open Graph banners and titles. Images fill their cards edge to edge. Powered by React Aria Virtualizer with 25-card auto-fetch so scrolling never stutters.",
    "lib.f1t": "Per-pinboard Apple Touch ID",
    "lib.f1d": "Lock any pinboard with your fingerprint directly from its menu.",
    "lib.f2t": "Auto-bump recently pasted",
    "lib.f2d": "Cards you just pasted float straight to #1 the next time you press ⇧⌘V.",
    "lib.f3t": "Smart storage retention",
    "lib.f3d":
      "Keep history for 7, 30, 90, 120, 360 days, or forever — with optional pinboard protection.",
    "priv.title": "Private by architecture. Silent in the background.",
    "priv.desc":
      "Zero cloud sync, zero telemetry. Your clipboard database is encrypted with SQLCipher using a key stored in macOS Keychain, and automatically ignores password managers and OTP codes.",
    "priv.f1t": "Adaptive background sleep",
    "priv.f1d":
      "Backs off to near-zero CPU when idle, yet wakes in 0 ms the instant you press ⇧⌘V.",
    "priv.f2t": "Hideable menu bar icon",
    "priv.f2d":
      "Keep your menu bar clean while Asterisk Paste stays persistent in the background.",
    "priv.f3t": "27 languages built in",
    "priv.f3d":
      "Instant lazy-loaded localization including full RTL support for Arabic, Hebrew, Urdu, and Persian.",
    "dl.title": "Download Asterisk Paste 0.1.5",
    "dl.sub": "macOS 13 Ventura or later, Apple Silicon (arm64), 6.9 MB DMG",
    "dl.btn": "Download Asterisk-Paste-0.1.5-arm64.dmg",
    "dl.notes": "Release notes",
    "dl.copy": "Copy",
    "dl.copied": "Copied",
    "dl.suite": "Also in Asterisk Suite",
    "dl.suiteDesc":
      "Local HTTPS stacks, dual-pane SFTP servers, split terminals, API Studio, and 3M-row Database Studio.",
    "dl.suiteCta": "Explore Asterisk Desktop →",
  },
  id: {
    skip: "Loncat ke konten",
    "nav.multi": "Multi-Paste",
    "nav.library": "Library",
    "nav.privacy": "Privasi",
    "nav.download": "Unduh",
    "nav.get": "Unduh macOS",
    "hero.badge": "macOS 13+ Apple Silicon, 6,9 MB native",
    "hero.title": "Clipboard macOS Anda, siap dalam satu tombol.",
    "hero.lead":
      "Buka Quick Panel lewat ⇧⌘V, pilih satu atau sepuluh kartu, tekan Enter, lalu langsung tertempel ke Excel, VS Code, atau aplikasi apa pun. Terenkripsi lokal dengan SQLCipher.",
    "hero.download": "Unduh DMG v0.1.5",
    "hero.explore": "Lihat fiturnya",
    "metric.search": "Pencarian trigram FTS5",
    "metric.sleep": "Adaptive sleep di background",
    "metric.lang": "Bahasa + RTL",
    "metric.enc": "SQLCipher + Keychain",
    "multi.title": "Pilih banyak kartu. Tempel sesuai urutan.",
    "multi.desc":
      "Tahan Shift + tombol arah atau Cmd-klik beberapa kartu untuk mengantrekan pilihan secara berurutan. Tekan Enter sekali untuk langsung menempel ke sel Excel atau editor dengan pemisah pilihan Anda.",
    "multi.delimLabel": "Pemisah kustom saat Enter:",
    "lib.title": "Pratinjau kaya, tervirtualisasi hingga ribuan salinan.",
    "lib.desc":
      "URL otomatis menampilkan banner Open Graph dan judul halaman. Gambar tampil penuh memenuhi kartu. Didukung React Aria Virtualizer dan auto-fetch 25 kartu agar scroll selalu mulus.",
    "lib.f1t": "Apple Touch ID per pinboard",
    "lib.f1d": "Kunci pinboard mana saja dengan sidik jari langsung dari menunya.",
    "lib.f2t": "Kartu baru ditempel naik ke #1",
    "lib.f2d": "Kartu yang terakhir dipakai otomatis berada di urutan teratas saat ⇧⌘V dibuka lagi.",
    "lib.f3t": "Retensi penyimpanan fleksibel",
    "lib.f3d":
      "Atur retensi 7, 30, 90, 120, 360 hari, atau selamanya dengan opsi melindungi item pinboard.",
    "priv.title": "Privat sejak arsitektur. Hening di latar belakang.",
    "priv.desc":
      "Tanpa cloud sync, tanpa telemetri. Database clipboard terenkripsi SQLCipher dengan kunci di macOS Keychain, serta otomatis mengabaikan password manager dan kode OTP.",
    "priv.f1t": "Adaptive background sleep",
    "priv.f1d":
      "Konsumsi CPU mendekati nol saat idle, namun langsung bangun dalam 0 ms begitu ⇧⌘V ditekan.",
    "priv.f2t": "Ikon bar menu dapat disembunyikan",
    "priv.f2d":
      "Jaga bar menu tetap bersih sementara Asterisk Paste tetap aktif di latar belakang.",
    "priv.f3t": "27 bahasa bawaan",
    "priv.f3d":
      "Lokalisasi lazy-loaded instan termasuk dukungan penuh RTL untuk Arab, Ibrani, Urdu, dan Persia.",
    "dl.title": "Unduh Asterisk Paste 0.1.5",
    "dl.sub": "macOS 13 Ventura atau lebih baru, Apple Silicon (arm64), 6,9 MB DMG",
    "dl.btn": "Unduh Asterisk-Paste-0.1.5-arm64.dmg",
    "dl.notes": "Catatan rilis",
    "dl.copy": "Salin",
    "dl.copied": "Disalin",
    "dl.suite": "Juga di Asterisk Suite",
    "dl.suiteDesc":
      "Stack HTTPS lokal, server SFTP dua panel, terminal split, API Studio, dan Database Studio 3 juta baris.",
    "dl.suiteCta": "Lihat Asterisk Desktop →",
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
  if (meta) meta.setAttribute("content", next === "violet-light" ? "#faf8ff" : "#0b0814");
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
  { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Scroll progress bar, subtle parallax & chapter spy
const progressBar = document.getElementById("progress-bar");
const heroStage = document.getElementById("hero-stage");
const orb1 = document.getElementById("orb-1");
const orb2 = document.getElementById("orb-2");
const sections = [...document.querySelectorAll("[data-section]")];
const railDots = [...document.querySelectorAll("[data-rail]")];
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
      if (heroStage && scrollY < 900) {
        const p = scrollY / 900;
        heroStage.style.transform = `translate3d(0, ${Math.round(p * -18)}px, 0) scale(${(1 - p * 0.025).toFixed(4)})`;
      }
      if (orb1) orb1.style.transform = `translate3d(-50%, ${Math.round(scrollY * 0.12)}px, 0)`;
      if (orb2) orb2.style.transform = `translate3d(0, ${Math.round(scrollY * -0.09)}px, 0)`;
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

// Copy SHA-256
const copyBtn = document.getElementById("copy-sha");
const shaText = document.getElementById("sha-text");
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
