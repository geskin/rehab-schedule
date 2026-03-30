import { useEffect, useState } from "react";
import { schedule } from "./data/schedule";
import { getTimeBlock } from "./utils/getTimeBlock";
import Slide from "./components/Slide";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

export default function App() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    // Update every minute so slides switch automatically
    const timer = setInterval(() => {
      setNow(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Request fullscreen on load (TV browser friendly)
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, []);

  const day = DAYS[now.getDay()];
  const timeBlock = getTimeBlock(now);
  // const activities = schedule[day][timeBlock];
  const block =
  schedule?.[day]?.[timeBlock] ?? { detox: [], rehab: [] };

  return (
    <div className="app">
      <Slide
  day={day}
  time={timeBlock}
  now={now}
  detox={block.detox}
  rehab={block.rehab}
/>

    </div>
  );
}

