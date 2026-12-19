// Local examples for the workbench. No connections or credentials are used.
const requests = [
  ["POST", "/api/orders", 201],
  ["GET", "/orders/1042", 200],
  ["POST", "/payments", 201],
];

export function collections(id) {
  return {
    eyebrow: "API COLLECTIONS",
    title: id
      ? "Dari satu request sampai satu proyek."
      : "From a single request to the whole project.",
    desc: id
      ? "Kelompokkan request dalam folder bertingkat. Pilih beberapa request sekaligus, jalankan satu folder, atau uji seluruh koleksi proyek."
      : "Nest requests in folders. Select a few at a time, run one folder or test the entire project in a single pass.",
    bullets: id
      ? [
          "Pindahkan dan atur beberapa request sekaligus",
          "Gunakan profil autentikasi yang sama di beberapa request",
          "Telusuri hasil per request dengan Run Folder dan Run Project",
        ]
      : [
          "Organize and move multiple requests together",
          "Reuse authentication profiles across requests",
          "Inspect each result after Run Folder or Run Project",
        ],
    mock: `<div class="feature-mock collection-demo">
      <div class="mock-row"><strong>commerce.test</strong><button class="detail-link" data-screenshot="json">API Studio ↗</button></div>
      <div class="request-tree mono">
        <details open><summary>Orders</summary>
          <details open><summary>Checkout</summary>
          ${requests
            .map(
              ([method, path], i) => `<label>
            <input type="checkbox" ${i !== 2 ? "checked" : ""}>
            <b class="accent-text">${method}</b> ${path}
            <output></output></label>${i === 1 ? "</details>" : ""}`,
            )
            .join("")}
        </details>
      </div>
      <div class="run-actions">
        <button class="svc-toggle-btn" data-run="selected">${id ? "Jalankan pilihan" : "Run selected"}</button>
        <button class="svc-toggle-btn" data-run="folder">Run Folder</button>
        <button class="svc-toggle-btn" data-run="project">Run Project</button>
      </div>
      <output class="run-result mono" role="status">${id ? "Demo lokal" : "Local demo"} · Orders / Checkout</output>
    </div>`,
  };
}

export function dataTools(id) {
  return {
    eyebrow: "DB STUDIO",
    title: id
      ? "Buat data yang saling terhubung."
      : "Generate records that belong together.",
    desc: id
      ? "Smart Seeder membaca relasi tabel untuk mengisi data uji. Dengan Data Masking, kamu bisa meninjau pengganti data sensitif. Keduanya sudah ada di DB Studio."
      : "Smart Seeder follows table relationships to build test data. Data Masking previews replacements for sensitive values. Both are built into DB Studio.",
    bullets: id
      ? [
          "Periksa jumlah baris induk dan turunan sebelum membuat data",
          "Tinjau aturan masking per kolom",
          "Coba contoh lokal dengan alamat email fiktif",
        ]
      : [
          "Preview parent and child row counts before seeding",
          "Review masking rules column by column",
          "Try the local example with a fictional email address",
        ],
    mock: `<div class="feature-mock data-demo">
      <div class="mock-row"><strong>Smart Seeder</strong><button class="detail-link" data-screenshot="seed">DB Studio ↗</button></div>
      <label class="mock-row">Orders <input type="range" min="1" max="15" value="6"><output>6</output></label>
      <div class="mock-row mono"><span>↳ order_items × 3</span><output>18</output></div>
      <div class="mock-row mono"><span>↳ payments × 2</span><output>12</output></div>
      <div class="mock-row mono"><span>↳ events × 1</span><output>6</output></div>
      <div class="mock-row"><strong>${id ? "Total baris" : "Total rows"}</strong><output aria-live="polite" class="accent-text mono">42</output></div>
      <div class="mock-row"><button class="detail-link" data-screenshot="mask">Data Masking ↗</button>
        <button class="pill-toggle" data-mask aria-pressed="false" aria-label="Data Masking">OFF</button></div>
      <code aria-live="polite">nadia@example.test</code>
    </div>`,
  };
}

export function enhancePanels() {
  document.addEventListener("click", (e) => {
    const run = e.target.closest("[data-run]");
    if (run) {
      const example = run.closest(".collection-demo");
      const list = [...example.querySelectorAll("input")];
      let count = 0;
      list.forEach((box, i) => {
        const enabled =
          run.dataset.run === "selected"
            ? box.checked
            : run.dataset.run === "project" || i < 2;
        box.parentElement.querySelector("output").textContent = enabled
          ? requests[i][2]
          : "";
        if (enabled) count++;
      });
      const id = document.documentElement.lang === "id";
      example.querySelector(".run-result").textContent = count
        ? `${run.textContent} · ${count} ${id ? "berhasil" : "passed"} · #1042`
        : id
          ? "Pilih minimal satu request"
          : "Select at least one request";
    }
    const query = e.target.closest("[data-query]");
    if (query) {
      const filtered = query.getAttribute("aria-pressed") !== "true";
      const panel = query.closest(".feature-mock");
      panel
        .querySelectorAll("tbody tr:not(:first-child)")
        .forEach((row) => (row.hidden = filtered));
      panel.querySelector(".state-chip").textContent = filtered
        ? "WHERE id = 1042"
        : "SELECT · orders";
      query.setAttribute("aria-pressed", String(filtered));
      query.textContent = filtered ? "▶ SELECT *" : "▶ SELECT #1042";
    }
    const approval = e.target.closest("[data-approve]");
    if (approval) {
      const result = approval.nextElementSibling;
      result.textContent =
        document.documentElement.lang === "id"
          ? "Disetujui · demo"
          : "Approved · demo";
      result.hidden = false;
      approval.hidden = true;
    }
    const mask = e.target.closest("[data-mask]");
    if (mask) {
      const enabled = mask.classList.toggle("is-on");
      mask.setAttribute("aria-pressed", String(enabled));
      mask.textContent = enabled ? "ON" : "OFF";
      mask.closest(".data-demo").querySelector("code").textContent = enabled
        ? "user_1042@example.test"
        : "nadia@example.test";
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.matches(".data-demo input")) {
      const counts = e.target.closest(".data-demo").querySelectorAll("output");
      [1, 3, 2, 1, 7].forEach(
        (factor, i) => (counts[i].value = factor * Number(e.target.value)),
      );
    }
  });
}
