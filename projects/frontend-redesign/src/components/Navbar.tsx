import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Shield, X } from 'lucide-react';
import { EVENT_CONFIG } from '@/config/event';

export function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
      isActive ? 'text-[#00ff5f]' : 'text-[#8c9a92] hover:text-[#f4f7f5]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#1f2722]/90 bg-[#050605]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-16 items-center justify-center rounded-md bg-white/95 px-1.5 py-0.5 shadow-sm">
            <img
              src={EVENT_CONFIG.logoPath}
              alt="LAKSHYA CTF Official Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-none">
            <div className="font-[family-name:var(--font-display)] text-sm font-extrabold tracking-wide text-[#f4f7f5]">
              LAKSHYA <span className="text-[#00ff5f]">CTF</span>
            </div>
            <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8c9a92]">
              {EVENT_CONFIG.organiser} · {EVENT_CONFIG.college}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/" end className={linkClass}>
            Arena
          </NavLink>
          <NavLink to="/challenges" className={linkClass}>
            Challenges
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <Link
            to="/access"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1f2722] bg-[#111512] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#f4f7f5] transition-colors hover:border-[#00ff5f]/50 hover:text-[#00ff5f]"
          >
            <Shield className="h-3.5 w-3.5 text-[#00ff5f]" />
            Admin
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md border border-[#1f2722] p-2 text-[#8c9a92] hover:text-[#f4f7f5] md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#1f2722] bg-[#0a0c0b] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>
              Arena
            </NavLink>
            <NavLink to="/challenges" className={linkClass} onClick={() => setOpen(false)}>
              Challenges
            </NavLink>
            <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>
              About
            </NavLink>
            <Link
              to="/access"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#00ff5f]/40 bg-[#00ff5f]/10 px-4 py-1.5 font-mono text-xs uppercase text-[#00ff5f]"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
