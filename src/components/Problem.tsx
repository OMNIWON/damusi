// Sección "El problema y la solución": el restaurante en hora pico y por qué la respuesta
// es un SLM local con menú cerrado. La gráfica de memoria del ESP32 se fue al archivo.
import { Fragment } from "react";
import type { Content } from "@/content/types";
import Section, { SectionHead } from "./Section";

export default function Problem({ problem }: { problem: Content["problem"] }) {
  return (
    <Section id="problem" accent="lilac">
      <SectionHead id="problem" eyebrow={problem.eyebrow} title={problem.title} />
      <div className="problem-grid problem-grid-single">
        <div className="problem-text reveal">
          {problem.blocks.map(b => (
            <Fragment key={b.h}>
              <h3>{b.h}</h3>
              {b.p.map((para, i) => <p key={i}>{para}</p>)}
            </Fragment>
          ))}
          <div className="callout">
            <p className="callout-title">{problem.calloutTitle}</p>
            <p>{problem.callout}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
