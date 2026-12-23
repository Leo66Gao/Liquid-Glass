import { useState } from "react";
import { GlassButton, GlassNotificationStack } from "mizu-glass/react";

export default function Notifications() {
  const [ids, setIds] = useState<number[]>([]);
  return (
    <>
      <GlassButton onClick={() => setIds([Date.now(), ...ids])}>Notify me</GlassButton>
      <div style={{ position: "fixed", zIndex: 40, top: 16, right: 16, width: "min(344px, 100% - 32px)" }}>
        <GlassNotificationStack
          items={ids.map((id) => ({
            id: String(id),
            title: "Changes saved",
            children: "Your note is up to date.",
            time: "now",
            onDismiss: () => setIds((all) => all.filter((other) => other !== id)),
          }))}
        />
      </div>
    </>
  );
}
