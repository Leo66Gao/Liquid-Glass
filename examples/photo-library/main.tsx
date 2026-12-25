import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { GlassButton, GlassScene, GlassSegmented, GlassSegmentedItem, GlassSurface, GlassTab, GlassTabBar } from "liquidui/react";
import { cut } from "./photos";
import "./style.css";

const COUNT = 240;
const icon = (d: string) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>;
const HEART = "M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 6.2-8.5 11.1-8.5 11.1Z";

/** Frames shown in the last half second, as frames a second. */
function Rate() {
  const text = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frames = 0;
    let since = performance.now();
    let handle = requestAnimationFrame(function tick(now) {
      frames += 1;
      if (now - since >= 500) {
        text.current!.textContent = String(Math.round((frames * 1000) / (now - since)));
        frames = 0;
        since = now;
      }
      handle = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(handle);
  }, []);
  return <div className="rate" data-lg-ignore=""><span ref={text}>–</span> fps</div>;
}

function Library() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [glass, setGlass] = useState("every");
  const [tab, setTab] = useState("library");
  const [liked, setLiked] = useState<ReadonlySet<number>>(new Set());
  useEffect(() => {
    let stopped = false;
    void (async () => {
      let batch: string[] = [];
      for await (const url of cut(COUNT)) {
        if (stopped) return;
        batch.push(url);
        if (batch.length < 24) continue;
        const ready = batch;
        batch = [];
        setPhotos((before) => [...before, ...ready]);
      }
    })();
    return () => { stopped = true; };
  }, []);
  const like = (index: number) => setLiked((before) => {
    const next = new Set(before);
    if (!next.delete(index)) next.add(index);
    return next;
  });
  const shown = Array.from({ length: COUNT }, (_, index) => index).filter((index) => tab === "library" || liked.has(index));
  const open = (next: string) => {
    setTab(next);
    scrollTo(0, 0);
  };
  return (
    <GlassScene className="library" material="regular" tintAmount={0}>
      <main>
        <h1>{tab === "library" ? "Library" : "Liked"}</h1>
        {!shown.length && <p>Press a heart in the library and the photo shows up here.</p>}
        <div className="grid">
          {shown.map((index) => (
            <figure key={index}>
              {photos[index] && <img src={photos[index]} alt="" decoding="async" />}
              {glass === "every" && (
                <GlassButton className="like" aria-label="Like" aria-pressed={liked.has(index)} onClick={() => like(index)}>{icon(HEART)}</GlassButton>
              )}
            </figure>
          ))}
        </div>
      </main>
      <header>
        <GlassSurface className="title" radius="capsule">December 2026</GlassSurface>
        <GlassButton onClick={() => { location.href = "../"; }}>Docs</GlassButton>
      </header>
      <footer>
        <GlassSurface className="choice" radius="capsule"><GlassSegmented kind="radio" aria-label="Glass" value={glass} onValueChange={setGlass}>
          <GlassSegmentedItem value="bars">Glass bars</GlassSegmentedItem>
          <GlassSegmentedItem value="every">Every photo</GlassSegmentedItem>
        </GlassSegmented></GlassSurface>
        <GlassTabBar aria-label="Main" value={tab} onValueChange={open}>
          <GlassTab value="library" label="Library" icon={icon("M4 5h16v14H4zm2 11h12l-4-6-3 4-2-2z")} />
          <GlassTab value="liked" label="Liked" icon={icon(HEART)} />
        </GlassTabBar>
      </footer>
      <Rate />
    </GlassScene>
  );
}

createRoot(document.getElementById("root")!).render(<Library />);
