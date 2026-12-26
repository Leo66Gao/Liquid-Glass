import { describe, expect, it } from "vitest";
import { Recovery } from "../src/render/recovery";

describe("Recovery", () => {
  it("restarts at once, and later the more often it is taken at once", () => {
    const recovery = new Recovery();
    recovery.begin(0);
    expect(recovery.lose(1706)).toBe(30);
    recovery.begin(1800);
    expect(recovery.lose(1814)).toBe(100);
    // Taken again before glass drew at all.
    expect(recovery.lose(1900)).toBe(250);
    expect(recovery.story).toBe("3 times, lasting 1706, 14, 0 ms");
  });

  it("never gives up on contexts that last a while", () => {
    const recovery = new Recovery();
    for (let at = 0; at < 100; at += 1) {
      recovery.begin(at * 2000);
      expect(recovery.lose(at * 2000 + 1600)).toBe(30);
    }
  });

  it("gives up on contexts that are always taken at once", () => {
    const recovery = new Recovery();
    let tries = 0;
    while (recovery.lose(0) !== null) tries += 1;
    expect(tries).toBe(11);
  });
});
