import { useState } from "react";
import { GlassDatePicker } from "mizu-glass/react";

export default function DatePicker() {
  const [date, setDate] = useState(() => new Date());
  return <GlassDatePicker aria-label="Reminder" mode="date-time" value={date} onValueChange={setDate} />;
}
