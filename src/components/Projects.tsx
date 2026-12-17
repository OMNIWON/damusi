// Proyectos de Alonso. Cada tarjeta: nombre, una línea, estado real y 3-4 tecnologías.
// Para que al bajar cada proyecto se distinga, hay 3 formas de tarjeta:
//   - Vox-e (destacado): grande, con foto, "cómo fluye una llamada" y un brillo suave (spotlight) solo aquí.
//   - Con captura (simulador): ancha, con su captura real en Decay Card.
//   - Sin captura (dron E1, Task Manager, libro): compactas, con un recuadro tipo terminal "sin captura aún".
// No se inventan imágenes ni enlaces. Las tarjetas aparecen con un fade corto (~280 ms) al entrar en pantalla.
import { useEffect, useRef } from "react";
import type { HomeContent } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { SectionHead } from "./Section";
import DecayCard from "./DecayCard";

export default function Projects({ projects }: { projects: HomeContent["projects"] }) {
  const { rich } = useMotionPrefs();
  const gridRef = useRef<HTMLOListElement>(null);

  // 3D barato (V7): la tarjeta bajo el ratón se inclina hasta 3° hacia él (CSS `rotate` con eje + perspectiva
  // del contenedor). No toca `transform`, así que no choca con la animación de entrada. Solo escritorio.
  useEffect(() => {
    const grid = gridRef.current;
    if (!rich || !grid) return;
    let raf = 0;
    let last: HTMLElement | null = null;
    const reset = (card: HTMLElement | null) => { if (card) card.style.removeProperty("rotate"); };
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".project");
      if (card !== last) { reset(last); last = card; }
      if (!card || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const b = card.getBoundingClientRect();
        const nx = ((e.clientX - b.left) / b.width) * 2 - 1;
        const ny = ((e.clientY - b.top) / b.height) * 2 - 1;
        const max = b.width > 700 ? 1.6 : 3; // las tarjetas anchas se inclinan menos
        const ang = Math.min(1, Math.hypot(nx, ny)) * max;
        card.style.setProperty("rotate", `${(-ny).toFixed(3)} ${nx.toFixed(3)} 0 ${ang.toFixed(2)}deg`);
      });
    };
    const onLeave = () => { reset(last); last = null; };
    grid.addEventListener("pointermove", onMove, { passive: true });
    grid.addEventListener("pointerleave", onLeave);
    return () => { grid.removeEventListener("pointermove", onMove); grid.removeEventListener("pointerleave", onLeave); cancelAnimationFrame(raf); reset(last); };
  }, [rich]);

  return (
    <section className="section" id="projects" data-accent="lilac" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead id="projects" eyebrow={projects.cmd} cmd title={projects.title} lead={projects.lead} />
        <ol className="projects-grid" ref={gridRef}>
          {projects.items.map((p, i) => {
            const kind = p.featured ? "featured" : p.image ? "media" : "text";
            return (
              <li key={p.slug} className={`project reveal reveal-quick project-${kind}`}>
                <article aria-labelledby={`p-${p.slug}`}>
                  <div className="project-head">
                    <span className="project-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`project-status is-${p.status}`}>[{p.statusLabel}]</span>
                  </div>
                  <div className="project-main">
                    {/* El destacado comparte view-transition-name con el h1 de su página:
                        el título "viaja" en la transición de ruta (solo escritorio/moderno). */}
                    <h3 className={`project-name${p.featured ? " vt-voxe" : ""}`} id={`p-${p.slug}`}>
                      {p.href ? <a href={p.href}>{p.name}</a> : p.name}
                    </h3>
                    <p className="project-line">{p.line}</p>
                    <p className="project-stack"><span className="k">{p.stackLabel}:</span> {p.stack.join(" · ")}</p>
                    {p.notes.length ? <p className="project-notes">{p.notes.join(" · ")}</p> : null}
                  </div>
                  {p.image ? (
                    <DecayCard className="photo-frame project-shot" src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} />
                  ) : (
                    <p className="project-noimage" aria-label={p.noImage}><span aria-hidden="true">$ ls capturas/</span><span>{p.noImage}</span></p>
                  )}
                  {p.steps ? (
                    <div className="project-steps">
                      <p className="project-steps-label"># {p.stepsLabel}</p>
                      <ol>
                        {p.steps.map((st, n) => (
                          <li key={st.name}>
                            <span className="n" aria-hidden="true">{n + 1}</span>
                            <span className="s">{st.name}</span>
                            <span className="w">{st.where}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : null}
                  {p.href ? (
                    <a className="project-link" href={p.href}>
                      <span className="prompt" aria-hidden="true">$ cd {p.slug}</span>
                      <span className="label">{p.linkLabel}&nbsp;<span className="arrow" aria-hidden="true">&rarr;</span></span>
                    </a>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
