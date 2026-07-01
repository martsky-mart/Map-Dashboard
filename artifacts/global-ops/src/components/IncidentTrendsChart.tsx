import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useGetIncidentTrends, useGetDashboardSummary } from '@workspace/api-client-react';
import { LinearProgressBar, Skeleton } from './Panel';

export function IncidentTrendsChart() {
  const { data: trends, isLoading: isLoadingTrends } = useGetIncidentTrends();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();

  const axisStyle = { fill: '#80868B', fontSize: 10, fontFamily: 'Roboto, sans-serif' };
  const gridColor = '#F1F3F4';
  const tooltipStyle = {
    backgroundColor: '#fff', border: '1px solid #DADCE0', borderRadius: 8,
    fontSize: 12, fontFamily: 'Roboto, sans-serif', boxShadow: '0 4px 8px rgba(60,64,67,0.15)',
  };

  if (isLoadingTrends || isLoadingSummary || !trends || !summary) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <>
      <div className="flex-1 min-h-0 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trends} margin={{ top: 8, right: 10, left: -22, bottom: 0 }}>
            <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
            <XAxis dataKey="time" tick={axisStyle} tickLine={false} axisLine={false} />
            <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line
              type="monotone"
              dataKey="active"
              stroke="#EA4335"
              strokeWidth={2}
              dot={{ r: 2.5, fill: '#fff', stroke: '#EA4335', strokeWidth: 2 }}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="#34A853"
              strokeWidth={2}
              dot={{ r: 2.5, fill: '#fff', stroke: '#34A853', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2.5 border-t border-[#F1F3F4] pt-2.5 flex flex-col gap-1.5">
        <div className="flex justify-between text-[11px] text-[#5F6368]">
          <span>Global Resolution Rate Target</span>
          <span className="text-[#34A853] font-semibold">{summary.resolutionRatePct.toFixed(1)}%</span>
        </div>
        <LinearProgressBar progress={summary.resolutionRatePct} color="#34A853" />
        <div className="flex gap-4 text-[11px] text-[#80868B]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-[#EA4335] inline-block rounded-[1px]" /> Active incidents
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-[#34A853] inline-block rounded-[1px]" /> Resolved
          </span>
        </div>
      </div>
    </>
  );
}
