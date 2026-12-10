# Damusi — company website (V3)

Static, bilingual (English / Spanish) single-page website for **Damusi**, a company that builds applied AI systems, presenting **Vox-e**, its current project: a voice ordering agent that pairs an ESP32-S3 at the edge with small, specialised models on a nearby "brain" (Raspberry Pi or small server), and hands the call to a person when it is not sure.

- Target URL: **https://damusi.dialonso.codes/** (Spanish: `/es/`)
- Status: **ready to deploy, not deployed.** No domain bought, no account created, nothing paid, nothing published.
- Backup of the previous version: `C:\Users\Lenovo\_RESPALDO_DAMUSI_V2_\` (byte-identical copy, verified with SHA-256). Note: only the V1 files existed in the folder when V3 started; the "V2" features (contact, About, ES/EN, SEO, images, security) were built as part of V3.

---

## 1. What is new in V3

| Area | Change |
|---|---|
| Palette | Black `#050505` / `#0A0A0C`, white `#FFFFFF` / `#E2E8F0`, purple `#7C3AED` / `#8B5CF6` / `#7000FF`, blue `#4D7CFE` / `#2563EB`. Dark only. One accent per section (sections alternate purple / blue via `data-accent`). V1 vermilion removed; no green, no pink. |
| Structure | Rebuilt on the **Aster Landing Page Template** structure (MIT): floating nav shell, scroll progress bar, hero with copy above a 3-layer parallax scene, proof row, 3×2 feature grid, comparison table, FAQ with `<details>`, closing contact. |
| Languages | Full Spanish version at `es/index.html`, hand-written (not machine-translated); ES/EN switch in the nav; the Vox-e demo works in both languages with its own Spanish menu, grammar and phrases. |
| About | New section: Damusi is the project of Diego Alonso Martínez Calvillo, Computer Systems Engineering student at CUCosta, University of Guadalajara. |
| Contact | Real address `mailto:hello@dialonso.codes`. The form is still visual only and says "Demo — no data is sent". |
| FAQ | Seven honest answers (Claude does not run on the ESP32, no internet needed by design, the demo sends nothing, fictional restaurant, handoff, recordings, no real calls yet). |
| Images | 4 free Unsplash photos, self-hosted WebP, all < 120 KB; 1 own Open Graph image. |
| Motion | Hero parallax, aurora, circuit beams, gradient headline, marquee, spotlight cards, animated beams between architecture tiers, custom target cursor. All desktop-only where relevant and off with `prefers-reduced-motion`. |
| SEO | Canonical + `hreflang`, Open Graph + Twitter Card (`og:url` `https://damusi.dialonso.codes/`, `assets/og-image.png` 1200×630), `robots.txt`, `sitemap.xml`, `404.html`. |
| Security | Cloudflare Pages `_headers` (CSP, HSTS, X-Frame-Options, etc.), CSP also in `<meta>`, `/.well-known/security.txt`, `*.pages.dev` set to `noindex`. |

## 2. Open it locally

No build step and no dependencies.

- **Recommended:** serve the folder so links and paths behave like production:
  ```bash
  cd C:/Users/Lenovo/damusi
  python -m http.server 8080
  # open http://localhost:8080  (Spanish: http://localhost:8080/es/)
  ```
- **Quick:** double-click `index.html`. Everything works from `file://` too (the language switch links to `es/index.html` / `../index.html` for that reason).

Note on motion: the test browser on this laptop reports `prefers-reduced-motion: reduce` (Windows *Settings → Accessibility → Visual effects → Animation effects* is off). With that setting the page correctly shows **no** animations and **no** custom cursor. To see them, turn Animation effects on.

## 3. Files

| Path | What it is |
|---|---|
| `index.html` | English page. Sections: Hero, Problem, How Vox-e works, Architecture, Demo, Roadmap, Security, FAQ, About, Contact, Sources. |
| `es/index.html` | Spanish page, same structure and IDs. |
| `styles.css` | All styles: tokens, layout, motion, responsive, reduced-motion and print rules. |
| `script.js` | Local JavaScript only: nav, progress bar, parallax, reveals, pipeline, FAQ, spotlight, cursor, bilingual demo, visual contact form. **No network requests.** |
| `_headers` | Cloudflare Pages HTTP headers (security + caching). Not served as a file. |
| `404.html` | Not-found page (Cloudflare Pages serves it automatically). |
| `robots.txt`, `sitemap.xml` | Crawling and the two language URLs. |
| `.well-known/security.txt` | Security contact (RFC 9116), expires 2027-05-01, before the domain's 10 May 2027 expiry. |
| `assets/favicon.svg` | Own icon, purple on black. |
| `assets/og-image.png` | Own social card, 1200×630, 145 KB. |
| `assets/img/*.webp` | 4 photos (see §5). |
| `assets/fonts/*.woff2` | Geist and Geist Mono, self-hosted. |
| `assets/licenses/` | `aster-MIT.txt` (template licence), `geist-OFL.txt` (font licence). |

