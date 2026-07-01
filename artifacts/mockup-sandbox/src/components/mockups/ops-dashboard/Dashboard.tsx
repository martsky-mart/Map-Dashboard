import React from 'react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from "recharts";
import { Activity, Clock, User, Crosshair, Radio, BarChart3, CheckSquare, ListTodo, Map } from "lucide-react";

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

const scrollbarClasses = "[&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-800 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-slate-700";

const HatchedProgressBar = ({ progress, colorClass = "bg-cyan-500" }: { progress: number, colorClass?: string }) => (
  <div className="w-full h-1.5 bg-slate-800/80 overflow-hidden rounded-sm relative">
    <div 
      className={`h-full ${colorClass}`}
      style={{ 
        width: `${progress}%`,
        backgroundImage: `repeating-linear-gradient(45deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 4px, transparent 4px, transparent 8px)`
      }}
    />
  </div>
);

const Panel = ({ title, icon: Icon, children, className = "", headerExtra }: any) => (
  <div className={`bg-slate-900/40 border border-slate-800/60 flex flex-col backdrop-blur-sm ${className}`}>
    <div className="flex items-center justify-between p-2.5 border-b border-slate-800/60 bg-slate-900/60 shrink-0">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-3.5 h-3.5 text-cyan-500" />}
        <h2 className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">{title}</h2>
      </div>
      <div className="flex items-center gap-2">
        {headerExtra && <div className="text-[10px] font-mono text-slate-500">{headerExtra}</div>}
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-slate-700 rounded-full" />
          <div className="w-1 h-1 bg-slate-700 rounded-full" />
          <div className="w-1 h-1 bg-slate-700 rounded-full" />
        </div>
      </div>
    </div>
    <div className="p-3 flex-1 flex flex-col relative min-h-0">
      {children}
    </div>
  </div>
);

const MapPanelContent = () => (
  <div className="relative w-full h-full border border-slate-800/60 bg-[#030712] overflow-hidden flex items-center justify-center">
    <div className="absolute inset-0" style={{
      backgroundImage: 'linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)',
      backgroundSize: '24px 24px',
      opacity: 0.6
    }} />
    
    <svg viewBox="0 0 200 200" className="w-[95%] h-[95%] drop-shadow-[0_0_12px_rgba(6,182,212,0.15)] relative z-10">
      <path 
        d="M80 30 C 100 20, 130 35, 145 60 C 150 75, 160 100, 140 120 C 130 140, 100 170, 70 160 C 50 150, 40 120, 60 80 Z" 
        fill="rgba(6,182,212,0.04)"
        stroke="#0891b2" 
        strokeWidth="1.5"
      />
      {/* Target rings */}
      <g opacity="0.3">
         <circle cx="100" cy="100" r="40" fill="none" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="4 4" />
         <circle cx="100" cy="100" r="80" fill="none" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 6" />
         <line x1="100" y1="0" x2="100" y2="200" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 4" />
         <line x1="0" y1="100" x2="200" y2="100" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 4" />
      </g>
      
      {/* Nodes */}
      <g>
        <circle cx="90" cy="50" r="2.5" fill="#10b981" />
        <circle cx="90" cy="50" r="6" fill="none" stroke="#10b981" strokeWidth="0.5" className="animate-ping" style={{ animationDuration: '3s' }} />
        <text x="96" y="52" fill="#10b981" fontSize="5" fontFamily="monospace">N-SEC-1</text>
      </g>
      <g>
        <circle cx="130" cy="80" r="2.5" fill="#06b6d4" />
        <text x="136" y="82" fill="#06b6d4" fontSize="5" fontFamily="monospace">E-SEC-2</text>
      </g>
      <g>
        <circle cx="110" cy="130" r="3" fill="#f59e0b" />
        <circle cx="110" cy="130" r="10" fill="none" stroke="#f59e0b" strokeWidth="0.5" opacity="0.8" />
        <text x="116" y="132" fill="#f59e0b" fontSize="5" fontFamily="monospace">WARN: S-SEC-1</text>
      </g>
      <g>
        <circle cx="65" cy="100" r="2.5" fill="#10b981" />
        <text x="71" y="102" fill="#10b981" fontSize="5" fontFamily="monospace">W-SEC-4</text>
      </g>
      <g>
        <circle cx="125" cy="105" r="1.5" fill="#06b6d4" />
      </g>
      <g>
        <circle cx="75" cy="135" r="1.5" fill="#06b6d4" />
      </g>
      <g>
        <circle cx="85" cy="75" r="1.5" fill="#10b981" />
      </g>
    </svg>
    
    <div className="absolute top-2 left-2 flex flex-col gap-1 z-20">
      <div className="text-[9px] font-mono text-cyan-400 bg-slate-950/80 px-1.5 py-0.5 border border-cyan-900/50 backdrop-blur-sm">
        COORD: 1.37°N, 32.29°E
      </div>
      <div className="text-[9px] font-mono text-emerald-400 bg-slate-950/80 px-1.5 py-0.5 border border-emerald-900/50 w-fit backdrop-blur-sm">
        LINK: STABLE
      </div>
    </div>

    <div className="absolute bottom-2 right-2 flex flex-col gap-1 items-end z-20">
      <div className="flex items-center gap-2 text-[9px] font-mono text-slate-400 bg-slate-950/80 px-1.5 py-1 border border-slate-800/60 backdrop-blur-sm">
        <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> ACT</span>
        <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div> STBY</span>
        <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div> WRN</span>
      </div>
    </div>
  </div>
);

