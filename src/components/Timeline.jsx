export default function Timeline({ label, items = [] }) {
  const safeItems =
    items.length > 0 ? items : [{ activity: "No scheduled activities" }];

  return (
    <div className="timeline">
      <div className="timeline-label">{label}</div>

      <div className="timeline-track">
        {safeItems.map((item, index) => (
          <div key={index} className="timeline-item">
            {item.start && item.end && (
              <div className="timeline-time">
                <div className="timeline-start">{item.start}</div>
                <div className="timeline-end">{item.end}</div>
              </div>
            )}

            <div className="timeline-dot" />

            <div className="timeline-activity">{item.activity}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
