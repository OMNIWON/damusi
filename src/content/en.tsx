// English content for the Vox-e page.
// 2026 coherence pass: the product (local assistant, shadow pilot) comes first; the ESP32
// research lives on as a collapsed historical archive at the end, with its sources.
import Cite from "@/components/Cite";
import type { Content } from "./types";
import { SOURCES } from "./sources";

const en: Content = {
  lang: "en",
  skip: "Skip to content",
  nav: {
    aria: "Main",
    brandAria: "Damusi, home",
    brandHref: "/",
    links: [
      { id: "problem", label: "Problem" },
      { id: "now", label: "How it works" },
      { id: "demo", label: "Demo" },
      { id: "roadmap", label: "Roadmap" },
      { id: "security", label: "Security" },
      { id: "faq", label: "FAQ" },
      { id: "archive", label: "Archive" },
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
    pill: "In development and validation · shadow-mode pilot",
    crumb: "~/damusi/projects/vox-e",
    title: "Vox-e",
    stateLabel: "state:",
    state: "in progress",
    cursor: { primary: "demo", secondary: "how", photo: "photo", back: "home" },
    lede: (
      <>
        A local, lightweight assistant for small businesses — restaurants first: small models that will answer calls
        and WhatsApp, build the order from a closed menu, and hand anything doubtful or sensitive to a person.
      </>
    ),
    back: "Back to all projects",
    ctaPrimary: "Try the Vox-e demo",
    ctaSecondary: "How it works",
    ticket: {
      kicker: "Ticket · pilot state",
      rows: [
        { k: "internal production", v: "v5.1" },
        { k: "v6", v: "under correction" },
        { k: "voice / ear", v: "off by default" },
        { k: "channel", v: "simulated (test window)" },
        { k: "customers", v: "0 · price undefined" },
        { k: "real WhatsApp", v: "not connected" },
      ],
      note: "Honest state, not marketing: nothing here is a sales promise.",
    },
    transcript: [
      { who: "Customer", text: "Two chicken tacos, please." },
      { who: "Vox-e", text: "Two chicken tacos. Anything else?", voxe: true },
    ],
  },
  problem: {
    eyebrow: "01 · The problem and the solution",
    title: "The phone wins at peak hour. The answer: local, with a closed menu.",
    blocks: [
      {
        h: "For the restaurant",
        p: [
          "At peak hour the phone rings while everyone's hands are full. Calls go unanswered, or orders are taken in a rush and understood wrong. A small business can't pay for a call center, and a generic chatbot that improvises answers is a risk, not a help.",
        ],
      },
      {
        h: "The solution: a local SLM with a closed menu",
        p: [
          "Vox-e runs on a computer inside the business. Because it's local, conversations never leave the premises and there is no per-call cloud cost. Because it's a small, specialized model, it only knows one thing: that business's menu.",
          "And that is the safety net: an assistant that only knows the closed menu doesn't improvise dishes, prices or promises. Anything not on the list gets a kind “not on our menu”; anything doubtful or sensitive goes to a person.",
        ],
      },
    ],
    calloutTitle: "That's why an order is built this way.",
    callout:
      "Vox-e understands through a closed menu, builds the cart by repeating the order back, and with money it is deterministic: it never computes a total or a discount on its own; the staff confirms. The research on why large models can't live in a microcontroller is in the archive, at the end of this page.",
  },
  now: {
    eyebrow: "02 · How it works today",
    title: "The flow that already runs in the test window.",
    lead: "Every step exists today in the simulated channel, or is defined and pending connection. What doesn't exist yet, we say so.",
    flowTitle: "From call to kitchen ticket",
    flow: [
      { step: "Call or WhatsApp", detail: "The customer orders the usual way: speaking or typing. Today, through the simulated channel of the test window.", where: "customer" },
      { step: "Understand", detail: "A small, local model understands the order against a closed menu. If something doesn't fit, it doesn't invent: it asks, or hands off to a person.", where: "local SLM" },
      { step: "Cart", detail: "Vox-e builds the order and confirms it by repeating it aloud or in a message.", where: "Vox-e" },
      { step: "Person", detail: "If it's in doubt, or something sensitive (complaints, allergies, payments), it goes to a person. Always available.", where: "staff" },
      { step: "Terminal", detail: "The confirmed order arrives at the kitchen or register terminal as a ticket.", where: "kitchen / register" },
    ],
    anatomyTitle: "Anatomy of Vox-e",
    anatomyLead: "The pieces of the current design. Tap a node for the simple explanation.",
    anatomy: {
      nodes: [
        {
          id: "channel",
          label: "Channel",
          caption: "The ear and the mouth, simulated for now: the test window. Real voice and hearing ship off by default, and the voice router decides what goes by voice and what by text.",
        },
        {
          id: "intent",
          label: "Intent",
          caption: "A small model (SLM) turns what the customer said into an intent with data: “two chicken tacos”, “take one off”, “talk to a person”.",
        },
        {
          id: "menu",
          label: "Closed menu",
          caption: "The business's form: only the dishes on the list exist. Outside the menu there is no improvising: it says so and shows the list.",
        },
        {
          id: "cart",
          label: "Cart",
          caption: "Vox-e builds the order and confirms it by repeating it back, the way staff would. Confirm before moving on, always.",
        },
        {
          id: "money",
          label: "Deterministic money",
          caption: "Never an invented total: prices are set by the staff, and every money confirmation runs through fixed rules, not through the model.",
        },
        {
          id: "person",
          label: "Person",
          caption: "Doubt, complaint, allergy, payment, or two misunderstandings in a row: it goes to a person with the partial order. The bot is never forced.",
        },
        {
          id: "terminal",
          label: "Terminal",
          caption: "The confirmed order becomes a kitchen or register ticket. That step already exists in the test window.",
        },
      ],
      note: "Nodes of the current design: whatever already runs in the test window is said where it applies; the rest is defined and pending connection.",
    },
    slmTitle: "A local SLM, explained simply",
    slm: [
      "A large language model is like a whole encyclopedia: it knows everything, but it's heavy and usually lives in the cloud.",
      "An SLM (small language model) is like a notebook with a single subject: here, the restaurant's menu. Because it knows little, it fits on a computer inside the business itself.",
      "Being local, conversations never leave the business. And because its world is a closed menu, when something doesn't fit it doesn't invent: it asks, or hands off to a person.",
    ],
    statusTitle: "Honest state",
    status: [
      { k: "stage", v: "development and validation · shadow-mode pilot" },
      { k: "internal production", v: "v5.1 · v6 gets fixed before any pilot" },
      { k: "customers", v: "none yet" },
      { k: "price", v: "undefined" },
      { k: "real WhatsApp", v: "not connected yet" },
      { k: "automated selling", v: "not tested yet" },
    ],
    shadowTitle: "What shadow pilot means",
    shadow: [
      "A person at the business answers as always. Vox-e watches the test channel and records and tags what it would have done: what it understood, what it would have asked, where it would have handed off to a person.",
      "Its voice and hearing ship off by default: they get tested in the simulated channel of the test window first, never with a customer.",
      "The voice router decides what goes by voice and what by text. Until the business approves it, everything stays as records and tags.",
    ],
    doorsTitle: "Gates: none of this opens without",
    doors: [
      { k: "automated selling", v: "untested, so no real channel: the supervisor comes first" },
      { k: "money", v: "staff confirms every total and discount, never the bot alone" },
      { k: "sensitive data", v: "complaints, allergies and payments always go to a person" },
      { k: "banking", v: "never bank details in conversation: if they appear, it goes to a person over a verified channel" },
      { k: "memory and routines", v: "written only with the business's express authorization" },
    ],
    archiveNote: "The ESP32 research (a counter-top microphone and speaker) is the future-hardware vision: it lives in the archive, at the end of this page.",
  },
  demo: {
    eyebrow: "03 · Example",
    title: "Vox-e takes an order.",
    lead: <>A simulated call to a <strong>fictional</strong> restaurant: the same test window we validate with. Type like a customer would, or use the suggestions. Everything runs in your browser&nbsp;— nothing is sent anywhere.</>,
    photoAlt: "Empty wooden benches in front of a restaurant bar, no people.",
    photoCaption: "Stock photo · not the example restaurant",
    name: "Example Restaurant",
    fictional: "fictional",
    restart: "Restart call",
    transcriptAria: "Call transcript",
    noscript: "The interactive demo needs JavaScript.",
    suggestionsAria: "Suggested phrases",
    suggestions: ["Two chicken tacos, please", "Add a horchata", "How much is it?", "Do you have sushi?", "Take one taco off", "That's all", "Can I talk to a person?"],
    inputLabel: "What the customer says",
    placeholder: "Type as if you were the customer…",
    send: "Send",
    disclaimer: "Simulated demo · local JavaScript only · no audio, no network requests.",
    sideAria: "Order details",
    menuTitle: "Closed menu",
    menuNote: "Prices are set and confirmed by the restaurant's staff. This demo never states or invents prices.",
    ticketTitle: "Kitchen ticket",
    traceTitle: "How Vox-e decided",
    rules: [
      { h: "Closed menu", p: "Only what's on the list can be ordered. Anything else gets a kind “not on our menu” and the list of options." },
      { h: "No invented prices", p: "Vox-e never states a price it wasn't given. Staff confirm the total before the order is placed." },
      { h: "A person when in doubt", p: "Two misunderstandings in a row, or the customer asks for someone, and the call goes to staff with the partial order." },
    ],
  },
  roadmap: {
    eyebrow: "04 · Roadmap",
    title: "From today's state to a pilot with permission.",
    lead: "We don't promise dates. Every gate opens with measured results, not estimates.",
    phases: [
      { state: "Now", status: "next", title: "Close v6-piloto-3", body: "v6 hasn't passed its sealed internal exam yet: the claim and denial handling get fixed before any pilot is considered. Internal production stays on v5.1 meanwhile." },
      { state: "Next", title: "Shadow pilot design", body: "Define with the business what Vox-e records and tags, what the supervisor watches, and what it never does alone. No customers yet: design first." },
      { state: "Later", title: "Supervisor in the loop", body: "A person at the business reviews what Vox-e understood and tagged. Zero automatic replies to customers until the supervisor signs off." },
      { state: "Later", title: "Real data, labeled", body: "Using the test-channel records, real orders get labeled — with the business's permission — to measure where understanding fails. No invented metrics." },
      { state: "Decided there", title: "Decide WhatsApp, printer and price", body: "With shadow-pilot data, we decide whether to connect real WhatsApp, print kitchen tickets, and what the price would be. Every gate, with evidence." },
    ],
  },
  security: {
    eyebrow: "05 · Security",
    title: "Private by default. No shortcuts.",
    siteTitle: "This site",
    site: [
      "Static files only. No cookies, analytics, trackers, CDN or third-party scripts; fonts and images are hosted right here.",
      <>A strict Content Security Policy<Cite n={22} /> blocks every network request from the scripts (<code>connect-src 'none'</code>), so the demo can't send data, even by accident.</>,
      "HTTPS only, forced by the hosting, with HSTS.",
      "The contact form is a visual demo and sends nothing.",
    ],
    headersAria: "Security HTTP headers set by the hosting",
    voxeTitle: "Vox-e, by design",
    planned: "(planned)",
    voxe: [
      "Local first: conversations are processed on the business's computer. The plan is that they never leave for any cloud to take an order.",
      "Voice and hearing off by default: the microphone turns on when the business decides, and in the simulated channel first.",
      "Deterministic money: Vox-e never computes totals, discounts or change on its own. It never asks for or repeats bank details or CLABE: if they appear in the conversation, it goes to a person.",
      "Sensitive data —complaints, allergies, payments— always goes to a person; the bot never tries.",
      "No API keys or credentials in the client: each business would have its own revocable credential. (planned)",
      "Business memory and routines: written only with the owner's express authorization. (planned)",
      "A person is always one phrase away.",
    ],
  },
  faq: {
    eyebrow: "06 · FAQ",
    title: "Straight answers.",
    lead: "If something is still a plan, we say so.",
    items: [
      { q: "Does Vox-e answer calls today?", a: "Not yet. Today it's development and validation with a shadow pilot: a person answers and Vox-e records and tags over the simulated channel. Internal production is on v5.1; v6 gets fixed before any pilot." },
      { q: "What is a shadow pilot?", a: "The bot answers nobody yet: staff keep answering, and Vox-e watches, records and tags what it would have done. Its voice and hearing ship off by default." },
      { q: "Why a closed menu?", a: "Because an assistant that only knows the business's menu doesn't improvise dishes, prices or promises. Anything not on the list gets a “not on our menu” and, if in doubt, a person." },
      { q: "Who computes the total?", a: "Never Vox-e alone. Money is deterministic: staff confirm every total and discount. And if bank details (CLABE, cards) appear in the conversation, the case goes to a person." },
      { q: "Does the demo on this page send what I type anywhere?", a: "No. It's local JavaScript, and the page's Content Security Policy blocks every network request from the scripts. Reload the page and it's gone." },
      { q: "Is the example restaurant real?", a: "No. “Example Restaurant” and its menu are fictional with no prices. A real pilot will use a real menu and prices captured by the owner, and only with their consent." },
      { q: "What happens when Vox-e doesn't understand?", a: "It asks once. If it still doesn't understand, or the customer asks for a person, the call goes to staff with the partial order." },
      { q: "Will calls be recorded?", a: "The plan is no: audio is processed and discarded. Any recording — for example to improve accuracy — would require clear notice and consent first." },
      { q: "What about the ESP32?", a: "It's the future-hardware vision: a counter-top microphone and speaker. It is not the main piece of Vox-e today. The full research, with its figures and sources, is in the archive at the end of this page." },
    ],
  },
  archive: {
    eyebrow: "Archive · ESP32 research (historical)",
    title: "The counter-top hardware route, kept with its sources.",
    lead: "This research set the project's limits: why the models don't fit in a microcontroller, and how the work would be split. It is not the main piece of Vox-e today; it's the future-hardware vision.",
    detailLabel: "Open the archive: ESP32 research, figures and sources",
    summary: [
      <>What follows is the ESP32-route research that originated Vox-e: the audio pipeline, the memory each model needs versus what the microcontroller has, the per-location capabilities with evidence, and the phone routes evaluated. It's kept as-is, as a historical reference and as a guide if a voice-equipped counter ever gets built.</>,
      <>If that day comes, the device's security would start with Secure Boot and Flash Encryption on the ESP32-S3<Cite n={21} />, with per-device revocable credentials, and audio processed then discarded — never recorded without clear notice and consent.</>,
    ],
    pipelineTitle: "The audio pipeline that was researched",
    pipeline: [
      { name: "Wake word and audio", where: "ESP32-S3" },
      { name: "Send over Wi‑Fi", where: "ESP32-S3" },
      { name: "Speech to text", where: "Raspberry Pi" },
      { name: "Intent with closed menu", where: "Raspberry Pi" },
      { name: "Reply through the speaker", where: "Pi → ESP32" },
    ],
    chart: {
      title: "Memory needed vs. memory available",
      sub: "Logarithmic scale · figures from the cited sources",
      rows: [
        { label: <>TFLM&rsquo;s &ldquo;micro_speech&rdquo; model<Cite n={6} /></>, value: "< 20 kB", cls: "m-micro" },
        { label: <>ESP32 internal SRAM<Cite n={1} /></>, value: "520 KB", cls: "m-esp", kind: "limit" },
        { label: <>whisper.cpp tiny, running<Cite n={12} /></>, value: "~273 MB", cls: "m-tiny" },
        { label: <>Small Vosk model, running<Cite n={13} /></>, value: "~300 MB", cls: "m-vosk" },
        { label: <>whisper.cpp base, running<Cite n={12} /></>, value: "~388 MB", cls: "m-base" },
        { label: <>Raspberry Pi 5, highest-RAM option<Cite n={17} /></>, value: "16 GB", cls: "m-pi", kind: "host" },
      ],
      note: "Everything right of the ESP32's white line doesn't fit in the microcontroller. General-purpose LLMs are even bigger (usually gigabytes; depends on the model — an estimate, not measured here).",
    },
    table: {
      caption: "Capability by location, with evidence",
      head: ["Capability", "Runs on", "Fits in the ESP32?", "Evidence"],
      rows: [
        { cap: "Wake-word detection", where: "ESP32 / ESP32-S3", fit: "yes", fitLabel: "Yes", evidence: <>WakeNet<Cite n={4} />, microWakeWord<Cite n={7} /></> },
        { cap: "Minimal keyword spotting", where: "ESP32 family", fit: "yes", fitLabel: "Yes", evidence: <>micro_speech, a &lt;&nbsp;20&nbsp;kB, 2-word model<Cite n={6} /></> },
        { cap: "Fixed voice commands", where: "ESP32-S3", fit: "partial", fitLabel: "With limits", evidence: <>MultiNet: up to 200 commands per the docs<Cite n={5} />, 300 per the repository<Cite n={3} />. Still to verify on hardware.</> },
        { cap: "Echo cancellation, voice detection", where: "ESP32-S3", fit: "yes", fitLabel: "Yes", evidence: <>ESP-SR audio front-end<Cite n={3} /></> },
        { cap: "Audio over Wi‑Fi", where: "ESP32-S3", fit: "yes", fitLabel: "Yes", evidence: <>XiaoZhi ESP32<Cite n={9} /></> },
        { cap: "Phone line (GSM)", where: "ESP32 + SIM800 module", fit: "partial", fitLabel: "Needs a module", evidence: <>LilyGO T-Call<Cite n={10} />, SIMCom PCM note<Cite n={11} /></> },
        { cap: "Open speech to text", where: "Raspberry Pi / server", fit: "no", fitLabel: "No", evidence: <>~273&ndash;388&nbsp;MB<Cite n={12} />, ~300&nbsp;MB<Cite n={13} /></> },
        { cap: "Intent classification", where: "Raspberry Pi / server", fit: "partial", fitLabel: "Minimal versions, unverified", evidence: <>Snips<Cite n={16} />, DistilBERT<Cite n={15} /></> },
        { cap: "Text to speech", where: "Raspberry Pi / server", fit: "no", fitLabel: "No", evidence: <>Piper<Cite n={14} /></> },
        { cap: "General LLM (Claude)", where: "Vendor cloud, via API", fit: "no", fitLabel: "No", evidence: <>Claude API<Cite n={18} /></> },
      ],
    },
    pathsTitle: "Phone routes that were evaluated",
    paths: [
      { kicker: "Phone route A", title: "The line reaches the device", body: <>An ESP32 board with a SIM800 GSM module, like the LilyGO T-Call<Cite n={10} />, can place and receive calls; SIMCom documents a PCM audio interface for the module<Cite n={11} />. Note: the SIM800 is a 2G module and 2G networks are being switched off in several countries. Verify local coverage before buying hardware.</> },
      { kicker: "Phone route B · preferred for a first pilot", title: "The line reaches the brain", recommended: true, body: <>Calls come in over SIP to an open PBX like Asterisk<Cite n={20} />, or through a telephony provider that streams live call audio over WebSockets<Cite n={19} />. The ESP32 stays as a counter-top device: speaker, button and order notices. We haven't evaluated provider costs.</> },
    ],
    sources: {
      title: "Archive sources",
      note: "The figures in this section come from these documents, consulted in December 2026 (most are in English). Anything not covered here is marked as an estimate or as pending verification.",
      items: SOURCES.en,
    },
  },
  footer: {
    line1: <><strong>Damusi</strong> · Applied AI. Vox-e is a Damusi project in development and validation.</>,
    line2: "© 2026 Damusi · No cookies. No tracking.",
    credits: <>Structure adapted from the <a href="https://github.com/ali-abassi/aster-landing-page-template" rel="noopener noreferrer">Aster Landing Page template</a> (MIT). Built with React, Vite and Tailwind CSS. Font: Geist Mono (SIL OFL 1.1). Photos from <a href="https://unsplash.com/license" rel="noopener noreferrer">Unsplash</a> (Unsplash License); full credits in the project README.</>,
  },
};

export default en;
