import { useState } from 'react';
import { LOGO_SRC } from '../content';

/** Shows the official logo file untouched. Until it exists, shows a labelled empty slot. */
export default function Logo({ className = '' }: { className?: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <span className={`logo-slot ${className}`}>Official logo</span>;
  return <img className={`logo-img ${className}`} src={LOGO_SRC} alt="Lakshya CTF logo" onError={() => setMissing(true)} />;
}
