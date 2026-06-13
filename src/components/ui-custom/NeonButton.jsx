import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function NeonButton({ children, variant = 'primary', className, size = 'md', ...props }) {
  const variants = {
    primary: 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg shadow-neon-blue/20 hover:shadow-neon-blue/40',
    secondary: 'glass border-primary/20 text-foreground hover:border-primary/50 hover:bg-primary/5',
    ghost: 'text-muted-foreground hover:text-foreground hover:bg-secondary/50',
  };
  const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-sm', lg: 'px-8 py-4 text-base' };
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn('inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300', variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
