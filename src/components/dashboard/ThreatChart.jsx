import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../ui-custom/GlassCard';

const data = [
  { name: 'Mon', threats: 12, scans: 45 }, { name: 'Tue', threats: 8, scans: 52 },
  { name: 'Wed', threats: 15, scans: 38 }, { name: 'Thu', threats: 5, scans: 61 },
  { name: 'Fri', threats: 22, scans: 47 }, { name: 'Sat', threats: 9, scans: 33 }, { name: 'Sun', threats: 3, scans: 28 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-xl px-4 py-3 border border-border">
        <p className="text-xs font-medium text-foreground mb-1">{label}</p>
        {payload.map(p => <p key={p.name} className="text-xs" style={{ color: p.color }}>{p.name}: <span className="font-mono font-bold">{p.value}</span></p>)}
      </div>
    );
  }
  return null;
};

export default function ThreatChart() {
  return (
    <GlassCard hover={false} className="col-span-full lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <div><h3 className="text-lg font-semibold text-foreground">Threat Analytics</h3><p className="text-sm text-muted-foreground">Weekly scan activity</p></div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-neon-blue" /><span className="text-muted-foreground">Scans</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-neon-purple" /><span className="text-muted-foreground">Threats</span></div>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/><stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/></linearGradient>
              <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/><stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 16%)" />
            <XAxis dataKey="name" stroke="hsl(215 20% 45%)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(215 20% 45%)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="scans" stroke="#00d4ff" fill="url(#scanGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="threats" stroke="#7c3aed" fill="url(#threatGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
