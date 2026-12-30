export type Candle = { o: number; h: number; l: number; c: number };

/** Deterministic decorative series. Not market data. */
export function series(count: number, seed: number, drift = 0.004): Candle[] {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let price = 0.3;
  return Array.from({ length: count }, () => {
    const o = price;
    const c = Math.min(0.92, Math.max(0.08, o + (rnd() - 0.5) * 0.13 + drift));
    const h = Math.min(0.98, Math.max(o, c) + rnd() * 0.05);
    const l = Math.max(0.02, Math.min(o, c) - rnd() * 0.05);
    price = c;
    return { o, h, l, c };
  });
}

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
