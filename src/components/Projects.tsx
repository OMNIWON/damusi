// Proyectos de Alonso. Cada tarjeta: nombre, una línea, estado real y 3-4 tecnologías.
// Para que al bajar cada proyecto se distinga, hay 3 formas de tarjeta:
//   - Vox-e (destacado): grande, con foto, "cómo fluye una llamada" y un brillo suave (spotlight) solo aquí.
//   - Con captura (simulador): ancha, con su captura real en Decay Card.
//   - Sin captura (dron E1, Task Manager, libro): compactas, con un recuadro tipo terminal "sin captura aún".
// No se inventan imágenes ni enlaces. Las tarjetas aparecen con un fade corto (~280 ms) al entrar en pantalla.
import type { HomeContent } from "@/content/types";
import { SectionHead } from "./Section";
import DecayCard from "./DecayCard";

export default function Projects({ projects }: { projects: HomeContent["projects"] }) {
  return (
    <section className="section" id="projects" data-accent="lilac" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead id="projects" eyebrow={projects.cmd} cmd title={projects.title} lead={projects.lead} />
        <ol className="projects-grid">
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
                    <h3 className="project-name" id={`p-${p.slug}`}>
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
