// Anchor the desktop glass to the title, independent of scroll position.
export function initMarks() {
  const mark = document.getElementById("hero-mark");
  const title = document.getElementById("hero-title");
  const subtitle = document.querySelector(".hero-subtitle");
  const frame = document.getElementById("app-frame-shell");
  const header = mark.parentElement;
  function place() {
    if (!mark.offsetWidth) return;
    const left = frame.offsetLeft - header.offsetLeft;
    const size = Math.min(
      116,
      (title.offsetLeft - left) * 0.57,
      innerHeight * 0.14,
    );
    const x = Math.min(
      (title.offsetLeft + left) / 2,
      subtitle.offsetLeft - size / 2 - 8,
    );
    mark.style.width = mark.style.height = size + "px";
    mark.style.left = x + "px";
    mark.style.top = title.offsetTop + title.offsetHeight * 0.73 + "px";
  }
  const observer = new ResizeObserver(place);
  for (const el of [header, title, subtitle, frame]) observer.observe(el);
  window.addEventListener("resize", place);
  place();
}
