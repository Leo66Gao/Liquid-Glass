import { GlassTab, GlassTabBar } from "mizu-glass/react";

const icon = (d: string) => <svg viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>;

export default function TabBar() {
  return (
    <GlassTabBar aria-label="Main" defaultValue="home">
      <GlassTab value="home" label="Home" icon={icon("M12 3 3 11h2.5v9h5v-6h3v6h5v-9H21z")} />
      <GlassTab value="saved" label="Saved" icon={icon("M6 3h12v18l-6-4.5L6 21z")} />
      <GlassTab value="you" label="You" icon={icon("M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-8 9a8 8 0 0 1 16 0z")} />
    </GlassTabBar>
  );
}
