import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart
} from "recharts";
import { Activity, Clock, User, Map, BarChart3, CheckSquare, ListTodo, Wifi } from "lucide-react";

/* ─── Data ─────────────────────────────────────────────────────────────── */
const odfData = [
  { month: 'Jan', value: 30 },
  { month: 'Feb', value: 45 },
  { month: 'Mar', value: 40 },
  { month: 'Apr', value: 55 },
  { month: 'May', value: 65 },
  { month: 'Jun', value: 75 },
];

const toiletsData = [
  { week: 'W1', value: 120 },
  { week: 'W2', value: 150 },
  { week: 'W3', value: 180 },
  { week: 'W4', value: 175 },
  { week: 'W5', value: 210 },
  { week: 'W6', value: 250 },
];

const opsData = [
  { name: 'SEC-1', target: 400, actual: 240, projected: 300 },
  { name: 'SEC-2', target: 300, actual: 280, projected: 290 },
  { name: 'SEC-3', target: 500, actual: 320, projected: 450 },
  { name: 'SEC-4', target: 200, actual: 180, projected: 190 },
  { name: 'SEC-5', target: 450, actual: 390, projected: 410 },
  { name: 'SEC-6', target: 350, actual: 250, projected: 300 },
  { name: 'SEC-7', target: 600, actual: 520, projected: 580 },
];

const trendData = [
  { time: '00:00', active: 45, resolved: 12 },
  { time: '04:00', active: 52, resolved: 25 },
  { time: '08:00', active: 38, resolved: 42 },
  { time: '12:00', active: 65, resolved: 58 },
  { time: '16:00', active: 48, resolved: 70 },
  { time: '20:00', active: 35, resolved: 85 },
];

/* ─── Google Material tokens ────────────────────────────────────────────── */
// Primary:  #1A73E8  (Google Blue)
// Success:  #34A853  (Google Green)
// Warning:  #FBBC04  (Google Yellow)
// Error:    #EA4335  (Google Red)
// Surface:  #FFFFFF
// BG:       #F8F9FA
// Border:   #DADCE0
// Text-1:   #202124
// Text-2:   #5F6368

const card: React.CSSProperties = {
  background: '#FFFFFF',
  border: '1px solid #DADCE0',
  borderRadius: 8,
  boxShadow: '0 1px 2px rgba(60,64,67,0.08), 0 1px 3px rgba(60,64,67,0.08)',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
};

const cardHeader: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '10px 14px',
  borderBottom: '1px solid #DADCE0',
  background: '#FFFFFF',
  flexShrink: 0,
};

/* ─── Sub-components ────────────────────────────────────────────────────── */
const LinearProgressBar = ({ progress, color = '#1A73E8' }: { progress: number; color?: string }) => (
  <div style={{ width: '100%', height: 4, background: '#E8F0FE', borderRadius: 2, overflow: 'hidden' }}>
    <div style={{ height: '100%', width: `${progress}%`, background: color, borderRadius: 2,
      backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,0.15) 0px,rgba(255,255,255,0.15) 4px,transparent 4px,transparent 8px)'
    }} />
  </div>
);

