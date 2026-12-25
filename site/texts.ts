import all from "virtual:props";

const files = import.meta.glob<string>("./demos/*.tsx", { eager: true, import: "default", query: "?raw" });

/** What the component pages list: every prop, and each demo's own code. */
export const props = all;
export const sourceOf = (id: string): string => files[`./demos/${id}.tsx`] ?? "";
