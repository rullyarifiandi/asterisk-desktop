// DB Studio 3M-Row Virtualized Grid & Streaming Large Import/Export interactive panels.

export const dbScaleState = {
  rowPos: 1500000,
  widthPolicy: "widen", // stop | widen | truncate | skip
};

export function scaleGridPanel(isId) {
  const row = Math.max(1, dbScaleState.rowPos);
  const fmt = (n) => n.toLocaleString("en-US");
  const start = Math.min(2999998, row);
  const rows = [start, start + 1, start + 2];

  return {
    eyebrow: isId ? "GRID VIRTUAL 3 JUTA BARIS × 47 KOLOM" : "3-MILLION-ROW × 47-COLUMN VIRTUAL GRID",
    title: isId
      ? "Lompat ke baris ke-3.000.000 dalam hitungan milidetik tanpa membebani RAM."
      : "Jump straight to row #3,000,000 in milliseconds with flat memory usage.",
    desc: isId
      ? "Pilih Rows per page → All lalu geser atau ketik nomor baris di Go to row. DB Studio memvirtualisasi baris dan kolom secara presisi sehingga hanya 14–20 baris DOM yang aktif dengan konsumsi heap tetap stabil di sekitar 51 MiB."
      : "Choose Rows per page → All and scrub or jump directly via Go to row. DB Studio virtualizes both rows and columns, keeping only 14–20 mounted DOM rows and a steady ~51 MiB JS heap even across 1.6 GB tables.",
    bullets: isId
      ? [
          "Lompat ke baris 1.500.000 dalam ~548 ms dan baris 3.000.000 dalam ~245 ms pada 47 kolom",
          "Pilihan rentang hingga 1.000 baris tetap terjaga saat menggulir di mode All",
          "Ekspor penuh 3 juta baris langsung ke CSV atau XLSX (ZIP) auto-split 1 juta sel/file",
        ]
      : [
          "Sub-second jumps to row 1,500,000 (~548 ms) and row 3,000,000 (~245 ms) across 47 columns",
          "Range selection (up to 1,000 rows) persists seamlessly while scrolling in All mode",
          "Full 3M-row streaming export to CSV or auto-split XLSX (ZIP) at 1M cells per workbook",
        ],
    mock: `<div class="feature-mock scrubber-box">
      <div class="sftp-toolbar">
        <strong class="mono" style="font-size:0.78rem">users · 3,000,000 rows × 47 cols</strong>
        <button type="button" class="detail-link" data-screenshot="db-3m-rows.webp">${isId ? "Lihat baris 3 jt ↗" : "Row 3M screen ↗"}</button>
      </div>
      <label class="mock-row" style="gap:12px">
        <span class="mono" style="white-space:nowrap">Go to row</span>
        <input type="range" class="scrubber-range" min="0" max="3000000" step="50000" value="${dbScaleState.rowPos}" data-row-scrubber aria-label="Jump to row number">
        <output class="mono accent-text" style="min-width:74px;text-align:right">#${fmt(row)}</output>
      </label>
      <div class="sql-table-wrap">
        <table class="sql-table">
          <thead><tr><th>#</th><th>full_name</th><th>age</th><th>balance_idr</th><th>col_47_meta</th></tr></thead>
          <tbody>
            ${rows
              .map(
                (r, idx) =>
                  `<tr><td class="accent-text">${fmt(r)}</td><td>${["Nadia Kusuma", "Bima Pratama", "Raka Santoso"][idx]}</td><td>${26 + ((r + idx) % 19)}</td><td>${((r % 900) + 125).toLocaleString("en-US")},000</td><td>{"tier":"pro"}</td></tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="scrubber-metrics">
        <div class="scrubber-metric"><span>Mounted DOM</span><strong>16 rows</strong></div>
        <div class="scrubber-metric"><span>JS Heap</span><strong>51 MiB</strong></div>
        <div class="scrubber-metric"><span>Chunk Fetch</span><strong>128 rows</strong></div>
      </div>
    </div>`,
  };
}

export function largeImportPanel(isId) {
  const policies = {
    widen: {
      badge: "ALTER → VARCHAR(50)",
      note: isId
        ? "Memperlebar kolom name secara otomatis menjadi VARCHAR(50) sehingga seluruh 50 karakter tersimpan utuh."
        : "Automatically widens name to VARCHAR(50) so all 50 characters are preserved intact.",
    },
    stop: {
      badge: "Pause & Review",
      note: isId
        ? "Pilihan bawaan: menghentikan penulisan dan meminta keputusan Anda untuk setiap konflik lebar kolom."
        : "Safe default: pauses before writing and awaits your explicit decision per column conflict.",
    },
    truncate: {
      badge: "Truncate 35 chars",
      note: isId
        ? "Menyimpan 35 karakter Unicode pertama (dinonaktifkan untuk primary key dan unique key)."
        : "Stores the first 35 Unicode characters cleanly (disabled automatically on PK/unique columns).",
    },
    skip: {
      badge: "Skip Overflow Rows",
      note: isId
        ? "Melewati baris bermasalah dan mencatat jumlah pastinya pada ringkasan akhir impor."
        : "Skips overflowing rows cleanly and reports the exact skipped count in the summary.",
    },
  };
  const pol = policies[dbScaleState.widthPolicy] || policies.widen;

  return {
    eyebrow: isId ? "IMPOR STREAMING 3.3 GB & EKSPOR XLSX ZIP" : "3.3 GB STREAMING IMPORT & XLSX ZIP EXPORT",
    title: isId
      ? "Impor CSV/XLSX raksasa dengan inferensi tipe & pelebaran kolom otomatis."
      : "Stream gigabyte CSV/XLSX imports with type inference & auto column widening.",
    desc: isId
      ? "DB Studio memindai seluruh berkas untuk menyarankan tipe kolom (DATE, DECIMAL, FLOAT, VARCHAR/LONGTEXT), mendeteksi teks yang melebihi batas kolom, dan menjalankan impor latar belakang per transaksi atau batch 5.000 baris dengan progres real-time."
      : "DB Studio scans the entire file to infer exact column types (DATE, DECIMAL, FLOAT, VARCHAR/LONGTEXT), flags values exceeding column widths, and runs background imports in single transactions or 5,000-row batches with live progress.",
    bullets: isId
      ? [
          "Teruji pada 3.000.000 baris CSV (3,35 GB) dalam 65,9 detik dan 840.000 baris XLSX (2,95 GB)",
          "Pekerjaan latar belakang otomatis mulai 32 MiB — Anda bebas berpindah tabel sambil memantau progres",
          "Penyaluran ekspor XLSX otomatis memecah arsip ZIP tiap 1 juta sel sesuai batas Excel",
        ]
      : [
          "Benchmarked on 3,000,000-row CSV (3.35 GB) in 65.9s and 840,000-row XLSX (2.95 GB)",
          "Background worker kicks in above 32 MiB — keep browsing tables while monitoring live progress",
          "Smart XLSX exporter automatically splits large exports into Excel-safe 1M-cell ZIP workbooks",
        ],
    mock: `<div class="feature-mock">
      <div class="sftp-toolbar">
        <strong class="mono" style="font-size:0.78rem">people.name · VARCHAR(35) vs 50 chars</strong>
        <button type="button" class="detail-link" data-screenshot="db-import-progress.webp">${isId ? "Notifikasi impor ↗" : "Import job ↗"}</button>
      </div>
      <div class="tunnel-pills" role="group" aria-label="Column width conflict policy">
        ${[
          ["widen", isId ? "Perlebar → 50" : "Widen → 50"],
          ["stop", isId ? "Hentikan" : "Stop"],
          ["truncate", isId ? "Potong 35" : "Truncate 35"],
          ["skip", isId ? "Lewati" : "Skip Row"],
        ]
          .map(
            ([k, label]) =>
              `<button type="button" class="tunnel-pill ${dbScaleState.widthPolicy === k ? "is-active" : ""}" data-import-policy="${k}" aria-pressed="${dbScaleState.widthPolicy === k}">${label}</button>`,
          )
          .join("")}
      </div>
      <div class="mock-row">
        <strong class="mono accent-text">${pol.badge}</strong>
        <span class="state-chip state-chip--running">Batch 5,000 rows</span>
      </div>
      <p style="margin:0;font-size:0.83rem;color:var(--muted);line-height:1.55">${pol.note}</p>
      <div class="mock-row mono" style="font-size:0.74rem">
        <span>CSV 3.35 GB · 3,000,000 rows</span>
        <span class="hash-pill">✓ 65.9s · 212 MiB RSS</span>
      </div>
    </div>`,
  };
}
