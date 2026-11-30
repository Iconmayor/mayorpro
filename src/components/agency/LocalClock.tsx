import React, { useEffect, useState } from 'react';

/** Live local time for a given IANA time zone, e.g. "Europe/London". */
const LocalClock: React.FC<{ timeZone: string; className?: string }> = ({ timeZone, className }) => {
  const format = () => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
      }).format(new Date());
    } catch {
      return '';
    }
  };

  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 15000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  if (!time) return null;
  return (
    <span className={className} aria-label={`Local time ${time}`}>
      {time}
    </span>
  );
};

export default LocalClock;
