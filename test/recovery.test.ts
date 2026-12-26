import { describe, expect, it } from "vitest";
import { Recovery } from "../src/render/recovery";

describe("Recovery", () => {
  it("waits out a burst, longer each time", () => {
    const recovery = new Recovery();
    recovery.begin(0);
    expect(recovery.lose(1706)).toBe(1000);
    recovery.begin(2800);
    expect(recovery.lose(2814)).toBe(4000);
    // Taken again before glass drew at all.
    expect(recovery.lose(3500)).toBe(10_000);
    recovery.begin(14_000);
    expect(recovery.lasted).toEqual([1706, 14, 0]);
  });

  it("gives up when glass on screen is lost twice within a minute", () => {
    const recovery = new Recovery();
    recovery.begin(0);
    expect(recovery.lose(2000)).toBe(1000);
    recovery.begin(2400);
    expect(recovery.lose(5000)).toBeNull();
  });

  it("starts over when glass has lasted", () => {
    const recovery = new Recovery();
    recovery.begin(0);
    recovery.lose(2000);
    recovery.begin(2400);
    expect(recovery.lose(90_000)).toBe(1000);
  });

  it("gives up on a burst that never ends", () => {
    const recovery = new Recovery();
    recovery.begin(0);
    for (const calm of [1000, 4000, 10_000]) expect(recovery.lose(10)).toBe(calm);
    expect(recovery.lose(10)).toBeNull();
  });
});
