import React from 'react';

export const LinearProgressBar = ({ progress, color = '#1A73E8' }: { progress: number; color?: string }) => (
  <div className="w-full h-1 bg-[#E8F0FE] rounded-sm overflow-hidden">
    <div
      className="h-full rounded-sm"
      style={{
        width: `${Math.min(100, Math.max(0, progress))}%`,
        backgroundColor: color,
        backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,0.15) 0px,rgba(255,255,255,0.15) 4px,transparent 4px,transparent 8px)',
      }}
    />
  </div>
);

export const Panel = ({
  title,
  icon: Icon,
  children,
  style = {},
  headerExtra,
  iconColor = '#1A73E8',
}: {
  title: string;
  icon?: any;
  children: React.ReactNode;
  style?: React.CSSProperties;
  headerExtra?: React.ReactNode;
  iconColor?: string;
}) => (
  <div
    className="bg-white border border-[#DADCE0] rounded-lg shadow-[0_1px_2px_rgba(60,64,67,0.08),0_1px_3px_rgba(60,64,67,0.08)] flex flex-col overflow-hidden"
    style={style}
  >
    <div className="flex items-center justify-between px-[14px] py-[10px] border-b border-[#DADCE0] bg-white shrink-0">
      <div className="flex items-center gap-2">
        {Icon && <Icon size={15} style={{ color: iconColor }} />}
        <span className="text-xs font-semibold text-[#3C4043] tracking-wide font-sans">
          {title}
        </span>
      </div>
      {headerExtra && (
        <span className="text-[11px] text-[#5F6368] font-sans">{headerExtra}</span>
      )}
    </div>
    <div className="p-3 flex-1 flex flex-col min-h-0 relative">
      {children}
    </div>
  </div>
);

export const Skeleton = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <div className={`animate-pulse bg-[#F1F3F4] rounded ${className || ''}`} style={style} />
);
