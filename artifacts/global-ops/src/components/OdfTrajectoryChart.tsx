import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useGetOdfTrajectory, useGetDashboardSummary } from '@workspace/api-client-react';
import { LinearProgressBar, Skeleton } from './Panel';

export function OdfTrajectoryChart() {
  const { data: odfData, isLoading: isLoadingChart } = useGetOdfTrajectory();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();

  const axisStyle = { fill: '#80868B', fontSize: 10, fontFamily: 'Roboto, sans-serif' };
  const gridColor = '#F1F3F4';
  const tooltipStyle = {
    backgroundColor: '#fff', border: '1px solid #DADCE0', borderRadius: 8,
    fontSize: 12, fontFamily: 'Roboto, sans-serif', boxShadow: '0 4px 8px rgba(60,64,67,0.15)',
  };

  if (isLoadingChart || isLoadingSummary || !odfData || !summary) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <>
      <div className="flex-1 min-h-0 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={odfData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="colorOdf" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1A73E8" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#1A73E8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
            <XAxis dataKey="label" tick={axisStyle} tickLine={false} axisLine={false} height={14} />
            <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#E8F0FE', strokeWidth: 1 }} />
            <Area type="monotone" dataKey="value" stroke="#1A73E8" strokeWidth={2} fillOpacity={1} fill="url(#colorOdf)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-[11px] font-semibold text-[#1A73E8] min-w-[28px]">
          {summary.odfProgressPct}%
        </span>
        <div className="flex-1">
          <LinearProgressBar progress={summary.odfProgressPct} color="#1A73E8" />
        </div>
      </div>
    </>
  );
}
