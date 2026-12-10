# Damusi / Vox-e

**Damusi** is the portfolio site of Diego Alonso Martínez Calvillo. **Vox-e** is the featured project: a voice-first order-taking system for restaurants, running on ESP32-S3 with a Raspberry Pi 5 backend.

---

## Problem

Restaurant staff waste time taking orders manually. Phone and in-person orders are error-prone, especially during rush hours. Existing solutions require internet, cloud APIs, or expensive hardware.

Vox-e runs **fully offline** on an ESP32-S3 (wake word, keyword spotting, audio I/O) and a Raspberry Pi 5 (speech-to-text, text-to-speech, intent handling). No cloud, no subscription, no external dependencies.

---

## What is Damusi / Vox-e

| Project | Description |
|---------|-------------|
| **Damusi** | Personal portfolio site (React + Vite + Tailwind v4). Dark terminal aesthetic. Hosts Vox-e as the featured project, plus project cards for other work. |
| **Vox-e** | Offline voice order-taking prototype. ESP32-S3 handles wake word + audio; Raspberry Pi 5 runs Vosk/whisper.cpp → closed-menu intent → Piper TTS → kitchen ticket. Demo included in the site. |

**Stack**
- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS 4
- **Animations:** React Bits (Blur Text, Gradient Text, ShapeGrid, Decay Card, Star Border), Magic UI Animated Beam — all MIT / MIT+Commons Clause, self-hosted
- **Fonts:** Geist Mono (SIL OFL 1.1), self-hosted
- **Build:** `npm run build` → type-check + client build + SSR pre-render (6 pages: EN/ES home, Vox-e, simulator)
- **Deploy target:** Cloudflare Pages (free plan), static output in `dist/`

---

## Architecture

```
User voice → ESP32-S3 (WakeNet + AFE + Opus) → WebSocket/TLS → Raspberry Pi 5
                                                              ↓
                                              Vosk / whisper.cpp (STT)
                                                              ↓
                                              Closed-menu intent classifier
                                                              ↓
                                              Order state machine
                                                              ↓
                                              Piper (TTS) → Speaker
                                                              ↓
                                              Kitchen ticket (thermal printer) → Human handoff
```

- **ESP32-S3:** Wake word, VAD, AEC, keyword spotting, Opus audio streaming. 512 KB SRAM — no LLM fits here.
- **Raspberry Pi 5:** STT (Vosk/whisper.cpp), intent, TTS (Piper), order logic, thermal printer.
- **Demo on the site:** Simulates the full flow in-browser (TypeScript engine in `src/demo/engine.ts`). No backend required.

---

## Getting Started

### Prerequisites

- Node.js ≥ 22.12 (tested with 22.23.2)
- npm ≥ 10 (tested with 10.9.8)

### Install & Run

```bash
# Clone
git clone https://github.com/OMNIWON/damusi.git
cd damusi

# Install exact versions from package-lock.json
npm ci

# Dev server with hot reload (http://localhost:5173)
npm run dev

# Production build → dist/
npm run build

# Preview production build (http://localhost:4173)
npm run preview

# Security audit
npm audit
```

### Build Output

| Command | Output |
|---------|--------|
| `npm run build` | Type-checked, bundled, pre-rendered static HTML in `dist/` (6 pages: `/`, `/es/`, `/vox-e/`, `/es/vox-e/`, `/simulador/`, `/es/simulador/`) |
| `npm run preview` | Serves `dist/` locally for final verification |

---

## Screenshots

### Home (EN)
![Home desktop](capturas-v6-3/v6-3-escritorio-1440-home.png)
![Home mobile](capturas-v6-3/v6-3-movil-390-home.png)

### Vox-e Project Page
![Vox-e desktop](capturas-v6-3/v6-3-escritorio-1440-simulador-entrando.png)
![Vox-e mobile](capturas-v6-3/v6-3-movil-390-simulador-entrando.png)

### Drone Simulator Page
![Simulator desktop](capturas-v6-3/v6-3-escritorio-1440-simulador-mesas.png)
![Simulator mobile](capturas-v6-3/v6-3-movil-390-simulador.png)

*All screenshots taken at 1440px (desktop) and 390px (mobile) with `prefers-reduced-motion` for full visibility.*

---

## Licenses

| Component | License | File |
|-----------|---------|------|
| React, React DOM, Vite, Tailwind CSS, TypeScript, Lenis, Motion, clsx, tailwind-merge | MIT / Apache-2.0 / BSD-3-Clause / ISC / 0BSD | `package-lock.json` |
| Geist Mono font | SIL OFL 1.1 | `public/assets/licenses/geist-OFL.txt` |
| React Bits components (Blur Text, Gradient Text, ShapeGrid, Decay Card, Star Border) | MIT + Commons Clause (free for use in a site; do not resell the components) | `public/assets/licenses/react-bits-MIT-Commons-Clause.txt` |
| Magic UI Animated Beam | MIT | `public/assets/licenses/magicui-MIT.txt` |
| Unsplash photos (Vox-e page only) | Unsplash License | `public/assets/licenses/` |

**No GPL, no unknown licenses, no external scripts, no trackers, no cookies.**

---

## Security

- Strict CSP: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; form-action 'none'; frame-ancestors 'none'`
- No `'unsafe-inline'`, no `'unsafe-eval'`
- Headers: HSTS, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, Permissions-Policy
- `npm audit`: 0 vulnerabilities
- Zero network calls from the client

---

## Project Structure

```
damusi/
├── index.html, es/index.html              # Home templates
├── vox-e/index.html, es/vox-e/index.html  # Vox-e templates
├── simulador/index.html, es/simulador/    # Drone simulator page
├── src/
│   ├── main.tsx              # Browser entry
│   ├── entry-server.tsx      # SSR entry for pre-render
│   ├── App.tsx               # Shell: nav, footer, cursor, effects
│   ├── pages/                # HomePage, VoxePage, SimPage
│   ├── content/              # EN/ES copy, sources, types
│   ├── demo/engine.ts        # Vox-e demo logic (offline)
│   ├── components/           # UI components + React Bits / Magic UI
│   └── styles/               # Tailwind + site.css + v6.css
├── public/                   # Static assets, _headers, CSP, robots.txt, sitemap.xml
├── scripts/prerender.mjs     # Pre-renders 6 pages, validates CSP
├── capturas-v6*/             # Screenshots (before/after/reviews)
└── v3-static/                # Legacy V3 (plain HTML)
```

---

## What's Not Included

- No `.env`, API keys, tokens, passwords, or client data
- No `node_modules`, `dist/`, `dist-ssr/`, build artifacts
- No real CLABE, no real restaurant data (demo uses fictional menu)
- No hardware — this is the web portfolio and in-browser demo only

---

## Author

Diego Alonso Martínez Calvillo  
Computer Systems Engineering, CUCosta, University of Guadalajara  
Portfolio: `https://damusi.dialonso.codes` (to be deployed)  
Contact: `hello@dialonso.codes`
