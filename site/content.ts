import type { ComponentType } from "react";
import { fetchPhoto } from "./photo";
import { PAGES } from "./pages";
import type { Prop } from "./props";

const demos = import.meta.glob<ComponentType>("./demos/*.tsx", { import: "default" });

export interface Content {
  readonly Demo: ComponentType;
  readonly source: string;
  readonly props: Record<string, Prop[]>;
}

const None = () => null;
const ready = new Map<string, Content>();
const asked = new Map<string, Promise<void>>();
/** Pages that need nothing more than the code every page has. */
const plain = (id: string) => id !== "start" && !PAGES.some((page) => page.id === id);

/** Load what a page needs. Null: it is here already. */
export function load(id: string): Promise<void> | null {
  if (plain(id) || ready.has(id)) return null;
  let wait = asked.get(id);
  if (!wait) {
    wait = Promise.all([import("./texts"), demos[`./demos/${id}.tsx`]?.() ?? None]).then(([texts, Demo]) => {
      ready.set(id, { Demo, source: texts.sourceOf(id), props: texts.props });
    });
    // Asked for again, it is loaded again.
    wait.catch(() => asked.delete(id));
    asked.set(id, wait);
  }
  return wait;
}

/** What `load` brought. */
export const contentOf = (id: string): Content => ready.get(id)!;

/** Load a page and its photo ahead of a click. */
export function warm(id: string): void {
  void load(id)?.catch(() => {});
  const page = PAGES.find((page) => page.id === id);
  if (page) void fetchPhoto(page.photo);
}

/** Load the code of every page once this one has settled, so the next page opens at once. */
export function warmAll(): void {
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const idle = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 200));
  const rest = PAGES.map((page) => page.id);
  const next = () => {
    const id = rest.shift();
    if (id) idle(() => void (load(id) ?? Promise.resolve()).then(next, () => {}));
  };
  const begin = () => setTimeout(next, 1500);
  if (document.readyState === "complete") begin();
  else addEventListener("load", begin, { once: true });
}
