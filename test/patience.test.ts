import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { afterSeen } from "../src/render/patience";

describe("afterSeen", () => {
  let hidden = false;
  let target: EventTarget;
  const show = (on: boolean) => {
    hidden = !on;
    target.dispatchEvent(new Event("visibilitychange"));
  };
  beforeEach(() => {
    vi.useFakeTimers();
    hidden = false;
    target = new EventTarget();
    Object.defineProperty(target, "visibilityState", { get: () => (hidden ? "hidden" : "visible") });
    vi.stubGlobal("document", target);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("runs once the time has passed on screen", () => {
    const run = vi.fn();
    afterSeen(2500, run);
    vi.advanceTimersByTime(2499);
    expect(run).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(run).toHaveBeenCalledTimes(1);
    show(false);
    show(true);
    vi.advanceTimersByTime(9000);
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("doesn't count time in the background", () => {
    const run = vi.fn();
    afterSeen(2500, run);
    vi.advanceTimersByTime(1000);
    show(false);
    vi.advanceTimersByTime(60_000);
    show(true);
    vi.advanceTimersByTime(2400);
    expect(run).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("can be called off", () => {
    const run = vi.fn();
    afterSeen(2500, run)();
    show(false);
    show(true);
    vi.advanceTimersByTime(9000);
    expect(run).not.toHaveBeenCalled();
  });
});
