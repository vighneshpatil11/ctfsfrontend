import { useEffect, useRef } from 'react';

interface Candle {
  x: number;
  open: number;
  close: number;
  high: number;
  low: number;
  targetClose: number;
}

export function CandlestickCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let candles: Candle[] = [];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(18, Math.floor(width / 34));
      candles = [];
      let prev = height * 0.58;
      for (let i = 0; i < count; i++) {
        const delta = (Math.random() - 0.46) * (height * 0.14);
        const open = prev;
        const close = Math.max(height * 0.18, Math.min(height * 0.84, open + delta));
        const high = Math.min(open, close) - Math.random() * (height * 0.08);
        const low = Math.max(open, close) + Math.random() * (height * 0.08);
        candles.push({ x: (i + 0.5) * (width / count), open, close, high, low, targetClose: close });
        prev = close;
      }
    };

    init();
    window.addEventListener('resize', init);

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Horizontal price gridlines
      ctx.strokeStyle = 'rgba(140, 154, 146, 0.06)';
      ctx.lineWidth = 1;
      for (let g = 1; g < 6; g++) {
        const y = (height / 6) * g;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const barW = Math.max(6, Math.min(18, (width / candles.length) * 0.45));

      candles.forEach((c, idx) => {
        if (tick % 45 === (idx * 3) % 45) {
          c.targetClose = Math.max(
            height * 0.16,
            Math.min(height * 0.85, c.open + (Math.random() - 0.47) * (height * 0.18))
          );
        }
        c.close += (c.targetClose - c.close) * 0.04;
        const bull = c.close <= c.open;
        const color = bull ? 'rgba(0, 255, 95, 0.42)' : 'rgba(255, 30, 45, 0.42)';
        const wickColor = bull ? 'rgba(0, 255, 95, 0.28)' : 'rgba(255, 30, 45, 0.28)';

        const top = Math.min(c.open, c.close);
        const bodyH = Math.max(4, Math.abs(c.close - c.open));
        const highY = Math.min(c.high, top - 10);
        const lowY = Math.max(c.low, top + bodyH + 10);

        // Wick
        ctx.strokeStyle = wickColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(c.x, highY);
        ctx.lineTo(c.x, lowY);
        ctx.stroke();

        // Body
        ctx.fillStyle = color;
        ctx.fillRect(c.x - barW / 2, top, barW, bodyH);
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', init);
    };
  }, []);

  return <canvas ref={canvasRef} className={`pointer-events-none block h-full w-full ${className}`} />;
}
