import { useEffect, useState } from "react";
import { GlassButton, useGlassScene } from "liquidui/react";

const ADDRESS = "https://liquidui.pages.dev/";
const android = () => /Android/.test(navigator.userAgent);

/** Shown once glass has given up, as it does in the browsers inside some apps: how to see it, and why. */
export function NoGlass() {
  const scene = useGlassScene();
  const [why, setWhy] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!scene) return;
    const timer = setInterval(() => {
      if (!scene.error) return;
      setWhy(scene.error);
      clearInterval(timer);
    }, 500);
    return () => clearInterval(timer);
  }, [scene]);
  if (!why) return null;
  const chrome = /Chrome\/(\d+)/.exec(navigator.userAgent)?.[1];
  return (
    <aside className="no-glass" role="status">
      <p>
        <b>The glass is off here.</b> This browser can’t run the graphics it needs, which happens inside some apps.
        Open the site in {android() ? "Chrome" : "your own browser"} to see it.
      </p>
      <p>
        {android() && (
          <GlassButton onClick={() => { location.href = "intent://liquidui.pages.dev/#Intent;scheme=https;action=android.intent.action.VIEW;end"; }}>
            Open in browser
          </GlassButton>
        )}
        <GlassButton onClick={() => { navigator.clipboard?.writeText(ADDRESS).then(() => setCopied(true), () => {}); }}>
          {copied ? "Copied" : "Copy link"}
        </GlassButton>
      </p>
      <small>
        {why}
        {chrome && `. Chrome ${chrome}${/; wv\)/.test(navigator.userAgent) ? " inside an app" : ""}`}
      </small>
    </aside>
  );
}
