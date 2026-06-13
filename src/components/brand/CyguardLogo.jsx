import React from 'react';

export default function CyguardLogo({ size = 'md', showText = true }) {
  const sizes = { sm: { icon: 28, text: 'text-lg' }, md: { icon: 36, text: 'text-xl' }, lg: { icon: 48, text: 'text-3xl' }, xl: { icon: 64, text: 'text-4xl' } };
  const s = sizes[size] || sizes.md;
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative">
        <svg width={s.icon} height={s.icon} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="shieldGrad" x1="10" y1="5" x2="54" y2="59" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00d4ff" /><stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <linearGradient id="shieldInner" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.2" /><stop offset="100%" stopColor="#7c3aed" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M32 4L8 16V32C8 46.4 18.4 59.2 32 62C45.6 59.2 56 46.4 56 32V16L32 4Z" fill="url(#shieldInner)" stroke="url(#shieldGrad)" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M38 22C36.4 20.8 34.4 20 32 20C26.5 20 22 24.5 22 30V34C22 39.5 26.5 44 32 44C34.4 44 36.4 43.2 38 42" stroke="url(#shieldGrad)" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <circle cx="42" cy="32" r="2.5" fill="#00d4ff" opacity="0.8"/>
        </svg>
      </div>
      {showText && (
        <span className={`${s.text} font-bold tracking-tight`}>
          <span className="gradient-text">CY</span><span className="text-foreground">GUARD</span>
        </span>
      )}
    </div>
  );
}
