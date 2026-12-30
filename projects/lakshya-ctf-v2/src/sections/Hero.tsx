import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Candles from '../components/Candles';
import Logo from '../components/Logo';
import Orgs from '../components/Orgs';
import Ticker from '../components/Ticker';

export default function Hero({ go }: { go: (id: string) => void }) {
  return (
    <section id="top" className="hero" onPointerMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
    }}>
      <Candles seed={11} className="hero-candles" />
      <div className="hero-target" aria-hidden="true"><span>Target</span></div>

      <div className="hero-presents">
        <Orgs />
        <p className="eyebrow">CyberCell Club presents<br />Pune Institute of Computer Technology</p>
      </div>
      <div className="cross" aria-hidden="true"><i className="cross-x" /><i className="cross-y" /></div>

      <div className="hero-mark">
        <Logo className="hero-logo" />
      </div>

      <div className="hero-foot">
        <h1 className="hero-head">
          <span className="hero-mask"><span className="hero-line">Every system has</span></span>
          <span className="hero-mask"><span className="hero-line">a <em>weak position.</em></span></span>
          <span className="hero-mask"><span className="hero-line">Find it.</span></span>
        </h1>
        <div className="hero-actions">
          <a href="#register" className="order" onClick={(e) => { e.preventDefault(); go('register'); }}>
            <span><small>Open a position</small>Register</span>
            <ArrowUpRight size={30} />
          </a>
          <button className="descend" onClick={() => go('about')}>Scroll <ArrowDown size={14} /></button>
        </div>
      </div>
      <Ticker />
    </section>
  );
}
