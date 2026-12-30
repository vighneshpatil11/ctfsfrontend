import { useEffect, useRef } from 'react';
import { prefersReduced, series } from '../lib/market';

/** Background candlestick field: draws itself in, then the newest candle keeps "printing". */
export default function Candles({ seed = 7, className = '', intro = true }: { seed?: number; className?: string; intro?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const reduced = prefersReduced();
    let w = 0, h = 0, data = series(10, seed), raf = 0, visible = true, last = 0;
    const start = performance.now();

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const step = w / data.length;
      const t = reduced || !intro ? 1 : Math.min(1, (now - start) / 2200);
      const shown = Math.ceil(data.length * (1 - (1 - t) ** 3));
      for (let i = 0; i < shown; i++) {
        let { o, h: hi, l, c } = data[i];
        if (i === data.length - 1 && !reduced) c = Math.max(l, Math.min(hi, c + Math.sin(now / 420) * 0.025));
        const up = c >= o;
        const x = i * step + step / 2;
        ctx.strokeStyle = ctx.fillStyle = up ? '#39F529' : '#E51B23';
        ctx.beginPath(); ctx.moveTo(x, h - hi * h); ctx.lineTo(x, h - l * h); ctx.stroke();
        const top = h - Math.max(o, c) * h;
        const bh = Math.max(2, Math.abs(c - o) * h);
        if (up) ctx.strokeRect(x - step * 0.28, top, step * 0.56, bh);
        else ctx.fillRect(x - step * 0.28, top, step * 0.56, bh);
      }
    };
    const loop = (now: number) => {
      if (now - last > 40) { draw(now); last = now; }
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      data = series(Math.max(14, Math.round(w / 24)), seed);
      draw(performance.now());
    };
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); raf = 0; ro.disconnect(); io.disconnect(); };
  }, [seed, intro]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
