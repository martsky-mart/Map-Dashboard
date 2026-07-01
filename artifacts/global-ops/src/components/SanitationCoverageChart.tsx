import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useGetSanitationCoverage, useGetDashboardSummary } from '@workspace/api-client-react';
import { LinearProgressBar, Skeleton } from './Panel';

export function SanitationCoverageChart() {
  const { data: chartData, isLoading: isLoadingChart } = useGetSanitationCoverage();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();

  const axisStyle = { fill: '#80868B', fontSize: 10, fontFamily: 'Roboto, sans-serif' };
  const gridColor = '#F1F3F4';
  const tooltipStyle = {
    backgroundColor: '#fff', border: '1px solid #DADCE0', borderRadius: 8,
    fontSize: 12, fontFamily: 'Roboto, sans-serif', boxShadow: '0 4px 8px rgba(60,64,67,0.15)',
  };

  if (isLoadingChart || isLoadingSummary || !chartData || !summary) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <>
      <div className="flex-1 min-h-0 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
            <XAxis dataKey="label" tick={axisStyle} tickLine={false} axisLine={false} height={14} />
            <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="value" stroke="#34A853" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-[11px] font-semibold text-[#34A853] min-w-[28px]">
          {summary.sanitationProgressPct}%
        </span>
        <div className="flex-1">
          <LinearProgressBar progress={summary.sanitationProgressPct} color="#34A853" />
        </div>
      </div>
    </>
  );
}
