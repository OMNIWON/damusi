// Archivo de investigación ESP32: histórico, colapsado con <details>/<summary> nativos
// (funciona con teclado y sin JavaScript). Guarda la investigación intacta — recorrido del
// audio, gráfica de memoria, tabla de capacidades, rutas telefónicas — con sus fuentes.
// No se borra nada: solo deja de dominar la página.
import type { Content } from "@/content/types";
import Section, { SectionHead } from "./Section";
import MemoryChart from "./MemoryChart";

export default function Archive({ archive }: { archive: Content["archive"] }) {
  return (
    <Section id="archive" accent="blue" alt>
      <SectionHead id="archive" eyebrow={archive.eyebrow} title={archive.title} lead={archive.lead} />
      <details className="archive card">
        <summary>
          <span className="archive-label">{archive.detailLabel}</span>
          <span className="plus" aria-hidden="true">+</span>
        </summary>
        <div className="archive-body">
          {archive.summary.map((p, i) => <p key={i} className="archive-p">{p}</p>)}

          <h3 className="archive-h">{archive.pipelineTitle}</h3>
          <ol className="archive-pipeline">
            {archive.pipeline.map(p => (
              <li key={p.name} className="pipeline-step">
                <span className="step-dot" aria-hidden="true" />
                <span className="step-name">{p.name}</span>
                <span className="step-where">{p.where}</span>
              </li>
            ))}
          </ol>

          <MemoryChart chart={archive.chart} titleId="archive-memory-title" />

          <h3 className="archive-h">{archive.table.caption}</h3>
          <div className="archive-tablewrap">
            <table className="fit-table">
              <caption className="visually-hidden">{archive.table.caption}</caption>
              <thead>
                <tr>{archive.table.head.map(h => <th key={h} scope="col">{h}</th>)}</tr>
              </thead>
              <tbody>
                {archive.table.rows.map(r => (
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

          <h3 className="archive-h">{archive.pathsTitle}</h3>
          <div className="archive-paths">
            {archive.paths.map(p => (
              <article key={p.title} className={`arch-path card${p.recommended ? " is-recommended" : ""}`}>
                <p className="path-kicker">{p.kicker}</p>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </article>
            ))}
          </div>

          <div className="archive-sources">
            <h3 className="archive-h">{archive.sources.title}</h3>
            <p className="archive-p muted">{archive.sources.note}</p>
            <ol className="sources-list">
              {archive.sources.items.map((s, i) => (
                // Los anclajes id="src-N" son los que usan las citas numeradas <Cite n={N} />.
                <li id={`src-${i + 1}`} key={s.href + i}><a href={s.href} rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ol>
          </div>
        </div>
      </details>
    </Section>
  );
}
