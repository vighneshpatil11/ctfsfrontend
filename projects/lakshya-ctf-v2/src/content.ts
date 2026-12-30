/** Every editable string lives here. Values marked TBA are placeholders on purpose. */
export const LOGO_SRC = './lakshya-logo.png'; // official file, shown as-is
export const EVENT_START = ''; // e.g. '2027-02-20T10:00:00+05:30' starts the countdown
export const REGISTRATION_URL = ''; // paste the form link here; empty = "opening soon"

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'warmup', label: 'Warm-up' },
  { id: 'domains', label: 'Board' },
  { id: 'details', label: 'Details' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'faq', label: 'FAQ' },
];

export const TICKER = [
  { sym: 'WEB', task: 'Break into sites built to be broken.', name: 'Web security', up: true },
  { sym: 'CRYPTO', task: 'Undo weak ciphers and bad key handling.', name: 'Cryptography', up: false },
  { sym: 'REV', task: 'Work out what a program does without its source.', name: 'Reverse engineering', up: true },
  { sym: 'PWN', task: 'Turn a memory bug into control.', name: 'Binary exploitation', up: false },
  { sym: 'OSINT', task: 'Find the answer hiding in public information.', name: 'Open-source intelligence', up: true },
  { sym: 'FORENSICS', task: 'Recover the story from files, images and traffic.', name: 'Digital forensics', up: false },
];

export const DETAILS = [
  { label: 'Event date', value: 'TBA', note: 'Announced with registration' },
  { label: 'Venue', value: 'TBA', note: 'Pune Institute of Computer Technology hosts' },
  { label: 'Duration', value: 'TBA', note: 'Opening bell to closing bell' },
  { label: 'Format', value: 'TBA', note: 'Solo or team, online or on campus' },
];

export const TIMELINE = [
  { title: 'Listing', sub: 'Registration opens', text: 'Claim your place on the board.' },
  { title: 'Book closes', sub: 'Registration closes', text: 'Rosters are locked.' },
  { title: 'Opening bell', sub: 'CTF begins', text: 'Challenges go live and the clock starts.' },
  { title: 'Closing bell', sub: 'Submissions end', text: 'The scoreboard settles.' },
  { title: 'Settlement', sub: 'Results and prizes', text: 'Winners are announced.' },
];

export const PRIZES = [
  { place: 'First', amount: '₹ XX,XXX' },
  { place: 'Second', amount: '₹ XX,XXX' },
  { place: 'Third', amount: '₹ XX,XXX' },
];

export const FAQS = [
  { q: 'What is a capture the flag event?', a: 'A security competition. Each challenge hides a secret string called a flag. You find it by solving the puzzle, then submit it for points.' },
  { q: 'Is this a trading competition?', a: 'No. The stock market is the artistic theme. The competition is cybersecurity, and no money is traded.' },
  { q: 'Who can take part?', a: 'Eligibility will be announced by CyberCell Club when registration opens.' },
  { q: 'Can I play solo, or do I need a team?', a: 'The participation format and team size are still to be announced.' },
  { q: 'What should I bring?', a: 'A laptop and curiosity are the usual starting points. Any tool or setup requirements will be published before the event.' },
  { q: 'What are the rules?', a: 'The full rulebook will be shared before the opening bell. As in any CTF, only attack the targets the organisers give you.' },
];

export const CONTACT = [
  { label: 'Email', value: 'contact@ to be added' },
  { label: 'Phone', value: 'Number to be added' },
  { label: 'Instagram', value: 'Handle to be added' },
  { label: 'LinkedIn', value: 'Page to be added' },
  { label: 'Discord', value: 'Invite to be added' },
];
