// "Sobre mí": la página está dedicada a Diego Alonso, no a una empresa inventada.
// Texto plano y sin foto de stock: lo importante es quién es y qué hace.
import type { HomeContent } from "@/content/types";
import Section, { SectionHead } from "./Section";

export default function About({ about }: { about: HomeContent["about"] }) {
  return (
    <Section id="about" accent="lilac" alt wrapClassName="about-v6">
      <SectionHead id="about" eyebrow={about.cmd} cmd title={about.title} lead={about.lead} />
      <div className="about-body">
        {about.body.map(t => <p key={t} className="reveal">{t}</p>)}
      </div>
    </Section>
  );
}
