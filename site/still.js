// Runs inside index.html, right after the still page, before the browser first paints. The still
// page is the overview in light Mac looks (see prerender.tsx): make it the page, looks and photo
// that this visitor gets. `SITE` is filled in by the build: the photos' files, and for each page
// its photo and code.
{
  const { photos, pages, texts, from } = SITE;
  const root = document.getElementById("root");
  const site = root.firstElementChild;
  const main = site.querySelector("main");
  const theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const platform = matchMedia("(pointer: coarse)").matches ? "ios" : "mac";
  const all = (selector, use) => site.querySelectorAll(selector).forEach(use);
  const route = location.hash.replace(/^#\/?/, "");
  const page = Object.hasOwn(pages, route) ? pages[route] : null;

  site.dataset.theme = theme;
  site.setAttribute("data-lg-scheme", theme);
  site.setAttribute("data-lg-platform", platform);
  // The components' look before their glass arrives, as `dressFallback` gives it.
  all("[data-lg-button],[data-lg-segmented],.bright", (glass) => {
    glass.setAttribute("data-lg-fallback", "");
    glass.setAttribute("data-lg-appearance", theme);
    if (!glass.matches("[data-lg-button]")) glass.style.setProperty("--_lg-fallback-radius", "999px");
  });
  all(".looks [data-value]", (item) => {
    if (item.dataset.value === theme || item.dataset.value === platform) item.dataset.selected = "true";
    else if (item.dataset.value !== "regular") delete item.dataset.selected;
  });

  if (page) {
    const link = [...main.querySelectorAll(".index a")].find((a) => a.hash === `#/${route}`);
    const heading = main.querySelector("h1");
    const about = main.querySelector(".about");
    heading.textContent = link ? link.children[0].textContent : page.title;
    about.textContent = link ? link.children[1].textContent : page.about;
    main.querySelector(".demo").replaceChildren();
    delete main.querySelector(".stage").dataset.big;
    let last = main.querySelector(".amount");
    if (!link) last = about;
    while (last.nextSibling) last.nextSibling.remove();
    all("nav a", (a) => {
      if (a.hash === `#/${route}`) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    for (const file of [texts, ...page.files]) {
      const ask = document.createElement("link");
      ask.rel = "modulepreload";
      ask.href = from + file;
      document.head.append(ask);
    }
  }

  const stage = main.querySelector(".stage");
  if (stage) {
    const photo = photos[page ? page.photo : "pier"];
    const picture = document.createElement("picture");
    for (const { media, srcSet, type } of photo.sources) {
      const source = document.createElement("source");
      source.media = media;
      source.type = type;
      source.srcset = srcSet;
      picture.append(source);
    }
    const image = document.createElement("img");
    image.className = "ground";
    image.alt = "";
    picture.append(image);
    stage.prepend(picture);
    image.src = photo.src;
    all(".grounds [aria-pressed]", (button, index) => button.setAttribute("aria-pressed", String(button.ariaLabel === photo.label)));
  }

  // Until the app takes over, sliders already move and presses are kept for it (see early.ts).
  const early = { values: {}, clicks: [] };
  const stop = new AbortController();
  const on = (type, use) => site.addEventListener(type, use, { signal: stop.signal });
  let held = null;
  let released = null;
  early.stop = () => stop.abort();
  early.free = () => (held ? new Promise((resolve) => (released = resolve)) : Promise.resolve());
  all("[data-lg-slider]", (slider) => slider.setAttribute("data-lg-pans", ""));
  const slide = (event) => {
    if (!held || event.pointerId !== held.id) return;
    const { thumb, slider, rail } = held;
    const part = Math.min(1, Math.max(0, (event.clientX - held.off - rail.left) / rail.width));
    const from = Number(thumb.ariaValueMin);
    const value = Number((from + (Math.round(part * 100) / 100) * (Number(thumb.ariaValueMax) - from)).toFixed(2));
    slider.style.setProperty("--_lg-position", part);
    thumb.ariaValueNow = value;
    early.values[thumb.getAttribute("aria-label") || thumb.getAttribute("aria-labelledby")] = value;
  };
  on("pointerdown", (event) => {
    const slider = event.target.closest("[data-lg-slider]");
    if (!slider || event.button || held) return;
    const thumb = slider.querySelector("[role=slider]");
    const box = thumb.getBoundingClientRect();
    const off = event.clientX - box.left - box.width / 2;
    held = { id: event.pointerId, slider, thumb, rail: slider.querySelector("[data-lg-slider-rail]").getBoundingClientRect(), off: Math.abs(off) <= 24 ? off : 0 };
    slider.setPointerCapture(event.pointerId);
    event.preventDefault();
    slide(event);
  });
  on("pointermove", slide);
  const end = (event) => {
    if (!held || event.pointerId !== held.id) return;
    held = null;
    if (released) released();
  };
  on("pointerup", end);
  on("pointercancel", end);
  on("click", (event) => {
    const bar = event.target.closest("main [data-lg-segmented]");
    let button = event.target.closest("main button");
    if (bar) {
      const under = (item) => event.clientX >= item.getBoundingClientRect().left && event.clientX <= item.getBoundingClientRect().right;
      button = [...bar.querySelectorAll("[data-lg-segment]")].find(under);
      if (button) for (const item of bar.querySelectorAll("[data-lg-segment]")) item.toggleAttribute("data-selected", item === button);
    }
    if (button) early.clicks.push({ index: [...site.querySelectorAll("main button")].indexOf(button), text: button.textContent });
  });
  window.earlyInput = early;
}
