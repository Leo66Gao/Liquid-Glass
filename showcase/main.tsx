import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  GlassButton,
  GlassContextMenu,
  GlassContextMenuTrigger,
  GlassMenu,
  GlassMenuItem,
  GlassMenuPopup,
  GlassMenuSeparator,
  GlassMenuTrigger,
  GlassNotificationStack,
  GlassPopover,
  GlassPopoverPopup,
  GlassPopoverTitle,
  GlassPopoverTrigger,
  GlassScene,
  GlassSegmented,
  GlassSegmentedItem,
  GlassSheet,
  GlassSheetClose,
  GlassSheetPopup,
  GlassSheetTitle,
  GlassSheetTrigger,
  GlassSlider,
  GlassSurface,
  GlassSwitch,
  GlassTab,
  GlassTabBar,
} from "mizu-glass/react";
import { Drops } from "./Drops";
import * as Icon from "./icons";
import { PHOTOS } from "./photos";
import "./style.css";

type Appearance = "light" | "dark";

function useTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function Showcase() {
  const time = useTime();
  const [shown, show] = useState<string>("pier");
  const [light, setLight] = useState(100);
  const [clock, setClock] = useState(true);
  const [drops, setDrops] = useState(true);
  const [appearance, setAppearance] = useState<Appearance>("dark");
  const [tint, setTint] = useState(0);
  const [notes, setNotes] = useState<{ id: string; title: string; children: string }[]>([]);
  const serial = useRef(0);
  const index = PHOTOS.findIndex(({ id }) => id === shown);
  const photo = PHOTOS[index]!;

  // A notification leaves by itself after a while.
  useEffect(() => {
    if (!notes.length) return;
    const timer = setTimeout(() => setNotes((all) => all.slice(0, -1)), 6000);
    return () => clearTimeout(timer);
  }, [notes]);

  const notify = () =>
    setNotes((all) => [
      { id: `note-${++serial.current}`, title: photo.label, children: `Photo by ${photo.by}` },
      ...all.slice(0, 2),
    ]);
  const actions = (
    <>
      <GlassMenuItem onSelect={() => show(PHOTOS[(index + 1) % PHOTOS.length]!.id)}>Next photo</GlassMenuItem>
      <GlassMenuItem onSelect={() => setLight(light > 50 ? 35 : 100)}>
        {light > 50 ? "Dim the photo" : "Brighten the photo"}
      </GlassMenuItem>
      <GlassMenuSeparator />
      <GlassMenuItem render={<a href={photo.page} target="_blank" rel="noreferrer" />}>See it on Unsplash</GlassMenuItem>
    </>
  );

  return (
    <GlassScene className="scene" appearance={appearance} adaptive={false} tintAmount={tint / 100}>
      {PHOTOS.map(({ id, src, focus }) => (
        <img
          key={id}
          className="photo"
          src={src}
          alt=""
          style={{ objectPosition: `${focus} 50%`, opacity: id === shown ? 1 : 0 }}
        />
      ))}
      <div className="shade" style={{ opacity: ((100 - light) / 100) * 0.85 }} />
      <GlassContextMenu>
        <GlassContextMenuTrigger className="ground" aria-label={`${photo.label}, photo by ${photo.by}`} />
        <GlassMenuPopup width={220}>{actions}</GlassMenuPopup>
      </GlassContextMenu>

      {clock && (
        <h1>
          <time>{time}</time>
        </h1>
      )}
      {drops && <Drops />}

      <div className="tools">
        <GlassMenu>
          <GlassMenuTrigger className="round" aria-label="Photo">
            {Icon.Photo}
          </GlassMenuTrigger>
          <GlassMenuPopup width={220} align="end">
            {actions}
          </GlassMenuPopup>
        </GlassMenu>
        <GlassButton className="round" aria-label="Show a notification" onClick={notify}>
          {Icon.Bell}
        </GlassButton>
        <GlassPopover>
          <GlassPopoverTrigger className="round" aria-label="Glass">
            {Icon.Drop}
          </GlassPopoverTrigger>
          <GlassPopoverPopup width={280} align="end">
            <div className="panel">
              <GlassPopoverTitle>Glass</GlassPopoverTitle>
              <GlassSegmented
                kind="radio"
                aria-label="Appearance"
                value={appearance}
                onValueChange={(value) => setAppearance(value as Appearance)}
              >
                <GlassSegmentedItem value="light">Light</GlassSegmentedItem>
                <GlassSegmentedItem value="dark">Dark</GlassSegmentedItem>
              </GlassSegmented>
              <div className="ends">
                <span>Clear</span>
                <span>Tinted</span>
              </div>
              <GlassSlider aria-label="Tint" value={tint} onValueChange={setTint} />
            </div>
          </GlassPopoverPopup>
        </GlassPopover>
        <GlassSheet>
          <GlassSheetTrigger className="round" aria-label="On screen">
            {Icon.Tune}
          </GlassSheetTrigger>
          <GlassSheetPopup width={420} detents={[0.4, 1]}>
            <GlassSheetTitle>On screen</GlassSheetTitle>
            <div className="panel">
              <label>
                Clock
                <GlassSwitch aria-label="Clock" checked={clock} onCheckedChange={setClock} />
              </label>
              <label>
                Glass drops
                <GlassSwitch aria-label="Glass drops" checked={drops} onCheckedChange={setDrops} />
              </label>
              <GlassSheetClose>Done</GlassSheetClose>
            </div>
          </GlassSheetPopup>
        </GlassSheet>
      </div>

      <GlassNotificationStack
        className="notes"
        items={notes.map((note) => ({
          ...note,
          onDismiss: () => setNotes((all) => all.filter(({ id }) => id !== note.id)),
        }))}
      />

      <div className="dock">
        <GlassSurface className="light" radius="capsule" floating>
          {Icon.Moon}
          <GlassSlider
            aria-label="Brightness"
            tint="rgb(255 255 255 / 0.9)"
            value={light}
            onValueChange={setLight}
          />
          {Icon.Sun}
        </GlassSurface>
        <GlassTabBar aria-label="Photo" value={shown} onValueChange={show}>
          {PHOTOS.map(({ id, label, icon }) => (
            <GlassTab key={id} value={id} label={label} icon={icon} />
          ))}
        </GlassTabBar>
      </div>
    </GlassScene>
  );
}

createRoot(document.getElementById("root")!).render(<Showcase />);
