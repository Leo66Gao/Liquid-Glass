import { useState } from "react";
import { GlassSwitch } from "mizu-glass/react";

export default function Switch() {
  const [on, setOn] = useState(true);
  return <GlassSwitch aria-label="Reminders" checked={on} onCheckedChange={setOn} />;
}
