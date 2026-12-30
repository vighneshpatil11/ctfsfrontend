import { useCallback, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Warmup from './sections/Warmup';
import Domains from './sections/Domains';
import Details from './sections/Details';
import Timeline from './sections/Timeline';
import Prizes from './sections/Prizes';
import Faq from './sections/Faq';
import Register from './sections/Register';
import Footer from './sections/Footer';
import { prefersReduced } from './lib/market';
import { setupMotion } from './lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);

  useLayoutEffect(() => {
    if (prefersReduced()) return;
    const l = new Lenis({ lerp: 0.1 });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const revert = setupMotion(root.current!);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { revert(); gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);

  const go = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.4 });
    else el.scrollIntoView();
  }, []);

  return (
    <div ref={root}>
      <Preloader />
      <Nav go={go} />
      <main>
        <Hero go={go} />
        <About />
        <Warmup />
        <Domains />
        <Details />
        <Timeline />
        <Prizes />
        <Faq />
        <Register />
      </main>
      <Footer go={go} />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
