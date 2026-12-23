import { GlassButton, GlassNavigationBar } from "mizu-glass/react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Next week", "Next month"];

export default function NavigationBar() {
  return (
    <div style={{ width: 320, height: 380, overflow: "auto", borderRadius: 24, background: "Canvas", color: "CanvasText" }}>
      <GlassNavigationBar title="Notes" trailing={<GlassButton>Add</GlassButton>} />
      {days.map((day) => <p key={day} style={{ margin: 0, padding: "14px 16px" }}>{day}</p>)}
    </div>
  );
}
