import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useListSectors, useGetDashboardSummary } from '@workspace/api-client-react';
import { Skeleton } from './Panel';

export function OperationMetricsChart() {
  const { data: sectors, isLoading: isLoadingSectors } = useListSectors();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();

  const axisStyle = { fill: '#80868B', fontSize: 10, fontFamily: 'Roboto, sans-serif' };
  const gridColor = '#F1F3F4';
  const tooltipStyle = {
    backgroundColor: '#fff', border: '1px solid #DADCE0', borderRadius: 8,
    fontSize: 12, fontFamily: 'Roboto, sans-serif', boxShadow: '0 4px 8px rgba(60,64,67,0.15)',
  };

  if (isLoadingSectors || isLoadingSummary || !sectors || !summary) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <>
      <div className="flex-1 min-h-0 w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={sectors} margin={{ top: 8, right: 10, left: -18, bottom: 0 }}>
            <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
            <XAxis dataKey="name" tick={axisStyle} tickLine={false} axisLine={false} />
            <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#F8F9FA' }} />
            <Bar dataKey="actual" fill="#1A73E8" barSize={14} radius={[3, 3, 0, 0]} />
            <Bar dataKey="projected" fill="#DADCE0" barSize={14} radius={[3, 3, 0, 0]} />
            <Line
              type="monotone"
              dataKey="target"
              stroke="#FBBC04"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#fff', stroke: '#FBBC04', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#F1F3F4] pt-2.5">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-[#80868B] uppercase tracking-wider">Total Actual</span>
          <span className="text-lg font-semibold text-[#1A73E8]">{summary.totalActual.toLocaleString()}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-[#80868B] uppercase tracking-wider">Total Target</span>
          <span className="text-lg font-semibold text-[#E37400]">{summary.totalTarget.toLocaleString()}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-[#80868B] uppercase tracking-wider">Efficiency</span>
          <span className="text-lg font-semibold text-[#34A853]">{summary.efficiencyPct.toFixed(1)}%</span>
        </div>
      </div>
    </>
  );
}
