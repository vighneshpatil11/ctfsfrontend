import { TICKER } from '../content';

export default function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {TICKER.map((t) => (
        <li key={t.sym}>
          <b>{t.sym}</b>
          <span>{t.name}</span>
          <i className={t.up ? 'up' : 'down'}>{t.up ? '▲' : '▼'}</i>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ticker" aria-label="Challenge domains">
      <div className="ticker-track">{row(false)}{row(true)}</div>
    </div>
  );
}
