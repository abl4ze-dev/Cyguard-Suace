import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Upload } from 'lucide-react';
import URLScanner from '../components/scan/URLScanner';
import FileScanner from '../components/scan/FileScanner';

export default function ScanCenter() {
  const [tab, setTab] = useState('url');
  useEffect(() => { const params = new URLSearchParams(window.location.search); if (params.get('tab') === 'file') setTab('file'); }, []);
  const tabs = [{ id: 'url', label: 'URL Scanner', icon: Search }, { id: 'file', label: 'File Analysis', icon: Upload }];
  return (
    <div className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Scan Center</h1>
        <p className="text-muted-foreground mt-1">AI-powered threat detection & analysis</p>
      </motion.div>
      <div className="flex gap-2 mb-8 p-1 rounded-xl bg-secondary/30 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === id ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'text-muted-foreground hover:text-foreground'}`}>
            <Icon className="w-4 h-4" />{label}
          </button>
        ))}
      </div>
      {tab === 'url' ? <URLScanner /> : <FileScanner />}
    </div>
  );
}
