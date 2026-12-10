// Sección "Arquitectura": los 3 niveles (ESP32 → cerebro → nube opcional), la tabla de "qué cabe dónde"
// y las dos rutas telefónicas. En escritorio, Animated Beam (Magic UI) dibuja el flujo entre niveles;
// en teléfono se queda una línea punteada estática (más simple y ligero).
import { lazy, Suspense, useRef, type RefObject } from "react";
import type { Content } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import Section, { SectionHead } from "./Section";
import DecayCard from "./DecayCard";

type Arch = Content["arch"];

// Animated Beam (usa "motion") se descarga solo en escritorio.
const AnimatedBeam = lazy(() => import("./ui/animated-beam").then(m => ({ default: m.AnimatedBeam })));

// Conector entre dos niveles: etiqueta + dos puntos invisibles donde empieza y termina el rayo.
function TierLink({ label, startRef, endRef }: { label: string; startRef: RefObject<HTMLSpanElement | null>; endRef: RefObject<HTMLSpanElement | null> }) {
  return (
    <div className="tier-link" aria-hidden="true">
      <span className="beam-anchor beam-anchor-start" ref={startRef} />
      <span className="tier-link-label">{label}</span>
      <span className="beam-anchor beam-anchor-end" ref={endRef} />
    </div>
  );
}

// El diagrama de 3 niveles.
export function ArchitectureDiagram({ arch }: { arch: Arch }) {
  const { rich } = useMotionPrefs();
  const wrapRef = useRef<HTMLDivElement>(null);
  const a1 = useRef<HTMLSpanElement>(null);
  const b1 = useRef<HTMLSpanElement>(null);
  const a2 = useRef<HTMLSpanElement>(null);
  const b2 = useRef<HTMLSpanElement>(null);
  const [t1, t2, t3] = arch.tiers;

  const tier = (t: Arch["tiers"][number]) => (
    <article className={`tier card spot${t.kind === "brain" ? " tier-brain" : ""}${t.kind === "cloud" ? " tier-cloud" : ""}`} role="listitem">
      <p className="tier-kicker">{t.kicker}</p>
      <h3>{t.title}</h3>
      <ul>{t.items.map(i => <li key={i}>{i}</li>)}</ul>
    </article>
  );

  return (
    <div className={`tiers-wrap reveal${rich ? " has-beams" : ""}`} ref={wrapRef}>
      <div className="tiers" role="list">
        {tier(t1)}
        <TierLink label={arch.links[0]} startRef={a1} endRef={b1} />
        {tier(t2)}
        <TierLink label={arch.links[1]} startRef={a2} endRef={b2} />
        {tier(t3)}
      </div>
      {rich ? (
        <Suspense fallback={null}>
          <AnimatedBeam containerRef={wrapRef} fromRef={a1} toRef={b1} duration={4} pathColor="#E2E8F0" pathOpacity={0.14} pathWidth={1.5} gradientStartColor="#4D7CFE" gradientStopColor="#C4B5FD" />
          <AnimatedBeam containerRef={wrapRef} fromRef={a2} toRef={b2} duration={4} delay={2} pathColor="#E2E8F0" pathOpacity={0.14} pathWidth={1.5} gradientStartColor="#4D7CFE" gradientStopColor="#C4B5FD" />
        </Suspense>
      ) : null}
    </div>
  );
}

export default function Architecture({ arch }: { arch: Arch }) {
  const tb = arch.table;
  return (
    <Section id="architecture" accent="blue" labelledBy="architecture-title">
      <div className="arch-top">
        <SectionHead id="architecture" eyebrow={arch.eyebrow} title={arch.title} lead={arch.lead} />
        <DecayCard className="photo-frame reveal" src="/assets/img/architecture-raspberry-pi.webp" width={1200} height={800} alt={arch.photoAlt} caption={arch.photoCaption} />
      </div>

      <ArchitectureDiagram arch={arch} />

      <div className="table-wrap reveal">
        <table className="fit-table">
          <caption>{tb.caption}</caption>
          <thead><tr>{tb.head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {tb.rows.map(r => (
              <tr key={r.cap}>
                <th scope="row">{r.cap}</th>
                <td>{r.where}</td>
                <td><span className={`fit fit-${r.fit}`}>{r.fitLabel}</span></td>
                <td>{r.evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="paths">
        {arch.paths.map(p => (
          <article key={p.kicker} className={`path card lift spot reveal${p.recommended ? " path-recommended" : ""}`}>
            <p className="path-kicker">{p.kicker}</p>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
