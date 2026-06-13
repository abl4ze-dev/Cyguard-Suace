import React from 'react';
import CyguardLogo from '../brand/CyguardLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <CyguardLogo size="sm" />
            <p className="text-sm text-muted-foreground mt-3 leading-relaxed">Intelligent Digital Security Detection & Privacy Protection Platform.</p>
          </div>
          {[
            { title: 'Product', items: ['Dashboard', 'Scan Center', 'Browser Extension', 'Privacy Center'] },
            { title: 'Company', items: ['About', 'Blog', 'Careers', 'Contact'] },
            { title: 'Legal', items: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-foreground mb-3">{col.title}</h4>
              <ul className="space-y-2">{col.items.map(item => <li key={item}><span className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors">{item}</span></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© 2026 CYGUARD. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Cybersecurity Made Simple, Intelligent, and Accessible.</p>
        </div>
      </div>
    </footer>
  );
}
