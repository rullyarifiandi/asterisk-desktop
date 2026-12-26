const DICT = {
  en: {
    skip: "Skip to content",
    "rail.top": "Overview",
    "rail.notch": "Dynamic Island",
    "rail.cards": "Visual Cards",
    "rail.multi": "Multi-Paste",
    "rail.pinboards": "Pinboards",
    "rail.workflows": "Workflows",
    "rail.stack": "Search & Stack",
    "rail.shortcuts": "Shortcuts",
    "rail.privacy": "Privacy",
    "rail.download": "Download",
    "nav.notch": "Dynamic Island",
    "nav.cards": "Visual Cards",
    "nav.multi": "Multi-Paste",
    "nav.pinboards": "Pinboards",
    "nav.workflows": "Workflows",
    "nav.shortcuts": "Shortcuts",
    "nav.privacy": "Privacy",
    "nav.get": "Download",
    "hero.badge": "v0.3.0 Native Swift 6 macOS (Drag & Drop · Floating Media · OCR) · Windows v0.1.11",
    "hero.title": "The clipboard, as it should be.",
    "hero.lead":
      "Never lose a copied link, snippet, or file again. Press ⇧⌘V to summon Dynamic Island or Floating Media Liquid Glass, drag files straight into any app, preview with Space, or extract text via local OCR.",
    "hero.downloadMac": "Download macOS v0.3.0 (.dmg)",
    "hero.downloadWin": "Download Windows v0.1.11 (.exe)",
    "notch.eyebrow": "New in v0.3.0 · macOS Native Swift",
    "notch.title": "Born from your MacBook Notch. Try it live.",
    "notch.desc":
      "Click the Notch below to summon Asterisk Paste just like on your Mac. Smooth 2-stage spring morphing, notch-aligned controls, Pitch Black or Liquid Glass finish, and optional flipped bottom navbar.",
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
    "hero.scroll": "Scroll to explore",
    "hero.pause": "Pause",
    "hero.play": "Play",
    "hero.ch1": "1. ⇧⌘V Summon",
    "hero.ch2": "2. ⌘K Clean URL",
    "hero.ch3": "3. Multi-Paste",
    "hero.ch4": "4. Quick-Fill",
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
    "wf.b1t": "Format JSON, guard tokens, and prevent terminal pastejacking",
    "wf.b1d": "Press ⌘K to pretty-print or minify JSON in place. Smart Secret Guard auto-masks copied Private Keys and API tokens (expiring in 60s), while Terminal rules block hidden control characters.",
    "wf.p1a": "⌘K Quick Actions: JSON Pretty / Minify & URL Encode",
    "wf.p1b": "Smart Secret Guard: Private Keys, AWS, GitHub & OpenAI tokens",
    "wf.p1c": "Pastejacking Guard: blocks hidden \\r, ANSI & Unicode Bidi in Terminal",
    "wf.b2tag": "Spreadsheets & Ops",
    "wf.b2t": "Multi-paste cells & map Excel columns into forms",
    "wf.b2d": "Select multiple cards with Shift+→ and paste with Tab or Newline delimiters, or map copied Excel rows into Paste Stack to fill web forms field by field without column drift.",
    "wf.p2a": "Multi-Select Direct Paste with Tab, Pipe, Comma, or Newline",
    "wf.p2b": "Paste Stack Excel Column Mapping preserves leading zeros",
    "wf.p2c": "⌥⇧⌘V Paste Previous swaps your last two values without opening panel",
    "wf.b3tag": "Design",
    "wf.b3t": "Live color swatches & instant HEX / RGB / HSL / OKLCH conversion",
    "wf.b3d": "Copy #RGB, #RRGGBB, or Figma frames freely. Convert any color card to HEX, RGB, HSL, or OKLCH via ⌘K, with automatic light/dark swatch contrast and crisp JPEG thumbnails.",
    "wf.p3a": "Instant HEX ↔ RGB ↔ HSL ↔ OKLCH conversion in ⌘K",
    "wf.p3b": "Adaptive contrast text on bright swatches (#FFF, #FF0)",
    "wf.p3c": "Native drag-out of images & files straight into Figma or Keynote",
    "wf.b4tag": "Support & Admin",
    "wf.b4t": "Quick-Fill templates, WhatsApp jump & PDF paragraph cleaner",
    "wf.b4d": "Press Enter on any template to fill variables like {name|title} in a compact popup. Copy a phone number to open WhatsApp directly, or fix broken PDF line breaks in one click.",
    "wf.p4a": "Inline Quick-Fill templates with {var|upper}, {var:A|B}, {date}",
    "wf.p4b": "Auto-detect phone numbers (08… → wa.me/628…) & email (mailto:)",
    "wf.p4c": "One-click Clean PDF Paragraph reconnects hyphenated lines",
    "wf.b5tag": "Research & Docs",
    "wf.b5t": "Clean tracking URLs, instant filter chips & cached link previews",
    "wf.b5d": "Strip utm_* and fbclid parameters via ⌘K before sharing. Filter thousands of clips in 1 click with Quick Filter Chips (⌥0–6), DateRangePicker, and encrypted local URL preview caching.",
    "wf.p5a": "Clean URL removes tracking params while keeping ?v= and ?q=",
    "wf.p5b": "1-Click Quick Filter Chips (⌥0–6) & HeroUI DateRangePicker",
    "wf.p5c": "Local encrypted link_cache avoids re-fetching URLs from the web",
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
    "priv.title": "Private by architecture. Silent in the background.",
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
    skip: "Loncat ke konten",
    "rail.top": "Ringkasan",
    "rail.notch": "Dynamic Island",
    "rail.cards": "Kartu Visual",
    "rail.multi": "Multi-Paste",
    "rail.pinboards": "Pinboard",
    "rail.workflows": "Alur Kerja",
    "rail.stack": "Cari & Stack",
    "rail.shortcuts": "Pintasan",
    "rail.privacy": "Privasi",
    "rail.download": "Unduh",
    "nav.notch": "Dynamic Island",
    "nav.cards": "Kartu Visual",
    "nav.multi": "Multi-Paste",
    "nav.pinboards": "Pinboard",
    "nav.workflows": "Alur Kerja",
    "nav.shortcuts": "Pintasan",
    "nav.privacy": "Privasi",
    "nav.get": "Unduh",
    "hero.badge": "v0.3.0 Native Swift 6 macOS (Seret & Lepas · Floating Media · OCR) · Windows v0.1.11",
    "hero.title": "Clipboard, sebagaimana mestinya.",
    "hero.lead":
      "Tak pernah lagi kehilangan tautan, cuplikan, atau file yang disalin. Tekan ⇧⌘V untuk memunculkan Dynamic Island atau tema Floating Media Liquid Glass, seret file langsung ke aplikasi lain, pratinjau dengan Spasi, atau ekstrak teks via OCR lokal.",
    "hero.downloadMac": "Unduh macOS v0.3.0 (.dmg)",
    "hero.downloadWin": "Unduh Windows v0.1.11 (.exe)",
    "notch.eyebrow": "Baru di v0.3.0 · Native Swift macOS",
    "notch.title": "Lahir dari Notch MacBook Anda. Coba langsung.",
    "notch.desc":
      "Klik Notch di bawah untuk memanggil Asterisk Paste persis seperti di Mac. Animasi spring 2-tahap super mulus, navbar sejajar notch, pilihan Hitam Pekat atau Liquid Glass, serta opsi flip navbar ke bawah.",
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
    "hero.scroll": "Gulir untuk menjelajah",
    "hero.pause": "Jeda",
    "hero.play": "Putar",
    "hero.ch1": "1. ⇧⌘V Buka Panel",
    "hero.ch2": "2. ⌘K Bersihkan URL",
    "hero.ch3": "3. Multi-Paste",
    "hero.ch4": "4. Quick-Fill",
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
    "wf.b1t": "Format JSON, jaga token rahasia, dan tangkal pastejacking Terminal",
    "wf.b1d": "Tekan ⌘K untuk memformat atau minify JSON langsung. Smart Secret Guard otomatis menyamarkan Private Key & API token (hapus otomatis 60 detik), sementara aturan Terminal menahan karakter kontrol tersembunyi.",
    "wf.p1a": "⌘K Aksi Cepat: Format JSON Rapi / Minify & URL Encode",
    "wf.p1b": "Smart Secret Guard: Private Key, token AWS, GitHub & OpenAI",
    "wf.p1c": "Pastejacking Guard: tahan \\r, ANSI & Unicode Bidi di Terminal",
    "wf.b2tag": "Spreadsheet & Operasional",
    "wf.b2t": "Multi-paste sel & petakan kolom Excel ke formulir",
    "wf.b2d": "Pilih banyak kartu dengan Shift+→ lalu tempel dengan pemisah Tab/Baris Baru, atau petakan baris Excel ke Paste Stack untuk mengisi formulir kolom per kolom tanpa bergeser.",
    "wf.p2a": "Multi-Select Direct Paste dengan pemisah Tab, Pipa, Koma, atau Baris Baru",
    "wf.p2b": "Pemetaan Kolom Excel di Paste Stack menjaga angka nol di depan",
    "wf.p2c": "⌥⇧⌘V Tempel Sebelumnya menukar 2 nilai terakhir tanpa buka panel",
    "wf.b3tag": "Desain",
    "wf.b3t": "Swatch warna langsung & konversi HEX / RGB / HSL / OKLCH instan",
    "wf.b3d": "Salin #RGB, #RRGGBB, atau frame Figma dengan bebas. Ubah kartu warna ke HEX, RGB, HSL, atau OKLCH lewat ⌘K dengan kontras otomatis dan thumbnail JPEG tajam.",
    "wf.p3a": "Konversi instan HEX ↔ RGB ↔ HSL ↔ OKLCH lewat ⌘K",
    "wf.p3b": "Kontras teks adaptif otomatis pada warna terang (#FFF, #FF0)",
    "wf.p3c": "Seret gambar & file native langsung ke Figma atau Keynote",
    "wf.b4tag": "Support & Admin",
    "wf.b4t": "Template Quick-Fill, buka WhatsApp langsung & rapikan paragraf PDF",
    "wf.b4d": "Tekan Enter pada template untuk mengisi variabel seperti {nama|title} di popup ringkas. Salin nomor HP untuk langsung buka WhatsApp, atau rapikan baris patah hasil salinan PDF dalam 1 klik.",
    "wf.p4a": "Inline Quick-Fill template mendukung {var|upper}, {var:A|B}, {date}",
    "wf.p4b": "Deteksi otomatis nomor HP (08… → wa.me/628…) & email (mailto:)",
    "wf.p4c": "Rapikan Paragraf PDF 1-klik menyambung kata terpotong tanda hubung",
    "wf.b5tag": "Riset & Dokumentasi",
    "wf.b5t": "Bersihkan tracking URL, chip filter 1-klik & cache pratinjau lokal",
    "wf.b5d": "Hapus parameter utm_* dan fbclid lewat ⌘K sebelum dibagikan. Saring ribuan salinan dalam 1 klik dengan Quick Filter Chips (⌥0–6), DateRangePicker, dan cache pratinjau URL lokal terenkripsi.",
    "wf.p5a": "Bersihkan URL menghapus tracking sambil menjaga ?v= dan ?q=",
    "wf.p5b": "Quick Filter Chips 1-Klik (⌥0–6) & HeroUI DateRangePicker",
    "wf.p5c": "Cache lokal terenkripsi link_cache mencegah muat ulang dari internet",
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
    "priv.title": "Privat sejak arsitektur. Hening di latar belakang.",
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

// Hero hands-on video controls & chapter sync
const heroVideo = document.getElementById("hero-video");
const heroToggle = document.getElementById("hero-video-toggle");
const heroToggleLbl = document.getElementById("hero-video-toggle-label");
const heroChapters = [...document.querySelectorAll("#hero-chapters .v-chap")];
if (heroVideo) {
  if (reduced) heroVideo.pause();
  const syncToggle = () => {
    const lang = document.documentElement.dataset.lang === "id" ? "id" : "en";
    if (heroToggleLbl)
      heroToggleLbl.textContent = DICT[lang][heroVideo.paused ? "hero.play" : "hero.pause"];
  };
  heroToggle?.addEventListener("click", () => {
    if (heroVideo.paused) void heroVideo.play();
    else heroVideo.pause();
    syncToggle();
  });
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
      if (heroVideo.paused) void heroVideo.play();
    });
  }
}

