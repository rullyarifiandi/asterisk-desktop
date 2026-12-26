const DICT = {
  en: {
    "motion.pause": "Pause motion",
    "motion.play": "Play motion",
    "multi.tryHint": "Select cards in the order you want to paste them.",
    "lib.lockedTitle": "Locked pinboard",
    "lib.lockedSub": "Preview a Touch ID unlock using sample clips.",
    "lib.unlockBtn": "Simulate unlock",
    "demo.zoom": "Enlarge",
    "demo.close": "Close",
    "demo.paste": "Paste",
    "demo.chars": "chars",
    "demo.star": "Favorite",
    "demo.search": "Search…",
    "prefs.nav": "Settings",
    "prefs.storageInfo": "Set a history limit and choose how long clips from each app stay on your Mac.",
    "prefs.storage": "Storage limits",
    "prefs.privacyInfo": "Exclude selected apps or skip text that matches a pattern you define.",
    "prefs.privacy": "Exclusions",
    "prefs.rulesInfo": "Use plain text in WhatsApp, keep formatting in Word and ask for confirmation in Terminal.",
    "prefs.rules": "Per-app rules",
    "prefs.dragInfo": "Drop files into the panel or hold Option while dragging to extract text from an image.",
    "prefs.drag": "Drag & drop",
    "prefs.title": "Decide what Paste remembers.",
    "wf.b5d": "Remove campaign tags from a copied URL. The search query stays intact so your reader lands on the same results.",
    "wf.b5t": "Share a clean link.",
    "wf.b5tag": "Research",
    "wf.b4d": "Open a template, enter the customer’s name and choose an order status. Quick-Fill shows the complete message as you type.",
    "wf.b4t": "Personalize a saved reply.",
    "wf.b4tag": "Support",
    "wf.b3d": "Select a color card and choose RGB, HSL or OKLCH. Check the result and paste it straight into your stylesheet.",
    "wf.b3t": "From a Figma swatch to CSS.",
    "wf.b3tag": "Design",
    "wf.b2d": "Map the columns in Paste Stack, then press ⌘V in each field. The account number keeps both leading zeros.",
    "wf.b2t": "Fill a form from one row.",
    "wf.b2tag": "Spreadsheets",
    "wf.b1d": "Select the response in Quick Panel and open Quick Actions. Preview the formatted JSON before pasting it into your editor.",
    "wf.b1t": "Inspect a JSON response.",
    "wf.b1tag": "Engineering",
    "demo.empty": "No matches. Try another search or filter.",
    "demo.all": "All",
    skip: "Skip to content",
    "rail.top": "Overview",
    "rail.notch": "Dynamic Island",
    "rail.cards": "Live preview",
    "rail.multi": "Multi-Paste",
    "rail.pinboards": "Pinboards",
    "rail.workflows": "Workflows",
    "rail.stack": "Search & Stack",
    "rail.shortcuts": "Shortcuts",
    "rail.privacy": "Privacy",
    "rail.download": "Download",
    "nav.notch": "Dynamic Island",
    "nav.cards": "Live preview",
    "nav.multi": "Multi-Paste",
    "nav.pinboards": "Pinboards",
    "nav.workflows": "Workflows",
    "nav.shortcuts": "Shortcuts",
    "nav.privacy": "Privacy",
    "nav.get": "Download",
    "hero.title": "Copy once.",
    "hero.end": "Paste anytime.",
    "hero.lead": "Find that link, image or snippet you copied earlier. Pin your favorites and paste several clips in order, all on your device.",
    "hero.downloadMac": "Download for macOS",
    "hero.downloadWin": "Download for Windows",
    "hero.hint": "Pick a card to paste it into the note.",
    "hero.clear": "Clear",
    "hero.note": "Quick note",
    "hero.text": "Text",
    "hero.link": "Link",
    "hero.color": "Color",
    "hero.image": "Image",

    "notch.eyebrow": "New in v0.3.0 · macOS Native Swift",
    "notch.title": "Open your clipboard from the notch.",
    "notch.desc": "Select the notch to open the panel. Search the cards, switch to Liquid Glass or move the panel to the bottom of the screen.",
    "notch.hoverCue": "Hover over the MacBook Notch to summon Dynamic Island",
    "notch.tabHistory": "History",
    "notch.tabFav": "★ Favorites",
    "notch.btnCollapse": "Collapse to Notch (Esc)",
    "notch.btnOpen": "Expand from Notch (⇧⌘V)",
    "notch.btnGlass": "Switch to Liquid Glass",
    "notch.btnBlack": "Switch to Pitch Black (#000)",
    "notch.btnFlip": "Flip Navbar to Bottom",
    "notch.btnTopNav": "Align Navbar with Notch",
    "notch.h1t": "Universal Drag Out & Safe FileVault",
    "notch.h1d": "Drag any file, image, PDF, audio, or video straight into other apps or drop files into Pinboards. APFS copy-on-write FileVault keeps files safe even if originals are deleted.",
    "notch.h2t": "Full Liquid Glass · Light & Dark",
    "notch.h2d": "Switch to the new Floating Media borderless theme for full macOS 26 Liquid Glass across Light & Dark Mode, or use OLED Pitch Black Dynamic Island.",
    "notch.h3t": "Native Preview for Code, PDF, Media & Web",
    "notch.h3d": "Press Space for a macOS speech-bubble preview with syntax-highlighted code, PDF, video, audio, live websites, arrow-key live switching, and instant inline text editing.",
    "notch.h4t": "On-Device Vision OCR & HIG Settings",
    "notch.h4d": "Extract text from images and scanned PDFs locally (⌘⇧O) ready to paste immediately, with redesigned macOS Settings, FileVault quota control, and 27 languages.",
    "hero.pause": "Pause",
    "hero.play": "Play",
    "hero.ch1": "1. ⇧⌘V Summon",
    "hero.ch2": "2. ⌘K Clean URL",
    "hero.ch3": "3. Multi-Paste",
    "hero.ch4": "4. Quick-Fill",
    "cards.eyebrow": "Live preview · macOS",
    "cards.title": "Try the Quick Panel.",
    "cards.desc": "Search the sample clips, mark a favorite or switch to Library. Click a card to paste it into the note without touching your clipboard.",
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
    "multi.title": "Pick the order. Paste in one go.",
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
    "lib.title": "Keep favorites on pinboards.",
    "lib.desc":
      "Keep templates, SQL queries, and brand assets in color-coded Pinboards. Powered by React Aria Virtualizer with 25-card auto-fetch so scrolling stays silky smooth at any history size.",
    "lib.f1t": "Per-pinboard Touch ID & Windows Hello",
    "lib.f1d": "Lock sensitive pinboards individually with your fingerprint or Windows Hello directly from the board menu.",
    "lib.f2t": "Auto-bump recently pasted",
    "lib.f2d": "Cards you just pasted float straight to #1 the next time you open Quick Panel.",
    "lib.f3t": "Smart storage retention",
    "lib.f3d": "Auto-clean history after 7, 30, 90, 120, 360 days, or keep forever with optional pinboard protection.",
    "wf.eyebrow": "Real-World Workflows",
    "wf.title": "Five ways to use Paste.",
    "wf.desc": "Explore the macOS panels with sample data. Select an image to enlarge it.",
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
    "keys.title": "Keep your hands on the keyboard.",
    "keys.desc":
      "Asterisk Paste starts automatically at login by default (configurable in Settings) and stays persistent with near-zero CPU until you call it.",
    "keys.k1": "Open default view anywhere",
    "keys.k2": "Open or capture to Paste Stack",
    "keys.k3": "Select multiple cards in order",
    "keys.k4": "Direct paste / Quick-Fill template",
    "keys.k5": "Paste as clean plain text",
    "keys.k6": "Instant quick-paste by slot",
    "keys.k7": "Focus search / toggle filters",
    "keys.k8": "Edit snippet before pasting",
    "keys.k9": "Paste Previous (2nd item, headless)",
    "keys.k10": "Quick Actions (Clean URL, PDF, JSON, WA)",
    "keys.k11": "Toggle 1-click Favorite (with Undo)",
    "keys.k12": "Quick Filter Chips by type/favorite",
    "priv.eyebrow": "Privacy & Localization",
    "priv.title": "Your history stays on your device.",
    "priv.desc":
      "Zero cloud sync, zero telemetry, zero accounts. Your clipboard database is encrypted on disk with SQLCipher using a 256-bit key stored in macOS Keychain or Windows Credential Manager.",
    "priv.f1t": "Lazy Dialog WebView & Lite Mode",
    "priv.f1d": "Cuts idle RAM by ~40–50% on low-end laptops, supports Lite Mode (zero blur/animations), Compact navbar, and ~0% idle CPU.",
    "priv.f2t": "Smart Secret Guard & Pastejacking Defense",
    "priv.f2d": "Auto-masks Private Keys & API tokens (60s expiry), blocks SSRF ports & hidden Terminal \\r/ANSI/Bidi chars, and wipes locked temp files immediately.",
    "priv.f3t": "27 languages built in",
    "priv.f3d": "Instant lazy-loaded localization including full RTL layout support for Arabic, Hebrew, Urdu, and Persian.",
    "dl.title": "Download Asterisk Paste 0.3.0",
    "dl.sub": "macOS 26+ Native Swift (v0.3.0 DMG) · Windows 10/11 x64 (v0.1.11 EXE)",
    "dl.btnMac": "macOS Apple Silicon v0.3.0 (.dmg)",
    "dl.btnWin": "Windows 10/11 x64 v0.1.11 (.exe)",
    "dl.copy": "Copy",
    "dl.copied": "Copied",
    "faq.label": "Quick answers",
    "faq.q1": "Does Asterisk Paste send my clipboard to any server?",
    "faq.a1": "Never. Everything stays encrypted locally on your device using SQLCipher AES-256. There is no cloud account and zero telemetry.",
    "faq.q2": "Does it start automatically when I turn on my computer?",
    "faq.a2": "Yes. Launch at startup is enabled by default on both macOS and Windows, and you can toggle it anytime in Settings under General.",
    "faq.q3": "How does direct paste on Enter work?",
    "faq.a3": "When you press Enter, Asterisk Paste writes your selected card(s) to the clipboard, returns focus to your previous app, and triggers Paste automatically.",
    "footer.desktop": "Asterisk Desktop →",
    "footer.top": "Back to top ↑",
  },
  id: {
    "motion.pause": "Jeda animasi",
    "motion.play": "Putar animasi",
    "multi.tryHint": "Pilih kartu sesuai urutan yang ingin kamu tempel.",
    "lib.lockedTitle": "Pinboard terkunci",
    "lib.lockedSub": "Coba simulasi Touch ID dengan data contoh.",
    "lib.unlockBtn": "Simulasikan buka kunci",
    "demo.zoom": "Perbesar",
    "demo.close": "Tutup",
    "demo.paste": "Tempel",
    "demo.chars": "karakter",
    "demo.star": "Favorit",
    "demo.search": "Cari…",
    "prefs.nav": "Pengaturan",
    "prefs.storageInfo": "Batasi ukuran riwayat dan tentukan masa simpan salinan dari setiap aplikasi di Mac.",
    "prefs.storage": "Batas penyimpanan",
    "prefs.privacyInfo": "Kecualikan aplikasi tertentu atau abaikan teks yang cocok dengan pola pilihanmu.",
    "prefs.privacy": "Pengecualian",
    "prefs.rulesInfo": "Gunakan teks polos di WhatsApp, pertahankan format di Word, dan minta konfirmasi di Terminal.",
    "prefs.rules": "Aturan per aplikasi",
    "prefs.dragInfo": "Lepas file di panel atau tahan Option saat menyeret gambar untuk mengambil teksnya.",
    "prefs.drag": "Seret dan lepas",
    "prefs.title": "Pilih yang ingin kamu simpan.",
    "wf.b5d": "Hapus penanda kampanye dari tautan yang disalin. Kata kunci pencarian tetap ada agar penerima melihat hasil yang sama.",
    "wf.b5t": "Bagikan tautan yang bersih.",
    "wf.b5tag": "Riset",
    "wf.b4d": "Buka templat, isi nama pelanggan, lalu pilih status pesanan. Quick-Fill menampilkan isi pesan saat kamu mengetik.",
    "wf.b4t": "Sesuaikan balasan untuk pelanggan.",
    "wf.b4tag": "Layanan pelanggan",
    "wf.b3d": "Pilih kartu warna dan ubah ke RGB, HSL, atau OKLCH. Periksa hasilnya lalu tempel langsung ke berkas CSS.",
    "wf.b3t": "Dari warna Figma ke CSS.",
    "wf.b3tag": "Desain",
    "wf.b2d": "Petakan kolom di Paste Stack, lalu tekan ⌘V di tiap kolom formulir. Dua angka nol di awal nomor akun tetap tersimpan.",
    "wf.b2t": "Isi formulir dari satu baris.",
    "wf.b2tag": "Spreadsheet",
    "wf.b1d": "Pilih respons di Quick Panel dan buka Aksi Cepat. Periksa hasil format JSON sebelum menempelkannya ke editor.",
    "wf.b1t": "Periksa respons JSON.",
    "wf.b1tag": "Pemrograman",
    "demo.empty": "Tidak ada hasil. Coba kata kunci atau filter lain.",
    "demo.all": "Semua",
    skip: "Loncat ke konten",
    "rail.top": "Ringkasan",
    "rail.notch": "Dynamic Island",
    "rail.cards": "Coba langsung",
    "rail.multi": "Multi-Paste",
    "rail.pinboards": "Pinboard",
    "rail.workflows": "Alur Kerja",
    "rail.stack": "Cari & Stack",
    "rail.shortcuts": "Pintasan",
    "rail.privacy": "Privasi",
    "rail.download": "Unduh",
    "nav.notch": "Dynamic Island",
    "nav.cards": "Coba langsung",
    "nav.multi": "Multi-Paste",
    "nav.pinboards": "Pinboard",
    "nav.workflows": "Alur Kerja",
    "nav.shortcuts": "Pintasan",
    "nav.privacy": "Privasi",
    "nav.get": "Unduh",
    "hero.title": "Sekali salin.",
    "hero.end": "Tempel kapan saja.",
    "hero.lead": "Temukan lagi tautan, gambar, atau teks yang pernah disalin. Sematkan favorit dan tempel beberapa item sekaligus sesuai urutan. Semuanya tersimpan di perangkatmu.",
    "hero.downloadMac": "Unduh untuk macOS",
    "hero.downloadWin": "Unduh untuk Windows",
    "hero.hint": "Pilih kartu untuk menempelkannya ke catatan.",
    "hero.clear": "Kosongkan",
    "hero.note": "Catatan singkat",
    "hero.text": "Teks",
    "hero.link": "Tautan",
    "hero.color": "Warna",
    "hero.image": "Gambar",

    "notch.eyebrow": "Baru di v0.3.0 · Native Swift macOS",
    "notch.title": "Buka clipboard dari notch Mac.",
    "notch.desc": "Pilih notch untuk membuka panel. Cari kartu, coba tampilan Liquid Glass, atau pindahkan panel ke bawah layar.",
    "notch.hoverCue": "Arahkan kursor ke Notch MacBook untuk memanggil Dynamic Island",
    "notch.tabHistory": "Riwayat",
    "notch.tabFav": "★ Favorit",
    "notch.btnCollapse": "Tutup ke Notch (Esc)",
    "notch.btnOpen": "Buka dari Notch (⇧⌘V)",
    "notch.btnGlass": "Ganti ke Liquid Glass",
    "notch.btnBlack": "Ganti ke Hitam Pekat (#000)",
    "notch.btnFlip": "Pindah Navbar ke Bawah",
    "notch.btnTopNav": "Sejajarkan Navbar di Notch",
    "notch.h1t": "Seret & Lepas Universal + FileVault Aman",
    "notch.h1d": "Seret file, gambar, PDF, audio, atau video langsung ke aplikasi lain atau drop file ke Pinboard. FileVault copy-on-write APFS menjaga file tetap utuh meski file asli dihapus.",
    "notch.h2t": "Tema Floating Media Liquid Glass (Terang & Gelap)",
    "notch.h2d": "Aktifkan tema borderless Floating Media dengan desain penuh Liquid Glass macOS 26 untuk Mode Terang & Gelap, atau gunakan Dynamic Island Hitam Pekat.",
    "notch.h3t": "Pratinjau Tooltip Native + Edit Langsung",
    "notch.h3d": "Tekan Spasi untuk pratinjau bergaya tooltip macOS lengkap dengan syntax highlighting kode, PDF, video, audio, website live, navigasi panah live, dan edit teks langsung.",
    "notch.h4t": "OCR Lokal Apple Vision & Pengaturan macOS HIG",
    "notch.h4d": "Ekstrak teks dari gambar & PDF hasil scan secara lokal (⌘⇧O) siap langsung ditempel, dilengkapi halaman Pengaturan macOS HIG, kuota FileVault, dan 27 bahasa.",
    "hero.pause": "Jeda",
    "hero.play": "Putar",
    "hero.ch1": "1. ⇧⌘V Buka Panel",
    "hero.ch2": "2. ⌘K Bersihkan URL",
    "hero.ch3": "3. Multi-Paste",
    "hero.ch4": "4. Quick-Fill",
    "cards.eyebrow": "Coba langsung · macOS",
    "cards.title": "Coba Quick Panel.",
    "cards.desc": "Cari contoh salinan, tandai favorit, atau beralih ke Library. Klik kartu untuk menempelkannya ke catatan tanpa mengubah clipboard perangkatmu.",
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
    "multi.title": "Atur urutan, lalu tempel sekaligus.",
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
    "lib.title": "Simpan favorit di pinboard.",
    "lib.desc":
      "Simpan template, query SQL, dan aset merek dalam Pinboard berwarna. Didukung React Aria Virtualizer dengan auto-fetch 25 kartu agar scroll selalu mulus.",
    "lib.f1t": "Touch ID & Windows Hello per pinboard",
    "lib.f1d": "Kunci pinboard sensitif satu per satu menggunakan sidik jari atau Windows Hello langsung dari menu pinboard.",
    "lib.f2t": "Kartu baru ditempel naik ke #1",
    "lib.f2d": "Kartu yang terakhir dipakai otomatis berada di urutan paling depan saat Quick Panel dibuka kembali.",
    "lib.f3t": "Retensi penyimpanan fleksibel",
    "lib.f3d": "Bersihkan otomatis setelah 7, 30, 90, 120, 360 hari, atau simpan selamanya dengan perlindungan pinboard.",
    "wf.eyebrow": "Alur Kerja Nyata",
    "wf.title": "Lima cara memakai Paste.",
    "wf.desc": "Jelajahi panel macOS dengan data contoh. Pilih gambar untuk memperbesarnya.",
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
    "keys.title": "Akses clipboard lewat keyboard.",
    "keys.desc":
      "Asterisk Paste aktif otomatis saat perangkat menyala secara default (dapat diubah di Pengaturan) dan berjalan hening dengan konsumsi CPU mendekati nol.",
    "keys.k1": "Buka tampilan default di mana saja",
    "keys.k2": "Buka atau tambah ke Paste Stack",
    "keys.k3": "Pilih banyak kartu berurutan",
    "keys.k4": "Tempel langsung / Quick-Fill template",
    "keys.k5": "Tempel sebagai teks polos bersih",
    "keys.k6": "Tempel cepat sesuai nomor urut",
    "keys.k7": "Fokus pencarian / buka filter",
    "keys.k8": "Edit cuplikan sebelum menempel",
    "keys.k9": "Tempel Sebelumnya (item ke-2, tanpa panel)",
    "keys.k10": "Aksi Cepat (Bersihkan URL, PDF, JSON, WA)",
    "keys.k11": "Toggle Favorit 1-klik (dengan Undo)",
    "keys.k12": "Quick Filter Chips per jenis/favorit",
    "priv.eyebrow": "Privasi & Lokalisasi",
    "priv.title": "Riwayat tetap di perangkatmu.",
    "priv.desc":
      "Tanpa cloud sync, tanpa telemetri, tanpa akun. Database clipboard terenkripsi di disk dengan SQLCipher menggunakan kunci 256-bit di Keychain macOS atau Windows Credential Manager.",
    "priv.f1t": "Lazy Dialog WebView & Mode Ringan",
    "priv.f1d": "Menghemat ~40–50% RAM idle di laptop low-end, mendukung Mode Ringan (tanpa blur/animasi), navbar Ringkas, dan ~0% CPU saat idle.",
    "priv.f2t": "Smart Secret Guard & Proteksi Pastejacking",
    "priv.f2d": "Otomatis menyamarkan Private Key & API token (hapus 60 dtk), memblokir port SSRF & karakter tersembunyi \\r/ANSI/Bidi di Terminal, serta menghapus temp terkunci seketika.",
    "priv.f3t": "27 bahasa bawaan",
    "priv.f3d": "Lokalisasi lazy-loaded instan termasuk dukungan penuh tata letak RTL untuk Arab, Ibrani, Urdu, dan Persia.",
    "dl.title": "Unduh Asterisk Paste 0.3.0",
    "dl.sub": "macOS 26+ Native Swift (v0.3.0 DMG) · Windows 10/11 x64 (v0.1.11 EXE)",
    "dl.btnMac": "macOS Apple Silicon v0.3.0 (.dmg)",
    "dl.btnWin": "Windows 10/11 x64 v0.1.11 (.exe)",
    "dl.copy": "Salin",
    "dl.copied": "Disalin",
    "faq.label": "Pertanyaan singkat",
    "faq.q1": "Apakah Asterisk Paste mengirim clipboard saya ke server?",
    "faq.a1": "Tidak pernah. Semua data tetap terenkripsi lokal di perangkat Anda menggunakan SQLCipher AES-256. Tanpa akun cloud dan tanpa telemetri.",
    "faq.q2": "Apakah otomatis berjalan saat komputer menyala?",
    "faq.a2": "Ya. Fitur jalankan otomatis saat startup aktif secara default di macOS maupun Windows, dan bisa dimatikan kapan saja lewat Pengaturan → Umum.",
    "faq.q3": "Bagaimana cara kerja tempel langsung saat tekan Enter?",
    "faq.a3": "Saat Anda menekan Enter, Asterisk Paste menyalin kartu terpilih ke clipboard, mengembalikan fokus ke aplikasi sebelumnya, lalu memicu Paste secara otomatis.",
    "footer.desktop": "Asterisk Desktop →",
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
  document.dispatchEvent(new Event("languagechange"));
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

for (const link of document.querySelectorAll("[data-shortcut]")) {
  link.addEventListener("click", () => selectKeyOs(link.dataset.shortcut));
}

// Checksum platform switcher & OS highlight
const SHA_BY_OS = {
  mac: "d7e0f9b2e480091ea039c8049be9cd5048bb7049da2ba5bd27e07b6800fbd4b1",
  win: "e62a8efb992c47a4db9290e43faded714dd1efeb49ea816d12b6f4232f5e130c",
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

// The decorative loop is independent of the product film and its chapter controls.
function initBackdrop() {
  const film = document.getElementById("ambient-film");
  const control = document.getElementById("motion-control");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = !preference.matches && !navigator.connection?.saveData;
  let visible = false;
  function update() {
    const label = DICT[document.documentElement.lang][enabled ? "motion.pause" : "motion.play"];
    control.setAttribute("aria-label", label);
    control.querySelector("span").textContent = label;
    control.closest(".hero").classList.toggle("has-motion", enabled);
    if (!visible || document.hidden || !enabled) {
      film.pause();
      return;
    }
    if (!film.src) film.src = film.dataset.src;
    film.play().catch(error => {
      if (error.name === "AbortError") return;
      enabled = false;
      update();
    });
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(film);
  control.addEventListener("click", () => {
    enabled = !enabled;
    update();
  });
  preference.addEventListener("change", () => {
    enabled = !preference.matches && !navigator.connection?.saveData;
    update();
  });
  document.addEventListener("visibilitychange", update);
  document.addEventListener("languagechange", update);
  update();
  control.hidden = false;
}
initBackdrop();

// Hero hands-on video controls & chapter sync
const heroVideo = document.getElementById("hero-video");
const heroToggle = document.getElementById("hero-video-toggle");
const heroToggleLbl = document.getElementById("hero-video-toggle-label");
const heroChapters = [...document.querySelectorAll("#hero-chapters .v-chap")];
if (heroVideo) {
  const syncToggle = () => {
    const lang = document.documentElement.dataset.lang === "id" ? "id" : "en";
    if (heroToggleLbl)
      heroToggleLbl.textContent = DICT[lang][heroVideo.paused ? "hero.play" : "hero.pause"];
    heroToggle.setAttribute("aria-label", heroToggleLbl.textContent);
  };
  syncToggle();
  document.addEventListener("languagechange", syncToggle);
  heroToggle?.addEventListener("click", () => {
    if (heroVideo.paused) heroVideo.play().catch(syncToggle);
    else heroVideo.pause();
    syncToggle();
  });
  let resumeVideo = !reduced;
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (resumeVideo) heroVideo.play().catch(syncToggle);
    } else {
      resumeVideo = !heroVideo.paused;
      heroVideo.pause();
    }
  });
  visibility.observe(heroVideo);
  heroVideo.addEventListener("play", syncToggle);
  heroVideo.addEventListener("pause", syncToggle);
  heroVideo.addEventListener("timeupdate", () => {
    const t = heroVideo.currentTime || 0;
    for (const btn of heroChapters) {
      const s = Number(btn.dataset.start || 0);
      const e = Number(btn.dataset.end || 16);
      btn.classList.toggle("is-active", t >= s && t < e);
    }
  });
  for (const btn of heroChapters) {
    btn.addEventListener("click", () => {
      heroVideo.currentTime = Number(btn.dataset.seek || 0);
      if (heroVideo.paused) heroVideo.play().catch(syncToggle);
    });
  }
}

// Interactive Dynamic Island / Notch Showcase (Hover-to-open like Boring.Notch)
const notchDemo = document.getElementById("notch-demo");
if (notchDemo) {
  const diShell = document.getElementById("di-shell");
  const trigger = document.getElementById("di-notch-trigger");
  const btnToggle = document.getElementById("di-btn-toggle");
  const btnGlass = document.getElementById("di-btn-glass");
  const btnFlip = document.getElementById("di-btn-flip");
  const searchInput = document.getElementById("di-search-input");
  const cardsWrap = document.getElementById("di-cards-wrap");
  const cards = [...document.querySelectorAll("#di-cards .di-card")];
  const boardTabs = [...document.querySelectorAll("[data-di-board]")];
  let activeBoard = "all";
  let pinnedOpen = false;
  let leaveTimer = null;

  function syncNotchLabels() {
    const lang = document.documentElement.dataset.lang === "id" ? "id" : "en";
    const isOpen = notchDemo.dataset.open === "true";
    const isGlass = notchDemo.dataset.glass === "true";
    const isBottom = notchDemo.dataset.bottom === "true";
    if (trigger) trigger.setAttribute("aria-expanded", String(isOpen));
    if (btnToggle) {
      btnToggle.textContent = DICT[lang][isOpen ? "notch.btnCollapse" : "notch.btnOpen"];
      btnToggle.classList.toggle("is-active", isOpen);
    }
    if (btnGlass) {
      btnGlass.textContent = DICT[lang][isGlass ? "notch.btnBlack" : "notch.btnGlass"];
      btnGlass.classList.toggle("is-active", isGlass);
    }
    if (btnFlip) {
      btnFlip.textContent = DICT[lang][isBottom ? "notch.btnTopNav" : "notch.btnFlip"];
      btnFlip.classList.toggle("is-active", isBottom);
    }
  }

  function syncDemoScrollShadow() {
    if (!cardsWrap) return;
    cardsWrap.dataset.leftScroll = String(cardsWrap.scrollLeft > 4);
    cardsWrap.dataset.rightScroll = String(
      cardsWrap.scrollLeft + cardsWrap.clientWidth < cardsWrap.scrollWidth - 4,
    );
  }

  function setOpen(open) {
    notchDemo.dataset.open = open ? "true" : "false";
    syncNotchLabels();
    if (open) setTimeout(syncDemoScrollShadow, 360);
  }

  function filterDemoCards() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    for (const c of cards) {
      const boards = (c.dataset.board || "").split(" ");
      const text = (c.dataset.text || "").toLowerCase();
      const matchBoard = activeBoard === "all" || boards.includes(activeBoard);
      const matchQuery = !q || text.includes(q);
      c.classList.toggle("is-hidden", !(matchBoard && matchQuery));
    }
    requestAnimationFrame(syncDemoScrollShadow);
  }

  // Hover-to-open directly on the MacBook Notch / Dynamic Island shell
  diShell?.addEventListener("mouseenter", () => {
    clearTimeout(leaveTimer);
    setOpen(true);
  });
  diShell?.addEventListener("mouseleave", () => {
    if (pinnedOpen || document.activeElement === searchInput) return;
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => setOpen(false), 240);
  });

  // Click fallback / pin toggle
  trigger?.addEventListener("click", () => {
    pinnedOpen = notchDemo.dataset.open !== "true";
    setOpen(pinnedOpen);
  });
  btnToggle?.addEventListener("click", () => {
    pinnedOpen = notchDemo.dataset.open !== "true";
    setOpen(pinnedOpen);
  });
  btnGlass?.addEventListener("click", () => {
    notchDemo.dataset.glass = notchDemo.dataset.glass === "true" ? "false" : "true";
    if (notchDemo.dataset.open !== "true") {
      pinnedOpen = true;
      setOpen(true);
    }
    syncNotchLabels();
  });
  btnFlip?.addEventListener("click", () => {
    notchDemo.dataset.bottom = notchDemo.dataset.bottom === "true" ? "false" : "true";
    if (notchDemo.dataset.open !== "true") {
      pinnedOpen = true;
      setOpen(true);
    }
    syncNotchLabels();
  });

  for (const tab of boardTabs) {
    tab.addEventListener("click", () => {
      activeBoard = tab.dataset.diBoard || "all";
      for (const b of boardTabs) b.classList.toggle("is-active", b === tab);
      filterDemoCards();
    });
  }
  searchInput?.addEventListener("input", filterDemoCards);
  searchInput?.addEventListener("blur", () => {
    if (!pinnedOpen && !diShell?.matches(":hover")) {
      leaveTimer = setTimeout(() => setOpen(false), 220);
    }
  });
  for (const card of cards) {
    card.addEventListener("click", () => {
      for (const c of cards) c.classList.toggle("is-selected", c === card);
    });
  }
  cardsWrap?.addEventListener("scroll", syncDemoScrollShadow, { passive: true });
  window.addEventListener("resize", syncDemoScrollShadow);
  document.addEventListener("languagechange", syncNotchLabels);
  syncNotchLabels();
}