Total folder size: about 740 KB (fonts 141 KB, photos 267 KB, OG image 145 KB).

## 4. Template, libraries and licences

### Used

| What | How it is used | Licence |
|---|---|---|
| [Aster Landing Page Template](https://github.com/ali-abassi/aster-landing-page-template) by Ali Abassi | Page **structure** (nav shell, progress bar, hero over a 3-layer parallax scene, 3×2 feature grid, comparison table, `<details>` FAQ). Small JS patterns adapted: scroll progress + `--hero-progress` parallax, one-open-at-a-time FAQ. Aster's artwork, copy and colours were **not** used. No unive.ai text, art, logos or code. | MIT — notice kept in `assets/licenses/aster-MIT.txt` and credited in the footer and in `styles.css` / `script.js` headers. |
| [Geist / Geist Mono](https://vercel.com/font) (npm package `geist`) | Self-hosted variable fonts. | SIL Open Font License 1.1 — `assets/licenses/geist-OFL.txt`. |
| [Unsplash](https://unsplash.com/license) photos | 4 photos, downloaded, resized and self-hosted. | Unsplash License (see §5). |

### Animation libraries: ideas only, no code copied

All animations are **original vanilla CSS/JS written for Damusi**. The libraries below were used only as visual references, so none of their code (and none of their licence conditions) is in this project.

| Effect on the page | Inspired by | That library's licence | Why no code was copied |
|---|---|---|---|
| Target cursor (corners snap around buttons/links) | React Bits — Target Cursor | MIT + Commons Clause | React components (would need React + a build step); Commons Clause is not a plain MIT/Apache licence. |
| Smooth trailing ring and purple glow | Magic UI — Smooth Cursor; Cursify-style trail (idea only) | Magic UI: MIT | React/Framer Motion based; a 60-line vanilla version is lighter. |
| Logo/component marquee | Magic UI — Marquee | MIT | Same reason. |
| Beams between architecture tiers, hero circuit beams | Magic UI — Animated Beam | MIT | Same reason. |
| Spotlight that follows the pointer inside cards | Aceternity UI (free components) — Spotlight | Aceternity's own licence (custom terms, not MIT) | Not an open-source licence, so not used as code. |
| Aurora background, gradient headline | React Bits — Aurora / Gradient Text | MIT + Commons Clause | Pure CSS gradients + blur instead. |
| Colour/spacing posture | V4SKILL Popular Web Designs (Linear, Vercel, Mistral AI, Superhuman entries) | MIT | Only general principles (dark, one accent, precise type). No brand assets or text. |

### Deliberately NOT used

| Item | Reason |
|---|---|
| Blobity | GPLv3; commercial use requires a paid licence. Not used, not even as code reference. |
| Cursify | No clear licence found → idea only (purple trail), no code. |
| Aceternity UI Pro / All-Access | Paid. |
| React Bits Pro | Paid. |
| GetLayers, MotionSites (incl. Pro) | Prompt libraries, mostly paid. Not used. |
| OpenLanding FORUM | Not needed: Aster fit the brief (no build, MIT). |
| Three.js, GSAP + ScrollTrigger | Not needed. IntersectionObserver and CSS cover the reveals and parallax without adding a large dependency. |
| Any CDN, Google Fonts, analytics, cookies, trackers | Not allowed by the brief; everything is self-hosted. |

## 5. Images

All photos are from Unsplash under the [Unsplash License](https://unsplash.com/license): free for commercial and non-commercial use, no permission needed, attribution appreciated but not required; not allowed: selling them without significant modification, or compiling them to replicate a similar or competing service. Every file was downloaded once and is served locally (no hotlinking). On the page they get a black-and-white + purple/blue tint in CSS to match the palette. No photos show people.

| File | Used in | Size | Photo | Photographer |
|---|---|---|---|---|
| `assets/img/hero-esp32.webp` | Hero device card | 1400×933, 37 KB | [ESP-32 microcontroller board on grid](https://unsplash.com/photos/esp-32-microcontroller-board-on-grid-ely59DfJwN8) | Thorium (@232_038t) — as shown in Unsplash listings; Unsplash blocked automated access to the photo page, so please confirm the name before publishing credits. |
| `assets/img/architecture-raspberry-pi.webp` | Architecture | 1200×800, 40 KB | [A close up of a Raspberry Pi board](https://unsplash.com/photos/a-close-up-of-a-raspberry-board-on-a-table-jvHymbpto1E) (shows a Raspberry Pi 4, captioned generically as "Raspberry Pi-class") | Jainath Ponnala (@jainath) |
| `assets/img/demo-order-counter.webp` | Demo (cropped) | 1200×900, 79 KB | [Empty wooden bar stools lined up at a counter](https://unsplash.com/photos/empty-wooden-bar-stools-lined-up-at-a-counter-HPTEAmM09vM) — captioned "Stock photo · not the example restaurant" | Vlad Ionita (@thewonderingvlad) |
| `assets/img/about-breadboard.webp` | About | 1200×800, 111 KB | [Breadboard with electronic components and wires](https://unsplash.com/photos/breadboard-with-electronic-components-and-wires-Y8V5XuDlbH4) (photo description credits quickboards.org) | Moe Salih (@moesalih) |
| `assets/og-image.png` | Social card | 1200×630, 145 KB | Own design (HTML rendered to PNG): Damusi mark, "Vox-e", palette colours. | — |
| `assets/favicon.svg` | Icon | 301 B | Own SVG. | — |

Every image has `width`/`height`, lazy loading below the fold, and alt text in English (EN page) and Spanish (ES page).

## 6. Security V3

### Headers (in `_headers`, applied by Cloudflare Pages to every path)

```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; manifest-src 'self'; frame-ancestors 'none'; upgrade-insecure-requests
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
X-XSS-Protection: 0
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
```

- The same CSP (minus `frame-ancestors`, which browsers ignore in `<meta>`) is also in a `<meta http-equiv>` tag in both HTML files, so the page is protected even when opened locally. `404.html` uses an even stricter CSP (`script-src 'none'`).
- `connect-src 'none'` means scripts on the page cannot make any network request, so the demo and form physically cannot send data.
- **Why `X-XSS-Protection: 0`:** the old XSS auditor in browsers was removed and could itself be abused to leak data; current guidance (MDN, OWASP) is to disable it and rely on CSP, which this site does.
- `X-Frame-Options: DENY` duplicates `frame-ancestors 'none'` for older browsers.
- `https://:project.pages.dev/*` gets `X-Robots-Tag: noindex`, so only the custom domain is indexed.

### Where HTTPS is enforced

1. **Host level (Cloudflare Pages):** Pages serves sites over HTTPS with an automatically issued certificate and redirects plain HTTP to HTTPS for `*.pages.dev` and custom domains. This comes from Cloudflare community confirmations rather than an explicit docs page, so **check it after deploying** (see the checklist in §8).
2. **Browser level (HSTS):** after the first visit, browsers refuse to use plain HTTP for `damusi.dialonso.codes` for a year.
3. **Page level:** `upgrade-insecure-requests` in the CSP; every link on the page is `https://` or relative. The only `http://` strings in the folder are XML namespace identifiers in `sitemap.xml` (required by the sitemap standard, never fetched) and the verbatim licence texts.

About `preload`: the directive is included as requested, but HSTS preload lists are submitted per **registrable domain** (`dialonso.codes`), not per subdomain. **Do not submit `dialonso.codes` to hstspreload.org** unless every current and future subdomain is HTTPS-only; it is hard to undo.

### In the code

- No API keys, tokens, passwords or secrets anywhere, including comments; no `.env` file.
- No `fetch`, XHR, WebSocket or beacon calls; no external scripts, fonts, CDNs, analytics, cookies or trackers.
- User input in the demo is rendered with `textContent` only. `innerHTML` is not used anywhere.
- The contact form calls `preventDefault()`, resets itself and shows a "no data was sent" toast; CSP also blocks form submission (`form-action 'none'`).

### Recommended host: Cloudflare Pages

Only Cloudflare Pages config files are included (`_headers`). Alternatives, **not set up**:
- **Netlify:** reads the same `_headers` syntax; HTTPS + HSTS available on the free plan.
- **GitHub Pages:** cannot set custom HTTP headers, so CSP would only come from the `<meta>` tag, and there is no HSTS/`X-Frame-Options` control; tick "Enforce HTTPS" in repo settings.

## 7. DNS for `damusi.dialonso.codes` at name.com

Current state (read-only DNS lookups on 2 Dec 2026):
- `dialonso.codes` uses name.com nameservers (`ns1djs`, `ns2cvx`, `ns3gmv`, `ns4lpv`.name.com).
- There is a **wildcard record** (`*.dialonso.codes`) pointing to `91.195.240.94` (looks like a parking page), so `damusi.dialonso.codes` currently resolves there. A specific record for `damusi` overrides the wildcard.
- **No CAA records**, so nothing blocks Cloudflare from issuing the certificate.
- **No MX records**: `hello@dialonso.codes` cannot receive mail yet (see §8).

Record to add **after** the Cloudflare Pages project exists and the custom domain has been added in Pages (Workers & Pages → project → Custom domains → Set up a domain → `damusi.dialonso.codes`):

| Type | Host | Answer / value | TTL |
|---|---|---|---|
| `CNAME` | `damusi` | `<project-name>.pages.dev` (e.g. `damusi.pages.dev` if that name is free when the project is created) | 300 |

Cloudflare's docs confirm that a subdomain on an external DNS provider only needs this CNAME; moving nameservers to Cloudflare is not required (that is only for apex domains). Do not change the apex or the wildcard.

## 8. What is left before publishing

1. **Alonso's final approval** to publish.
2. **Email:** make `hello@dialonso.codes` work before it goes live (for example, name.com email forwarding to a personal inbox, if available on the account — check the price is $0), or tell me another address to show.
3. **Cloudflare account** (free plan). Create it yourself; if sign-up asks for a card, stop and tell me. Then create a Pages project with **Direct Upload** of the `damusi` folder (no Git or build needed).
4. **DNS:** add the CNAME from §7, wait for Pages to show the domain as Active.
5. **Post-deploy checks:**
   - `curl -I http://damusi.dialonso.codes` → `301`/`308` to `https://`.
   - `curl -I https://damusi.dialonso.codes` → the headers from §6 are present.
   - Free scanners: Mozilla HTTP Observatory, securityheaders.com.
   - `https://damusi.dialonso.codes/es/`, `/404-test`, `/.well-known/security.txt`, and the Open Graph preview (e.g. paste the link in a private chat).
6. Confirm the hero photographer credit (§5).

## 9. The demo

A simulated phone call to a **fictional** restaurant ("Example Restaurant" / "Restaurante de Ejemplo"), in English or Spanish:

- **Closed menu** (generic sample, not a real business): chicken taco, bean and cheese quesadilla, veggie rice bowl, side of beans, horchata, lemonade, bottled water.
- **No prices**, ever; price questions get "staff confirm the total".
- **Human handoff** after two misunderstandings in a row, on request, or for orders over 20 of one item.
- **Off-menu items** (sushi, pizza, "al pastor", …) get a polite refusal and the menu.
- The side panel shows the detected intent and action for each turn; it is a rule-based stand-in for the real intent model, running only in the browser.

Tested flows (Chrome, local HTTP), EN and ES: greeting, multi-item order with quantities, price question, off-menu item, "do you have X?" + bare quantity, removing an item, read-back + confirmation, handoff after two misses, handoff on request, large-order handoff.

## 10. Verification done for V3

- Desktop 1366×768, tablet 820 px, mobile 390 px; EN and ES. No horizontal overflow; no console errors; **no CSP violations**; all resources load from the same origin.
- No-JS: all 62 reveal blocks are fully visible with JavaScript disabled; only the demo needs JS (a `<noscript>` note says so).
- Keyboard: skip link, nav, language switch, FAQ (`<details>`), demo and form are reachable; focus rings use the section accent.
- Custom cursor: only with a fine pointer and motion allowed; disabled on touch emulation; native cursor never hidden.
- Contrast (WCAG): body text 16.5–20:1, muted text 7.7:1, purple accent text 4.8:1, blue accent text 5.5:1, white on purple buttons 5.7:1, white on blue buttons 5.2:1.

## 11. Research summary (unchanged from V1, with sources)

A full LLM does **not** fit on an ESP32. The ESP32 has 520 KB of on-chip SRAM [1]; the ESP32-S3 has 512 KB [2].

**Fits on the ESP32 / ESP32-S3:** wake word (WakeNet, up to 5 wake words [4]; microWakeWord for TFLite Micro [7], packaged in ESPHome [8]); tiny keyword spotting (micro_speech, under 20 kB, 2 words [6]); fixed voice commands on the S3 with MultiNet (docs: up to 200 commands, latency within 500 ms [5]; repository README: 300 [3] — **unresolved, verify on hardware**); echo cancellation and VAD [3]; Wi-Fi audio streaming to a remote brain, as in XiaoZhi ESP32 [9]; GSM via a SIM800 module (LilyGO T-Call [10], SIMCom PCM note [11]) — 2G coverage must be checked first.

**Does not fit (Raspberry Pi / server):** speech to text (whisper.cpp tiny ~273 MB, base ~388 MB [12]; Vosk small ~50 MB on disk, ~300 MB RAM, Spanish model available [13]); text to speech (Piper [14]); intent understanding (Snips [16]; DistilBERT: 40% smaller, 60% faster, 97% of BERT's language understanding [15]). Raspberry Pi 5: 1–16 GB RAM [17].

**Cloud, optional:** Claude runs in Anthropic's cloud via an HTTPS API [18] — never on the ESP32. Telephony via SIP/Asterisk [20] or WebSocket media streams (e.g. Twilio [19]); provider prices were not researched.

**Device security (planned):** ESP32-S3 Secure Boot and Flash Encryption [21]. Page security: CSP [22].

## 12. What is missing for the prototype (Phase 1)

Hardware (nothing purchased): ESP32-S3 board with PSRAM, I²S microphone, I²S amplifier + speaker, Raspberry Pi 5 (4 GB or more as a starting point, to be confirmed by measurement); optionally LilyGO T-Call + SIM only after confirming 2G coverage.

Software: ESP-IDF firmware (ESP-SR AFE + WakeNet, capture, Opus, WebSocket over TLS, playback); brain service on the Pi (Vosk or whisper.cpp → intent classifier → order state machine → Piper); intent model trained on real English and Spanish example sentences; kitchen ticket screen; real latency/accuracy measurements to replace every "to be verified".

Decisions for Alonso: pilot restaurant, its real menu and prices (only once the owner confirms; the site's example stays generic), and the phone path (SIP on the brain first, or GSM on the device).

## Sources

[1] ESP-IDF Programming Guide — Memory Types (ESP32): https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-guides/memory-types.html
[2] ESP32-S3 Series Datasheet (Espressif): https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf
[3] ESP-SR (GitHub): https://github.com/espressif/esp-sr
[4] ESP-SR — WakeNet: https://docs.espressif.com/projects/esp-sr/en/latest/esp32s3/wake_word_engine/README.html
[5] ESP-SR — MultiNet: https://docs.espressif.com/projects/esp-sr/en/latest/esp32s3/speech_command_recognition/README.html
[6] TensorFlow Lite Micro — micro_speech: https://github.com/tensorflow/tflite-micro/tree/main/tensorflow/lite/micro/examples/micro_speech
[7] microWakeWord: https://github.com/kahrendt/microWakeWord
[8] ESPHome — Micro Wake Word: https://esphome.io/components/micro_wake_word.html
[9] XiaoZhi ESP32: https://github.com/78/xiaozhi-esp32
[10] LilyGO T-Call SIM800: https://github.com/Xinyuan-LilyGO/LilyGo-T-Call-SIM800
[11] SIMCom SIM800: https://www.simcom.com/product/SIM800.html
[12] whisper.cpp: https://github.com/ggml-org/whisper.cpp
[13] Vosk models: https://alphacephei.com/vosk/models
[14] Piper: https://github.com/OHF-Voice/piper1-gpl
[15] DistilBERT, arXiv:1910.01108: https://arxiv.org/abs/1910.01108
[16] Snips Voice Platform, arXiv:1805.10190: https://arxiv.org/abs/1805.10190
[17] Raspberry Pi 5: https://www.raspberrypi.com/products/raspberry-pi-5/
[18] Anthropic — Claude API overview: https://docs.anthropic.com/en/api/overview
[19] Twilio — Media Streams: https://www.twilio.com/docs/voice/media-streams
[20] Asterisk documentation: https://docs.asterisk.org/
[21] ESP-IDF — Security overview (ESP32-S3): https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/security/security.html
[22] MDN — Content Security Policy: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP

Deployment references: Cloudflare Pages custom domains — https://developers.cloudflare.com/pages/configuration/custom-domains/ ; Cloudflare Pages headers — https://developers.cloudflare.com/pages/configuration/headers/ ; Unsplash License — https://unsplash.com/license ; Aster template — https://github.com/ali-abassi/aster-landing-page-template

All sources retrieved December 2026.
