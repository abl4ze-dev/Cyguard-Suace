import JSZip from 'jszip';

function generateIconDataURL(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#00d4ff'); grad.addColorStop(1, '#7c3aed');
  const s = size / 36; ctx.save(); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(18, 3); ctx.lineTo(6, 8.5); ctx.lineTo(6, 17);
  ctx.bezierCurveTo(6, 23.6, 11.2, 29.7, 18, 31.5);
  ctx.bezierCurveTo(24.8, 29.7, 30, 23.6, 30, 17); ctx.lineTo(30, 8.5); ctx.closePath();
  ctx.fillStyle = 'rgba(0,212,255,0.18)'; ctx.fill(); ctx.strokeStyle = grad; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(13.5, 18); ctx.lineTo(16.5, 21); ctx.lineTo(22.5, 15);
  ctx.strokeStyle = '#00d4ff'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore(); return canvas.toDataURL('image/png');
}

export async function downloadExtension() {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  const filesToFetch = ['manifest.json','popup.html','popup.js','popup.css','background.js','content.js','blocked.html','rules/block_ads.json','rules/block_trackers.json','rules/block_malware.json','rules/block_adult.json'];
  for (const filePath of filesToFetch) {
    try {
      const res = await fetch(`/extension/${filePath}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      zip.file(filePath, await res.text());
    } catch (e) { console.warn('CYGUARD: Could not fetch', filePath, e); }
  }
  for (const size of [16, 32, 48, 128]) {
    const dataUrl = generateIconDataURL(size);
    zip.file(`icons/icon${size}.png`, dataUrl.split(',')[1], { base64: true });
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'cyguard-shield-extension.zip';
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}
