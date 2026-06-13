import React from 'react';
import { motion } from 'framer-motion';

export default function ScoreRing({ score = 0, size = 120, strokeWidth = 8, label = 'Score' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const getColor = () => {
    if (score >= 80) return { stroke: '#10b981', bg: '#10b981' };
    if (score >= 50) return { stroke: '#f59e0b', bg: '#f59e0b' };
    return { stroke: '#ef4444', bg: '#ef4444' };
  };
  const color = getColor();
  return (
    <div className="relative flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="hsl(222 30% 16%)" strokeWidth={strokeWidth} />
          <motion.circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color.stroke} strokeWidth={strokeWidth}
            strokeLinecap="round" strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: circumference - progress }}
            transition={{ duration: 1.5, ease: 'easeOut' }} style={{ filter: `drop-shadow(0 0 6px ${color.stroke}40)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span className="text-2xl font-bold font-mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ color: color.bg }}>
            {score}
          </motion.span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</span>
    </div>
  );
}
