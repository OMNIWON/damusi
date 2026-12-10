// Página del PROYECTO "Simulador de drones · POO26B" (/simulador/ y /es/simulador/).
// Solo explicación, capturas reales y un GIF corto: el código del proyecto no se sube a la web.
// Entrada al proyecto: el encabezado aparece por capas (fade + subida suave, 400-600 ms; en móvil solo fade 350 ms).
// TargetCursor: solo aquí y en Vox-e, solo escritorio con ratón.
import type { SimContent } from "@/content/types";
import Shell from "@/App";
import Section, { SectionHead } from "@/components/Section";
import Typed from "@/components/Typed";
import ProjectTitle from "@/components/ProjectTitle";
import StarBorder from "@/components/StarBorder";
import DecayCard from "@/components/DecayCard";
import ProjectCursor from "@/components/ProjectCursor";

export default function SimPage({ c }: { c: SimContent }) {
  const h = c.hero;
  const backHref = `${c.nav.brandHref}#projects`;
  return (
    <Shell skip={c.skip} nav={c.nav} footer={c.footer}>
      <section className="hero voxe-hero sim-hero" id="top" data-accent="lilac" aria-labelledby="hero-title">
        <div className="wrap voxe-hero-grid">
          <div className="hero-copy">
            <a className="back-link hero-l1 cursor-target" data-cursor-label={h.cursor.back} href={backHref}><span aria-hidden="true">&larr;</span> {h.back}</a>
            <p className="term-line hero-l1"><Typed text={`cd ${h.crumb}`} /></p>
            <ProjectTitle title={h.title} stateLabel={h.stateLabel} state={h.state} />
            <div className="hero-lede hero-l3b">{h.lede.map(t => <p key={t}>{t}</p>)}</div>
            <dl className="sim-meta hero-l5">
              {h.meta.map(m => (
                <div key={m.k}><dt>{m.k}:</dt><dd>{m.v}</dd></div>
              ))}
            </dl>
            <div className="hero-actions hero-l6">
              <StarBorder as="a" href="#mesas" className="cursor-target" data-cursor-label={h.cursor.primary}>{h.ctaPrimary}</StarBorder>
              <a className="btn btn-ghost cursor-target" data-cursor-label={h.cursor.secondary} href="#capturas">{h.ctaSecondary}</a>
            </div>
          </div>
          {/* Primera imagen de la página: sin lazy loading. */}
          <DecayCard className="photo-frame sim-shot hero-l4" src={c.media.capture.src} width={c.media.capture.width} height={c.media.capture.height}
            alt={c.media.capture.alt} caption={c.media.capture.caption} eager travel={6} tilt={0.8} cursorLabel={h.cursor.photo} />
        </div>
      </section>

      <Section id="capturas" accent="lilac" alt wrapClassName="sim-media">
        <SectionHead id="capturas" eyebrow={c.media.cmd} cmd title={c.media.title} lead={c.media.lead} />
        <figure className="sim-gif reveal cursor-target" data-cursor-label="gif">
          {/* Con "reducir movimiento" se muestra una captura fija en lugar del GIF. */}
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={c.media.gif.still} />
            <img src={c.media.gif.src} width={c.media.gif.width} height={c.media.gif.height} alt={c.media.gif.alt} loading="lazy" decoding="async" />
          </picture>
          <figcaption>{c.media.gif.caption}</figcaption>
        </figure>
      </Section>

      <Section id="mesas" accent="purple">
        <SectionHead id="mesas" eyebrow={c.mesas.cmd} cmd title={c.mesas.title} lead={c.mesas.lead} />
        <ol className="mesas">
          {c.mesas.items.map(m => (
            <li key={m.n} className={`mesa reveal reveal-quick cursor-target${m.image ? " has-image" : ""}`} data-cursor-label={`mesa ${m.n}`}>
              <div className="mesa-text">
                <p className="mesa-n">mesa {m.n}</p>
                <h3 className="mesa-name">{m.name}</h3>
                <p className="mesa-practice">{m.practice}</p>
              </div>
              {m.image ? (
                <DecayCard className="photo-frame mesa-shot" src={m.image.src} width={m.image.width} height={m.image.height} alt={m.image.alt} />
              ) : (
                <p className="mesa-noimage">{c.mesas.noImage}</p>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="nota" accent="lilac" alt wrapClassName="sim-scope">
        <SectionHead id="nota" eyebrow={c.scope.cmd} title={c.scope.title} lead={c.scope.body} />
      </Section>
      <ProjectCursor />
    </Shell>
  );
}