const Panel = ({
  title, icon: Icon, children, style = {}, headerExtra, iconColor = '#1A73E8',
}: {
  title: string; icon?: any; children: React.ReactNode; style?: React.CSSProperties;
  headerExtra?: React.ReactNode; iconColor?: string;
}) => (
  <div style={{ ...card, ...style }}>
    <div style={cardHeader}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {Icon && <Icon size={15} style={{ color: iconColor }} />}
        <span style={{ fontSize: 12, fontWeight: 600, color: '#3C4043', letterSpacing: 0.1, fontFamily: 'Google Sans, Roboto, sans-serif' }}>
          {title}
        </span>
      </div>
      {headerExtra && (
        <span style={{ fontSize: 11, color: '#5F6368', fontFamily: 'Roboto, sans-serif' }}>{headerExtra}</span>
      )}
    </div>
    <div style={{ padding: '12px 14px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, position: 'relative' }}>
      {children}
    </div>
  </div>
);

/* Map */
const MapPanelContent = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: '#F1F8FF', borderRadius: 4, overflow: 'hidden', border: '1px solid #DADCE0' }}>
    {/* Subtle grid */}
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(to right,#e3eaf5 1px,transparent 1px),linear-gradient(to bottom,#e3eaf5 1px,transparent 1px)', backgroundSize: '22px 22px', opacity: 0.7 }} />
    <svg viewBox="0 0 200 200" style={{ width: '92%', height: '92%', position: 'absolute', top: '4%', left: '4%' }}>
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
      {/* Nodes — Active (green) */}
      <g>
        <circle cx="90" cy="52" r="5" fill="#34A85322" />
        <circle cx="90" cy="52" r="3" fill="#34A853" />
        <text x="97" y="55" fill="#34A853" fontSize="5.5" fontFamily="Roboto,sans-serif" fontWeight="600">N-SEC-1</text>
      </g>
      <g>
        <circle cx="130" cy="82" r="3" fill="#1A73E8" />
        <text x="136" y="85" fill="#1A73E8" fontSize="5.5" fontFamily="Roboto,sans-serif" fontWeight="600">E-SEC-2</text>
      </g>
      {/* Warning node */}
      <g>
        <circle cx="110" cy="130" r="7" fill="#FBBC0422" />
        <circle cx="110" cy="130" r="3.5" fill="#FBBC04" />
        <text x="118" y="133" fill="#E37400" fontSize="5" fontFamily="Roboto,sans-serif" fontWeight="600">WARN: S-SEC-1</text>
      </g>
      <g>
        <circle cx="65" cy="100" r="3" fill="#34A853" />
        <text x="71" y="103" fill="#34A853" fontSize="5.5" fontFamily="Roboto,sans-serif" fontWeight="600">W-SEC-4</text>
      </g>
      <circle cx="125" cy="107" r="2" fill="#1A73E8" />
      <circle cx="75" cy="137" r="2" fill="#1A73E8" />
      <circle cx="85" cy="77" r="2" fill="#34A853" />
    </svg>

    {/* Chip overlays */}
    <div style={{ position: 'absolute', top: 8, left: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontSize: 9, background: '#fff', border: '1px solid #DADCE0', borderRadius: 4, padding: '2px 6px', color: '#3C4043', fontFamily: 'Roboto Mono, monospace', boxShadow: '0 1px 2px rgba(60,64,67,0.12)' }}>
        1.37°N 32.29°E
      </span>
    </div>
    <div style={{ position: 'absolute', bottom: 8, right: 8, display: 'flex', gap: 8, background: '#ffffffee', border: '1px solid #DADCE0', borderRadius: 4, padding: '3px 8px', fontSize: 9, fontFamily: 'Roboto,sans-serif', color: '#5F6368', boxShadow: '0 1px 2px rgba(60,64,67,0.10)' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: '#34A853', display: 'inline-block' }} /> Active</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: '#1A73E8', display: 'inline-block' }} /> Standby</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FBBC04', display: 'inline-block' }} /> Warning</span>
    </div>
  </div>
);

/* Actions */
const actionStatus: Record<string, { color: string; label: string }> = {
  pending:   { color: '#1A73E8', label: 'Pending' },
  active:    { color: '#FBBC04', label: 'Active' },
  completed: { color: '#34A853', label: 'Done' },
};

const ActionsList = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', flex: 1 }}>
    {[
      { id: 'ACT-902', desc: 'Deploy sanitation units to Sector 4', status: 'pending', time: '12m ago' },
      { id: 'ACT-903', desc: 'Verify ODF status in Northern Dist.', status: 'active', time: '45m ago' },
      { id: 'ACT-904', desc: 'Restock hygiene kits — Cache Beta', status: 'completed', time: '2h ago' },
      { id: 'ACT-905', desc: 'Routine facility inspection — East', status: 'pending', time: '3h ago' },
    ].map((item, i) => {
      const s = actionStatus[item.status];
      return (
        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <div style={{ marginTop: 5, width: 3, height: 28, borderRadius: 2, background: s.color, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: s.color, fontFamily: 'Google Sans, Roboto, sans-serif' }}>{item.id}</span>
              <span style={{ fontSize: 10, color: '#80868B', fontFamily: 'Roboto, sans-serif' }}>{item.time}</span>
            </div>
            <div style={{ fontSize: 12, color: '#3C4043', lineHeight: 1.4, fontFamily: 'Roboto, sans-serif', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.desc}</div>
          </div>
        </div>
      );
    })}
  </div>
);

