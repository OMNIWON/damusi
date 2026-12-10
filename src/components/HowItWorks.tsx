// Sección "Cómo funciona Vox-e": seis tarjetas, una por paso.
import type { Content } from "@/content/types";
import Section, { SectionHead } from "./Section";
import FeatureCard from "./FeatureCard";

export default function HowItWorks({ how }: { how: Content["how"] }) {
  return (
    <Section id="how" accent="purple" alt>
      <SectionHead id="how" eyebrow={how.eyebrow} title={how.title} lead={how.lead} />
      <div className="feature-grid">
        {how.steps.map((s, i) => (
          <FeatureCard key={s.title} num={i + 1} title={s.title} where={s.where} visual={s.visual} sample={s.sample}>
            {s.body}
          </FeatureCard>
        ))}
      </div>
    </Section>
  );
}
