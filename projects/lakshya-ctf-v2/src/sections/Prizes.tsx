import Split from '../components/Split';
import Candles from '../components/Candles';
import { PRIZES } from '../content';

export default function Prizes() {
  const [first, ...rest] = PRIZES;
  return (
    <section id="prizes" className="prizes">
      <Candles seed={29} className="prize-candles" intro={false} />
      <h2><Split text="Returns" /></h2>
      <p className="prize-sub">Prize amounts will be announced.</p>
      <div className="prize-first" data-reveal>
        <span>{first.place} place</span>
        <strong>{first.amount}</strong>
      </div>
      <ul className="prize-rest">
        {rest.map((p) => (
          <li key={p.place} data-reveal>
            <span>{p.place} place</span>
            <strong>{p.amount}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
