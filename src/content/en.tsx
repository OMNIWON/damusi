// Contenido en inglés (migrado tal cual de la V3). Las citas <Cite n={x} /> apuntan a "Sources".
import Cite from "@/components/Cite";
import type { Content } from "./types";
import { SOURCES } from "./sources";

const en: Content = {
  lang: "en",
  skip: "Skip to content",
  nav: {
    aria: "Primary",
    brandAria: "Damusi, home",
    brandHref: "/",
    links: [
      { id: "problem", label: "Problem" },
      { id: "how", label: "How it works" },
      { id: "architecture", label: "Architecture" },
      { id: "demo", label: "Demo" },
      { id: "roadmap", label: "Roadmap" },
      { id: "security", label: "Security" },
      { id: "faq", label: "FAQ" },
    ],
    contact: "Contact",
    contactHref: "/#contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langAria: "Language",
    otherLang: { code: "ES", href: "/es/vox-e/", aria: "Ver en español" },
    currentCode: "EN",
  },
  hero: {
    pill: "Prototype stage · research with sources",
    crumb: "~/damusi/projects/vox-e",
    title: "Vox-e",
    stateLabel: "status:",
    state: "in progress",
    cursor: { primary: "demo", secondary: "how", photo: "photo", back: "home" },
    lede: (
      <>
        A voice agent that takes restaurant orders from a closed menu&nbsp;— and hands the call to a person the moment
        it is not sure. An ESP32 at the edge, small specialised models on a nearby brain.
      </>
    ),
    back: "Back to all projects",
    ctaPrimary: "Try the Vox-e demo",
    ctaSecondary: "How it works",
    deviceTag: "ESP32 dev board",
    deviceAlt: "An ESP32 development board on grid paper.",
    pipeline: [
      { name: "Wake word & audio", where: "ESP32-S3" },
      { name: "Stream over Wi‑Fi", where: "ESP32-S3" },
      { name: "Speech to text", where: "Raspberry Pi" },
      { name: "Intent on a closed menu", where: "Raspberry Pi" },
      { name: "Reply through speaker", where: "Pi → ESP32" },
    ],
    transcript: [
      { who: "Caller", text: "Two chicken tacos, please." },
      { who: "Vox-e", text: "Two chicken tacos. Anything else?", voxe: true },
    ],
    marqueeLabel: "Open components we are evaluating",
    components: ["ESP32-S3", "ESP-SR WakeNet", "ESP-SR MultiNet", "TensorFlow Lite Micro", "microWakeWord", "Vosk", "whisper.cpp", "Piper TTS", "Raspberry Pi 5", "Asterisk"],
  },
  problem: {
    eyebrow: "01 · The problem",
    title: "Two problems, stated honestly.",
    blocks: [
      {
        h: "For the restaurant",
        p: [
          "During a rush, the phone rings while every pair of hands is busy. Calls go unanswered, or orders are taken in a hurry and misheard. A small business cannot staff a call centre, and a generic chatbot that improvises answers is a liability, not a help.",
        ],
      },
      {
        h: "For the engineering",
        p: [
          <>
            A full language model does not fit on a microcontroller. The ESP32 has 520&nbsp;KB of on-chip SRAM<Cite n={1} />;
            the ESP32-S3 has 512&nbsp;KB<Cite n={2} />. Even a <em>small</em> speech-to-text model such as whisper.cpp
            &ldquo;tiny&rdquo; needs roughly 273&nbsp;MB of memory<Cite n={12} />&nbsp;— about 500 times more.
          </>,
          <>
            General-purpose models like Claude run in the provider&rsquo;s cloud and are reached through an HTTPS API
            <Cite n={18} />. They do not run inside an ESP32, and Vox-e does not pretend they do.
          </>,
        ],
      },
    ],
    calloutTitle: "So we split the work.",
    callout:
      "The microcontroller does what it is good at: listening for a wake word, capturing clean audio, playing the reply and moving data over Wi‑Fi. Understanding happens on a nearby Raspberry Pi or server, using small specialised models. A cloud LLM is optional — never required to take an order.",
    chart: {
      title: "Memory needed vs. memory available",
      sub: "Logarithmic scale · figures from the cited sources",
      rows: [
        { label: <>TFLM &ldquo;micro_speech&rdquo; model<Cite n={6} /></>, value: "< 20 kB", cls: "m-micro" },
        { label: <>ESP32 on-chip SRAM<Cite n={1} /></>, value: "520 KB", cls: "m-esp", kind: "limit" },
        { label: <>whisper.cpp tiny, runtime<Cite n={12} /></>, value: "~273 MB", cls: "m-tiny" },
        { label: <>Vosk small model, runtime<Cite n={13} /></>, value: "~300 MB", cls: "m-vosk" },
        { label: <>whisper.cpp base, runtime<Cite n={12} /></>, value: "~388 MB", cls: "m-base" },
        { label: <>Raspberry Pi 5, largest RAM option<Cite n={17} /></>, value: "16 GB", cls: "m-pi", kind: "host" },
      ],
      note: "Everything to the right of the white ESP32 line cannot live on the microcontroller. General LLMs are larger still (typically gigabytes; varies by model — an estimate, not measured here).",
    },
  },
  how: {
    eyebrow: "02 · How Vox-e works",
    title: "Six steps. Each one where it belongs.",
    lead: "Every step names the hardware it runs on and the real, open component we plan to evaluate for it.",
    steps: [
      {
        title: "Listen", where: "On device · ESP32-S3", visual: "wave",
        body: <>A wake word or a button press. WakeNet runs on the ESP32 and ESP32-S3 and supports up to five wake words<Cite n={4} />; microWakeWord builds custom ones for TensorFlow Lite Micro<Cite n={7} />, packaged for ESPHome<Cite n={8} />. Echo cancellation and voice detection come from ESP-SR<Cite n={3} />.</>,
      },
      {
        title: "Stream", where: "ESP32-S3 → local network", visual: "wifi",
        body: <>Compressed audio travels over Wi&#8209;Fi to the brain. The open-source XiaoZhi ESP32 project uses the same split: offline wake-up on the chip, Opus audio over WebSocket or MQTT&nbsp;+&nbsp;UDP, heavy models elsewhere<Cite n={9} />.</>,
      },
      {
        title: "Transcribe", where: "Brain · Raspberry Pi 5 or server", visual: "text", sample: ['"two chicken', '  tacos please"'],
        body: <>Vosk&rsquo;s small models are around 50&nbsp;MB and need about 300&nbsp;MB at runtime, including a Spanish model<Cite n={13} />; whisper.cpp &ldquo;tiny&rdquo; and &ldquo;base&rdquo; are alternatives<Cite n={12} />. Accuracy in a noisy kitchen is still to be measured.</>,
      },
      {
        title: "Understand", where: "Brain · small specialised model", visual: "intent",
        body: <>An intent classifier and slot filler map the sentence to the menu. Snips showed private, on-device language understanding is practical<Cite n={16} />; DistilBERT is 40% smaller than BERT and keeps 97% of its language understanding<Cite n={15} />. No general LLM needed.</>,
      },
      {
        title: "Respond", where: "Brain → ESP32 speaker", visual: "speaker",
        body: <>The reply is spoken with Piper, a fast local neural text-to-speech engine<Cite n={14} />, and the confirmed order becomes a kitchen ticket after a read-back.</>,
      },
      {
        title: "Hand off", where: "Always available", visual: "handoff",
        body: "Two misunderstandings in a row, a request for a person, or an unusual order and the call goes to staff with the partial order attached. No guessing.",
      },
    ],
  },
  arch: {
    eyebrow: "03 · Architecture",
    title: "What fits where.",
    lead: "Three tiers. Only the first is a microcontroller. The third is optional and off by default.",
    photoAlt: "A Raspberry Pi single-board computer on a dark table.",
    photoCaption: "The brain: a Raspberry Pi-class computer",
    tiers: [
      { kicker: "Tier 1 · Edge", title: "ESP32-S3 device", items: ["Microphone and speaker (I²S)", "Wake word, echo cancellation, VAD", "Wi‑Fi audio streaming", "Button and status light", "Optional: GSM module for a phone line"] },
      { kicker: "Tier 2 · Brain", title: "Raspberry Pi 5 or small server", kind: "brain", items: ["Speech to text", "Intent classifier and slot filler", "Order state machine and closed menu", "Text to speech", "Kitchen ticket and human handoff"] },
      { kicker: "Tier 3 · Optional cloud", title: "External services", kind: "cloud", items: ["LLM API (e.g. Claude) for free-form fallback text", "Telephony provider or SIP trunk", "Never required to take an order"] },
    ],
    links: ["Wi‑Fi · TLS", "HTTPS · opt-in"],
    table: {
      caption: "Capability by location, with evidence",
      head: ["Capability", "Runs on", "Fits on the ESP32?", "Evidence"],
      rows: [
        { cap: "Wake word detection", where: "ESP32 / ESP32-S3", fit: "yes", fitLabel: "Yes", evidence: <>WakeNet<Cite n={4} />, microWakeWord<Cite n={7} /></> },
        { cap: "Tiny keyword spotting", where: "ESP32 family", fit: "yes", fitLabel: "Yes", evidence: <>micro_speech, &lt;&nbsp;20&nbsp;kB model, 2 words<Cite n={6} /></> },
        { cap: "Fixed voice commands", where: "ESP32-S3", fit: "partial", fitLabel: "With limits", evidence: <>MultiNet: up to 200 commands per the docs<Cite n={5} />, 300 per the repository<Cite n={3} />. To verify on hardware.</> },
        { cap: "Echo cancellation, VAD", where: "ESP32-S3", fit: "yes", fitLabel: "Yes", evidence: <>ESP-SR audio front-end<Cite n={3} /></> },
        { cap: "Audio over Wi‑Fi", where: "ESP32-S3", fit: "yes", fitLabel: "Yes", evidence: <>XiaoZhi ESP32<Cite n={9} /></> },
        { cap: "Phone line (GSM)", where: "ESP32 + SIM800 module", fit: "partial", fitLabel: "Needs a module", evidence: <>LilyGO T-Call<Cite n={10} />, SIMCom PCM note<Cite n={11} /></> },
        { cap: "Open speech to text", where: "Raspberry Pi / server", fit: "no", fitLabel: "No", evidence: <>~273&ndash;388&nbsp;MB<Cite n={12} />, ~300&nbsp;MB<Cite n={13} /></> },
        { cap: "Intent classification", where: "Raspberry Pi / server", fit: "partial", fitLabel: "Tiny versions, unverified", evidence: <>Snips<Cite n={16} />, DistilBERT<Cite n={15} /></> },
        { cap: "Text to speech", where: "Raspberry Pi / server", fit: "no", fitLabel: "No", evidence: <>Piper<Cite n={14} /></> },
        { cap: "General LLM (Claude)", where: "Provider cloud, via API", fit: "no", fitLabel: "No", evidence: <>Claude API<Cite n={18} /></> },
      ],
    },
    paths: [
      { kicker: "Phone path A", title: "The line ends at the device", body: <>An ESP32 board with a SIM800 GSM module, such as the LilyGO T-Call<Cite n={10} />, can place and receive calls; SIMCom documents a PCM audio interface for the module<Cite n={11} />. Caveat: SIM800 is a 2G module, and 2G networks are being retired in several countries. Local coverage must be verified before buying hardware.</> },
      { kicker: "Phone path B · preferred for a first pilot", title: "The line ends at the brain", recommended: true, body: <>Calls arrive over SIP at an open-source PBX such as Asterisk<Cite n={20} />, or through a telephony provider that streams live call audio over WebSockets<Cite n={19} />. The ESP32 becomes the counter device: speaker, button and order alerts. Provider costs have not been evaluated.</> },
    ],
  },
  demo: {
    eyebrow: "04 · Example",
    title: "Vox-e takes an order.",
    lead: <>A simulated call to a <strong>fictional</strong> restaurant. Type as a caller would, or use the suggestions. The logic runs entirely in your browser&nbsp;— nothing is sent anywhere.</>,
    photoAlt: "Empty wooden bar stools along a restaurant counter, with no people.",
    photoCaption: "Stock photo · not the example restaurant",
    name: "Example Restaurant",
    fictional: "fictional",
    restart: "Restart call",
    transcriptAria: "Call transcript",
    noscript: "The interactive demo needs JavaScript.",
    suggestionsAria: "Suggested phrases",
    suggestions: ["Two chicken tacos, please", "Add a horchata", "How much is that?", "Do you have sushi?", "Remove one taco", "That’s all", "Can I talk to a person?"],
    inputLabel: "What the caller says",
    placeholder: "Say something as the caller…",
    send: "Send",
    disclaimer: "Simulated demo · local JavaScript only · no audio, no network requests.",
    sideAria: "Order details",
    menuTitle: "Closed menu",
    menuNote: "Prices are set and confirmed by restaurant staff. This demo never quotes or invents prices.",
    ticketTitle: "Order ticket",
    traceTitle: "How Vox-e decided",
    rules: [
      { h: "Closed menu", p: "Only items on the list can be ordered. Anything else gets a polite “not on our menu” and the list of options." },
      { h: "No invented prices", p: "Vox-e never states a price it was not given. Staff confirm the total before the order is placed." },
      { h: "A human when unsure", p: "Two misunderstandings in a row, or a request for a person, and the call is handed to staff with the partial order attached." },
    ],
  },
  roadmap: {
    eyebrow: "05 · Roadmap",
    title: "From research to a real counter.",
    lead: "No dates are promised. Each phase ends with measured results, not estimates.",
    phases: [
      { state: "Done", status: "done", title: "Phase 0 · Research and concept", body: "Hardware limits, candidate models and architecture documented with sources. Interactive concept demo and this website." },
      { state: "Next", status: "next", title: "Phase 1 · Bench prototype", body: "ESP32-S3 board with microphone and speaker, on-device wake word, audio streamed to a Raspberry Pi running speech to text and text to speech. Measure latency and accuracy." },
      { state: "Planned", title: "Phase 2 · Order engine", body: "Closed-menu intent model, quantity and item slots, read-back confirmation, human handoff and a kitchen ticket screen." },
      { state: "Planned", title: "Phase 3 · Telephony", body: "Connect real phone calls through SIP. Evaluate the on-device GSM path against local network coverage." },
      { state: "Planned", title: "Phase 4 · Pilot", body: "One restaurant, with its owner’s consent, its real menu and prices entered by the owner, and staff always in the loop." },
    ],
  },
  security: {
    eyebrow: "06 · Security",
    title: "Private by default. No shortcuts.",
    siteTitle: "This website",
    site: [
      "Static files only. No cookies, analytics, trackers, CDNs or third-party scripts; fonts and images are self-hosted.",
      <>A strict Content Security Policy<Cite n={22} /> blocks every network request from scripts (<code>connect-src 'none'</code>), so the demo cannot send data even by mistake.</>,
      "HTTPS only, enforced by the host, with HSTS.",
      "The contact form is a visual demo and submits nothing.",
    ],
    headersAria: "HTTP security headers set by the host",
    voxeTitle: "Vox-e, by design",
    planned: "(planned)",
    voxe: [
      "Encrypted transport between device and brain.",
      <>Secure Boot and Flash Encryption on the ESP32-S3<Cite n={21} />.</>,
      "No API keys in firmware: each device gets its own revocable credential.",
      "Audio is processed and discarded. No recordings without clear notice and consent.",
      "Local-first: an order can be taken with no cloud service at all.",
      "A person is always one sentence away.",
    ],
  },
  faq: {
    eyebrow: "07 · FAQ",
    title: "Straight answers.",
    lead: "If something here is still a plan, we say so.",
    items: [
      { q: "Does Claude, or any large language model, run on the ESP32?", a: <>No. The ESP32 has 520&nbsp;KB of SRAM<Cite n={1} />. Large models run in the provider&rsquo;s cloud through an API<Cite n={18} />. In Vox-e, the microcontroller handles audio and the wake word; understanding happens on a Raspberry Pi or server.</> },
      { q: "Does Vox-e need the internet to take an order?", a: "It is designed not to. Speech to text, intent and text to speech are planned to run on a local Raspberry Pi. A cloud LLM is optional and off by default." },
      { q: "Does the demo on this page send my text anywhere?", a: "No. It is local JavaScript, and the page’s Content Security Policy blocks all network requests from scripts. Reload the page and it is gone." },
      { q: "Is the example restaurant real?", a: "No. “Example Restaurant” and its menu are fictional and have no prices. A real pilot will use a real menu and prices entered by the owner, only with their consent." },
      { q: "What happens when Vox-e does not understand?", a: "It asks once. If it still does not understand, or the caller asks for a person, it transfers the call to staff with the partial order attached." },
      { q: "Will calls be recorded?", a: "The plan is no: audio is processed and discarded. Any recording, for example to improve accuracy, would require clear notice and consent first." },
      { q: "Can I try it with a real phone call?", a: "Not yet. Vox-e is in the research and prototype stage. The roadmap above lists what comes next." },
    ],
  },
  sources: {
    title: "Sources",
    note: "Figures on this page come from these documents, retrieved December 2026. Anything not covered here is marked as an estimate or as still to be verified.",
    items: SOURCES.en,
  },
  footer: {
    line1: <><strong>Damusi</strong> · Applied AI. Vox-e is a Damusi project in prototype stage.</>,
    line2: "© 2026 Damusi · No cookies. No tracking.",
    credits: <>Layout structure adapted from the <a href="https://github.com/ali-abassi/aster-landing-page-template" rel="noopener noreferrer">Aster Landing Page Template</a> (MIT). Built with React, Vite and Tailwind CSS. Font: Geist Mono (SIL OFL 1.1). Photos from <a href="https://unsplash.com/license" rel="noopener noreferrer">Unsplash</a> (Unsplash License); full credits in the project README.</>,
  },
};

export default en;
