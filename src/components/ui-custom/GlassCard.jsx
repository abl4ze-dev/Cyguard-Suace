import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function GlassCard({ children, className, glow, hover = true, delay = 0, ...props }) {
  const glowClass = glow === 'blue' ? 'glow-blue' : glow === 'purple' ? 'glow-purple' : '';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={cn('glass rounded-2xl p-5', glowClass, hover && 'transition-all duration-300 hover:border-primary/30 hover:shadow-lg', className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
