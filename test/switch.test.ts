import { expect, test } from "vite-plus/test";
import { createSwitchMachine } from "../src/motion/switch";
import { thumbLensRect, thumbShapes } from "../src/motion/thumb";

const size = { width: 37, height: 24 };

function setup(hz: number, rtl = false) {
  const control = createSwitchMachine(false);
  control.layout({ width: 63, travel: 22, rtl });
  let now = 0;
  const step = () => control.advance(1 / hz, (now += 1000 / hz));
  const run = (seconds: number) => {
    const count = Math.round(seconds * hz);
    for (let i = 1; i < count; i++) step();
    return step();
  };
  control.advance(0, 0);
  return {
    control,
    run,
    press: (x = rtl ? 45 : 18, touch = false) => control.press(x, now, touch),
    release: (commit = true) => control.release(commit, now),
  };
}

for (const hz of [60, 120]) {
  test(`a short touch tap crosses under a full lens at ${hz} Hz`, () => {
    const { control, run, press, release } = setup(hz);
    press(18, true);
    run(1 / 30);
    expect(release()).toBe(true);
    control.setChecked(true);
    const crossing = run(1 / 12);
    expect(crossing.progress).toBeGreaterThan(0.95);
    expect(crossing.position).toBeGreaterThan(0.35);
    expect(crossing.position).toBeLessThan(0.9);
    const lens = thumbLensRect(size, crossing);
    expect(lens.width).toBeGreaterThan(58);
    expect(crossing.well).toBeLessThan(crossing.position);
    expect(run(0.2).progress).toBeCloseTo(0.55, 1);
    const resting = run(1.6);
    expect(resting).toMatchObject({ on: true, offset: 22, moving: false });
    expect(thumbShapes(size, resting)).toEqual([]);
  });

  test(`a touch switch follows the grab between stops and resists pulling past them at ${hz} Hz`, () => {
    const { control, run, press, release } = setup(hz);
    press(18, true);
    const held = run(1);
    expect(held.moving).toBe(false);
    expect(thumbLensRect(size, held).width).toBe(58);
    expect(thumbLensRect(size, held).height).toBeCloseTo(115 / 3);
    control.drag(25);
    expect(run(3)).toMatchObject({ on: false, offset: 7, moving: false });
    control.drag(31);
    expect(run(1).on).toBe(false);
    control.drag(32);
    expect(run(1).on).toBe(true);
    control.drag(110);
    const pulled = run(0.5);
    expect(pulled.offset).toBeGreaterThan(22);
    expect(pulled.offset).toBeLessThan(34);
    control.drag(-50);
    expect(run(0.5).offset).toBeLessThan(0);
    expect(release()).toBe(false);
    expect(run(1)).toMatchObject({ offset: 0, progress: 0, moving: false });
  });
}

test("a mirrored drag previews on and cancellation restores the checked state", () => {
  const { control, run, press, release } = setup(60, true);
  press(45, true);
  control.drag(19);
  const preview = run(0.45);
  expect(preview.on).toBe(true);
  expect(preview.offset).toBeCloseTo(-23.86, 1);
  expect(release(false)).toBeNull();
  expect(release()).toBeNull();
  expect(run(1)).toMatchObject({ on: false, position: 0, moving: false });
});

test("reduced motion follows the finger without overscroll, delay or a tap pulse", () => {
  const control = createSwitchMachine(false, { reducedMotion: () => true });
  control.layout({ width: 63, travel: 22, rtl: false });
  control.press(18, 0);
  control.drag(80);
  expect(control.advance(0, 0)).toMatchObject({
    offset: 22,
    progress: 1,
    stretch: 0,
    moving: false,
  });
  control.release(false, 10);
  expect(control.advance(0, 10)).toMatchObject({ offset: 0, progress: 0, moving: false });
});

for (const rtl of [false, true]) {
  for (const [width, travel] of [[63, 22], [38, 12], [80, 27]]) {
    test(`pointer preview follows the midpoint and reverses at width ${width}, rtl=${rtl}`, () => {
      const m = createSwitchMachine(false);
      m.layout({ width, travel, rtl });
      const at = (delta: number) => width / 2 + (rtl ? -delta : delta);
      m.press(at(-travel / 2), 0);
      m.drag(at(-1));
      expect(m.advance(0.1, 100).on).toBe(false);
      m.drag(at(0));
      expect(m.advance(0.1, 200).on).toBe(true);
      m.drag(at(-1));
      expect(m.release(true, 220)).toBe(false);
      m.press(at(-travel / 2), 300);
      m.drag(at(travel / 2));
      expect(m.release(true, 312, false)).toBe(true);
      m.setChecked(true, false);
      m.press(at(travel / 2), 400);
      m.drag(at(-travel / 2));
      expect(m.release(true, 450)).toBe(false);
    });
  }
}