// Hands-On Interactive Multi-Select Demo
const multiDemo = document.getElementById("multi-demo");
if (multiDemo) {
  const mCards = [...multiDemo.querySelectorAll(".ip-card")];
  const mCount = document.getElementById("multi-paste-count");
  const mBar = document.getElementById("multi-actionbar");
  const mClear = document.getElementById("multi-clear");
  const delimOutEl = document.getElementById("delim-out");
  let queue = mCards.slice(0, 3);

  function syncMulti() {
    mCards.forEach((c) => {
      const idx = queue.indexOf(c);
      c.classList.toggle("is-queued", idx !== -1);
      const badge = c.querySelector(".ip-badge");
      if (badge) badge.textContent = idx !== -1 ? String(idx + 1) : "";
    });
    if (mCount) mCount.textContent = `Paste ${queue.length}`;
    if (mBar) mBar.classList.toggle("is-empty", queue.length === 0);
    if (delimOutEl) {
      const activeSep = document.querySelector("#delim-pills .delim-btn.is-active")?.getAttribute("data-sep") || "\\n";
      const vals = queue.length ? queue.map((c) => c.dataset.multiVal) : ["Select cards above…"];
      delimOutEl.textContent = vals.join(activeSep);
    }
  }

  mCards.forEach((c) => {
    c.addEventListener("click", () => {
      const idx = queue.indexOf(c);
      if (idx !== -1) queue.splice(idx, 1);
      else queue.push(c);
      syncMulti();
    });
  });
  mClear?.addEventListener("click", () => {
    queue = [];
    syncMulti();
  });
  for (const b of document.querySelectorAll("#delim-pills .delim-btn")) {
    b.addEventListener("click", () => setTimeout(syncMulti, 0));
  }
  syncMulti();
}

