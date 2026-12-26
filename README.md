# WorkFlow Voice — Interactive Competition Demo

**Interactive UI Preview — Sample Data Only**

Live GitHub Pages Demo: `https://sn1510-st.github.io/workflow-voice-preview/`

A static GitHub Pages showcase of **WorkFlow Voice** using fictional Indian sample data (`Shree Lakshmi Kirana` and `Gokul Fresh Dairy`) plus clean empty-start signup across all seven business types (`Retail & Kirana`, `Dairy & Milk Supply`, `Pharmacy & Medical`, `Hardware & Tools`, `Wholesale Distribution`, `Service Studio`, `Other SMB`).

## What Runs Here (Honest Scope)
- Runs **100% client-side in your browser** using `localStorage` persistence (`js/api.js`) and a structured **local voice command parser** (`js/voice.js`) paired with the browser's `SpeechRecognition` / `speechSynthesis` APIs.
- **No backend server executes on GitHub Pages:** FastAPI, SQLite, Google Gemini, and Voqalize WebRTC/Cortex are **not** run here, and zero API keys, secrets, databases, or real customer data are included.
- Changes persist in your local browser storage (`localStorage`) only and are isolated per demo/registered account and business.

## GitHub Pages Deployment
- Repository: `https://github.com/sn1510-st/workflow-voice-preview`
- Branch / directory: `main` / `/ (root)` (`.nojekyll` enabled)
- Public URL (HTTPS): `https://sn1510-st.github.io/workflow-voice-preview/`
