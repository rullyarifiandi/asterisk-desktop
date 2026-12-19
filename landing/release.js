import { build } from "./version.mjs?v=050";
import { DICT } from "./language.js?v=050";
import { showScreenshot } from "./media.js?v=050";

const pictures = {
  models: "model-map.png",
  edit: "model-edit.png",
  routes: "routes.png",
  db: "foreign-keys.png",
  api: "api.webp",
  tray: "tray.png",
};

let nearGallery;

function highlights(lang) {
  const dict = DICT[lang];
  const buttons = [...document.querySelectorAll("[data-highlight]")];
  const enlarge = document.querySelector("#news-enlarge");
  const image = enlarge.querySelector("img");
  const select = (key, immediate = true) => {
    for (const btn of buttons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.highlight === key));
    }
    const label = dict["news." + key];
    const src = "./images/" + pictures[key];
    const load = () => {
      nearGallery?.disconnect();
      if (image.getAttribute("src") !== src) image.src = src;
    };
    if (immediate || image.hasAttribute("src") || !("IntersectionObserver" in window)) {
      load();
    } else {
      nearGallery?.disconnect();
      nearGallery = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) load();
      }, { rootMargin: "280px 0px" });
      nearGallery.observe(enlarge);
    }
    image.alt = label;
    enlarge.setAttribute("aria-label", dict["hero.enlarge"] + " · " + label);
    enlarge.onclick = () => {
      load();
      showScreenshot(image, label, enlarge);
    };
    document.getElementById("news-detail").textContent = dict["news." + key + ".detail"];
  };
  for (const btn of buttons) btn.onclick = () => select(btn.dataset.highlight);
  select(buttons.find((btn) => btn.getAttribute("aria-pressed") === "true").dataset.highlight, false);
}

export function renderRelease(lang) {
  highlights(lang);
  if (!build) return;
  const id = lang === "id";
  const repo = "https://github.com/rullyarifiandi/asterisk-desktop/releases/";
  const version = encodeURIComponent(build.tag);
  document.querySelector(".brand-ver").textContent = build.tag;
  document.querySelector('[data-i18n="dl.eyebrow"]').textContent =
    "Asterisk " + build.tag + " · " + DICT[lang]["dl.eyebrow"];
  const notes = repo + "tag/" + version;
  const footer = document.querySelector('[data-i18n="footer.releases"]');
  footer.href = notes;
  footer.textContent = DICT[lang]["footer.releases"] + " " + build.tag;
  for (const a of document.querySelectorAll("[data-release-notes]")) a.href = notes;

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
