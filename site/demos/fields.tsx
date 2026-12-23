import { useState } from "react";
import { GlassComposer, GlassSearchField, GlassSurface } from "mizu-glass/react";

export default function Fields() {
  const [query, setQuery] = useState("");
  const [sent, setSent] = useState("");
  return (
    <div style={{ display: "grid", gap: 16, width: "min(320px, 100%)" }}>
      <GlassSearchField label="Search notes" placeholder="Search" value={query} onValueChange={setQuery} />
      <GlassComposer label="New note" placeholder="Write a note" onSend={setSent} />
      {sent && <GlassSurface radius={20} style={{ padding: "12px 18px" }}>{sent}</GlassSurface>}
    </div>
  );
}
