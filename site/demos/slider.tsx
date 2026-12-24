import { useState } from "react";
import { GlassSlider } from "liquidui/react";

export default function Slider() {
  const [volume, setVolume] = useState(60);
  return (
    <GlassSlider aria-label="Volume" min={0} max={100} value={volume} onValueChange={setVolume} style={{ width: 280 }} />
  );
}
