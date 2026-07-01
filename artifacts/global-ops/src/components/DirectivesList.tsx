import React from 'react';
import { useListDirectives, useUpdateDirective, getListDirectivesQueryKey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { Skeleton } from './Panel';

const statusConfig: Record<string, { color: string; label: string }> = {
  pending: { color: '#1A73E8', label: 'Pending' },
  active: { color: '#FBBC04', label: 'Active' },
  completed: { color: '#34A853', label: 'Done' },
};

export function DirectivesList() {
  const { data: directives, isLoading } = useListDirectives();
  const updateDirective = useUpdateDirective();
  const queryClient = useQueryClient();

  if (isLoading || !directives) {
    return <Skeleton className="w-full h-full" />;
  }

  const handleComplete = (id: number) => {
    updateDirective.mutate({ id, data: { status: 'completed' } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListDirectivesQueryKey() });
      }
    });
  };

  return (
    <div className="flex flex-col gap-2.5 overflow-y-auto flex-1 pr-1">
      {directives.map((item) => {
        const s = statusConfig[item.status] || statusConfig.pending;
        const isCompleted = item.status === 'completed';
        
        return (
          <div 
            key={item.id} 
            className="flex gap-2.5 items-start cursor-pointer group"
            onClick={() => !isCompleted && handleComplete(item.id)}
            title={!isCompleted ? "Click to mark as completed" : ""}
          >
            <div
              className="mt-1.5 w-[3px] h-7 rounded-[2px] shrink-0 transition-colors"
              style={{ backgroundColor: s.color }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span
                  className="text-[11px] font-semibold font-sans transition-colors"
                  style={{ color: s.color }}
                >
                  {item.code}
                </span>
                <span className="text-[10px] text-[#80868B]">
                  {item.timeAgo}
                </span>
              </div>
              <div className={`text-xs text-[#3C4043] leading-[1.4] truncate ${isCompleted ? 'line-through opacity-70' : 'group-hover:text-black'}`}>
                {item.description}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
