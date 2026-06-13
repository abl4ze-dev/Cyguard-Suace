import React, { useState } from 'react';
import { Search, Shield, Loader2, AlertTriangle, CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import NeonButton from '../ui-custom/NeonButton';
import GlassCard from '../ui-custom/GlassCard';
import ScoreRing from '../ui-custom/ScoreRing';
import { playSafeSound, playDangerSound, playWarnSound } from '@/utils/scanSounds';

export default function URLScanner() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const queryClient = useQueryClient();

  const scanMutation = useMutation({
    mutationFn: async (targetUrl) => {
      const scan = await base44.entities.ScanResult.create({ scan_type: 'url', target: targetUrl, status: 'scanning' });
      const analysis = await base44.integrations.Core.InvokeLLM({
        prompt: `Analyze this URL for cybersecurity threats: "${targetUrl}". Evaluate: phishing risk, malware risk, tracker presence, SSL validity, domain reputation.`,
        response_json_schema: {
          type: 'object',
          properties: {
            threat_score: { type: 'number' }, status: { type: 'string', enum: ['safe', 'warning', 'danger'] },
            ssl_valid: { type: 'boolean' }, phishing_probability: { type: 'number' }, trackers_found: { type: 'number' },
            privacy_score: { type: 'number' }, domain_age_days: { type: 'number' },
            threats: { type: 'array', items: { type: 'object', properties: { type: { type: 'string' }, severity: { type: 'string' }, description: { type: 'string' } } } },
            summary: { type: 'string' }
          }
        }
      });
      const updated = await base44.entities.ScanResult.update(scan.id, { threat_score: analysis.threat_score, status: analysis.status, threats_found: analysis.threats || [], ai_summary: analysis.summary, details: { ssl_valid: analysis.ssl_valid, phishing_probability: analysis.phishing_probability, trackers_found: analysis.trackers_found, privacy_score: analysis.privacy_score, domain_age_days: analysis.domain_age_days } });
      return { ...updated, ...analysis };
    },
    onSuccess: (data) => {
      setResult(data);
      if (data.status === 'safe') playSafeSound();
      else if (data.status === 'warning') playWarnSound();
      else playDangerSound();
      queryClient.invalidateQueries({ queryKey: ['recentScans'] });
      queryClient.invalidateQueries({ queryKey: ['allScans'] });
    },
  });

  const statusConfig = { safe: { color: 'text-emerald-400', icon: CheckCircle, label: 'Safe' }, warning: { color: 'text-amber-400', icon: AlertTriangle, label: 'Warning' }, danger: { color: 'text-red-400', icon: Shield, label: 'Dangerous' } };

  return (
    <div className="space-y-6">
      <GlassCard hover={false} glow="blue">
        <form onSubmit={e => { e.preventDefault(); if (!url.trim()) return; setResult(null); scanMutation.mutate(url.trim()); }} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input type="text" value={url} onChange={e => setUrl(e.target.value)} placeholder="Enter URL to scan (e.g., https://example.com)"
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-mono" />
          </div>
          <NeonButton type="submit" disabled={scanMutation.isPending || !url.trim()}>
            {scanMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {scanMutation.isPending ? 'Scanning...' : 'Scan URL'}
          </NeonButton>
        </form>
      </GlassCard>
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <GlassCard hover={false}>
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex flex-col items-center gap-4">
                  <ScoreRing score={100 - (result.threat_score || 0)} size={160} strokeWidth={12} label="Safety Score" />
                  {(() => { const cfg = statusConfig[result.status] || statusConfig.safe; const Icon = cfg.icon; return <div className={`flex items-center gap-2 ${cfg.color}`}><Icon className="w-5 h-5" /><span className="font-semibold">{cfg.label}</span></div>; })()}
                </div>
                <div className="flex-1 space-y-6">
                  <div><h3 className="text-lg font-semibold text-foreground mb-2">AI Analysis</h3><p className="text-sm text-muted-foreground leading-relaxed">{result.summary || result.ai_summary}</p></div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[{ label: 'SSL', value: result.ssl_valid ? 'Valid' : 'Invalid', ok: result.ssl_valid }, { label: 'Phishing', value: `${result.phishing_probability || 0}%`, ok: (result.phishing_probability || 0) < 30 }, { label: 'Trackers', value: result.trackers_found || 0, ok: (result.trackers_found || 0) < 3 }, { label: 'Privacy', value: `${result.privacy_score || 0}/100`, ok: (result.privacy_score || 0) > 60 }].map(m => (
                      <div key={m.label} className="p-3 rounded-xl bg-secondary/30 text-center"><p className="text-xs text-muted-foreground mb-1">{m.label}</p><p className={`text-sm font-bold font-mono ${m.ok ? 'text-emerald-400' : 'text-red-400'}`}>{m.value}</p></div>
                    ))}
                  </div>
                  {result.threats && result.threats.length > 0 && (
                    <div><h4 className="text-sm font-semibold text-foreground mb-2">Threats Detected</h4>
                      <div className="space-y-2">{result.threats.map((t, i) => <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-red-400/5 border border-red-400/10"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" /><div><p className="text-sm text-foreground font-medium">{t.type}</p><p className="text-xs text-muted-foreground">{t.description}</p></div></div>)}</div>
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
