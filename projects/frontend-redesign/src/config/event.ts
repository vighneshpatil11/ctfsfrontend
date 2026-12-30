/**
 * Configurable event details for LAKSHYA CTF.
 * All unconfirmed values remain explicit placeholders until supplied by CyberCell Club, PICT Pune.
 */
export const EVENT_CONFIG = {
  name: 'LAKSHYA CTF',
  organiser: 'CyberCell Club',
  college: 'PICT Pune',
  tagline: 'Outsmart the Market. Capture the Flag.',
  subtagline:
    'A high-stakes cybersecurity exchange where offensive precision meets defensive resilience. Bullish on exploits. Ruthless on bugs.',
  logoPath: '/assets/lakshya-logo.png',

  // Explicit placeholders — do not invent real values
  dates: '[EVENT_DATE_TBD]',
  duration: '[DURATION_TBD]',
  venue: '[VENUE_TBD]',
  prizePool: '[PRIZE_POOL_TBD]',
  registrationUrl: '#register-placeholder',
  teamSize: '[TEAM_SIZE_TBD]',
  contactEmail: '[CONTACT_EMAIL_TBD]',

  tickerItems: [
    { symbol: 'LCTF', name: 'INDEX', change: '+14.8%', up: true },
    { symbol: 'WEB', name: 'SECURITY', change: '+6.2%', up: true },
    { symbol: 'CRYPTO', name: 'CIPHERS', change: '-2.4%', up: false },
    { symbol: 'FOREN', name: 'DFIR', change: '+9.1%', up: true },
    { symbol: 'REV', name: 'BINARIES', change: '-1.8%', up: false },
    { symbol: 'PWN', name: 'EXPLOIT', change: '+11.4%', up: true },
    { symbol: 'OSINT', name: 'RECON', change: '+4.5%', up: true },
    { symbol: 'MISC', name: 'PUZZLES', change: '-0.9%', up: false },
  ],

  tracks: [
    {
      code: 'WEB',
      title: 'Web Security',
      volatility: 'HIGH',
      bias: 'bull' as const,
      summary: 'Injection vectors, auth bypasses, SSRF, and modern API exploitation.',
      change: '+6.2%',
    },
    {
      code: 'CRY',
      title: 'Cryptography',
      volatility: 'EXTREME',
      bias: 'bear' as const,
      summary: 'Broken ciphers, RSA traps, lattice hints, and key-recovery forensics.',
      change: '-2.4%',
    },
    {
      code: 'DFIR',
      title: 'Digital Forensics',
      volatility: 'HIGH',
      bias: 'bull' as const,
      summary: 'PCAP telemetry, SQLite carving, signal decoding, and disk artifacts.',
      change: '+9.1%',
    },
    {
      code: 'REV',
      title: 'Reverse Engineering',
      volatility: 'SEVERE',
      bias: 'bear' as const,
      summary: 'Obfuscated binaries, custom VMs, bytecode tracing, and decompilation.',
      change: '-1.8%',
    },
    {
      code: 'PWN',
      title: 'Binary Exploitation',
      volatility: 'MAX',
      bias: 'bull' as const,
      summary: 'Memory corruption, ROP chains, heap feng shui, and shellcode craft.',
      change: '+11.4%',
    },
    {
      code: 'OSINT',
      title: 'OSINT & Recon',
      volatility: 'MOD',
      bias: 'bull' as const,
      summary: 'Open-source trails, metadata correlation, and adversarial intelligence.',
      change: '+4.5%',
    },
  ],

  schedule: [
    { phase: '01', time: '[TIME_TBD]', title: 'Market Open & Briefing', detail: 'Rules of engagement and arena access.' },
    { phase: '02', time: '[TIME_TBD]', title: 'First Wave Drop', detail: 'Initial challenge ticker goes live.' },
    { phase: '03', time: '[TIME_TBD]', title: 'Mid-Session Surge', detail: 'Dynamic scoring volatility & new tracks.' },
    { phase: '04', time: '[TIME_TBD]', title: 'Closing Bell & Awards', detail: 'Final scoreboard lock and ceremony.' },
  ],

  sponsors: [
    { tier: 'TITLE PARTNER', name: '[SPONSOR_TBD]' },
    { tier: 'PLATINUM', name: '[SPONSOR_TBD]' },
    { tier: 'GOLD', name: '[SPONSOR_TBD]' },
    { tier: 'COMMUNITY', name: '[SPONSOR_TBD]' },
  ],
} as const;
