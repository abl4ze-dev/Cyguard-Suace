import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Wifi, Globe, Lock } from 'lucide-react';
import GlassCard from '../ui-custom/GlassCard';
import ScoreRing from '../ui-custom/ScoreRing';

const modules = [
  { icon: Globe, label: 'Web Shield', active: true }, { icon: Shield, label: 'Malware Guard', active: true },
  { icon: Lock, label: 'Privacy Block', active: true }, { icon: Wifi, label: 'DNS Filter', active: false },
];

export default function ProtectionStatus() {
  return (
    <GlassCard hover={false} className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-foreground mb-6 self-start">Protection Status</h3>
      <div className="relative mb-8">
        <ScoreRing score={87} size={140} strokeWidth={10} label="Overall Score" />
        <div className="absolute -top-1 -right-1"><div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" /></div>
      </div>
      <div className="w-full space-y-3">
        {modules.map(mod => {
          const Icon = mod.icon;
          return (
            <div key={mod.label} className="flex items-center justify-between p-2.5 rounded-xl bg-secondary/30">
              <div className="flex items-center gap-2.5"><Icon className="w-4 h-4 text-muted-foreground" /><span className="text-sm text-foreground">{mod.label}</span></div>
              <div className={`w-8 h-5 rounded-full p-0.5 transition-colors ${mod.active ? 'bg-emerald-500' : 'bg-secondary'}`}>
                <motion.div className="w-4 h-4 rounded-full bg-white" animate={{ x: mod.active ? 12 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
