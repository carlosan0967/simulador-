import React, { useEffect, useState } from 'react';

const LiveTimeline = ({ events }) => {
  const [minute, setMinute] = useState(0);

  useEffect(() => {
    setMinute(0);
    const timer = setInterval(() => {
      setMinute((prev) => {
        if (prev >= 90) {
          clearInterval(timer);
          return 90;
        }
        return prev + 1;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [events]);

  return (
    <div className="glass-card">
      <h3>Simulación en tiempo real</h3>
      <div className="progress"><div style={{ width: `${(minute / 90) * 100}%` }} /></div>
      <p>Minuto {minute}'</p>
      <ul className="events-list">
        {events
          .filter((event) => event.minute <= minute)
          .map((event, idx) => (
            <li key={`${event.minute}-${idx}`}>
              <strong>{event.minute}'</strong> {event.text}
            </li>
          ))}
      </ul>
    </div>
  );
};

export default LiveTimeline;