// Hands-On Interactive Library & Touch ID Vault Demo
const libDemo = document.getElementById("lib-demo");
if (libDemo) {
  const lTabs = [...libDemo.querySelectorAll("[data-lib-tab]")];
  const lCards = [...libDemo.querySelectorAll(".ilib-card")];
  const lLock = document.getElementById("ilib-lock");
  const lUnlockBtn = document.getElementById("ilib-unlock-btn");
  const lStatus = document.getElementById("ilib-status");
  let vaultUnlocked = false;

  function showLibTab(tab) {
    lTabs.forEach((b) => b.classList.toggle("is-active", b.dataset.libTab === tab));
    const isVaultLocked = tab === "vault" && !vaultUnlocked;
    lLock?.classList.toggle("is-hidden", !isVaultLocked);
    const targetCat = tab === "vault" ? (vaultUnlocked ? "vault-open" : "__none__") : tab;
    let visible = 0;
    lCards.forEach((c) => {
      const show = c.dataset.libCat === targetCat;
      c.classList.toggle("is-hidden", !show);
      if (show) visible++;
    });
    if (lStatus) lStatus.textContent = isVaultLocked ? "Locked" : `${visible} clips`;
  }

  lTabs.forEach((b) => b.addEventListener("click", () => showLibTab(b.dataset.libTab)));
  lUnlockBtn?.addEventListener("click", () => {
    vaultUnlocked = true;
    showLibTab("vault");
  });
  showLibTab("work");
}

