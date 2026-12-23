import { useState } from "react";
import { GlassStepper } from "mizu-glass/react";

export default function Stepper() {
  const [copies, setCopies] = useState(2);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <output style={{ color: "white", fontWeight: 600 }}>{copies === 1 ? "1 copy" : `${copies} copies`}</output>
      <GlassStepper aria-label="Copies" min={1} max={9} value={copies} onValueChange={setCopies} material="regular" />
    </div>
  );
}
