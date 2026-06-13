import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X, Send, Loader2, User } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const INITIAL_MESSAGE = { role: 'assistant', content: "Hello! I'm Cygbot, your AI cybersecurity assistant. How can I help you stay secure today?" };
const SYSTEM_CONTEXT = `You are Cygbot, an expert AI cybersecurity assistant for CYGUARD. Specialize in: phishing detection, malware analysis, privacy protection, browser security. Be professional, concise, and educational. Do NOT use markdown bold (**text**) formatting. Write in plain text only.`;

export default function CygbotChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 100); }, [open]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const sendMessage = async () => {
    const text = input.trim(); if (!text || loading) return;
    setInput('');
    const updated = [...messages, { role: 'user', content: text }];
    setMessages(updated); setLoading(true);
    const history = updated.map(m => `${m.role === 'user' ? 'User' : 'Cygbot'}: ${m.content}`).join('\n');
    const response = await base44.integrations.Core.InvokeLLM({ prompt: `${SYSTEM_CONTEXT}\n\nConversation:\n${history}\n\nRespond as Cygbot:` });
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setLoading(false);
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

  return (
    <>
      <motion.button onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple shadow-lg shadow-neon-blue/30 flex items-center justify-center transition-all ${open ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} aria-label="Open Cygbot">
        <Shield className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-background animate-pulse" />
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.95 }} transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[370px] max-w-[calc(100vw-2rem)] h-[540px] flex flex-col glass-strong rounded-2xl border border-border/60 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue/30 to-neon-purple/30 border border-primary/30 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Cygbot</p>
                  <p className="text-xs text-emerald-400">Cybersecurity AI</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && <div className="w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5"><Shield className="w-3 h-3 text-primary" /></div>}
                  <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${msg.role === 'user' ? 'bg-primary/20 text-foreground rounded-br-sm' : 'bg-secondary/60 text-foreground rounded-bl-sm'}`}>{msg.content}</div>
                  {msg.role === 'user' && <div className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5"><User className="w-3 h-3 text-muted-foreground" /></div>}
                </div>
              ))}
              {loading && <div className="flex gap-2 justify-start"><div className="w-6 h-6 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0"><Shield className="w-3 h-3 text-primary" /></div><div className="px-3 py-2 rounded-xl bg-secondary/60 rounded-bl-sm"><Loader2 className="w-4 h-4 text-primary animate-spin" /></div></div>}
              <div ref={bottomRef} />
            </div>
            <div className="px-3 py-3 border-t border-border/50">
              <div className="flex items-end gap-2">
                <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
                  placeholder="Ask Cygbot about cyber threats..." rows={1}
                  className="flex-1 resize-none bg-secondary/50 border border-border text-foreground text-sm rounded-xl px-3 py-2.5 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 max-h-24 overflow-y-auto"
                  style={{ minHeight: '40px' }} />
                <button onClick={sendMessage} disabled={!input.trim() || loading}
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center flex-shrink-0 disabled:opacity-40 transition-opacity hover:opacity-90">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
