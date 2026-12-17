// Encabezado de la página de Vox-e.
// Coherencia 2026: nada de ESP32 ni marquee de componentes aquí. A la derecha, la comanda
// vertical (ARÊTE) con el estado real del piloto y la mini-transcripción del demo.
// Patrón Ripple (capas de profundidad): rejilla + onda en el fondo, parallax de scroll muy
// ligero (solo transform, se apaga con movimiento reducido, en táctil y en móvil).
import { useEffect, useRef } from "react";
import type { Content } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import Typed from "./Typed";
import StarBorder from "./StarBorder";
import ProjectTitle from "./ProjectTitle";

export default function Hero({ hero, backHref }: { hero: Content["hero"]; backHref: string }) {
  const { mounted, reduced } = useMotionPrefs();
  const depthRef = useRef<HTMLDivElement>(null);

  // Parallax de scroll (Ripple House, versión sobria): las capas del fondo se mueven
  // hasta ±14 px con transform. rAF + passive scroll; sin movimiento si no procede.
  useEffect(() => {
    const el = depthRef.current;
    if (!mounted || reduced || !el || !window.matchMedia("(min-width: 961px) and (pointer: fine)").matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        if (y > window.innerHeight * 1.2) return; // fuera del hero: quieto
        el.style.setProperty("--depth-y", `${Math.min(14, y * 0.06).toFixed(2)}px`);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [mounted, reduced]);

  return (
    <section className="hero voxe-hero" id="top" data-accent="purple" aria-labelledby="hero-title">
      <div className="hero-depth" ref={depthRef} aria-hidden="true">
        <div className="depth-grid" />
        <svg className="depth-wave" viewBox="0 0 1200 160" preserveAspectRatio="none">
          <path d="M0 96 C 200 48, 400 128, 600 88 C 800 48, 1000 120, 1200 80" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
          <path d="M0 120 C 220 76, 420 150, 640 112 C 840 76, 1020 140, 1200 104" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        </svg>
      </div>
      <div className="wrap voxe-hero-grid">
        <div className="hero-copy">
          <a className="back-link hero-l1" data-cursor-label={hero.cursor.back} href={backHref}><span aria-hidden="true">&larr;</span> {hero.back}</a>
          <p className="term-line hero-l1"><Typed text={`cd ${hero.crumb}`} /></p>
          <ProjectTitle title={hero.title} stateLabel={hero.stateLabel} state={hero.state} travelName="vt-voxe" />
          <p className="project-status is-wip hero-l3b">[{hero.pill}]</p>
          <p className="hero-lede hero-l3b">{hero.lede}</p>
          <div className="hero-actions hero-l5">
            <StarBorder as="a" href="#demo" data-cursor-label={hero.cursor.primary}>{hero.ctaPrimary}</StarBorder>
            <a className="btn btn-ghost" data-cursor-label={hero.cursor.secondary} href="#now">{hero.ctaSecondary} <span className="arrow" aria-hidden="true">&darr;</span></a>
          </div>
        </div>

        <aside className="hero-ticket-col hero-l4">
          {/* Comanda vertical (ARÊTE): el estado del piloto, con textura papel/terminal. */}
          <figure className="pilot-ticket" aria-label={hero.ticket.kicker}>
            <figcaption className="ticket-kicker">{hero.ticket.kicker}</figcaption>
            <dl className="ticket-rows">
              {hero.ticket.rows.map(r => (
                <div key={r.k} className="ticket-row">
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
            <p className="ticket-note">{hero.ticket.note}</p>
          </figure>
          <div className="transcript">
            {hero.transcript.map(t => (
              <p key={t.text}><span className={`who${t.voxe ? " who-voxe" : ""}`}>{t.who}</span> {t.text}</p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