// Hands-On Interactive Settings Demo
const settingsDemo = document.getElementById("settings-demo");
if (settingsDemo) {
  const sNavs = [...settingsDemo.querySelectorAll("[data-set-tab]")];
  const sPanes = [...settingsDemo.querySelectorAll("[data-set-pane]")];
  const sSwatches = [...settingsDemo.querySelectorAll("[data-set-accent]")];

  sNavs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.setTab;
      sNavs.forEach((b) => b.classList.toggle("is-active", b === btn));
      sPanes.forEach((p) => p.classList.toggle("is-hidden", p.dataset.setPane !== tab));
    });
  });
  sSwatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      sSwatches.forEach((b) => b.classList.toggle("is-active", b === btn));
      settingsDemo.style.setProperty("--iset-accent", btn.dataset.setAccent || "#3b82f6");
    });
  });
}

// Quick Panel sandbox. Only sample data goes into the note.
function initQuickPanel() {
  const panel = document.getElementById("live-panel");
  const strip = document.getElementById("demo-clips");
  const search = document.getElementById("demo-query");
  const layout = document.getElementById("demo-layout");
  const note = document.getElementById("note-content");
  const hint = note.firstElementChild;
  const clear = document.getElementById("clear-note");
  const samples = [
    { kind: "text", app: "Notes", text: "Release notes\nAsterisk Paste 0.3.0", work: true },
    { kind: "link", app: "Safari", text: "https://rullyarifiandi.github.io/asterisk-desktop/paste/", image: "./images/og-preview.jpg", fav: true, work: true },
    { kind: "color", app: "Figma", text: "#7770ED" },
    { kind: "image", app: "Finder", text: "Asterisk Desktop", image: "../images/og-preview.jpg", fav: true },
    { kind: "text", app: "Excel", text: "SUL-0042\n00819273\nVerified", work: true },
    { kind: "text", app: "Xcode", text: 'let version = "0.3.0"\nprint(version)', work: true },
  ];
  const translate = key => DICT[document.documentElement.lang][key];
  let selected = samples[0];
  function paste(item) {
    hint.hidden = true;
    const entry = document.createElement(item.kind === "image" ? "img" : "div");
    if (item.kind === "image") {
      entry.src = item.image;
      entry.alt = item.text;
    } else entry.textContent = item.text;
    note.append(entry);
    note.scrollTop = note.scrollHeight;
    clear.disabled = false;
    selected = item;
    samples.forEach(clip => clip.card.classList.toggle("selected", clip === selected));
  }
  function filter() {
    const kind = panel.querySelector('[data-kind][aria-pressed="true"]').dataset.kind;
    const scope = panel.querySelector('[data-scope][aria-pressed="true"]').dataset.scope;
    const query = search.value.trim().toLowerCase();
    for (const clip of samples) {
      const content = [clip.app, clip.text, translate("hero." + clip.kind)].join(" ");
      clip.card.hidden = (kind !== "all" && kind !== clip.kind) ||
        (scope !== "all" && !clip[scope]) || !content.toLowerCase().includes(query);
    }
    const first = samples.find(clip => !clip.card.hidden);
    document.getElementById("demo-empty").hidden = Boolean(first);
    if (first && selected.card.hidden) selected = first;
    samples.forEach(clip => clip.card.classList.toggle("selected", clip === selected));
  }
  for (const item of samples) {
    const card = document.createElement("article");
    item.card = card;
    card.className = "demo-clip " + item.kind;
    card.dataset.app = item.app;
    card.innerHTML = `
      <button type="button" class="clip-paste">
        <span class="clip-header"><b data-i18n="hero.${item.kind}"></b><small>${item.app}</small><i aria-hidden="true">${item.app[0]}</i></span>
        <span class="clip-preview">${item.image ? '<img alt="" src="' + item.image + '">' : ""}
          ${item.kind === "image" ? "" : "<strong>" + (item.kind === "link" ? "Asterisk Paste" : item.text) + "</strong>"}
        </span>
        <span class="clip-meta">${item.image ? (item.kind === "image" ? "1200 × 630" : "rullyarifiandi.github.io") : item.text.length + ' <span data-i18n="demo.chars"></span>'}</span>
      </button>
      <button type="button" class="clip-star"></button>`;
    card.querySelector(".clip-paste").addEventListener("click", () => paste(item));
    const star = card.querySelector(".clip-star");
    function syncStar() {
      star.setAttribute("aria-pressed", String(Boolean(item.fav)));
      star.textContent = item.fav ? "★" : "☆";
    }
    syncStar();
    star.addEventListener("click", () => {
      item.fav = !item.fav;
      syncStar();
      filter();
      if (card.hidden) panel.querySelector('[data-scope="fav"]').focus();
    });
    strip.append(card);
  }
  for (const attr of ["data-scope", "data-kind"]) {
    const buttons = panel.querySelectorAll("[" + attr + "]");
    for (const button of buttons) button.addEventListener("click", () => {
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      strip.scrollLeft = 0;
      filter();
    });
  }
  strip.addEventListener("keydown", event => {
    if (!event.target.matches(".clip-paste")) return;
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    const visible = [...strip.querySelectorAll(".demo-clip:not([hidden]) .clip-paste")];
    visible[visible.indexOf(event.target) + direction]?.focus();
  });
  strip.addEventListener("focusin", event => {
    if (!event.target.matches(".clip-paste")) return;
    selected = samples.find(clip => clip.card.contains(event.target));
    samples.forEach(clip => clip.card.classList.toggle("selected", clip === selected));
  });
  layout.addEventListener("change", () => strip.classList.toggle("library", layout.selectedIndex === 1));
  clear.addEventListener("click", () => {
    note.replaceChildren(hint);
    hint.hidden = false;
    clear.disabled = true;
  });
  search.addEventListener("input", filter);
  search.addEventListener("keydown", event => {
    if (event.key === "Enter" && !selected.card.hidden) paste(selected);
  });
  function localize() {
    search.placeholder = translate("demo.search");
    search.setAttribute("aria-label", search.placeholder);
    strip.querySelectorAll("[data-i18n]").forEach(el => el.textContent = translate(el.dataset.i18n));
    for (const item of samples) {
      item.card.querySelector(".clip-paste").title = translate("demo.paste") + " · " + item.app;
      item.card.querySelector(".clip-star").setAttribute("aria-label", translate("demo.star") + " · " + item.app);
    }
    filter();
  }
  document.addEventListener("languagechange", localize);
  localize();
}
initQuickPanel();

