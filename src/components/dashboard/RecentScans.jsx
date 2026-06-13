import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Shield, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import GlassCard from '../ui-custom/GlassCard';
import { Link } from 'react-router-dom';

const statusConfig = {
  safe: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10', label: 'Safe' },
  warning: { icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-400/10', label: 'Warning' },
  danger: { icon: Shield, color: 'text-red-400', bg: 'bg-red-400/10', label: 'Danger' },
  scanning: { icon: Clock, color: 'text-primary', bg: 'bg-primary/10', label: 'Scanning' },
  error: { icon: AlertTriangle, color: 'text-muted-foreground', bg: 'bg-muted', label: 'Error' },
};

export default function RecentScans() {
  const { data: scans = [] } = useQuery({ queryKey: ['recentScans'], queryFn: () => base44.entities.ScanResult.list('-created_date', 5) });
  return (
    <GlassCard hover={false}>
      <div className="flex items-center justify-between mb-6">
        <div><h3 className="text-lg font-semibold text-foreground">Recent Scans</h3><p className="text-sm text-muted-foreground">Latest scan results</p></div>
        <Link to="/reports" className="text-xs text-primary hover:underline">View All</Link>
      </div>
      {scans.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground text-sm"><Shield className="w-8 h-8 mx-auto mb-2 opacity-40" />No scans yet. Start your first scan!</div>
      ) : (
        <div className="space-y-3">
          {scans.map(scan => {
            const config = statusConfig[scan.status] || statusConfig.scanning;
            const Icon = config.icon;
            return (
              <div key={scan.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
                <div className={`p-2 rounded-lg ${config.bg}`}><Icon className={`w-4 h-4 ${config.color}`} /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{scan.target}</p>
                  <p className="text-xs text-muted-foreground">{scan.scan_type === 'url' ? 'URL Scan' : 'File Scan'}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${config.color} border-current/20`}>{config.label}</span>
                  {scan.threat_score !== undefined && <p className="text-xs font-mono text-muted-foreground mt-1">{scan.threat_score}/100</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </GlassCard>
  );
}
