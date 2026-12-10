// Sección "Hoja de ruta": fases sin fechas prometidas.
import type { Content } from "@/content/types";
import Section, { SectionHead } from "./Section";

export default function Roadmap({ roadmap }: { roadmap: Content["roadmap"] }) {
  return (
    <Section id="roadmap" accent="lilac">
      <SectionHead id="roadmap" eyebrow={roadmap.eyebrow} title={roadmap.title} lead={roadmap.lead} />
      <ol className="roadmap">
        {roadmap.phases.map(p => (
          <li key={p.title} className={`phase reveal${p.status === "done" ? " is-done" : ""}${p.status === "next" ? " is-next" : ""}`}>
            <span className="phase-state">{p.state}</span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
