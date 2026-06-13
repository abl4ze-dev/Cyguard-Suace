import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Download, Heart, Users, Star, Loader2, CheckCircle2 } from 'lucide-react';
import NeonButton from '../ui-custom/NeonButton';
import { downloadSourceCode } from '../../utils/sourceDownload';

const stats = [
  { icon: Code2, label: 'Open Source', value: '100%' }, { icon: Heart, label: 'Free Forever', value: 'Always' },
  { icon: Users, label: 'Community', value: 'Driven' }, { icon: Star, label: 'MIT License', value: 'Free Use' },
];

export default function OpenSourceSection() {
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);

  const handleDownload = async () => {
    if (status === 'downloading') return;
    setStatus('downloading'); setProgress(0);
    await downloadSourceCode(pct => setProgress(pct));
    setStatus('done');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-semibold mb-6"><Code2 className="w-4 h-4" />Open Source</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-5">Built for the <span className="gradient-text">Community</span></h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">CYGUARD is fully open source. Download the complete source code instantly — no GitHub account needed. Inspect, modify, and build on top of it freely.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map(s => (
            <div key={s.label} className="glass rounded-xl p-5 text-center border border-border">
              <s.icon className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="glass rounded-2xl border border-accent/20 p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center"><Code2 className="w-5 h-5 text-accent" /></div>
              <span className="text-xl font-bold">CYGUARD Source Code</span>
            </div>
            <p className="text-muted-foreground text-sm mb-2">Complete source — web app, browser extension, threat detection engine, AI modules, and all rule sets. MIT licensed.</p>
            <p className="text-xs text-muted-foreground/60">React · Tailwind · Chrome Extension MV3 · Base44 BaaS</p>
            {status === 'downloading' && (
              <div className="mt-4">
                <div className="flex items-center gap-2 mb-1"><Loader2 className="w-3 h-3 text-primary animate-spin" /><span className="text-xs text-primary font-semibold">Packaging files... {progress}%</span></div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden"><div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} /></div>
              </div>
            )}
            {status === 'done' && <div className="mt-4 flex items-center gap-2 text-xs text-green-400 font-semibold"><CheckCircle2 className="w-4 h-4" />Download complete!</div>}
          </div>
          <div className="flex-shrink-0">
            <NeonButton size="lg" onClick={handleDownload} disabled={status === 'downloading'}>
              {status === 'downloading' ? <><Loader2 className="w-5 h-5 animate-spin" /> Packaging...</>
                : status === 'done' ? <><CheckCircle2 className="w-5 h-5" /> Downloaded!</>
                : <><Download className="w-5 h-5" /> Download Source ZIP</>}
            </NeonButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
