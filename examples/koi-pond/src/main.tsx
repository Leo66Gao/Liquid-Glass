import { preloadGlassEngine } from "mizu-glass/react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

preloadGlassEngine();
createRoot(document.getElementById("root")!).render(<App />);
