import { useEffect, useState } from 'react';
import { EVENT_START } from '../content';

/** Shows dashes until EVENT_START is set in content.ts. */
export default function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  const target = Date.parse(EVENT_START);
  useEffect(() => {
    if (Number.isNaN(target)) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [target]);
  const left = Math.max(0, Math.floor((target - now) / 1000));
  const parts: [string, number][] = [
    ['Days', Math.floor(left / 86400)], ['Hours', Math.floor(left / 3600) % 24],
    ['Minutes', Math.floor(left / 60) % 60], ['Seconds', left % 60],
  ];
  return (
    <div className="countdown">
      <p className="eyebrow">{Number.isNaN(target) ? 'Opening bell: date to be announced' : 'Until the opening bell'}</p>
      <ol>
        {parts.map(([label, n]) => (
          <li key={label}><strong>{Number.isNaN(target) ? '--' : String(n).padStart(2, '0')}</strong><span>{label}</span></li>
        ))}
      </ol>
    </div>
  );
}
