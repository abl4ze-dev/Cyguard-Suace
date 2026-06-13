import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, FileSearch, Eye, Globe, BarChart3 } from 'lucide-react';
import GlassCard from '../ui-custom/GlassCard';

const features = [
  { icon: Search, title: 'AI Website Threat Detection', description: 'Scan suspicious URLs, detect phishing, fake login pages, hidden trackers, and malicious redirects with real-time AI scoring.', color: 'text-neon-blue', borderColor: 'border-neon-blue/20' },
  { icon: FileSearch, title: 'Application Sandbox', description: 'Upload and deep AI inspect .apk, .exe, .zip files with sandbox execution, malware behavior analysis, and spyware detection.', color: 'text-neon-purple', borderColor: 'border-neon-purple/20' },
  { icon: Eye, title: 'Privacy & Tracker Protection', description: 'Real-time tracker monitoring, fingerprinting detection, cookie analysis, credential theft prevention, and ad blocking.', color: 'text-emerald-400', borderColor: 'border-emerald-400/20' },
  { icon: Globe, title: 'Browser Extension', description: 'Real-time malicious site blocking, anti-phishing alerts, download protection, and DNS filtering across all major browsers.', color: 'text-amber-400', borderColor: 'border-amber-400/20' },
  { icon: BarChart3, title: 'AI Security Dashboard', description: 'Overall protection score, threat analytics, real-time scan logs, AI recommendations, and threat map visualization.', color: 'text-neon-blue', borderColor: 'border-neon-blue/20' },
  { icon: Shield, title: 'Email Breach Checker', description: 'Check if your email appeared in known data breaches. Powered by global breach intelligence with detailed recommendations.', color: 'text-rose-400', borderColor: 'border-rose-400/20' },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Platform Features</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4">Complete <span className="gradient-text">Cyber Defense</span> Suite</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to protect your digital presence, powered by cutting-edge AI.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={feature.title} delay={i * 0.1} className={feature.borderColor}>
                <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 ${feature.borderColor} border`}><Icon className={`w-6 h-6 ${feature.color}`} /></div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
