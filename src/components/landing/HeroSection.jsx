import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scan, Upload, Download, Zap, ArrowRight } from 'lucide-react';
import NeonButton from '../ui-custom/NeonButton';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 mb-8">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Developed By Adlei Andasan & John Paul Flores</span>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
            <span className="text-foreground">AI-Powered Protection</span><br />
            <span className="text-foreground">Against </span><span className="gradient-text">Phishing, Malware</span><br />
            <span className="gradient-text">& Data Leaks</span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            CYGUARD combines artificial intelligence, sandbox analysis, privacy monitoring, and real-time threat detection into one intelligent cybersecurity platform.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/scan"><NeonButton size="lg"><Scan className="w-5 h-5" />Scan Website<ArrowRight className="w-4 h-4" /></NeonButton></Link>
            <Link to="/scan?tab=file"><NeonButton variant="secondary" size="lg"><Upload className="w-5 h-5" />Upload File</NeonButton></Link>
            <Link to="/extension"><NeonButton variant="secondary" size="lg"><Download className="w-5 h-5" />Download Extension</NeonButton></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
            {[{ value: '10M+', label: 'Scans Performed' }, { value: '99.7%', label: 'Detection Rate' }, { value: '150+', label: 'Countries' }, { value: '5s', label: 'Scan Time' }].map(stat => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-foreground font-mono">{stat.value}</p>
                <p className="text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
