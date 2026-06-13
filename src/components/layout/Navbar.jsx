import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/lib/ThemeContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/scan', label: 'Scan' },
  { path: '/ai-detector', label: 'AI Detector' },
  { path: '/how-it-works', label: 'How It Works' },
  { path: '/reports', label: 'Reports' },
  { path: '/privacy', label: 'Privacy' },
  { path: '/flagged', label: 'Flagged Sites' },
  { path: '/news', label: 'Cyber News' },
  { path: '/extension', label: 'Extension' },
  { path: '/breach-checker', label: 'Breach Checker' },
  { path: '/settings', label: 'Settings' },
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-base">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="gradient-text font-black tracking-tight">CYGUARD</span>
        </Link>
        <nav className="hidden md:flex items-center gap-0.5">
          {navLinks.map(({ path, label }) => (
            <Link key={path} to={path}
              className={cn('px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                location.pathname === path ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
              )}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={toggle} className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden glass-strong border-t border-border/50 px-4 py-3 flex flex-col gap-1">
          {navLinks.map(({ path, label }) => (
            <Link key={path} to={path} onClick={() => setMenuOpen(false)}
              className={cn('px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                location.pathname === path ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              )}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
