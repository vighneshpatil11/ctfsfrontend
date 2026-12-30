import Countdown from '../components/Countdown';
import Split from '../components/Split';
import { DETAILS } from '../content';

export default function Details() {
  return (
    <section id="details" className="details">
      <header className="section-head">
        <h2><Split text="Term sheet" /></h2>
        <p>What we know before the bell. Anything marked TBA is still to be announced.</p>
      </header>
      <Countdown />
      <dl className="sheet">
        {DETAILS.map((d) => (
          <div className="sheet-row" key={d.label} data-reveal>
            <dt>{d.label}</dt>
            <dd className="sheet-value">{d.value}</dd>
            <dd className="sheet-note">{d.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
