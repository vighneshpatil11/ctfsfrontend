/** Short "opening bell" curtain. Pure CSS, so it always clears itself. */
export default function Preloader() {
  return (
    <div className="preload" aria-hidden="true">
      <svg viewBox="0 0 300 80"><path pathLength="1" d="M0 68L38 52L62 60L104 34L128 46L170 24L196 36L244 14L262 22L300 4" /></svg>
      <p>Opening bell</p>
    </div>
  );
}
