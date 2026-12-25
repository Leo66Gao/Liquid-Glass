import { GlassSlider, GlassSurface } from "liquidui/react";
import * as Icon from "../examples/shared/icons";
import TabBar from "./demos/tab-bar";
import { early } from "./early";

/** The overview's glass: a brightness slider over a tab bar. */
export function Hero() {
  return (
    <div className="hero">
      <GlassSurface className="bright" radius="capsule">
        {Icon.Moon}
        <GlassSlider aria-label="Brightness" defaultValue={early("Brightness", 60)} />
        {Icon.Sun}
      </GlassSurface>
      <TabBar />
    </div>
  );
}
