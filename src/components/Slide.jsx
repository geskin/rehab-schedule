import Timeline from "./Timeline";
import { formatDate } from "../utils/formatDate";

export default function Slide({ day, time, now, detox = [], rehab = [] }) {
  return (
    <div className="slide">
      {/* GLOBAL HEADER */}
      <div className="header">
        <div className="header-title">
          {day} {time} Schedule
        </div>
        <div className="header-date">
          {formatDate(now)}
        </div>
      </div>

      {/* TIMELINES */}
      <div className="timelines">
        <Timeline label="Detox" items={detox} />
        <Timeline label="Rehab" items={rehab} />
      </div>
    </div>
  );
}
