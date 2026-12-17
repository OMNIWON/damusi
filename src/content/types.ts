// Tipos del contenido del sitio. Cada idioma (en.tsx / es.tsx) llena esta misma forma,
// así los componentes no tienen texto "quemado" y el sitio es bilingüe.
import type { ReactNode } from "react";

export type Lang = "en" | "es";
export type Accent = "purple" | "lilac" | "blue";
export type Fit = "yes" | "partial" | "no";

// Menú superior (lo comparten el inicio y la página de Vox-e).
// Cada enlace puede ir a una sección de la misma página (id) o a otra página (href).
export interface NavContent {
  aria: string;
  brandAria: string;
  brandHref: string;
  links: { id?: string; href?: string; label: string }[];
  contact: string;
  contactHref: string;
  menuOpen: string;
  menuClose: string;
  langAria: string;
  otherLang: { code: string; href: string; aria: string };
  currentCode: string;
}

export interface FooterContent {
  line1: ReactNode;
  line2: string;
  credits: ReactNode;
}

// Etiquetas cortas que muestra el TargetCursor sobre cada objetivo (solo escritorio, páginas de proyecto).
export interface CursorLabels {
  primary: string;
  secondary: string;
  photo: string;
  back: string;
}

// ---------- Página del simulador de drones (POO26B) ----------
export interface SimContent {
  lang: Lang;
  skip: string;
  nav: NavContent;
  footer: FooterContent;
  hero: {
    back: string;
    crumb: string;
    title: string;
    stateLabel: string;
    state: string;
    lede: string[]; // 2-3 líneas
    meta: { k: string; v: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    cursor: CursorLabels;
  };
  media: {
    cmd: string;
    title: string;
    lead: string;
    capture: { src: string; width: number; height: number; alt: string; caption: string };
    gif: { src: string; still: string; width: number; height: number; alt: string; caption: string };
  };
  mesas: {
    cmd: string;
    title: string;
    lead: string;
    items: { n: string; name: string; practice: string; image?: { src: string; width: number; height: number; alt: string } }[];
    noImage: string;
  };
  scope: { cmd: string; title: string; body: string };
}

// ---------- Inicio (Damusi como portafolio de Alonso) ----------
export type ProjectStatus = "wip" | "done" | "paused";

export interface Project {
  slug: string;
  name: string;
  line: string; // qué hace, en una línea
  status: ProjectStatus;
  statusLabel: string;
  stackLabel: string; // "stack" para código, "tipo" para el libro
  stack: string[]; // 3-4 tecnologías, nada más
  notes: string[]; // "sin captura aún", "repo privado por ahora"…
  href?: string; // solo Vox-e tiene página propia por ahora
  linkLabel?: string;
  featured?: boolean;
  // Imagen real del proyecto (WebP). Si no hay, no se inventa: la tarjeta dice "sin captura aún".
  image?: { src: string; width: number; height: number; alt: string };
  noImage?: string; // texto de la tarjeta cuando no hay captura
  // Solo el destacado: cómo fluye una llamada (mismo texto que la página de Vox-e).
  steps?: { name: string; where: string }[];
  stepsLabel?: string;
}

export interface HomeContent {
  lang: Lang;
  skip: string;
  nav: NavContent;
  hero: {
    whoami: string; // comando que se "escribe"
    name: string; // Damusi (título con Blur Text)
    person: string;
    role: string;
    statusCmd: string;
    statusLabel: string; // "proyecto en proceso:"
    statusProject: string; // "vox-e" (la única palabra con Gradient Text)
    ctaProjects: string;
    ctaVoxe: string;
  };
  projects: {
    cmd: string;
    title: string;
    lead: string;
    items: Project[];
  };
  about: {
    cmd: string;
    big: string; // titular gigante (ALONSO)
    title: string; // nombre completo (h2 para lectores de pantalla)
    micro: { k: string; v: string }[]; // líneas tipo terminal
    body: string[];
    artAlt: string;
    artNote: string; // aclaración visible: ilustración provisional, no es una foto
  };
  contact: {
    cmd: string;
    title: string;
    lead: string;
    mailNote: string;
  };
  footer: FooterContent;
}

// ---------- Página de Vox-e (coherencia 2026: producto primero, ESP32 en el archivo) ----------
export interface Content {
  lang: Lang;
  skip: string;
  nav: NavContent;
  hero: {
    pill: string;
    crumb: string; // ~/damusi/proyectos/vox-e
    title: string; // Vox-e (Blur Text en escritorio)
    stateLabel: string; // "estado:"
    state: string; // "en proceso" (la palabra de acento, Gradient Text)
    cursor: CursorLabels;
    lede: ReactNode;
    back: string; // volver al inicio
    ctaPrimary: string;
    ctaSecondary: string;
    // Comanda vertical con el estado real del piloto (reemplaza la tarjeta del ESP32 en el hero).
    ticket: { kicker: string; rows: { k: string; v: string }[]; note: string };
    transcript: { who: string; text: string; voxe?: boolean }[];
  };
  problem: {
    eyebrow: string;
    title: string;
    blocks: { h: string; p: ReactNode[] }[];
    calloutTitle: string;
    callout: string;
  };
  now: {
    eyebrow: string;
    title: string;
    lead: string;
    flowTitle: string;
    flow: { step: string; detail: string; where: string }[];
    anatomyTitle: string;
    anatomyLead: string;
    anatomy: { nodes: { id: string; label: string; caption: string }[]; note: string };
    slmTitle: string;
    slm: string[]; // explicación Feynman de los SLM locales
    statusTitle: string;
    status: { k: string; v: string }[];
    shadowTitle: string;
    shadow: string[]; // qué es el piloto sombra
    doorsTitle: string;
    doors: { k: string; v: string }[]; // puertas antes de cualquier piloto real
    archiveNote: string; // a dónde fue la investigación ESP32
  };
  demo: {
    eyebrow: string;
    title: string;
    lead: ReactNode;
    photoAlt: string;
    photoCaption: string;
    name: string;
    fictional: string;
    restart: string;
    transcriptAria: string;
    noscript: string;
    suggestionsAria: string;
    suggestions: string[];
    inputLabel: string;
    placeholder: string;
    send: string;
    disclaimer: string;
    sideAria: string;
    menuTitle: string;
    menuNote: string;
    ticketTitle: string;
    traceTitle: string;
    rules: { h: string; p: string }[];
  };
  roadmap: {
    eyebrow: string;
    title: string;
    lead: string;
    phases: { state: string; title: string; body: string; status?: "done" | "next" }[];
  };
  security: {
    eyebrow: string;
    title: string;
    siteTitle: string;
    site: ReactNode[];
    headersAria: string;
    voxeTitle: string;
    planned: string;
    voxe: ReactNode[];
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { q: string; a: ReactNode }[];
  };
  // Archivo de investigación ESP32: histórico, colapsado al final de la página, con sus fuentes.
  archive: {
    eyebrow: string;
    title: string;
    lead: string;
    detailLabel: string;
    summary: ReactNode[];
    pipelineTitle: string;
    pipeline: { name: string; where: string }[];
    chart: {
      title: string;
      sub: string;
      rows: { label: ReactNode; value: string; cls: string; kind?: "limit" | "host" }[];
      note: string;
    };
    table: {
      caption: string;
      head: [string, string, string, string];
      rows: { cap: string; where: string; fit: Fit; fitLabel: string; evidence: ReactNode }[];
    };
    pathsTitle: string;
    paths: { kicker: string; title: string; body: ReactNode; recommended?: boolean }[];
    sources: { title: string; note: string; items: { href: string; label: string }[] };
  };
  footer: FooterContent;
}
