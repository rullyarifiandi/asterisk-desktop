import { build, edition } from "./version.mjs?v=076&setup=1";
import { DICT } from "./language.js?v=076&setup=1";

export function renderRelease(lang) {
  const id = lang === "id";
  const brandVer = document.querySelector(".brand-ver");
  if (brandVer) brandVer.textContent = edition.tag;

  const dlEyebrow = document.querySelector('[data-i18n="dl.eyebrow"]');
  if (dlEyebrow) {
    dlEyebrow.textContent = `Asterisk ${edition.full} · ${DICT[lang]["dl.eyebrow"]}`;
  }

  if (!build) return;
  const repo = "https://github.com/rullyarifiandi/asterisk-desktop/releases/";
  const version = encodeURIComponent(build.tag);
  const notes = repo + "tag/" + version;

  const footer = document.querySelector('[data-i18n="footer.releases"]');
  if (footer) {
    footer.href = notes;
    footer.textContent = DICT[lang]["footer.releases"] + " " + edition.tag;
  }
  for (const a of document.querySelectorAll("[data-release-notes]")) {
    a.href = notes;
  }

  const targeting = {
    macOS: "Apple silicon · arm64",
    Windows: "Windows · x64",
    Linux: "Linux · x64",
  };
  for (const card of document.querySelectorAll("#os-grid [data-os]")) {
    const platform = card.querySelector("h3").textContent;
    const choices = build.assets.filter((asset) => asset.platform === platform);
    card.hidden = !choices.length;
    card.querySelector(".os-meta").textContent = targeting[platform];
    for (const prev of card.querySelectorAll(".os-action")) prev.remove();
    for (const { file, arch, bytes } of choices) {
      const link = document.createElement("a");
      link.className = "os-action";
      link.href = repo + "download/" + version + "/" + encodeURIComponent(file);
      const suffix = file.match(/\.tar\.(gz|xz)$|\.[^.]+$/i)[0].slice(1);
      const format = suffix === "AppImage" ? suffix : suffix.toUpperCase();
      const label = (id ? "Unduh " : "Download ") + format;
      link.setAttribute("aria-label", label + " · " + platform + " " + arch);
      link.textContent = label;
      if (bytes) {
        const size = document.createElement("span");
        size.textContent = Math.round(bytes / 1e6) + " MB";
        link.append(size);
      }
      card.append(link);
    }
  }
}