// Auto-tab interactive Use-Case Carousel
const ucCarousel = document.getElementById("uc-carousel");
const ucTabs = [...document.querySelectorAll(".uc-tab")];
const ucSlides = [...document.querySelectorAll(".uc-slide")];
if (ucCarousel && ucTabs.length) {
  let ucIndex = 0;
  let ucPaused = false;
  let ucTimer = null;
  const DURATION = 5500;

  function showUc(idx) {
    ucIndex = ((idx % ucTabs.length) + ucTabs.length) % ucTabs.length;
    ucTabs.forEach((tab, i) => {
      const on = i === ucIndex;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      const bar = tab.querySelector(".uc-progress i");
      if (bar) {
        bar.style.animation = "none";
        if (on && !reduced && !ucPaused) {
          void bar.offsetWidth;
          bar.style.animation = `ucFill ${DURATION}ms linear forwards`;
        }
      }
    });
    ucSlides.forEach((slide, i) => {
      const on = i === ucIndex;
      slide.classList.toggle("is-active", on);
      slide.hidden = !on;
    });
  }

  function startUc() {
    clearInterval(ucTimer);
    if (reduced || ucPaused) return;
    ucTimer = setInterval(() => showUc(ucIndex + 1), DURATION);
  }

  ucTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      showUc(i);
      startUc();
    });
  });
  ucCarousel.addEventListener("mouseenter", () => {
    ucPaused = true;
    clearInterval(ucTimer);
    const bar = ucTabs[ucIndex]?.querySelector(".uc-progress i");
    if (bar) bar.style.animationPlayState = "paused";
  });
  ucCarousel.addEventListener("mouseleave", () => {
    ucPaused = false;
    showUc(ucIndex);
    startUc();
  });
  showUc(0);
  startUc();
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
  for (const btn of document.querySelectorAll("[data-set-lang]")) {
    btn.addEventListener("click", () => setTimeout(syncNotchLabels, 0));
  }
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