/* Actors */
const ActorsList = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto', flex: 1 }}>
    {[
      { id: 'T-Alpha',   role: 'Rapid Response', status: 'deployed',   loc: 'N-SEC-1' },
      { id: 'T-Bravo',   role: 'Inspection',     status: 'standby',    loc: 'HQ-BASE' },
      { id: 'T-Charlie', role: 'Logistics',       status: 'deployed',   loc: 'E-SEC-2' },
      { id: 'T-Delta',   role: 'Medical Ops',     status: 'in-transit', loc: 'S-SEC-1' },
    ].map((actor, i) => {
      const dotColor = actor.status === 'deployed' ? '#34A853' : actor.status === 'standby' ? '#1A73E8' : '#FBBC04';
      return (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 10px', borderRadius: 6, border: '1px solid #DADCE0', background: '#FAFAFA' }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#E8F0FE', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <User size={15} style={{ color: '#1A73E8' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 1 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#202124', fontFamily: 'Google Sans, Roboto, sans-serif' }}>{actor.id}</span>
              <span style={{ fontSize: 10, color: '#80868B', fontFamily: 'Roboto, sans-serif' }}>{actor.loc}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#5F6368', fontFamily: 'Roboto, sans-serif' }}>{actor.role}</span>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: dotColor, display: 'inline-block' }} />
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

/* Updates */
const UpdatesList = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', flex: 1 }}>
    {[
      { time: '14:23', msg: 'S-SEC-1 contamination alert cleared', type: 'success' },
      { time: '14:18', msg: 'T-Delta en route to S-SEC-1 coordinates', type: 'info' },
      { time: '14:02', msg: 'Supply cache beta depleted — resupply requested', type: 'warn' },
      { time: '13:55', msg: 'Routine sync completed. Nominal.', type: 'info' },
      { time: '13:30', msg: 'Grid shift in N-SEC-1 verified', type: 'info' },
    ].map((upd, i) => {
      const dotColor = upd.type === 'success' ? '#34A853' : upd.type === 'warn' ? '#EA4335' : '#1A73E8';
      return (
        <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 10, color: '#80868B', flexShrink: 0, paddingTop: 1, fontFamily: 'Roboto Mono, monospace' }}>{upd.time}</span>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor, flexShrink: 0, marginTop: 4 }} />
          <span style={{ fontSize: 11, color: '#3C4043', lineHeight: 1.45, fontFamily: 'Roboto, sans-serif' }}>{upd.msg}</span>
        </div>
      );
    })}
  </div>
);

/* Chart axis style */
const axisStyle = { fill: '#80868B', fontSize: 10, fontFamily: 'Roboto, sans-serif' };
const gridColor = '#F1F3F4';
const tooltipStyle: React.CSSProperties = {
  backgroundColor: '#fff', border: '1px solid #DADCE0', borderRadius: 8,
  fontSize: 12, fontFamily: 'Roboto, sans-serif', boxShadow: '0 4px 8px rgba(60,64,67,0.15)',
};

