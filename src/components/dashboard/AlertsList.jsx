import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, Bug, Eye, Lock, Skull, Zap } from 'lucide-react';
import GlassCard from '../ui-custom/GlassCard';

const categoryIcons = { phishing: AlertTriangle, malware: Bug, tracker: Eye, privacy: Lock, scam: Skull, exploit: Zap };
const severityColors = { critical: 'text-red-400 bg-red-400/10 border-red-400/20', high: 'text-orange-400 bg-orange-400/10 border-orange-400/20', medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20', low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' };

export default function AlertsList() {
  const { data: alerts = [] } = useQuery({ queryKey: ['alerts'], queryFn: () => base44.entities.ThreatAlert.filter({ resolved: false }, '-created_date', 5) });
  return (
    <GlassCard hover={false}>
      <div className="flex items-center justify-between mb-6">
        <div><h3 className="text-lg font-semibold text-foreground">Active Alerts</h3><p className="text-sm text-muted-foreground">Unresolved threats</p></div>
        <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-full">{alerts.length} active</span>
      </div>
      {alerts.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground text-sm"><Lock className="w-8 h-8 mx-auto mb-2 opacity-40" />No active threats. You're protected!</div>
      ) : (
        <div className="space-y-3">
          {alerts.map(alert => {
            const Icon = categoryIcons[alert.category] || AlertTriangle;
            const sevClass = severityColors[alert.severity] || severityColors.low;
            return (
              <div key={alert.id} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/30">
                <div className={`p-2 rounded-lg border ${sevClass}`}><Icon className="w-4 h-4" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{alert.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{alert.description}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-[10px] uppercase font-bold tracking-wider ${sevClass.split(' ')[0]}`}>{alert.severity}</span>
                    <span className="text-[10px] text-muted-foreground">•</span>
                    <span className="text-[10px] text-muted-foreground capitalize">{alert.category}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </GlassCard>
  );
}
