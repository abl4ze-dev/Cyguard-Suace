# CYGUARD Shield — Open Source

## Quick Start
```bash
npm install
npm run dev
```
Open http://localhost:5173 — no account needed.

> **Requirements:** Node.js 18+

## Overview
- 🛡️ Real-time threat detection browser extension (Chrome/Edge/Firefox/Brave)
- 🔍 AI-powered URL & file scanner  
- 📰 Live cybersecurity news feed
- 🔐 Email & password breach checker
- 🚫 Ad, tracker & malware blocking (400K+ rules)
- 🤖 AI Security Assistant (CygBot)

## Standalone Mode
Runs fully offline. Entity data stored in `localStorage`. AI features return placeholder responses.

To connect a real Base44 backend, replace `src/api/base44Client.js` with:
```js
import { createClient } from '@base44/sdk';
export const base44 = createClient({ appId: 'YOUR_APP_ID' });
```

## Extension Installation
1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** → select the `extension/` folder

## License
MIT License — free for personal and commercial use.
