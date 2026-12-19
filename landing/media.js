import { DICT } from "./language.js?v=050";
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [
  ...parent.querySelectorAll(selector),
];
const html = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export const syncMotion = () =>
  reduced.matches || html.dataset.paused === "true";

export function showScreenshot(img, label, trigger) {
  const box = $("#lightbox"),
    zoom = $("div button", box);
  $("#lightbox-title").textContent = label;
  $("img", box).src = img.src;
  $("img", box).alt = img.alt;
  const scale = (expanded) => {
    zoom.setAttribute("aria-pressed", String(expanded));
    const frame = zoom.parentElement;
    frame.scrollTop = 0;
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
  };
  zoom.onclick = () => scale(zoom.getAttribute("aria-pressed") === "false");
  box.addEventListener("close", () => trigger?.focus({ preventScroll: true }), {
    once: true,
  });
  box.showModal();
  scale(innerWidth < 700);
}

function initFilm() {
  let opener;
  const dialog = $("#player"),
    video = $("video", dialog),
    error = $("[role=alert]", dialog);
  const fallback = () => {
    if (dialog.open) {
      error.hidden = false;
      video.hidden = true;
    }
  };
  video.addEventListener("error", fallback);
  dialog.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.replaceChildren();
    video.load();
    video.removeAttribute("poster");
    opener?.focus({ preventScroll: true });
  });
  function play(event) {
    opener = event.currentTarget;
    error.hidden = true;
    video.hidden = false;
    video.poster = "./images/film-poster.jpg";
    for (const lang of ["id", "en"]) {
      const track = document.createElement("track");
      Object.assign(track, {
        kind: "subtitles",
        label: lang === "id" ? "Indonesia" : "English",
        src: "./media/" + lang + ".vtt",
        srclang: lang,
        default: lang === html.lang,
      });
      video.append(track);
    }
    dialog.showModal();
    video.src = "./media/asterisk.mp4";
    video.play().catch((err) => {
      // On phones that disallow inline playback the native play control is still available.
      if (!["AbortError", "NotAllowedError"].includes(err.name)) fallback();
    });
  }
  for (const b of $$("[data-film]")) b.onclick = play;
  for (const modal of $$("dialog"))
    modal.addEventListener("click", (e) => {
      if (e.target === modal && modal.id !== "legal") modal.close();
    });
}

export function mediaLabels() {
  const dict = DICT[html.lang];
  const button = $("#hero-video-toggle");
  const label = syncMotion() ? dict["hero.playVideo"] : dict["hero.pauseVideo"];
  button.setAttribute("aria-pressed", String(syncMotion()));
  button.setAttribute("aria-label", label);
  button.hidden = reduced.matches;
  $("#hero-video-toggle-label").textContent = label;
  for (const btn of $$("[data-enlarge],#lightbox .pan button"))
    btn.ariaLabel = dict["hero.enlarge"];
  for (const btn of $$("[data-close]")) btn.ariaLabel = dict["hero.close"];
}

export function initMedia() {
  initFilm();
  const photo = $("#app-capture");
  const captures = $$("#capture [data-capture]");
  const demo = $("#demo-app"),
    frame = $("#capture"),
    start = $("#start-demo"),
    back = $("#show-capture");
  function switchView(active, scroll = true) {
    frame.hidden = active;
    demo.hidden = !active;
    start.setAttribute("aria-expanded", String(active));
    if (!scroll) return;
    $("#app-frame-shell").scrollIntoView({
      block: "start",
      behavior: syncMotion() ? "instant" : "smooth",
    });
    $(
      active
        ? "[data-app-view].is-active"
        : "[data-capture][aria-pressed=true]",
    ).focus({ preventScroll: true });
  }
  start.onclick = () => switchView(true);
  back.onclick = () => switchView(false);
  photo.onerror = () => {
    switchView(true, false);
    back.hidden = true;
  };
  if (photo.complete && !photo.naturalWidth) photo.onerror();
  for (const btn of captures)
    btn.onclick = () => {
      for (const item of captures)
        item.setAttribute("aria-pressed", String(btn === item));
      photo.alt = "Asterisk Desktop — " + btn.textContent;
      photo.src = "./images/" + btn.dataset.capture + ".webp";
      if (!syncMotion())
        photo.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 250 });
    };
  for (const btn of $$("[data-enlarge]"))
    btn.onclick = () => showScreenshot(photo, photo.alt, btn);
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-screenshot]");
    if (trigger)
      showScreenshot(
        {
          src: "./images/" + trigger.dataset.screenshot + ".webp",
          alt: trigger.textContent,
        },
        trigger.textContent,
        trigger,
      );
  });

  // Load each clip only on first view. Keep a still underneath for blocked playback.
  const clips = $$("#hero-video, .scene-frame video");
  const visible = new Set();
  let painted = false;
  function refresh() {
    const still = syncMotion();
    const paused = !painted || still || document.hidden || $("dialog[open]");
    for (const clip of clips) {
      if (paused || !visible.has(clip)) {
        clip.pause();
        if (still) clip.classList.remove("has-frame");
        continue;
      }
      if (!clip.hasAttribute("src")) clip.src = clip.dataset.src;
      if (!clip.error && clip.paused) clip.play().catch(() => {});
    }
  }
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    refresh();
  });
  for (const clip of clips) {
    clip.onplaying = () => clip.classList.add("has-frame");
    clip.onerror = () => clip.classList.remove("has-frame");
    observer.observe(clip);
  }
  document.addEventListener("visibilitychange", refresh);
  const watch = new MutationObserver(refresh);
  for (const modal of $$("dialog"))
    watch.observe(modal, { attributes: true, attributeFilter: ["open"] });
  function motion() {
    html.dataset.still = String(syncMotion());
    mediaLabels();
    refresh();
    window.dispatchEvent(new Event("resize"));
  }
  $("#hero-video-toggle").onclick = () => {
    html.dataset.paused = String(!syncMotion());
    try {
      localStorage.setItem(
        "asterisk-landing-motion",
        syncMotion() ? "off" : "on",
      );
    } catch {}
    motion();
  };
  try {
    html.dataset.paused = String(
      localStorage.getItem("asterisk-landing-motion") === "off",
    );
  } catch {}
  reduced.addEventListener("change", motion);
  motion();
  photo
    .decode()
    .catch(() => {})
    .then(() =>
      requestAnimationFrame(() => {
        painted = true;
        refresh();
      }),
    );
}
