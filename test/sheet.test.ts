import { expect, test } from "vite-plus/test";
import { sheetStops, nearestStop } from "../src/react/sheet";
test("sheet stops are sorted, bounded and unique", () => {
  expect(sheetStops([1,.5,-1,0,2,.5,NaN])).toEqual([.5,1]);
  expect(sheetStops([])).toEqual([.5,1]);
});
test("a sheet can reverse before release", () => {
  expect(nearestStop([.25,.5,1],.76)).toBe(1);
  expect(nearestStop([.25,.5,1],.74)).toBe(.5);
});
