import { EVENT_CONFIG } from '@/config/event';
import { TrendingDown, TrendingUp } from 'lucide-react';

export function TickerTape() {
  const items = [...EVENT_CONFIG.tickerItems, ...EVENT_CONFIG.tickerItems];

  return (
    <div className="relative z-50 overflow-hidden border-b border-[#1f2722] bg-[#0a0c0b]/95 py-1.5 backdrop-blur-md">
      <div className="ticker-track">
        {items.map((item, idx) => (
          <div
            key={`${item.symbol}-${idx}`}
            className="mx-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-wider"
          >
            <span className="font-bold text-[#f4f7f5]">{item.symbol}</span>
            <span className="text-[#58655e]">{item.name}</span>
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                item.up ? 'text-[#00ff5f]' : 'text-[#ff1e2d]'
              }`}
            >
              {item.up ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {item.change}
            </span>
            <span className="ml-3 text-[#1f2722]">|</span>
          </div>
        ))}
      </div>
    </div>
  );
}
