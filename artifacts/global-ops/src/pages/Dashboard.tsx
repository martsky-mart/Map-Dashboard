import React from 'react';
import { Activity, Clock, User, Map, BarChart3, CheckSquare, ListTodo } from 'lucide-react';
import { Header } from '@/components/Header';
import { Panel } from '@/components/Panel';
import { MapPanelContent } from '@/components/MapPanel';
import { OdfTrajectoryChart } from '@/components/OdfTrajectoryChart';
import { SanitationCoverageChart } from '@/components/SanitationCoverageChart';
import { OperationMetricsChart } from '@/components/OperationMetricsChart';
import { IncidentTrendsChart } from '@/components/IncidentTrendsChart';
import { DirectivesList } from '@/components/DirectivesList';
import { FieldTeamsList } from '@/components/FieldTeamsList';
import { SystemLogList } from '@/components/SystemLogList';

export default function Dashboard() {
  return (
    <div className="w-[100vw] h-[100vh] overflow-hidden bg-background text-foreground flex flex-col select-none">
      <Header />

      <div className="flex-1 flex gap-3 p-3 min-h-0">
        
        {/* LEFT COLUMN */}
        <div className="flex-[2.8] flex flex-col gap-2.5 min-h-0">
          <Panel title="Regional Deployment" icon={Map} style={{ height: '55%' }}>
            <MapPanelContent />
          </Panel>
          <div className="flex flex-col gap-2.5 h-[45%]">
            <Panel title="ODF Trajectory" icon={Activity} iconColor="#1A73E8" style={{ flex: 1 }} headerExtra="6 months">
              <OdfTrajectoryChart />
            </Panel>
            <Panel title="Sanitation Coverage" icon={CheckSquare} iconColor="#34A853" style={{ flex: 1 }} headerExtra="6 weeks">
              <SanitationCoverageChart />
            </Panel>
          </div>
        </div>

        {/* CENTER COLUMN */}
        <div className="flex-[4.5] flex flex-col gap-2.5 min-h-0">
          <Panel title="Operation Metrics" icon={BarChart3} iconColor="#1A73E8" style={{ height: '55%' }} headerExtra="Target vs Actual">
            <OperationMetricsChart />
          </Panel>
          <Panel title="Incident Trends" icon={Activity} iconColor="#EA4335" style={{ height: '45%' }} headerExtra="Last 24 hours">
            <IncidentTrendsChart />
          </Panel>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex-[2.7] flex flex-col gap-2.5 min-h-0">
          <Panel title="Active Directives" icon={ListTodo} iconColor="#1A73E8" style={{ height: '36%' }}>
            <DirectivesList />
          </Panel>
          <Panel title="Field Teams" icon={User} iconColor="#1A73E8" style={{ height: '36%' }}>
            <FieldTeamsList />
          </Panel>
          <Panel title="System Log" icon={Clock} iconColor="#5F6368" style={{ height: '28%' }}>
            <SystemLogList />
          </Panel>
        </div>

      </div>
    </div>
  );
}