const ActionsList = () => (
  <div className={`flex flex-col gap-3.5 h-full overflow-y-auto pr-2 ${scrollbarClasses}`}>
    {[
      { id: 'ACT-902', desc: 'Deploy sanitation units to Sector 4', status: 'pending', time: '12m' },
      { id: 'ACT-903', desc: 'Verify ODF status in Northern Dist.', status: 'active', time: '45m' },
      { id: 'ACT-904', desc: 'Restock hygiene kits (Cache Beta)', status: 'completed', time: '2h' },
      { id: 'ACT-905', desc: 'Routine facility inspection - East', status: 'pending', time: '3h' },
    ].map((item, i) => (
      <div key={i} className="flex gap-3 text-xs items-start">
        <div className={`mt-1.5 w-3 h-[2px] shrink-0 ${item.status === 'active' ? 'bg-amber-400' : item.status === 'completed' ? 'bg-emerald-400' : 'bg-cyan-500/50'}`} />
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-0.5">
            <span className={`font-mono text-[11px] font-bold ${item.status === 'active' ? 'text-amber-400' : item.status === 'completed' ? 'text-emerald-400' : 'text-cyan-400'}`}>
              {item.id}
            </span>
            <span className="text-[9px] text-slate-500 font-mono">{item.time}</span>
          </div>
          <div className="text-slate-300 leading-snug truncate">{item.desc}</div>
        </div>
      </div>
    ))}
  </div>
);

