import { GlassSidebar } from "mizu-glass/react";

export default function Sidebar() {
  return (
    <GlassSidebar
      aria-label="Library"
      defaultValue="all"
      style={{ width: 230 }}
      items={[
        { value: "all", label: "All photos" },
        { value: "saved", label: "Favorites" },
        { value: "places", label: "Places" },
        { value: "deleted", label: "Recently deleted", disabled: true },
      ]}
    />
  );
}
