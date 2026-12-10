// Encabezado de la página de Vox-e (antes era el hero de toda la web en la V5).
// Vox-e se encapsuló aquí: el mismo contenido (estado, componentes, tarjeta del ESP32 con el recorrido del
// pipeline) pero ya sin fondo animado. El único fondo animado de la web está en el inicio.
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import Typed from "./Typed";
import DecayCard from "./DecayCard";
import StarBorder from "./StarBorder";
import ProjectTitle from "./ProjectTitle";

export default function Hero({ hero, backHref }: { hero: Content["hero"]; backHref: string }) {
  const { mounted, reduced } = useMotionPrefs();
  const [step, setStep] = useState(-1); // paso del pipeline que está "encendido"
  const cardRef = useRef<HTMLElement>(null);

  // Recorre los pasos del pipeline uno por uno: explica el flujo de una llamada.
  // Se detiene si la tarjeta no se ve o la pestaña está oculta. Con "reducir movimiento": todo marcado, quieto.
  useEffect(() => {
    if (!mounted) return;
    if (reduced) { setStep(hero.pipeline.length); return; }
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (cardRef.current) io.observe(cardRef.current);
    let i = 0;
    const id = window.setInterval(() => {
      if (!visible || document.hidden) return;
      setStep(i);
      i = (i + 1) % (hero.pipeline.length + 1);
    }, 1500);
    return () => { window.clearInterval(id); io.disconnect(); };
  }, [mounted, reduced, hero.pipeline.length]);

  return (
    <section className="hero voxe-hero" id="top" data-accent="purple" aria-labelledby="hero-title">
      <div className="wrap voxe-hero-grid">
        <div className="hero-copy">
          <a className="back-link hero-l1 cursor-target" data-cursor-label={hero.cursor.back} href={backHref}><span aria-hidden="true">&larr;</span> {hero.back}</a>
          <p className="term-line hero-l1"><Typed text={`cd ${hero.crumb}`} /></p>
          <ProjectTitle title={hero.title} stateLabel={hero.stateLabel} state={hero.state} />
          <p className="project-status is-wip hero-l3b">[{hero.pill}]</p>
          <p className="hero-lede hero-l3b">{hero.lede}</p>
          <div className="hero-actions hero-l5">
            <StarBorder as="a" href="#demo" className="cursor-target" data-cursor-label={hero.cursor.primary}>{hero.ctaPrimary}</StarBorder>
            <a className="btn btn-ghost cursor-target" data-cursor-label={hero.cursor.secondary} href="#how">{hero.ctaSecondary} <span className="arrow" aria-hidden="true">&darr;</span></a>
          </div>
          <div className="components hero-l6">
            <p className="components-label">{hero.marqueeLabel}</p>
            <ul className="components-list">{hero.components.map(c => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>

        <figure className="hero-device device-card hero-l4" ref={cardRef}>
          {/* Foto del proyecto en Decay Card. Es la primera imagen de la página: sin lazy loading. */}
          <DecayCard className="device-photo" src="/assets/img/hero-esp32.webp" width={1400} height={933} alt={hero.deviceAlt} eager travel={6} tilt={0.8} cursorLabel={hero.cursor.photo}>
            <span className="device-tag">{hero.deviceTag}</span>
          </DecayCard>
          <ol className="pipeline">
            {hero.pipeline.map((p, i) => (
              <li key={p.name} className={`pipeline-step${i === step ? " is-active" : ""}${i < step ? " is-done" : ""}`}>
                <span className="step-dot" aria-hidden="true" />
                <span className="step-name">{p.name}</span>
                <span className="step-where">{p.where}</span>
              </li>
            ))}
          </ol>
          <div className="transcript">
            {hero.transcript.map(t => (
              <p key={t.text}><span className={`who${t.voxe ? " who-voxe" : ""}`}>{t.who}</span> {t.text}</p>
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}
