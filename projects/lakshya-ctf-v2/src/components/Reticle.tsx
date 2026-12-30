/** "Lakshya" means target: a sight that locks on as you scroll to it. */
export default function Reticle() {
  return (
    <svg className="reticle" viewBox="-200 -200 400 400" aria-hidden="true">
      <circle r="186" className="r-ticks" />
      <circle r="150" className="r-red" />
      <circle r="112" className="r-thin" />
      <circle r="78" className="r-green" />
      <path className="r-cross" d="M-198 0H-52M52 0H198M0 -198V-52M0 52V198" />
      <g className="r-candles">
        <path d="M-26 -8V34M0 -26V22M26 -40V8" />
        <rect x="-34" y="2" width="16" height="22" className="down" />
        <rect x="-8" y="-14" width="16" height="26" className="up" />
        <rect x="18" y="-32" width="16" height="30" className="up" />
      </g>
    </svg>
  );
}
