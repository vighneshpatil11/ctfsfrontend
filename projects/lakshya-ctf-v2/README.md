# Lakshya CTF website

Standalone front end (no backend, no auth). Independent of the challenge platform.

    npm install
    npm run dev      # http://localhost:5180
    npm run build

## Add your content
- Logo: `public/lakshya-logo.png` is your file with only the empty margins trimmed. Replace it with a higher-resolution export when you have one.
- Dates, venue, prizes, FAQ, contacts: `src/content.ts`.
- Registration link: `REGISTRATION_URL` in `src/content.ts`.
- Challenge domain names in the ticker are assumed; edit `TICKER`.

- Countdown: set `EVENT_START` in `src/content.ts`.
- Organiser logos: `public/pict-logo.png`, `public/cybercell-logo.png`.
- The warm-up puzzle is public by design; never reuse its flag in the real event.

## Where things are
- `src/lib/motion.ts`  GSAP and ScrollTrigger choreography
- `src/sections/`      one file per page section