const ActorsList = () => (
  <div className={`flex flex-col gap-2 h-full overflow-y-auto pr-2 ${scrollbarClasses}`}>
    {[
      { id: 'T-Alpha', role: 'Rapid Response', status: 'deployed', loc: 'N-SEC-1' },
      { id: 'T-Bravo', role: 'Inspection', status: 'standby', loc: 'HQ-BASE' },
      { id: 'T-Charlie', role: 'Logistics', status: 'deployed', loc: 'E-SEC-2' },
      { id: 'T-Delta', role: 'Medical Ops', status: 'in-transit', loc: 'S-SEC-1' },
    ].map((actor, i) => (
      <div key={i} className="flex items-center gap-3 bg-[#0a0f1c] p-2 border border-slate-800/60 group hover:border-cyan-900/50 transition-colors">
        <div className="w-7 h-7 bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:border-cyan-800 shrink-0">
          <User className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-baseline mb-0.5">
            <span className="font-mono text-[11px] font-bold text-slate-200">{actor.id}</span>
            <span className="font-mono text-[9px] text-slate-500 truncate ml-2">{actor.loc}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400 truncate">{actor.role}</span>
            <span className={`w-1.5 h-1.5 rounded-full ${actor.status === 'deployed' ? 'bg-emerald-500' : actor.status === 'standby' ? 'bg-cyan-500' : 'bg-amber-500'}`} />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const UpdatesList = () => (
  <div className={`flex flex-col gap-2.5 font-mono text-[11px] h-full overflow-y-auto pr-2 ${scrollbarClasses}`}>
    {[
      { time: '14:23', msg: 'S-SEC-1 contamination alert cleared', type: 'success' },
      { time: '14:18', msg: 'T-Delta en route to S-SEC-1 coords', type: 'info' },
      { time: '14:02', msg: 'Supply cache beta depleted. Req resupply', type: 'warn' },
      { time: '13:55', msg: 'Routine sync completed. Nominal.', type: 'info' },
      { time: '13:30', msg: 'Grid shift in N-SEC-1 verified', type: 'info' },
    ].map((upd, i) => (
      <div key={i} className="flex gap-2 items-start leading-tight">
        <span className="text-slate-500 shrink-0">{upd.time}</span>
        <span className="text-slate-600 shrink-0">&gt;</span>
        <span className={`flex-1 ${upd.type === 'success' ? 'text-emerald-400/90' : upd.type === 'warn' ? 'text-amber-400/90' : 'text-slate-300'}`}>
          {upd.msg}
        </span>
      </div>
    ))}
  </div>
);

export function Dashboard() {
  return (
    <div className="w-screen h-screen overflow-hidden bg-[#020617] text-slate-300 font-sans p-3 flex flex-col select-none relative">
      {/* Subtle background vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_20%,#020617_120%)] z-0" />
      
      {/* Header */}
      <header className="flex items-center justify-between px-3 pb-3 pt-1 border-b border-slate-800/60 shrink-0 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-cyan-950/50 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 relative overflow-hidden">
             <div className="absolute inset-0 bg-cyan-400/10 animate-pulse" />
             <Crosshair className="w-5 h-5 relative z-10" />
          </div>
          <div>
            <h1 className="text-lg font-mono text-cyan-400 tracking-widest font-bold uppercase leading-none">Global Ops Monitor</h1>
            <div className="text-[10px] font-mono text-slate-500 mt-1 flex items-center gap-2">
               <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> SYS.OP.NOMINAL</span>
               <span className="text-slate-700">|</span>
               <span>SEC-CLEARANCE: ALPHA</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5 text-xs font-mono">
          <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 border border-slate-800/60">
            <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span className="text-emerald-400/90 text-[11px]">UPLINK ESTABLISHED</span>
          </div>
          <div className="h-6 w-px bg-slate-800" />
          <div className="text-cyan-600/80 text-[11px] flex flex-col items-end">
            <span>{new Date().toISOString().split('T')[0]}</span>
            <span>{new Date().toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' })} UTC</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="flex-1 flex gap-3 min-h-0 pt-3 relative z-10">
        
        {/* LEFT COLUMN */}
        <div className="flex-[2.8] flex flex-col gap-3 min-h-0">
          <Panel title="Regional Deployment" icon={Map} className="h-[55%]">
            <MapPanelContent />
          </Panel>
          <div className="flex flex-col gap-3 h-[45%]">
             <Panel title="ODF Trajectory" icon={Activity} className="flex-1" headerExtra="6 MO">
                <div className="flex-1 min-h-0 w-full pt-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={odfData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorOdf" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" stroke="#475569" tick={{fill: '#64748b', fontSize: 8, fontFamily: 'monospace'}} tickLine={false} axisLine={false} height={12} />
                      <YAxis stroke="#475569" tick={{fill: '#64748b', fontSize: 9, fontFamily: 'monospace'}} tickLine={false} axisLine={false} />
                      <Area type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorOdf)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] font-mono text-cyan-400">75%</span>
                  <div className="flex-1"><HatchedProgressBar progress={75} colorClass="bg-cyan-500" /></div>
                </div>
             </Panel>
             <Panel title="Sanitation Coverage" icon={CheckSquare} className="flex-1" headerExtra="6 WK">
                <div className="flex-1 min-h-0 w-full pt-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={toiletsData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                      <XAxis dataKey="week" stroke="#475569" tick={{fill: '#64748b', fontSize: 8, fontFamily: 'monospace'}} tickLine={false} axisLine={false} height={12} />
                      <YAxis stroke="#475569" tick={{fill: '#64748b', fontSize: 9, fontFamily: 'monospace'}} tickLine={false} axisLine={false} />
                      <Line type="step" dataKey="value" stroke="#10b981" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] font-mono text-emerald-400">82%</span>
                  <div className="flex-1"><HatchedProgressBar progress={82} colorClass="bg-emerald-500" /></div>
                </div>
             </Panel>
          </div>
        </div>

        {/* CENTER COLUMN */}
        <div className="flex-[4.5] flex flex-col gap-3 min-h-0">
          <Panel title="Operation Metrics" icon={BarChart3} className="h-[55%]" headerExtra="TARGET VS ACTUAL">
            <div className="flex-1 min-h-0 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={opsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" stroke="#475569" tick={{fill: '#64748b', fontSize: 10, fontFamily: 'monospace'}} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" tick={{fill: '#64748b', fontSize: 10, fontFamily: 'monospace'}} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '4px', fontSize: '12px', fontFamily: 'monospace' }}
                    itemStyle={{ color: '#e2e8f0' }}
                    cursor={{ fill: '#1e293b', opacity: 0.4 }}
                  />
                  <Bar dataKey="actual" fill="#0d9488" barSize={14} radius={[2,2,0,0]} />
                  <Bar dataKey="projected" fill="#1e293b" barSize={14} radius={[2,2,0,0]} />
                  <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3, fill: '#0f172a', stroke: '#f59e0b', strokeWidth: 2 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-800/60 pt-3">
               <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-slate-500 mb-0.5">TOTAL ACTUAL</span>
                  <span className="text-sm font-mono text-cyan-400">2,180</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-slate-500 mb-0.5">TOTAL TARGET</span>
                  <span className="text-sm font-mono text-amber-500">2,800</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-slate-500 mb-0.5">EFFICIENCY</span>
                  <span className="text-sm font-mono text-emerald-400">77.8%</span>
               </div>
            </div>
          </Panel>
          <Panel title="Incident Trends" icon={Activity} className="h-[45%]" headerExtra="LAST 24H">
            <div className="flex-1 min-h-0 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="time" stroke="#475569" tick={{fill: '#64748b', fontSize: 10, fontFamily: 'monospace'}} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" tick={{fill: '#64748b', fontSize: 10, fontFamily: 'monospace'}} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '4px', fontSize: '12px', fontFamily: 'monospace' }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                  <Line type="monotone" dataKey="active" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2, fill: '#0f172a', stroke: '#f59e0b', strokeWidth: 2 }} activeDot={{ r: 4 }} />
                  <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} dot={{ r: 2, fill: '#0f172a', stroke: '#10b981', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-col gap-1.5 border-t border-slate-800/60 pt-3">
              <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase">
                <span>Global Resolution Rate Target</span>
                <span className="text-emerald-400">88.5%</span>
              </div>
              <HatchedProgressBar progress={88.5} colorClass="bg-emerald-500" />
            </div>
          </Panel>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex-[2.7] flex flex-col gap-3 min-h-0">
          <Panel title="Active Directives" icon={ListTodo} className="h-[35%]">
            <ActionsList />
          </Panel>
          <Panel title="Field Teams" icon={User} className="h-[35%]">
            <ActorsList />
          </Panel>
          <Panel title="System Log" icon={Clock} className="h-[30%]">
            <UpdatesList />
          </Panel>
        </div>

      </div>
    </div>
  );
}
