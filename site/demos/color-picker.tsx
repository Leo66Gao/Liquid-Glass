import { useState } from "react";
import { GlassColorPicker } from "liquidui/react";

export default function ColorPicker() {
  const [color, setColor] = useState("#ff9500");
  return <GlassColorPicker aria-label="Color" value={color} onValueChange={setColor} size={220} />;
}
