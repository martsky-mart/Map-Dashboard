import React from 'react';
import { Map, Wifi } from 'lucide-react';

export function Header() {
  const [time, setTime] = React.useState(() => new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="flex items-center justify-between px-5 h-14 bg-white border-b border-card-border shrink-0 shadow-[0_1px_3px_rgba(60,64,67,0.08)]">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-[#1A73E8] flex items-center justify-center">
          <Map size={18} className="text-white" />
        </div>
        <div>
          <div className="text-base font-semibold text-[#202124] tracking-tight leading-tight">
            Global Ops Monitor
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] inline-block" />
            <span className="text-[11px] text-muted-foreground">System operational</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Region chip */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-card-border bg-white text-xs text-[#3C4043]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] inline-block" />
          Region: East Africa
        </div>
        {/* Uplink */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F4EA] text-xs text-[#137333] font-medium">
          <Wifi size={13} />
          Uplink active
        </div>
        {/* Timestamp */}
        <div className="text-xs text-muted-foreground text-right tabular-nums">
          <div>{time.toISOString().split('T')[0]}</div>
          <div className="text-[11px] text-[#80868B]">
            {time.toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' })} UTC
          </div>
        </div>
      </div>
    </header>
  );
}
