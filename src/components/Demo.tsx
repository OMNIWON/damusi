// Demo de Vox-e: llamada simulada a un restaurante FICTICIO con menú cerrado.
// Todo corre en el navegador (src/demo/engine.ts). No hay fetch, no hay audio, no se envía nada.
// Seguridad: React escapa todo el texto; el texto del usuario nunca se trata como HTML
// (no se usa dangerouslySetInnerHTML en ningún lado).
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { Content, Lang } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { L10N, cap, initialState, makeHelpers, respond, type DemoState } from "@/demo/engine";
import Section, { SectionHead } from "./Section";
import DecayCard from "./DecayCard";
import StarBorder from "./StarBorder";

type Msg = { id: number; who: "caller" | "voxe" | "system"; text: string };
type Trace = { id: number; intent: string; detail: string };

let nextId = 1;
const MAX_INPUT = 160;

export default function Demo({ demo, lang }: { demo: Content["demo"]; lang: Lang }) {
  const { reduced, rich } = useMotionPrefs();
  const T = L10N[lang].t;
  const helpers = useMemo(() => makeHelpers(lang), [lang]);

  const [state, setState] = useState<DemoState>(initialState);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [traces, setTraces] = useState<Trace[]>([]);
  const [typing, setTyping] = useState(false);
  const [status, setStatus] = useState<{ text: string; cls: string }>({ text: T.status.connected, cls: "" });
  const [ended, setEnded] = useState(false);
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);

  const chatRef = useRef<HTMLOListElement>(null);
  const traceRef = useRef<HTMLOListElement>(null);
  const timers = useRef<number[]>([]);
  const demoRef = useRef<HTMLDivElement>(null);
  const floatsRef = useRef<HTMLDivElement>(null);

  // Objetos flotantes (Gummy Grove, versión sobria): flotan SOLO mientras el demo se ve
  // (IntersectionObserver enciende/apaga), solo transform, y por CSS no existen en táctil,
  // en móvil ni con movimiento reducido. No interceptan clics (pointer-events: none).
  useEffect(() => {
    const el = floatsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-float-live", e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Profundidad (V7, solo escritorio): los paneles de la derecha (menú cerrado y ticket, que NO son clicables)
  // se desplazan hasta 4 px con el ratón, como capas detrás de la llamada. La llamada (donde se hace clic)
  // no se mueve. Usa la propiedad CSS `translate`, sin cambiar el layout.
  useEffect(() => {
    const root = demoRef.current;
    if (!rich || !root) return;
    const panels = Array.from(root.querySelectorAll<HTMLElement>(".demo-side .panel"));
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const b = root.getBoundingClientRect();
        const nx = ((e.clientX - b.left) / b.width) * 2 - 1;
        const ny = ((e.clientY - b.top) / b.height) * 2 - 1;
        panels.forEach((p, i) => p.style.setProperty("translate", `${(nx * (3 + i)).toFixed(2)}px ${(ny * (2 + i)).toFixed(2)}px`));
      });
    };
    const onLeave = () => panels.forEach(p => p.style.removeProperty("translate"));
    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => { root.removeEventListener("pointermove", onMove); root.removeEventListener("pointerleave", onLeave); cancelAnimationFrame(raf); onLeave(); };
  }, [rich]);

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  const clearTimers = () => { timers.current.forEach(t => window.clearTimeout(t)); timers.current = []; };

  // Vox-e "escribe" un momento antes de contestar (más corto con movimiento reducido).
  const say = useCallback((text: string, delay: number | null, after?: () => void) => {
    setTyping(true);
    const wait = reduced ? 120 : delay ?? 420 + Math.min(text.length * 4, 380);
    later(() => {
      setTyping(false);
      setMessages(m => [...m, { id: nextId++, who: "voxe", text }]);
      after?.();
    }, wait);
  }, [reduced]);

  const reset = useCallback(() => {
    clearTimers();
    setState(initialState());
    setMessages([]);
    setTraces([]);
    setEnded(false);
    setStatus({ text: T.status.connected, cls: "" });
    say(T.hello, 250);
  }, [T, say]);

  // La llamada "contesta" cuando el demo entra en pantalla por primera vez.
  useEffect(() => {
    const el = demoRef.current;
    if (!el || started) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [started]);
  useEffect(() => { if (started) reset(); }, [started]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimers(), []);

  // Mantener visible el último mensaje (solo dentro de la caja del chat, la página no se mueve).
  useEffect(() => { const c = chatRef.current; if (c) c.scrollTop = c.scrollHeight; }, [messages, typing]);
  useEffect(() => { const c = traceRef.current; if (c) c.scrollTop = c.scrollHeight; }, [traces]);

  const send = (raw: string) => {
    const text = raw.trim().slice(0, MAX_INPUT);
    if (!text || typing || ended) return;
    setMessages(m => [...m, { id: nextId++, who: "caller", text }]);
    const out = respond(lang, state, text);
    setState(out.state);
    setTraces(t => [...t, { id: nextId++, intent: out.trace.intent, detail: out.trace.detail }]);
    if (out.status) setEnded(true); // la llamada termina: se desactivan los controles
    say(out.reply, null, () => {
      if (out.system) setMessages(m => [...m, { id: nextId++, who: "system", text: out.system! }]);
      if (out.status === "handoff") setStatus({ text: T.status.handoff, cls: "is-handoff" });
      if (out.status === "ended") setStatus({ text: T.status.ended, cls: "is-ended" });
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
    setInput("");
  };

  const disabled = !started || ended;
  const ticketIds = Object.keys(state.order).filter(id => state.order[id] > 0);
  const ticketCls = { ordering: "", confirming: "", sent: " is-sent", handoff: " is-handoff" }[state.mode];

  return (
    <Section id="demo" accent="purple" alt>
      <div className="demo-intro">
        <SectionHead id="demo" eyebrow={demo.eyebrow} title={demo.title} lead={demo.lead} />
        <DecayCard className="photo-frame reveal" src="/assets/img/demo-order-counter.webp" width={1200} height={900} alt={demo.photoAlt} caption={demo.photoCaption} />
      </div>

      {/* Gummy Grove (solo escritorio con movimiento): taco, horchata, comanda y teléfono flotando. */}
      <div className="demo-floats" ref={floatsRef} aria-hidden="true">
        <svg className="floaty f-taco" viewBox="0 0 48 32"><path d="M4 26 A 20 20 0 0 1 44 26 Z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M10 26 A 14 14 0 0 1 38 26" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" /><circle cx="18" cy="20" r="1.4" fill="currentColor" /><circle cx="27" cy="17" r="1.4" fill="currentColor" /><circle cx="33" cy="21" r="1.4" fill="currentColor" /></svg>
        <svg className="floaty f-horchata" viewBox="0 0 32 48"><path d="M8 6 H 24 L 21 44 H 11 Z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M14 4 L 26 14" stroke="currentColor" strokeWidth="2" /><path d="M10 22 H 22" stroke="currentColor" strokeWidth="1.2" opacity="0.55" /></svg>
        <svg className="floaty f-ticket" viewBox="0 0 36 48"><path d="M6 4 H 30 V 44 H 6 Z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M11 13 H 25 M11 20 H 25 M11 27 H 20" stroke="currentColor" strokeWidth="1.4" /><path d="M9 34 H 27" stroke="currentColor" strokeWidth="1" opacity="0.5" strokeDasharray="2 2" /></svg>
        <svg className="floaty f-phone" viewBox="0 0 32 48"><rect x="6" y="3" width="20" height="42" rx="4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M13 39 H 19" stroke="currentColor" strokeWidth="1.6" /><circle cx="16" cy="12" r="2" fill="currentColor" opacity="0.7" /></svg>
      </div>
      <div className="demo reveal" ref={demoRef}>
        <div className="demo-call card">
          <div className="demo-call-head">
            <div>
              <p className="demo-name">{demo.name} <span className="muted">&middot; {demo.fictional}</span></p>
              <p className={`demo-status${status.cls ? " " + status.cls : ""}`} aria-live="polite">{status.text}</p>
            </div>
            <button className="btn btn-small btn-ghost" type="button" onClick={reset} disabled={!started}>{demo.restart}</button>
          </div>

          <ol className="chat" ref={chatRef} aria-live="polite" aria-label={demo.transcriptAria}>
            {messages.map(m => (
              <li key={m.id} className={`msg msg-${m.who}${reduced ? "" : " msg-enter"}`}>
                {m.who !== "system" ? <span className="msg-who">{m.who === "caller" ? T.caller : "Vox-e"}</span> : null}
                {/* Texto plano: React lo escapa, nunca se interpreta como HTML. */}
                <div className="msg-bubble">{m.text}</div>
              </li>
            ))}
            {typing ? (
              <li className="msg msg-voxe" aria-hidden="true"><div className="msg-bubble typing"><span /><span /><span /></div></li>
            ) : null}
          </ol>
          <noscript><p className="noscript-note">{demo.noscript}</p></noscript>

          <div className="suggestions" aria-label={demo.suggestionsAria} role="group">
            {demo.suggestions.map(s => (
              <button key={s} type="button" className="suggestion" disabled={disabled || typing} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
          <form className="composer" autoComplete="off" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="caller-input">{demo.inputLabel}</label>
            <input
              id="caller-input"
              name="utterance"
              type="text"
              maxLength={MAX_INPUT}
              placeholder={demo.placeholder}
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={disabled}
            />
            <StarBorder className="btn-small" type="submit" disabled={disabled || typing}>{demo.send}</StarBorder>
          </form>
          <p className="demo-disclaimer">{demo.disclaimer}</p>
        </div>

        <aside className="demo-side" aria-label={demo.sideAria}>
          <div className="panel card">
            <p className="panel-title">{demo.menuTitle}</p>
            <ul className="menu-list">
              {L10N[lang].menu.map(m => (
                <li key={m.id}><span>{cap(m.one)}</span><span className="price">{T.priceLabel}</span></li>
              ))}
            </ul>
            <p className="panel-note">{demo.menuNote}</p>
          </div>
          <div className="panel card">
            <div className="panel-row">
              <p className="panel-title">{demo.ticketTitle}</p>
              <span className={`ticket-state${ticketCls}`}>{T.ticket[state.mode]}</span>
            </div>
            <ul className="ticket">
              {ticketIds.length === 0 ? <li className="ticket-empty">{T.noItems}</li> : ticketIds.map(id => (
                <li key={id} className={reduced ? undefined : "ticket-row"}>
                  <span>{cap(helpers.byId[id].one)}</span><span className="qty">&times; {state.order[id]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel card">
            <p className="panel-title">{demo.traceTitle}</p>
            <ol className="trace" ref={traceRef}>
              {traces.length === 0 ? <li className="trace-empty">{T.traceEmpty}</li> : traces.map(t => (
                <li key={t.id} className={reduced ? undefined : "trace-row"}><span className="intent">{t.intent}</span><span>{t.detail}</span></li>
              ))}
            </ol>
          </div>
        </aside>
      </div>

      <div className="rules">
        {demo.rules.map(r => (
          <div key={r.h} className="rule reveal"><h3>{r.h}</h3><p>{r.p}</p></div>
        ))}
      </div>
    </Section>
  );
}
