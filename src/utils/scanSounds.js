function getAudioContext() {
  try { return new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
}

export function playSafeSound() {
  const ctx = getAudioContext(); if (!ctx) return;
  const times = [0, 0.18, 0.36]; const freqs = [523.25, 659.25, 783.99];
  times.forEach((t, i) => {
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sine'; osc.frequency.setValueAtTime(freqs[i], ctx.currentTime + t);
    gain.gain.setValueAtTime(0, ctx.currentTime + t);
    gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.4);
    osc.start(ctx.currentTime + t); osc.stop(ctx.currentTime + t + 0.45);
  });
}

export function playDangerSound() {
  const ctx = getAudioContext(); if (!ctx) return;
  const osc1 = ctx.createOscillator(); const osc2 = ctx.createOscillator(); const gain = ctx.createGain();
  osc1.connect(gain); osc2.connect(gain); gain.connect(ctx.destination);
  osc1.type = 'sawtooth'; osc2.type = 'square';
  osc1.frequency.setValueAtTime(440, ctx.currentTime); osc1.frequency.linearRampToValueAtTime(220, ctx.currentTime + 0.4);
  osc2.frequency.setValueAtTime(445, ctx.currentTime); osc2.frequency.linearRampToValueAtTime(225, ctx.currentTime + 0.4);
  gain.gain.setValueAtTime(0, ctx.currentTime); gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.05);
  gain.gain.setValueAtTime(0.18, ctx.currentTime + 0.3); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
  osc1.start(ctx.currentTime); osc2.start(ctx.currentTime); osc1.stop(ctx.currentTime + 0.6); osc2.stop(ctx.currentTime + 0.6);
}

export function playWarnSound() {
  const ctx = getAudioContext(); if (!ctx) return;
  [0, 0.3].forEach((t) => {
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination); osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, ctx.currentTime + t);
    gain.gain.setValueAtTime(0, ctx.currentTime + t);
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.25);
    osc.start(ctx.currentTime + t); osc.stop(ctx.currentTime + t + 0.3);
  });
}
