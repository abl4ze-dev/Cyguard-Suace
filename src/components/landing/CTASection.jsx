import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield } from 'lucide-react';
import NeonButton from '../ui-custom/NeonButton';

export default function CTASection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue/3 to-transparent" />
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-8"><Shield className="w-8 h-8 text-primary" /></div>
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Cybersecurity Made <span className="gradient-text">Simple & Intelligent</span></h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">Start protecting your digital life today. Free scans, AI-powered analysis, and enterprise-grade security — accessible for everyone.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/dashboard"><NeonButton size="lg">Get Started Free<ArrowRight className="w-5 h-5" /></NeonButton></Link>
          <Link to="/scan"><NeonButton variant="secondary" size="lg">Try a Free Scan</NeonButton></Link>
          <Link to="/how-it-works"><NeonButton variant="ghost" size="lg">How It Works</NeonButton></Link>
          <Link to="/breach-checker"><NeonButton variant="ghost" size="lg">Check Email Breaches</NeonButton></Link>
        </div>
      </motion.div>
    </section>
  );
}
