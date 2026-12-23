import { existsSync, readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vite-plus/test";
import { PAGES } from "../site/pages";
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
