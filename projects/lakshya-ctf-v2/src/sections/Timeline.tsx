import Split from '../components/Split';
import { TIMELINE } from '../content';

/* Each phase is one candle. Heights are compositional, not data. */
const SHAPE = [
  { low: 8, body: 14, top: 22, wick: 36 },
  { low: 22, body: 12, top: 16, wick: 42, red: true },
  { low: 24, body: 30, top: 18, wick: 60 },
  { low: 40, body: 16, top: 30, wick: 62, red: true },
  { low: 46, body: 34, top: 12, wick: 90 },
];

export default function Timeline() {
  return (
    <section id="timeline" className="timeline">
      <div className="timeline-pin">
        <header className="section-head">
          <h2><Split text="The session" /></h2>
          <p>Five moments, from listing to settlement. Dates to be announced.</p>
        </header>
        <div className="timeline-window">
          <ol className="timeline-track">
            {TIMELINE.map((t, i) => {
              const s = SHAPE[i % SHAPE.length];
              return (
                <li key={t.title} className={s.red ? 'red' : ''}>
                  <div className="candle" aria-hidden="true">
                    <i className="wick" style={{ bottom: `${s.low}%`, height: `${s.wick - s.low + 8}%` }} />
                    <i className="body" style={{ bottom: `${s.top}%`, height: `${s.body}%` }} />
                  </div>
                  <div className="phase">
                    <time>Date TBA</time>
                    <h3>{t.title}</h3>
                    <h4>{t.sub}</h4>
                    <p>{t.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="timeline-progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
