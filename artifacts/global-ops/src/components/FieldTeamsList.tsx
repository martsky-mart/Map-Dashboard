import React from 'react';
import { useListFieldTeams, useUpdateFieldTeam, getListFieldTeamsQueryKey } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { User } from 'lucide-react';
import { Skeleton } from './Panel';

export function FieldTeamsList() {
  const { data: teams, isLoading } = useListFieldTeams();
  const updateTeam = useUpdateFieldTeam();
  const queryClient = useQueryClient();

  if (isLoading || !teams) {
    return <Skeleton className="w-full h-full" />;
  }

  const cycleStatus = (id: number, currentStatus: string) => {
    // Cycle: standby -> in-transit -> deployed -> standby
    const nextStatus = currentStatus === 'standby' ? 'in-transit' 
                     : currentStatus === 'in-transit' ? 'deployed' 
                     : 'standby';
    
    updateTeam.mutate({ id, data: { status: nextStatus } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListFieldTeamsQueryKey() });
      }
    });
  };

  return (
    <div className="flex flex-col gap-1.5 overflow-y-auto flex-1 pr-1">
      {teams.map((actor) => {
        const dotColor = actor.status === 'deployed' ? '#34A853' 
                       : actor.status === 'standby' ? '#1A73E8' 
                       : '#FBBC04';
                       
        return (
          <div
            key={actor.id}
            className="flex items-center gap-2.5 px-2.5 py-[7px] rounded-md border border-[#DADCE0] bg-[#FAFAFA]"
          >
            <div className="w-[30px] h-[30px] rounded-full bg-[#E8F0FE] flex items-center justify-center shrink-0">
              <User size={15} className="text-[#1A73E8]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-[1px]">
                <span className="text-xs font-semibold text-[#202124]">
                  {actor.name}
                </span>
                <span className="text-[10px] text-[#80868B]">
                  {actor.location}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-[#5F6368]">
                  {actor.role}
                </span>
                <button 
                  onClick={() => cycleStatus(actor.id, actor.status)}
                  className="w-[7px] h-[7px] rounded-full inline-block cursor-pointer hover:ring-[3px] ring-offset-1 transition-all"
                  style={{ backgroundColor: dotColor, '--tw-ring-color': dotColor } as React.CSSProperties}
                  title={`Status: ${actor.status}. Click to change.`}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
