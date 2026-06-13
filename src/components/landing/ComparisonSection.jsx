import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Minus } from 'lucide-react';
import GlassCard from '../ui-custom/GlassCard';

const competitors = ['CYGUARD', 'AdGuard DNS', 'uBlock Origin', 'VirusTotal', 'Malwarebytes'];
const features = [
  { name: 'AI-Powered Analysis', values: [true, false, false, 'partial', 'partial'] },
  { name: 'Full Sandbox Support', values: [true, false, false, true, false] },
  { name: 'Website Intelligence', values: [true, 'partial', false, true, false] },
  { name: 'Privacy Monitoring', values: [true, true, true, false, false] },
  { name: 'Unified Dashboard', values: [true, false, false, false, true] },
  { name: 'Browser Extension', values: [true, true, true, false, true] },
  { name: 'Beginner-Friendly', values: [true, false, false, false, true] },
  { name: 'Report Generation', values: [true, false, false, 'partial', 'partial'] },
];
function CellIcon({ value }) {
  if (value === true) return <Check className="w-4 h-4 text-emerald-400" />;
  if (value === false) return <X className="w-4 h-4 text-red-400/60" />;
  return <Minus className="w-4 h-4 text-amber-400" />;
}
export default function ComparisonSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Comparison</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4">Why Choose <span className="gradient-text">CYGUARD</span>?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">See how CYGUARD compares against the most popular cybersecurity tools.</p>
        </motion.div>
        <GlassCard hover={false} className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Feature</th>
                {competitors.map((c, i) => <th key={c} className={`py-4 px-3 text-center text-sm font-semibold ${i === 0 ? 'text-primary' : 'text-muted-foreground'}`}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {features.map(feature => (
                <tr key={feature.name} className="border-b border-border/50 last:border-0">
                  <td className="py-3.5 px-4 text-sm text-foreground">{feature.name}</td>
                  {feature.values.map((val, j) => (
                    <td key={j} className={`py-3.5 px-3 text-center ${j === 0 ? 'bg-primary/5' : ''}`}><div className="flex justify-center"><CellIcon value={val} /></div></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>
    </section>
  );
}
