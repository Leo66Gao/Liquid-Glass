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
}
