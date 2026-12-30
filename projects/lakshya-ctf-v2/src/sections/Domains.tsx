import { useState } from 'react';
import Split from '../components/Split';
import { TICKER } from '../content';
import { series } from '../lib/market';

/* Decorative shapes, not data. */
const line = (seed: number) => {
  const v = series(24, seed, 0.012).map((c) => c.c);
  const min = Math.min(...v), span = Math.max(...v) - min || 1;
  return v.map((y, i) => `${i ? 'L' : 'M'}${(i * 200) / 23} ${58 - ((y - min) / span) * 54}`).join('');
};

export default function Domains() {
  const [active, setActive] = useState(0);
  return (
    <section id="domains" className="domains">
      <header className="section-head">
        <h2><Split text="The board" /></h2>
        <p>Six areas of security. The final challenge categories will be confirmed.</p>
      </header>
      <ul>
        {TICKER.map((t, i) => (
          <li key={t.sym} className={`${i === active ? 'on' : ''} ${t.up ? 'bull' : 'bear'}`} data-reveal>
            <button onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-expanded={i === active}>
              <b>{t.sym}</b>
              <span className="d-name">{t.name}<small>{t.task}</small></span>
              <svg viewBox="0 0 200 62" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d={line(17 + i * 13)} /></svg>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
