import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { GlassGroup, GlassSurface } from "mizu-glass/react";

interface Drop {
  readonly x: number;
  readonly y: number;
}
const START: readonly Drop[] = [
  { x: 0.4, y: 0.5 },
  { x: 0.62, y: 0.5 },
];

/** Two drops of clear glass. Bring them together and they run into one. */
export function Drops() {
  const stage = useRef<HTMLDivElement>(null);
  const held = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const [drops, setDrops] = useState(START);

  const move = (index: number, x: number, y: number) => {
    const at = { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
    setDrops((all) => all.map((drop, i) => (i === index ? at : drop)));
  };
  /** Where a pointer is, as a share of the room a drop has to move in. */
  const spot = (event: PointerEvent<HTMLElement>) => {
    const box = stage.current!.getBoundingClientRect();
    const size = event.currentTarget.offsetWidth;
    return {
      x: (event.clientX - box.left - size / 2) / (box.width - size),
      y: (event.clientY - box.top - size / 2) / (box.height - size),
    };
  };
  const onKeyDown = (index: number, drop: Drop) => (event: KeyboardEvent) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!step) return;
    event.preventDefault();
    move(index, drop.x + step[0]! * 0.04, drop.y + step[1]! * 0.08);
  };

  return (
    <GlassGroup ref={stage} material="clear" adaptive={false} spacing={16} className="drops">
      {drops.map((drop, index) => (
        <GlassSurface
          key={index}
          radius="capsule"
          className="drop"
          role="group"
          tabIndex={0}
          aria-label={`Glass drop ${index + 1} of 2. Drag it, or use the arrow keys.`}
          style={{ left: `calc((100% - var(--drop)) * ${drop.x})`, top: `calc((100% - var(--drop)) * ${drop.y})` }}
          onKeyDown={onKeyDown(index, drop)}
          onPointerDown={(event) => {
            if (event.button) return;
            const at = spot(event);
            held.current = { id: event.pointerId, dx: at.x - drop.x, dy: at.y - drop.y };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const grip = held.current;
            if (grip?.id !== event.pointerId) return;
            const at = spot(event);
            move(index, at.x - grip.dx, at.y - grip.dy);
          }}
          onLostPointerCapture={() => {
            held.current = null;
          }}
        />
      ))}
    </GlassGroup>
  );
}
