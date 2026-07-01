import React from 'react';
import { useListMapNodes } from '@workspace/api-client-react';
import { Skeleton } from './Panel';

export function MapPanelContent() {
  const { data: nodes, isLoading } = useListMapNodes();

  if (isLoading || !nodes) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <div className="relative w-full h-full bg-[#F1F8FF] rounded overflow-hidden border border-[#DADCE0]">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right,#e3eaf5 1px,transparent 1px),linear-gradient(to bottom,#e3eaf5 1px,transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <svg
        viewBox="0 0 200 200"
        className="w-[92%] h-[92%] absolute top-[4%] left-[4%]"
      >
        {/* Country outline */}
        <path
          d="M80 30 C 100 20, 130 35, 145 60 C 150 75, 160 100, 140 120 C 130 140, 100 170, 70 160 C 50 150, 40 120, 60 80 Z"
          fill="rgba(26,115,232,0.06)"
          stroke="#1A73E8"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Crosshair rings */}
        <g opacity="0.18">
          <circle cx="100" cy="100" r="38" fill="none" stroke="#1A73E8" strokeWidth="0.7" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="75" fill="none" stroke="#1A73E8" strokeWidth="0.7" strokeDasharray="2 6" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="#1A73E8" strokeWidth="0.5" strokeDasharray="2 4" />
          <line x1="0" y1="100" x2="200" y2="100" stroke="#1A73E8" strokeWidth="0.5" strokeDasharray="2 4" />
        </g>
        
        {/* Render nodes dynamically */}
        {nodes.map(node => {
          const color = node.status === 'active' ? '#34A853' : node.status === 'standby' ? '#1A73E8' : '#FBBC04';
          const isWarn = node.status === 'warning' || node.warn;
          return (
            <g key={node.id}>
              {node.status !== 'standby' && (
                <circle cx={node.cx} cy={node.cy} r={isWarn ? "7" : "5"} fill={`${color}22`} />
              )}
              <circle cx={node.cx} cy={node.cy} r={isWarn ? "3.5" : "3"} fill={color} />
              {(node.status !== 'standby' || isWarn) && (
                <text
                  x={node.cx + 6}
                  y={node.cy + 3}
                  fill={isWarn ? "#E37400" : color}
                  fontSize={isWarn ? "5" : "5.5"}
                  fontFamily="Roboto, sans-serif"
                  fontWeight="600"
                >
                  {isWarn ? `WARN: ${node.label}` : node.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Chip overlays */}
      <div className="absolute top-2 left-2 flex flex-col gap-1">
        <span className="text-[9px] bg-white border border-[#DADCE0] rounded px-1.5 py-0.5 text-[#3C4043] font-mono shadow-[0_1px_2px_rgba(60,64,67,0.12)]">
          1.37°N 32.29°E
        </span>
      </div>
      <div className="absolute bottom-2 right-2 flex gap-2 bg-white/90 border border-[#DADCE0] rounded px-2 py-1 text-[9px] font-sans text-[#5F6368] shadow-[0_1px_2px_rgba(60,64,67,0.10)]">
        <span className="flex items-center gap-[3px]">
          <span className="w-[7px] h-[7px] rounded-full bg-[#34A853] inline-block" /> Active
        </span>
        <span className="flex items-center gap-[3px]">
          <span className="w-[7px] h-[7px] rounded-full bg-[#1A73E8] inline-block" /> Standby
        </span>
        <span className="flex items-center gap-[3px]">
          <span className="w-[7px] h-[7px] rounded-full bg-[#FBBC04] inline-block" /> Warning
        </span>
      </div>
    </div>
  );
}
