import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/config/event';

export function Footer() {
  return (
    <footer className="border-t border-[#1f2722] bg-[#050605]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#f4f7f5]">
            LAKSHYA <span className="text-[#00ff5f]">CTF</span>
          </div>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[#8c9a92]">
            {EVENT_CONFIG.organiser} · {EVENT_CONFIG.college}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#58655e]">
            Independent cinematic frontend redesign preview (port 5174). Designed for clean
            integration with the existing LAKSHYA CTF backend &amp; API routes.
          </p>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8c9a92]">
            // Route Contracts
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs text-[#8c9a92]">
            <Link to="/" className="hover:text-[#00ff5f]">/</Link>
            <Link to="/challenges" className="hover:text-[#00ff5f]">/challenges</Link>
            <Link to="/about" className="hover:text-[#00ff5f]">/about</Link>
            <Link to="/access" className="hover:text-[#00ff5f]">/access</Link>
            <Link to="/dashboard" className="hover:text-[#00ff5f]">/dashboard</Link>
            <Link to="/admin/import" className="hover:text-[#00ff5f]">/admin/import</Link>
          </div>
        </div>

        <div className="md:text-right">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8c9a92]">
            // Contact
          </div>
          <p className="mt-3 font-mono text-xs text-[#f4f7f5]">{EVENT_CONFIG.contactEmail}</p>
          <p className="mt-1 font-mono text-xs text-[#58655e]">{EVENT_CONFIG.venue}</p>
        </div>
      </div>

      <div className="border-t border-[#1f2722]/70 py-4 text-center font-mono text-[11px] text-[#58655e]">
        {EVENT_CONFIG.name} · {EVENT_CONFIG.organiser}, {EVENT_CONFIG.college}
      </div>
    </footer>
  );
}
