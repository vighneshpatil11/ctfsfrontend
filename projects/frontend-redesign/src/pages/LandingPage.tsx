import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { CandlestickCanvas } from '@/components/CandlestickCanvas';
import { EVENT_CONFIG } from '@/config/event';

gsap.registerPlugin(ScrollTrigger);

export function LandingPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    const onRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from('.hero-stagger', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>('.reveal-card').forEach((el, i) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          delay: (i % 3) * 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Subtle parallax on logo showcase
      gsap.to('.hero-logo-float', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onRaf);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative overflow-hidden">
      {/* HERO */}
      <section className="hero-section market-grid relative flex min-h-[92vh] items-center justify-center overflow-hidden border-b border-[#1f2722]">
        {/* Ambient Bull & Bear Glows */}
        <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#00ff5f]/12 blur-[120px]" />
        <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-[#ff1e2d]/12 blur-[120px]" />

        {/* Live Candlestick Canvas */}
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <CandlestickCanvas />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050605]/50 via-transparent to-[#050605]" />

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#00ff5f]/40 bg-[#050605]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00ff5f] backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ff5f]" />
            {EVENT_CONFIG.organiser} · {EVENT_CONFIG.college}
          </div>

          {/* Official Logo Showcase */}
          <div className="hero-stagger hero-logo-float mt-7 w-full max-w-md rounded-2xl border border-[#1f2722] bg-white/95 p-3 shadow-[0_0_60px_-15px_rgba(0,255,95,0.35),0_0_60px_-15px_rgba(255,30,45,0.35)] sm:max-w-lg">
            <img
              src={EVENT_CONFIG.logoPath}
              alt="LAKSHYA CTF Official Logo"
              className="mx-auto h-auto w-full object-contain"
            />
          </div>

          <h1 className="hero-stagger mt-8 font-[family-name:var(--font-display)] text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            <span className="text-gradient-bull-bear">OUTSMART</span>
            <br />
            <span className="text-[#f4f7f5]">THE MARKET.</span>
          </h1>

          <p className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-[#8c9a92] sm:text-lg">
            {EVENT_CONFIG.subtagline}
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/challenges"
              className="glow-bull inline-flex items-center gap-2 rounded-full bg-[#00ff5f] px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#050605] transition-transform hover:-translate-y-0.5"
            >
              Enter Challenge Exchange
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={EVENT_CONFIG.registrationUrl}
              className="inline-flex items-center gap-2 rounded-full border border-[#ff1e2d]/60 bg-[#ff1e2d]/10 px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#ff1e2d] transition-colors hover:bg-[#ff1e2d] hover:text-white"
            >
              Register ({EVENT_CONFIG.dates})
            </a>
          </div>
        </div>
      </section>

      {/* EVENT SNAPSHOT STRIP (Explicit Placeholders) */}
      <section className="border-b border-[#1f2722] bg-[#0a0c0b]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#1f2722] sm:grid-cols-4 sm:divide-y-0">
          {[
            { icon: Calendar, label: 'Event Date', value: EVENT_CONFIG.dates, color: 'text-[#00ff5f]' },
            { icon: Clock, label: 'Duration', value: EVENT_CONFIG.duration, color: 'text-[#f4f7f5]' },
            { icon: MapPin, label: 'Venue', value: EVENT_CONFIG.venue, color: 'text-[#ff1e2d]' },
            { icon: Trophy, label: 'Prize Pool', value: EVENT_CONFIG.prizePool, color: 'text-[#00ff5f]' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="p-6 sm:p-8">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#58655e]">
                  <Icon className="h-3.5 w-3.5" />
                  {stat.label}
                </div>
                <div className={`mt-2 font-mono text-lg font-bold sm:text-xl ${stat.color}`}>
                  {stat.value}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BULL VS BEAR ARENA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="mb-10">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#00ff5f]">
            // Market Thesis
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#f4f7f5] sm:text-6xl">
            BULL <span className="text-[#58655e]">VS.</span> BEAR
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="reveal-card glow-bull rounded-2xl border border-[#00ff5f]/35 bg-gradient-to-br from-[#00ff5f]/10 via-[#0a0c0b] to-[#050605] p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00ff5f]/40 bg-[#00ff5f]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#00ff5f]">
              <TrendingUp className="h-3.5 w-3.5" />
              BULL MARKET · OFFENSE
            </div>
            <h3 className="mt-5 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#f4f7f5]">
              Break Systems. Drive the Index Up.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#8c9a92]">
              Hunt vulnerabilities across web stacks, binaries, ciphers, and telemetry. Every verified
              flag pushes your team&apos;s valuation higher on the live scoreboard.
            </p>
          </div>

          <div className="reveal-card glow-bear rounded-2xl border border-[#ff1e2d]/35 bg-gradient-to-br from-[#ff1e2d]/10 via-[#0a0c0b] to-[#050605] p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff1e2d]/40 bg-[#ff1e2d]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff1e2d]">
              <TrendingDown className="h-3.5 w-3.5" />
              BEAR MARKET · PRESSURE
            </div>
            <h3 className="mt-5 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#f4f7f5]">
              Under Pressure. Zero Margin for Error.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#8c9a92]">
              Tight clocks, obfuscated artifacts, and ruthless edge cases test your discipline. Only
              teams with sharp methodology survive the drawdown.
            </p>
          </div>
        </div>
      </section>

      {/* CHALLENGE TRACKS */}
      <section className="border-y border-[#1f2722] bg-[#0a0c0b] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#ff1e2d]">
                // Listed Instruments
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#f4f7f5] sm:text-5xl">
                Challenge Tracks
              </h2>
            </div>
            <Link
              to="/challenges"
              className="inline-flex w-fit items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#00ff5f] hover:underline"
            >
              View All Challenges <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_CONFIG.tracks.map((track) => {
              const isBull = track.bias === 'bull';
              return (
                <div
                  key={track.code}
                  className={`reveal-card group rounded-2xl border border-[#1f2722] bg-[#111512] p-6 transition-all duration-300 hover:-translate-y-1 ${
                    isBull ? 'hover:border-[#00ff5f]/50' : 'hover:border-[#ff1e2d]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#f4f7f5]">
                      ${track.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        isBull
                          ? 'bg-[#00ff5f]/12 text-[#00ff5f]'
                          : 'bg-[#ff1e2d]/12 text-[#ff1e2d]'
                      }`}
                    >
                      {track.change}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-[#f4f7f5]">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8c9a92]">{track.summary}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1f2722] pt-3 font-mono text-[10px] uppercase tracking-wider text-[#58655e]">
                    <span>Volatility: {track.volatility}</span>
                    <span className={isBull ? 'text-[#00ff5f]' : 'text-[#ff1e2d]'}>
                      {isBull ? '▲ Active' : '▼ High Risk'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#00ff5f]">
          // Trading Session
        </div>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#f4f7f5] sm:text-5xl">
          Event Timeline
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {EVENT_CONFIG.schedule.map((item) => (
            <div
              key={item.phase}
              className="reveal-card rounded-2xl border border-[#1f2722] bg-[#0a0c0b] p-6"
            >
              <div className="font-mono text-3xl font-bold text-[#00ff5f]/40">{item.phase}</div>
              <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-[#ff1e2d]">
                {item.time}
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-heading)] text-lg font-bold text-[#f4f7f5]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#8c9a92]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SPONSORS PLACEHOLDER */}
      <section className="border-t border-[#1f2722] bg-[#0a0c0b] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center font-mono text-xs uppercase tracking-[0.25em] text-[#8c9a92]">
            // Partners &amp; Sponsors (Placeholder)
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {EVENT_CONFIG.sponsors.map((sp) => (
              <div
                key={sp.tier}
                className="reveal-card flex flex-col items-center justify-center rounded-xl border border-dashed border-[#1f2722] bg-[#111512]/70 p-6 text-center"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#58655e]">
                  {sp.tier}
                </span>
                <span className="mt-2 font-mono text-sm font-bold text-[#8c9a92]">{sp.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="market-grid relative overflow-hidden border-t border-[#1f2722] py-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050605] via-transparent to-[#050605]" />
        <div className="relative z-10 mx-auto max-w-3xl px-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ff1e2d]">
            <ShieldAlert className="h-4 w-4" />
            Team Size: {EVENT_CONFIG.teamSize}
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-[#f4f7f5] sm:text-6xl">
            READY FOR THE <span className="text-[#00ff5f]">OPENING BELL</span>?
          </h2>
          <p className="mt-4 text-sm text-[#8c9a92] sm:text-base">
            Hosted by {EVENT_CONFIG.organiser}, {EVENT_CONFIG.college}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/challenges"
              className="glow-bull inline-flex items-center gap-2 rounded-full bg-[#00ff5f] px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#050605] transition-transform hover:-translate-y-0.5"
            >
              Launch Challenge Explorer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
