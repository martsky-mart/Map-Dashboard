import React from 'react';
import { useListLogEntries } from '@workspace/api-client-react';
import { Skeleton } from './Panel';

export function SystemLogList() {
  const { data: logs, isLoading } = useListLogEntries();

  if (isLoading || !logs) {
    return <Skeleton className="w-full h-full" />;
  }

  return (
    <div className="flex flex-col gap-2 overflow-y-auto flex-1 pr-1">
      {logs.map((upd) => {
        const dotColor = upd.type === 'success' ? '#34A853' 
                       : upd.type === 'warn' ? '#EA4335' 
                       : '#1A73E8';
                       
        return (
          <div key={upd.id} className="flex gap-2 items-start">
            <span className="text-[10px] text-[#80868B] shrink-0 pt-[1px] font-mono">
              {upd.time}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
              style={{ backgroundColor: dotColor }}
            />
            <span className="text-[11px] text-[#3C4043] leading-[1.45]">
              {upd.message}
            </span>
          </div>
        );
      })}
    </div>
  );
}