// SwiftUI showcases stay on the selected example until the visitor switches.
function initShowcases() {
  for (const [buttons, views] of [["[data-uc]", "[data-uc-panel]"], ["[data-pref]", ".prefs-stage .native-shot"]]) {
    const controls = document.querySelectorAll(buttons);
    const panels = document.querySelectorAll(views);
    controls.forEach((control, index) => control.addEventListener("click", () => {
      controls.forEach(button => button.setAttribute("aria-pressed", String(button === control)));
      panels.forEach((panel, i) => panel.hidden = i !== index);
    }));
  }
  const viewer = document.getElementById("shot-viewer");
  const close = viewer.querySelector("button");
  const shots = document.querySelectorAll("[data-shot]");
  function localize() {
    const lang = document.documentElement.lang;
    close.setAttribute("aria-label", DICT[lang]["demo.close"]);
    for (const shot of shots) {
      const image = shot.querySelector("img");
      image.src = "./images/native/" + shot.dataset.shot + "-" + lang + ".webp";
      const title = shot.closest(".uc-slide")?.querySelector("h3") ||
        document.querySelector('[data-pref="' + shot.dataset.shot + '"] strong');
      image.alt = title.textContent;
      shot.setAttribute("aria-label", DICT[lang]["demo.zoom"] + " · " + image.alt);
    }
  }
  document.addEventListener("languagechange", localize);
  localize();
  for (const shot of shots) shot.addEventListener("click", () => {
    viewer.querySelector("img").replaceWith(shot.querySelector("img").cloneNode());
    viewer.showModal();
    viewer.scrollTo(0, 0);
  });
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
initShowcases();
