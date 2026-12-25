import { useRef } from "react";
import { PHOTOS } from "../examples/shared/photos";
import { photoSources, type PhotoId } from "./photo";
import cove from "./thumbs/cove.webp";
import pier from "./thumbs/pier.webp";
import stars from "./thumbs/stars.webp";
import summit from "./thumbs/summit.webp";

const thumbs = { cove, pier, stars, summit };
const PLAIN = { grid: "Grid", stripes: "Stripes", white: "White", black: "Black" } as const;

/** What the demos sit on: a photo, a plain ground, or a picture of the reader's own (its address). */
export type Ground = PhotoId | keyof typeof PLAIN | { own: string };

export function Backdrop({ ground }: { ground: Ground }) {
  if (typeof ground === "object") return <img className="ground" src={ground.own} alt="" />;
  const photo = PHOTOS.find(({ id }) => id === ground);
  if (!photo) return <div className={`ground ${ground}`} />;
  return (
    <picture>
      {photoSources(photo.id).map((source) => <source key={source.media} {...source} />)}
      <img className="ground" src={photo.src} alt="" />
    </picture>
  );
}

export function Grounds({ ground, onChange }: { ground: Ground | null; onChange: (ground: Ground) => void }) {
  const file = useRef<HTMLInputElement>(null);
  const own = ground && typeof ground === "object" ? ground.own : null;
  const change = (next: Ground) => {
    onChange(next);
    if (own) URL.revokeObjectURL(own);
  };
  // The picture stays on this device.
  const use = (picked?: File) => {
    if (picked?.type.startsWith("image/")) change({ own: URL.createObjectURL(picked) });
  };
  const upload = own ? "Change your picture" : "Use your own picture";
  return (
    <div className="grounds" role="group" aria-label="Background">
      {PHOTOS.map(({ id, label }) => (
        <button key={id} type="button" title={label} aria-label={label} aria-pressed={ground === id} onClick={() => change(id)}>
          <img src={thumbs[id]} alt="" />
        </button>
      ))}
      {(Object.keys(PLAIN) as (keyof typeof PLAIN)[]).map((id) => (
        <button key={id} type="button" className={id} title={PLAIN[id]} aria-label={PLAIN[id]} aria-pressed={ground === id} onClick={() => change(id)} />
      ))}
      <button type="button" className="own" title={upload} aria-label={upload} aria-pressed={!!own} onClick={() => file.current?.click()}>
        {own ? <img src={own} alt="" /> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>}
      </button>
      <input
        ref={file}
        hidden
        type="file"
        accept="image/*"
        aria-label="Your picture"
        onChange={(event) => {
          use(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
    </div>
  );
}
