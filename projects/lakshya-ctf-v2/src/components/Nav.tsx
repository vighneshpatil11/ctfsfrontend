import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV } from '../content';
import Logo from './Logo';
import Orgs from './Orgs';

export default function Nav({ go }: { go: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const jump = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); setOpen(false); go(id); };
  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <a href="#top" className="nav-brand" onClick={jump('top')}>
        <Logo className="nav-logo" />
        <Orgs className="nav-orgs" />
      </a>
      <nav aria-label="Main">
        {NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={jump(n.id)}>{n.label}</a>)}
        <a href="#register" className="nav-cta" onClick={jump('register')}>Register <ArrowUpRight size={13} /></a>
      </nav>
      <button className="nav-toggle" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
