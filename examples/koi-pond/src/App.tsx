import {
  GlassButton, GlassColorPicker, GlassDialog, GlassDialogAction, GlassDialogActions, GlassDialogDescription, GlassDialogPopup, GlassDialogTitle,
  GlassMenu, GlassMenuHeading, GlassMenuItem, GlassMenuPopup, GlassMenuTrigger, GlassNotice, GlassCallout,
  GlassScene, GlassSegmented, GlassSegmentedItem, GlassSlider, GlassSurface, GlassSwitch, GlassTab, GlassTabBar, useGlassScene,
} from "mizu-glass/react";
import { type KeyboardEvent, type PointerEvent, memo, useEffect, useRef, useState } from "react";
import { Blossom, Close, Flake, Loupe, Maple, Pellets, Plus, Sliders, Sun } from "./icons";
import { type Koi, type VarietyId, VARIETIES, varietyOf } from "./koi";
import { showMeter } from "./meter";
import { Pond, type Season, type Time, type Water } from "./pond";

const FIRST: [string, VarietyId, number][] = [
  ["Momo", "kohaku", 1.05], ["Goro", "showa", 1], ["Yuki", "tancho", 0.9], ["Kin", "ogon", 1.08], ["Sora", "asagi", 0.96],
  ["Beni", "sanke", 0.92], ["Sumi", "utsuri", 0.86], ["Hana", "kohaku", 0.78], ["Cha", "chagoi", 1.12],
];
const NAMES = ["Kaki", "Mochi", "Ume", "Suzu", "Taro", "Kumo", "Nami", "Aki", "Koma", "Rin", "Tsubu", "Maru"];
const ACCENT: Record<Season, string> = { spring: "#ff8fb8", summer: "#ffd447", autumn: "#ff8a3d", winter: "#9fdcff" };
const FULL = 32;

/** Hands the pond's canvas to the glass as a live source, so moving water refracts. */
function PondCanvas({ canvas }: { canvas: React.RefObject<HTMLCanvasElement | null> }) {
  const scene = useGlassScene();
  useEffect(() => {
    if (scene && new URLSearchParams(location.search).get("fps") === "1") return showMeter(scene);
  }, [scene]);
  useEffect(() => (scene && canvas.current ? scene.addSource(canvas.current) : undefined), [scene, canvas]);
  return null;
}

// Dragging a water control should only update its own panel, not the whole scene.
const WaterControls = memo(function WaterControls({ pond, time }: {
  pond: React.RefObject<Pond | null>;
  time: Time;
}) {
  const pinned = time === "day" ? undefined : "dark";
  const [water, setWater] = useState<Water>({ current: 25, clarity: 88, rain: false, lantern: "#ffa23a" });
  const [panel, setPanel] = useState(false);
  const tap = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => { if (pond.current) pond.current.water = water; }, [pond, water]);
  useEffect(() => {
    if (!panel) return;
    const away = (e: Event) => {
      const at = e.target as Node;
      if (!sheet.current?.contains(at) && !tap.current?.contains(at)) setPanel(false);
    };
    const esc = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPanel(false);
      tap.current?.focus();
    };
    addEventListener("pointerdown", away);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("pointerdown", away);
      removeEventListener("keydown", esc);
    };
  }, [panel]);
  return (
    <>
      <GlassButton appearance={pinned} ref={tap} className="round" aria-label="Water" title="Water" aria-expanded={panel} onClick={() => setPanel(!panel)}><Sliders /></GlassButton>
      {panel && (
        <GlassCallout ref={sheet} className="water-panel" pointAt={tap.current} radius={30} role="dialog" aria-label="Water">
            <div className="water">
              <h2>Water</h2>
              <label id="l-current">Current</label>
              <GlassSlider aria-labelledby="l-current" value={water.current} onValueChange={(current) => setWater((w) => ({ ...w, current }))} />
              <label id="l-clarity">Clarity</label>
              <GlassSlider aria-labelledby="l-clarity" value={water.clarity} onValueChange={(clarity) => setWater((w) => ({ ...w, clarity }))} />
              <div className="row">
                <label id="l-rain">Rain</label>
                <GlassSwitch aria-labelledby="l-rain" checked={water.rain} onCheckedChange={(rain) => setWater((w) => ({ ...w, rain }))} />
              </div>
              {time === "day" ? (
                <p className="hint">Paper lanterns float out at dusk.</p>
              ) : (
                <div className="wheel">
                  <label>Lantern color</label>
                  <GlassColorPicker aria-label="Lantern color" size={150} value={water.lantern} onValueChange={(lantern) => setWater((w) => ({ ...w, lantern }))} />
                </div>
              )}
            </div>
        </GlassCallout>
      )}
    </>
  );
});

