import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bot, Image, Link2, FileText, ArrowRight, ShieldAlert, Eye, Fingerprint } from 'lucide-react';
import NeonButton from '../ui-custom/NeonButton';

const features = [
  { icon: Image, label: 'Deepfake Detection', desc: 'Identify AI-generated images & synthetic faces', color: 'text-primary' },
  { icon: Link2, label: 'AI Link Analysis', desc: 'Detect AI-crafted phishing & scam URLs', color: 'text-accent' },
  { icon: FileText, label: 'AI Text Detection', desc: 'Spot ChatGPT, Claude & AI-written content', color: 'text-emerald-400' },
  { icon: ShieldAlert, label: 'Cyber Risk Overlay', desc: 'AI content × security threat correlation', color: 'text-amber-400' },
  { icon: Eye, label: 'Synthetic Media', desc: 'Video, audio & image deepfake analysis', color: 'text-primary' },
  { icon: Fingerprint, label: 'Platform Fingerprinting', desc: 'Identify which AI tool created the content', color: 'text-accent' },
];

export default function LandingAIDetectorTeaser() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-primary/5 pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold mb-4"><Bot className="w-3.5 h-3.5" /> NEW FEATURE</div>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 leading-tight">AI Content<br /><span className="gradient-text">Detector</span></h2>
            <p className="text-muted-foreground leading-relaxed mb-6">The world is flooded with AI-generated content — deepfakes, synthetic articles, AI phishing emails. CYGUARD's AI Detector analyzes images, links, and text to tell you exactly what's real and what's machine-made.</p>
            <Link to="/ai-detector"><NeonButton size="lg">Try AI Detector <ArrowRight className="w-4 h-4" /></NeonButton></Link>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }} className="glass rounded-xl p-4 border border-border hover:border-primary/30 transition-colors">
                  <Icon className={`w-5 h-5 ${f.color} mb-2`} />
                  <p className="text-sm font-bold text-foreground">{f.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
