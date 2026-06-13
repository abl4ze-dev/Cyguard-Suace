import React from 'react';
import GlassCard from './GlassCard';

export default function StatCard({ icon: Icon, label, value, trend, trendUp, delay = 0 }) {
  return (
    <GlassCard delay={delay} className="flex items-start justify-between">
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground font-medium">{label}</p>
        <p className="text-3xl font-bold font-mono text-foreground">{value}</p>
        {trend && <p className={`text-xs font-medium ${trendUp ? 'text-emerald-400' : 'text-red-400'}`}>{trendUp ? '↑' : '↓'} {trend}</p>}
      </div>
      <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
        <Icon className="w-5 h-5 text-primary" />
      </div>
    </GlassCard>
  );
}
