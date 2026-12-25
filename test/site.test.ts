import { existsSync, readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vite-plus/test";
import { PAGES } from "../site/pages";
import { componentStyles, page, pages, photos } from "../site/prerender";
import { readProps, type Prop } from "../site/props";

const files = readdirSync("src/react").filter((name) => name.endsWith(".tsx"));
const all: Record<string, Prop[]> = Object.assign(
  {},
  ...files.map((name) => readProps(readFileSync(`src/react/${name}`, "utf8"))),
);

test("every page of the docs site has a demo and props to list", () => {
  for (const page of PAGES) {
    expect(existsSync(`site/demos/${page.id}.tsx`), page.id).toBe(true);
    for (const name of page.props) expect(all[name]?.length, name).toBeGreaterThan(0);
  }
});

test("props are read whole, with their types and comments", () => {
  const read = readProps(`export interface GlassXProps extends Omit<Y<{ a: 1 }>, "b"> {
  /**
   * Runs on change.
   * Twice.
   */
  onChange?: (value: { x: number; y: string }) => void;
  size: "s" | "m";
}`);
  expect(read).toEqual({
    GlassXProps: [
      { name: "onChange", type: "(value: { x: number; y: string }) => void", required: false, about: "Runs on change. Twice." },
      { name: "size", type: '"s" | "m"', required: true, about: "" },
    ],
  });
});

test("the still page has what its script fills in, and every page it can turn into", () => {
  const html = page();
  for (const part of ['class="stage"', 'class="demo"', 'class="amount"', 'class="about"', "<h1", 'class="looks"', 'class="index"']) expect(html).toContain(part);
  // The photo is the script's to pick, and nothing else may ask for a file by itself.
  expect(html).not.toMatch(/<picture|rel="preload"/);
  for (const { id, title, about } of PAGES) {
    expect(html, id).toContain(`href="#/${id}"><strong>${title}</strong>`);
    expect(photos[pages[id]!.photo!], id).toBeTruthy();
    expect(about.length).toBeGreaterThan(0);
  }
  // The words of the pages the overview doesn't list are written twice.
  const app = readFileSync("site/app.tsx", "utf8");
  for (const id of ["start", "android", "all"]) expect(app).toContain(`<p className="about">${pages[id]!.about}</p>`);
  expect(componentStyles()).toContain("[data-lg-canvas]");
});