export function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const pond = useRef<Pond | null>(null);
  const grab = useRef({ dx: 0, dy: 0 });
  const [season, setSeason] = useState<Season>("summer");
  const [time, setTime] = useState<Time>("day");
  const [loupe, setLoupe] = useState(true);
  const [spot, setSpot] = useState<Koi | null>(null);
  const [card, setCard] = useState<Koi | null>(null);
  const [name, setName] = useState("");
  const [following, setFollowing] = useState(false);
  const [asking, setAsking] = useState(false);
  const [count, setCount] = useState(FIRST.length);
  const [notice, setNotice] = useState<{ text: string; undo?: () => void } | null>({ text: "Tap the water to feed. Tap a koi to meet it." });
  const [, tick] = useState(0);

  useEffect(() => {
    const p = new Pond(canvas.current!);
    pond.current = p;
    if (import.meta.env.DEV) Object.assign(window, { pond: p });
    p.onLoupe = (x, y) => {
      if (lens.current) lens.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    p.onSpot = setSpot;
    const stop = p.start();
    for (const [n, v, s] of FIRST) p.add(n, v, s);
    return stop;
  }, []);
  useEffect(() => pond.current?.setSeason(season), [season]);
  useEffect(() => pond.current?.setTime(time), [time]);
  useEffect(() => {
    pond.current!.loupe.on = loupe;
    if (lens.current) lens.current.style.transform = `translate(${pond.current!.loupe.x}px, ${pond.current!.loupe.y}px)`;
  }, [loupe]);
  useEffect(() => { pond.current!.follow = following && card ? card.id : null; }, [following, card]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 7000);
    return () => clearTimeout(t);
  }, [notice]);
  // The open card counts pellets as its koi eats.
  useEffect(() => {
    if (!card) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const sync = () => {
      clearInterval(timer);
      if (!document.hidden) timer = setInterval(() => tick((n) => n + 1), 500);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [card]);

  const pinned = time === "day" ? undefined : "dark"; // Drifting lanterns would keep flipping small glass between tones.
  const live = () => setCount(pond.current!.koi.filter((k) => !k.leaving).length);
  const meet = (koi: Koi | null) => {
    setCard(koi);
    setName(koi?.name ?? "");
    if (koi?.id !== card?.id) setFollowing(false);
  };
  const press = (x: number, y: number) => {
    const p = pond.current!;
    const koi = p.hit(x, y);
    if (koi) meet(koi);
    else p.feed(x, y);
  };
  const add = (id: VarietyId) => {
    const p = pond.current!;
    const used = new Set(p.koi.map((k) => k.name));
    const koi = p.add(NAMES.find((n) => !used.has(n)) ?? `Koi ${p.koi.length + 1}`, id, undefined, true);
    live();
    setNotice({ text: `${koi.name} joined the pond`, undo: () => { p.release(koi.id); live(); setNotice(null); } });
  };
  const release = () => {
    if (!card) return;
    pond.current!.release(card.id);
    live();
    setNotice({ text: `${card.name} is on the way to the river` });
    meet(null);
    setAsking(false);
  };

  const dragStart = (e: PointerEvent<HTMLDivElement>) => {
    const { x, y } = pond.current!.loupe;
    grab.current = { dx: x - e.clientX, dy: y - e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setFollowing(false);
  };
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) pond.current!.moveLoupe(e.clientX + grab.current.dx, e.clientY + grab.current.dy);
  };
  const nudge = (e: KeyboardEvent) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (step) {
      e.preventDefault();
      setFollowing(false);
      const { x, y } = pond.current!.loupe;
      pond.current!.moveLoupe(x + step[0] * 24, y + step[1] * 24);
    } else if (e.key === "Enter" && spot) meet(spot);
  };

  const variety = card && varietyOf(card.variety);
  return (
    <GlassScene className="app" appearance={time === "day" ? "light" : "dark"} style={{ "--accent": ACCENT[season], "--picked": time === "day" ? "#06181f" : ACCENT[season], color: time === "day" ? "#06181f" : "#fff" } as React.CSSProperties}>
      <canvas ref={canvas} className="pond" role="img" aria-label={`A pond seen from above with ${count} koi`} onClick={(e) => press(e.clientX, e.clientY)} />
      <PondCanvas canvas={canvas} />

      <GlassSurface appearance={pinned} as="header" className="mark" radius="capsule">
        <h1>Ike</h1>
        <p>{count} koi</p>
      </GlassSurface>

      <GlassSegmented appearance={pinned} className="hours" kind="radio" value={time} onValueChange={(v) => setTime(v as Time)} aria-label="Time of day">
        <GlassSegmentedItem value="day">Day</GlassSegmentedItem>
        <GlassSegmentedItem value="dusk">Dusk</GlassSegmentedItem>
        <GlassSegmentedItem value="night">Night</GlassSegmentedItem>
      </GlassSegmented>

      <div className="tools">
        <GlassButton appearance={pinned} className="round" aria-label="Loupe" title="Loupe" aria-pressed={loupe} tint={loupe ? "color-mix(in srgb, var(--accent) 70%, transparent)" : null} onClick={() => setLoupe(!loupe)}>
          <Loupe />
        </GlassButton>
        <WaterControls pond={pond} time={time} />
        <GlassMenu>
          <GlassMenuTrigger appearance={pinned} className="round" aria-label="Add a koi" title="Add a koi"><Plus /></GlassMenuTrigger>
          <GlassMenuPopup className="varieties" aria-label="Add a koi" width={250} maxHeight={460}>
            <GlassMenuHeading>{count < FULL ? "Add a koi" : "The pond is full"}</GlassMenuHeading>
            {VARIETIES.map((v) => (
              <GlassMenuItem key={v.id} disabled={count >= FULL} onClick={() => add(v.id)}>
                <span className="swatch" style={{ background: v.base, borderColor: v.edge }}>
                  {v.patches.slice(0, 2).map((m, i) => <i key={i} style={{ background: m.c, left: i ? "52%" : "12%", top: i ? "46%" : "10%" }} />)}
                </span>
                {v.name}
              </GlassMenuItem>
            ))}
          </GlassMenuPopup>
        </GlassMenu>
      </div>

      {loupe && (
        <div className="lens-at" ref={lens}>
          <GlassSurface className="lens" material="clear" radius="capsule" adaptive={false} tabIndex={0} role="group"
            aria-label={`Loupe. Arrow keys move it. ${spot ? `Showing ${spot.name}, ${varietyOf(spot.variety).name}` : "No koi in view"}`}
            onPointerDown={dragStart} onPointerMove={drag} onKeyDown={nudge} onDoubleClick={() => spot && meet(spot)} />
          {spot && (
            <GlassSurface appearance={pinned} className="tag" radius="capsule">
              <b>{spot.name}</b> <span>{varietyOf(spot.variety).name}</span>
            </GlassSurface>
          )}
        </div>
      )}

      {card && variety && (
        <GlassSurface as="section" className="card" radius={32} enter floating aria-label={`About ${card.name}`}>
          <div className="card-top">
            <input id="koi-name" aria-label="Name" value={name} maxLength={14} spellCheck={false}
              onChange={(e) => { setName(e.target.value); if (e.target.value.trim()) card.name = e.target.value.trim(); }}
              onBlur={() => setName(card.name)} onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()} />
            <GlassButton className="round small" aria-label="Close" onClick={() => meet(null)}><Close /></GlassButton>
          </div>
          <p className="kind">{variety.name}</p>
          <p>{variety.about}</p>
          <dl>
            <div><dt>Length</dt><dd>{(card.size * 58).toFixed(1)} cm</dd></div>
            <div><dt>Eaten</dt><dd>{card.eaten} {card.eaten === 1 ? "pellet" : "pellets"}</dd></div>
          </dl>
          <div className="row">
            <label id="l-follow">Follow with loupe</label>
            <GlassSwitch aria-labelledby="l-follow" checked={following} onCheckedChange={(on) => { setFollowing(on); if (on) setLoupe(true); }} />
          </div>
          <GlassButton className="wide" onClick={() => setAsking(true)}>Release to the river</GlassButton>
        </GlassSurface>
      )}

      <GlassDialog open={asking} onOpenChange={setAsking} role="alertdialog">
        <GlassDialogPopup>
          <GlassDialogTitle>Release {card?.name}?</GlassDialogTitle>
          <GlassDialogDescription>{card?.name} will swim off downstream and won't come back to this pond.</GlassDialogDescription>
          <GlassDialogActions>
            <GlassDialogAction variant="secondary">Keep</GlassDialogAction>
            <GlassDialogAction variant="destructive" onClick={release}>Release</GlassDialogAction>
          </GlassDialogActions>
        </GlassDialogPopup>
      </GlassDialog>

      <div className="dock">
        {notice && (
          <GlassNotice key={notice.text} action={notice.undo && { label: "Undo", onClick: notice.undo }} onDismiss={() => setNotice(null)}>
            {notice.text}
          </GlassNotice>
        )}
        <div className="dock-row">
          <GlassTabBar appearance={pinned} className="seasons" value={season} onValueChange={(v) => setSeason(v as Season)} aria-label="Season">
            <GlassTab value="spring" icon={<Blossom />} label="Spring" />
            <GlassTab value="summer" icon={<Sun />} label="Summer" />
            <GlassTab value="autumn" icon={<Maple />} label="Autumn" />
            <GlassTab value="winter" icon={<Flake />} label="Winter" />
          </GlassTabBar>
          <GlassButton appearance={pinned} className="feed" aria-label="Scatter food" title="Scatter food" onClick={() => pond.current!.scatter()}><Pellets /></GlassButton>
        </div>
      </div>
    </GlassScene>
  );
}
