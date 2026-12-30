import { CONTACT } from '../content';
import Logo from '../components/Logo';
import Orgs from '../components/Orgs';

export default function Footer({ go }: { go: (id: string) => void }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Logo className="footer-logo" />
          <Orgs className="footer-orgs" />
          <p>CyberCell Club<br />Pune Institute of Computer Technology (PICT), Pune</p>
        </div>
        <dl>
          {CONTACT.map((c) => <div key={c.label}><dt>{c.label}</dt><dd>{c.value}</dd></div>)}
        </dl>
      </div>
      <p className="footer-mark" aria-label="Lakshya CTF">LAKSHYA<span>CTF</span></p>
      <div className="footer-end">
        <span>The market is a theme. Nothing here is financial information.</span>
        <button onClick={() => go('top')}>Back to top ↑</button>
      </div>
    </footer>
  );
}