/* ─── Main Component ─────────────────────────────────────────────────────── */
export function Dashboard() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#F8F9FA', color: '#202124', fontFamily: 'Google Sans, Roboto, sans-serif', display: 'flex', flexDirection: 'column', userSelect: 'none' }}>

      {/* ── Header ── */}
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: 56, background: '#FFFFFF', borderBottom: '1px solid #DADCE0', flexShrink: 0, boxShadow: '0 1px 3px rgba(60,64,67,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: '#1A73E8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Map size={18} style={{ color: '#FFFFFF' }} />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#202124', letterSpacing: '-0.01em', lineHeight: 1.2 }}>Global Ops Monitor</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34A853', display: 'inline-block' }} />
              <span style={{ fontSize: 11, color: '#5F6368' }}>System operational</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Region chip */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 20, border: '1px solid #DADCE0', background: '#fff', fontSize: 12, color: '#3C4043' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#34A853', display: 'inline-block' }} />
            Region: East Africa
          </div>
          {/* Uplink */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 20, background: '#E6F4EA', fontSize: 12, color: '#137333', fontWeight: 500 }}>
            <Wifi size={13} />
            Uplink active
          </div>
          {/* Timestamp */}
          <div style={{ fontSize: 12, color: '#5F6368', textAlign: 'right' }}>
            <div>{new Date().toISOString().split('T')[0]}</div>
            <div style={{ fontSize: 11, color: '#80868B' }}>{new Date().toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' })} UTC</div>
          </div>
        </div>
      </header>

      {/* ── Main grid ── */}
      <div style={{ flex: 1, display: 'flex', gap: 12, padding: 12, minHeight: 0 }}>

        {/* LEFT */}
        <div style={{ flex: '2.8', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
          <Panel title="Regional Deployment" icon={Map} style={{ height: '55%' }}>
            <MapPanelContent />
          </Panel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, height: '45%' }}>
            <Panel title="ODF Trajectory" icon={Activity} iconColor="#1A73E8" style={{ flex: 1 }} headerExtra="6 months">
              <div style={{ flex: 1, minHeight: 0, width: '100%', paddingTop: 4 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={odfData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorOdf" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1A73E8" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#1A73E8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
                    <XAxis dataKey="month" tick={axisStyle} tickLine={false} axisLine={false} height={14} />
                    <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#E8F0FE', strokeWidth: 1 }} />
                    <Area type="monotone" dataKey="value" stroke="#1A73E8" strokeWidth={2} fillOpacity={1} fill="url(#colorOdf)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#1A73E8', minWidth: 28 }}>75%</span>
                <div style={{ flex: 1 }}><LinearProgressBar progress={75} color="#1A73E8" /></div>
              </div>
            </Panel>

            <Panel title="Sanitation Coverage" icon={CheckSquare} iconColor="#34A853" style={{ flex: 1 }} headerExtra="6 weeks">
              <div style={{ flex: 1, minHeight: 0, width: '100%', paddingTop: 4 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={toiletsData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                    <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
                    <XAxis dataKey="week" tick={axisStyle} tickLine={false} axisLine={false} height={14} />
                    <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line type="monotone" dataKey="value" stroke="#34A853" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#34A853', minWidth: 28 }}>82%</span>
                <div style={{ flex: 1 }}><LinearProgressBar progress={82} color="#34A853" /></div>
              </div>
            </Panel>
          </div>
        </div>

        {/* CENTER */}
        <div style={{ flex: '4.5', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
          <Panel title="Operation Metrics" icon={BarChart3} iconColor="#1A73E8" style={{ height: '55%' }} headerExtra="Target vs Actual">
            <div style={{ flex: 1, minHeight: 0, width: '100%', paddingTop: 4 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={opsData} margin={{ top: 8, right: 10, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
                  <XAxis dataKey="name" tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#F8F9FA' }} />
                  <Bar dataKey="actual" fill="#1A73E8" barSize={14} radius={[3, 3, 0, 0]} />
                  <Bar dataKey="projected" fill="#DADCE0" barSize={14} radius={[3, 3, 0, 0]} />
                  <Line type="monotone" dataKey="target" stroke="#FBBC04" strokeWidth={2.5}
                    dot={{ r: 3, fill: '#fff', stroke: '#FBBC04', strokeWidth: 2 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, borderTop: '1px solid #F1F3F4', paddingTop: 10 }}>
              {[
                { label: 'Total Actual', value: '2,180', color: '#1A73E8' },
                { label: 'Total Target', value: '2,800', color: '#E37400' },
                { label: 'Efficiency',   value: '77.8%', color: '#34A853' },
              ].map((m, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 10, color: '#80868B', textTransform: 'uppercase', letterSpacing: 0.4 }}>{m.label}</span>
                  <span style={{ fontSize: 18, fontWeight: 600, color: m.color }}>{m.value}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Incident Trends" icon={Activity} iconColor="#EA4335" style={{ height: '45%' }} headerExtra="Last 24 hours">
            <div style={{ flex: 1, minHeight: 0, width: '100%', paddingTop: 4 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 8, right: 10, left: -22, bottom: 0 }}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="0" vertical={false} />
                  <XAxis dataKey="time" tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="active" stroke="#EA4335" strokeWidth={2}
                    dot={{ r: 2.5, fill: '#fff', stroke: '#EA4335', strokeWidth: 2 }} activeDot={{ r: 4 }} />
                  <Line type="monotone" dataKey="resolved" stroke="#34A853" strokeWidth={2}
                    dot={{ r: 2.5, fill: '#fff', stroke: '#34A853', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginTop: 10, borderTop: '1px solid #F1F3F4', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#5F6368' }}>
                <span>Global Resolution Rate Target</span>
                <span style={{ color: '#34A853', fontWeight: 600 }}>88.5%</span>
              </div>
              <LinearProgressBar progress={88.5} color="#34A853" />
              <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#80868B' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 10, height: 2, background: '#EA4335', display: 'inline-block', borderRadius: 1 }} /> Active incidents
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 10, height: 2, background: '#34A853', display: 'inline-block', borderRadius: 1 }} /> Resolved
                </span>
              </div>
            </div>
          </Panel>
        </div>

        {/* RIGHT */}
        <div style={{ flex: '2.7', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
          <Panel title="Active Directives" icon={ListTodo} iconColor="#1A73E8" style={{ height: '36%' }}>
            <ActionsList />
          </Panel>
          <Panel title="Field Teams" icon={User} iconColor="#1A73E8" style={{ height: '36%' }}>
            <ActorsList />
          </Panel>
          <Panel title="System Log" icon={Clock} iconColor="#5F6368" style={{ height: '28%' }}>
            <UpdatesList />
          </Panel>
        </div>

      </div>
    </div>
  );
}
