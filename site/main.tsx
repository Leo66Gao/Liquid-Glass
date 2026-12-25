import { createRoot } from "react-dom/client";
import { preloadGlassEngine } from "liquidui/react";
import { App, readRoute } from "./app";
import { load, warmAll } from "./content";
import { takeOver } from "./early";
import "./style.css";

// The glass can get ready while the page is put together.
preloadGlassEngine();

const matches = (query: string) => matchMedia(query).matches;
const first = readRoute();
const start = () => {
  // It takes the place of the still page that came with the HTML (see `prerender.tsx`).
  createRoot(document.getElementById("root")!).render(
    <App
      route={first}
      look={{
        platform: matches("(pointer: coarse)") ? "ios" : "mac",
        material: "regular",
        appearance: matches("(prefers-color-scheme: dark)") ? "dark" : "light",
      }}
    />,
  );
  warmAll();
};
const wait = load(first);
if (wait) void wait.then(() => takeOver(start));
else void takeOver(start);
