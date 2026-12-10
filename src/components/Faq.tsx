// Preguntas frecuentes con <details>/<summary> nativos: se abren con teclado y funcionan sin JavaScript.
import type { Content } from "@/content/types";
import { SectionHead } from "./Section";

export default function Faq({ faq }: { faq: Content["faq"] }) {
  return (
    <section className="section faq" id="faq" data-accent="blue" aria-labelledby="faq-title">
      <div className="wrap faq-layout">
        <SectionHead id="faq" eyebrow={faq.eyebrow} title={faq.title} lead={faq.lead} as="div" />
        <div className="faq-list reveal">
          {faq.items.map(item => (
            <details key={item.q}>
              <summary>{item.q}<span className="plus" aria-hidden="true">+</span></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
