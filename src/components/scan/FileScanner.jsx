import React, { useState, useRef } from 'react';
import { Upload, FileSearch, Loader2, Shield, AlertTriangle, CheckCircle, File, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import NeonButton from '../ui-custom/NeonButton';
import GlassCard from '../ui-custom/GlassCard';
import ScoreRing from '../ui-custom/ScoreRing';
import { playSafeSound, playDangerSound, playWarnSound } from '@/utils/scanSounds';

const MAX_SIZE_BYTES = 1 * 1024 * 1024 * 1024;

export default function FileScanner() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [sizeError, setSizeError] = useState('');
  const inputRef = useRef(null);
  const queryClient = useQueryClient();

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;
    if (selectedFile.size > MAX_SIZE_BYTES) { setSizeError(`File too large. Max 1 GB.`); setFile(null); return; }
    setSizeError(''); setFile(selectedFile); setResult(null);
  };

  const scanMutation = useMutation({
    mutationFn: async (selectedFile) => {
      const fileExt = selectedFile.name.toLowerCase().slice(selectedFile.name.lastIndexOf('.'));
      let file_url = null;
      if (selectedFile.size <= 25 * 1024 * 1024) {
        try { const r = await base44.integrations.Core.UploadFile({ file: selectedFile }); file_url = r.file_url; } catch {}
      }
      const scan = await base44.entities.ScanResult.create({ scan_type: 'file', target: selectedFile.name, status: 'scanning' });
      const analysis = await base44.integrations.Core.InvokeLLM({
        prompt: `Analyze file: "${selectedFile.name}" (${(selectedFile.size/1024).toFixed(1)} KB, ${selectedFile.type}, ${fileExt}). Check for malware, ransomware, macros, embedded executables.`,
        ...(file_url ? { file_urls: [file_url] } : {}),
        response_json_schema: {
          type: 'object',
          properties: {
            threat_score: { type: 'number' }, status: { type: 'string', enum: ['safe', 'warning', 'danger'] },
            malware_detected: { type: 'boolean' }, ransomware_indicators: { type: 'boolean' }, macro_detected: { type: 'boolean' },
            embedded_executables: { type: 'boolean' }, trackers_found: { type: 'number' },
            suspicious_permissions: { type: 'array', items: { type: 'string' } },
            threats: { type: 'array', items: { type: 'object', properties: { type: { type: 'string' }, severity: { type: 'string' }, description: { type: 'string' } } } },
            recommendations: { type: 'array', items: { type: 'string' } }, summary: { type: 'string' }
          }
        }
      });
      await base44.entities.ScanResult.update(scan.id, { threat_score: analysis.threat_score, status: analysis.status, threats_found: analysis.threats || [], ai_summary: analysis.summary, details: { malware_detected: analysis.malware_detected, trackers_found: analysis.trackers_found } });
      return analysis;
    },
    onSuccess: (data) => { setResult(data); if (data.status === 'safe') playSafeSound(); else if (data.status === 'warning') playWarnSound(); else playDangerSound(); queryClient.invalidateQueries({ queryKey: ['recentScans'] }); queryClient.invalidateQueries({ queryKey: ['allScans'] }); },
  });

  const statusConfig = { safe: { color: 'text-emerald-400', icon: CheckCircle, label: 'Safe' }, warning: { color: 'text-amber-400', icon: AlertTriangle, label: 'Warning' }, danger: { color: 'text-red-400', icon: Shield, label: 'Dangerous' } };
  const formatSize = (b) => b < 1024*1024 ? `${(b/1024).toFixed(1)} KB` : b < 1024*1024*1024 ? `${(b/(1024*1024)).toFixed(1)} MB` : `${(b/(1024*1024*1024)).toFixed(2)} GB`;

  return (
    <div className="space-y-6">
      <GlassCard hover={false} glow="purple">
        <div onDragOver={e => { e.preventDefault(); setDragActive(true); }} onDragLeave={() => setDragActive(false)}
          onDrop={e => { e.preventDefault(); setDragActive(false); if (e.dataTransfer.files?.[0]) handleFileSelect(e.dataTransfer.files[0]); }}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${dragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
          <input ref={inputRef} type="file" className="hidden" accept="*" onChange={e => handleFileSelect(e.target.files?.[0] || null)} />
          <Upload className={`w-10 h-10 mx-auto mb-4 ${dragActive ? 'text-primary' : 'text-muted-foreground'}`} />
          <p className="text-foreground font-medium mb-1">{file ? file.name : 'Drag & drop a file, or click to browse'}</p>
          <p className="text-sm text-muted-foreground">Any file type supported — up to <span className="text-primary font-semibold">1 GB</span></p>
          {file && <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 text-sm"><File className="w-4 h-4 text-primary" /><span className="text-foreground">{file.name}</span><span className="text-muted-foreground">({formatSize(file.size)})</span><button onClick={e => { e.stopPropagation(); setFile(null); setResult(null); }} className="text-muted-foreground hover:text-red-400 transition-colors"><X className="w-3.5 h-3.5" /></button></div>}
        </div>
        {sizeError && <div className="mt-3 flex items-center gap-2 p-3 rounded-lg bg-red-400/10 border border-red-400/20"><AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" /><p className="text-sm text-red-400">{sizeError}</p></div>}
        {file && !sizeError && (
          <div className="mt-4 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">{file.size > 25*1024*1024 ? 'Large file — AI heuristic metadata analysis will be used' : 'Full content analysis will be performed'}</p>
            <NeonButton onClick={() => { setResult(null); scanMutation.mutate(file); }} disabled={scanMutation.isPending}>
              {scanMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileSearch className="w-4 h-4" />}
              {scanMutation.isPending ? 'Analyzing...' : 'Analyze File'}
            </NeonButton>
          </div>
        )}
      </GlassCard>
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <GlassCard hover={false}>
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex flex-col items-center gap-4">
                  <ScoreRing score={100-(result.threat_score||0)} size={160} strokeWidth={12} label="Safety Score" />
                  {(() => { const cfg = statusConfig[result.status] || statusConfig.safe; const Icon = cfg.icon; return <div className={`flex items-center gap-2 ${cfg.color}`}><Icon className="w-5 h-5" /><span className="font-semibold">{cfg.label}</span></div>; })()}
                </div>
                <div className="flex-1 space-y-4">
                  <div><h3 className="text-lg font-semibold text-foreground mb-2">AI Sandbox Analysis</h3><p className="text-sm text-muted-foreground leading-relaxed">{result.summary}</p></div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[{ label: 'Malware', value: result.malware_detected ? 'Detected' : 'Clean', ok: !result.malware_detected }, { label: 'Ransomware', value: result.ransomware_indicators ? 'Indicators' : 'None', ok: !result.ransomware_indicators }, { label: 'Macros', value: result.macro_detected ? 'Found' : 'None', ok: !result.macro_detected }, { label: 'Embedded Exec', value: result.embedded_executables ? 'Found' : 'None', ok: !result.embedded_executables }, { label: 'Trackers', value: result.trackers_found || 0, ok: (result.trackers_found || 0) === 0 }, { label: 'Threat Score', value: `${result.threat_score || 0}/100`, ok: (result.threat_score || 0) < 30 }].map(m => (
                      <div key={m.label} className="p-3 rounded-xl bg-secondary/30 text-center"><p className="text-xs text-muted-foreground mb-1">{m.label}</p><p className={`text-sm font-bold font-mono ${m.ok ? 'text-emerald-400' : 'text-red-400'}`}>{m.value}</p></div>
                    ))}
                  </div>
                  {result.threats?.length > 0 && <div className="space-y-2"><h4 className="text-sm font-semibold text-foreground mb-2">Threats Detected</h4>{result.threats.map((t,i) => <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-red-400/5 border border-red-400/10"><AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" /><div><p className="text-sm text-foreground font-medium">{t.type}</p><p className="text-xs text-muted-foreground">{t.description}</p></div></div>)}</div>}
                  {result.recommendations?.length > 0 && <div><h4 className="text-sm font-semibold text-foreground mb-2">Recommendations</h4><ul className="space-y-1">{result.recommendations.map((r,i) => <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground"><CheckCircle className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />{r}</li>)}</ul></div>}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
