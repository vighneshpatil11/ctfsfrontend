import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** All scroll and entrance motion. CSS holds the finished state; GSAP animates *from* offsets. */
export function setupMotion(root: HTMLElement) {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia(root);

  const ctx = gsap.context(() => {
    // Hero entrance
    gsap.timeline({ delay: 1.15, defaults: { ease: 'expo.out' } })
      .from(q('.hero-line'), { yPercent: 112, skewY: 7, duration: 1.3, stagger: 0.12 }, 0.45)
      .from(q('.hero-logo'), { opacity: 0, scale: 1.08, duration: 1.6 }, 0.1)
      .from(q('.hero-target'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.4 }, 0.5)
      .from(q('.hero-presents, .hero-actions'), { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.8);

    // Hero leaves as you scroll
    const out = { trigger: q('.hero')[0], start: 'top top', end: 'bottom top', scrub: true };
    gsap.fromTo(q('.hero-mark'), { yPercent: 0, opacity: 1 }, { yPercent: 30, opacity: 0.1, ease: 'none', scrollTrigger: out});
    gsap.to(q('.hero-candles'), { yPercent: 30, ease: 'none', scrollTrigger: out });

    q('[data-parallax]').forEach((el) => {
      const amount = Number((el as HTMLElement).dataset.parallax);
      gsap.fromTo(el, { y: 0 }, { yPercent: amount, ease: 'none', scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom top', scrub: true } });
    });

    // Words brighten as they are read (they start dim but legible)
    gsap.from(q('.lit'), { opacity: 0.4, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: q('.about-lede')[0], start: 'top 80%', end: 'bottom 45%', scrub: true } });

    // Headings rise letter by letter
    q('[data-split]').forEach((el) => {
      const chars = (el as HTMLElement).querySelectorAll('.c');
      gsap.from(chars, { yPercent: 115, rotate: 10, duration: 1, stagger: 0.035, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    // Target sight locks on
    const lock = { trigger: q('.about-art')[0], start: 'top 90%', end: 'center 50%', scrub: 0.6 };
    gsap.fromTo(q('.reticle'), { scale: 0.55, rotate: -90 }, { scale: 1, rotate: 0, ease: 'none', scrollTrigger: lock });

    // The white sheet widens to full bleed
    gsap.fromTo(q('.details'), { clipPath: 'inset(0% 7% 0% 7%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: q('.details')[0], start: 'top bottom', end: 'top 20%', scrub: true } });

    q('[data-reveal]').forEach((el) => {
      gsap.from(el, { opacity: 0, y: 44, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    // Bull and bear bands pull against each other
    const tug = { trigger: q('.register')[0], start: 'top bottom', end: 'bottom top', scrub: 0.5 };
    gsap.fromTo(q('.versus-bull .versus-row'), { xPercent: -30 }, { xPercent: -2, ease: 'none', scrollTrigger: tug });
    gsap.fromTo(q('.versus-bear .versus-row'), { xPercent: -2 }, { xPercent: -30, ease: 'none', scrollTrigger: tug });

    gsap.from(q('.footer-mark'), { yPercent: 40, ease: 'none', scrollTrigger: { trigger: q('.footer')[0], start: 'top bottom', end: 'bottom bottom', scrub: true } });
  }, root);

  // Labels "decrypt" into place
  const restore: Array<() => void> = [];
  const glyphs = '01<>/#$%&*+=';
  ctx.add(() => {
    q('[data-decrypt]').forEach((node) => {
      const el = node as HTMLElement;
      const text = el.textContent ?? '';
      const state = { p: 0 };
      restore.push(() => { el.textContent = text; });
      gsap.to(state, {
        p: 1, duration: 1.2, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => {
          const done = Math.floor(state.p * text.length);
          el.textContent = text.slice(0, done) + [...text.slice(done)].map((c) => (c === ' ' ? ' ' : glyphs[Math.floor(Math.random() * glyphs.length)])).join('');
        },
      });
    });

    // Fast scrolling leans the big bands
    const rows = q('.versus, .footer-mark').map((el) => gsap.quickTo(el, 'skewX', { duration: 0.5, ease: 'power3' }));
    const clamp = gsap.utils.clamp(-10, 10);
    ScrollTrigger.create({ onUpdate: (self) => rows.forEach((set) => set(clamp(self.getVelocity() / -220))) });
  });

  // Buttons lean toward the pointer
  if (window.matchMedia('(pointer: fine)').matches) {
    q('.order').forEach((node) => {
      const el = node as HTMLElement;
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      restore.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
    });
  }

  // Desktop: pin the timeline and travel sideways. Small screens read it vertically.
  mm.add('(min-width: 900px) and (min-height: 600px)', () => {
    const section = q('.timeline')[0] as HTMLElement;
    const track = q('.timeline-track')[0] as HTMLElement;
    section.classList.add('is-pinned');
    const distance = () => Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance() + 300}`, pin: q('.timeline-pin')[0], scrub: 0.6, invalidateOnRefresh: true, refreshPriority: 1 },
    });
    tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
      .fromTo(q('.timeline-progress i'), { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
    return () => section.classList.remove('is-pinned');
  });

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  return () => { mm.revert(); ctx.revert(); restore.forEach((fn) => fn()); };
}