test("Rain goes the way a short drag was pulled, and drops a mere wobble outside", () => {
  const m = createSwitchMachine(false);
  m.layout({ width: 63, travel: 22, rtl: false });
  m.press(17, 0);
  m.drag(22);
  expect(m.release(true, 300, false)).toBe(false);
  m.press(17, 310);
  m.drag(25);
  expect(m.release(true, 350, false)).toBe(true);
  m.setChecked(false);
  m.press(17, 400);
  m.drag(25);
  expect(m.release(true, 700)).toBe(true);
  m.press(17, 800);
  m.drag(35);
  expect(m.release(true, 812)).toBe(true);
  m.press(17, 900);
  m.drag(35);
  expect(m.release(false, 940)).toBeNull();
});

test("an empty-side press previews only after a full knob span, and lands the way it was pulled", () => {
  for (const [width, knob] of [[36, 21], [44, 26], [54, 32], [64, 38], [80, 47]]) {
    for (const rtl of [false, true]) {
      for (const checked of [false, true]) {
        const m = createSwitchMachine(checked);
        m.layout({ width, travel: width - knob - 4, rtl, thumbSize: { width: knob, height: 20 } });
        const direction = rtl === checked ? 1 : -1;
        const grab = width / 2 + 4 * direction;
        const end = grab + (width - knob) * direction;
        m.press(grab, 0);
        m.drag(end - direction);
        expect(m.advance(0.1, 100).on).toBe(checked);
        expect(m.release(true, 110, false)).toBe(!checked);
        m.setChecked(checked, false);
        m.press(grab, 200);
        m.drag(end);
        expect(m.release(true, 310, false)).toBe(!checked);
        m.press(grab, 400);
        m.drag(grab);
        expect(m.release(true, 420)).toBe(!checked);
      }
    }
  }
});

for (const hz of [60, 120]) {
  test(`pointer switch holds its stop then follows the AppKit crossing at ${hz} Hz`, () => {
    const m = createSwitchMachine(true);
    m.layout({ width: 80, travel: 27, rtl: false });
    m.press(55, 0);
    m.drag(43);
    expect(m.advance(0.5, 500).offset).toBe(27);
    m.drag(39);
    for (let i = 1; i < hz / 6; i++) m.advance(1 / hz, 500 + i * 1000 / hz);
    const mid = m.advance(1 / hz, 500 + 1000 / 6).offset;
    // At 166 ms of travel the observed lens had moved about 22 of 27 pt.
    expect(Math.abs(mid - 5)).toBeLessThan(1.5);
    m.drag(50);
    expect(m.advance(0, 667).offset).toBe(mid);
    expect(m.advance(0.05, 717).offset).toBeGreaterThan(mid);
    expect(m.advance(1.5, 2217).offset).toBeCloseTo(27, 2);
    expect(m.release(true, 2230)).toBe(true);
  });
}

test("pointer pulling far beyond a stop holds the lens at the endpoint", () => {
  const m = createSwitchMachine(true);
  m.layout({ width: 80, travel: 27, rtl: false });
  m.press(55, 0);
  m.drag(175);
  expect(m.advance(1, 1000).offset).toBe(27);
  m.drag(-65);
  expect(m.advance(1.5, 2500).offset).toBeCloseTo(0, 3);
});

// NSSwitch filmed on macOS 27.3: how clear the knob is, by ms since the press or release.
const filmed = [[33, 0.048], [67, 0.212], [100, 0.456], [133, 0.708], [167, 0.908], [200, 1]] as const;
for (const hz of [60, 120]) {
  test(`a mouse press and release fade the knob as AppKit does at ${hz} Hz`, () => {
    const m = createSwitchMachine(true);
    m.layout({ width: 80, travel: 27, rtl: false });
    let now = 0;
    m.advance(0, now);
    m.press(55, now);
    const play = (rising: boolean) => {
      let i = 0;
      for (const [ms, clear] of filmed) {
        let frame = m.advance(0, now);
        for (; i < Math.round((ms * hz) / 1000); i++) frame = m.advance(1 / hz, (now += 1000 / hz));
        expect(Math.abs(frame.progress - (rising ? clear : 1 - clear))).toBeLessThan(0.06);
      }
    };
    play(true);
    m.release(true, now);
    play(false);
  });
}
