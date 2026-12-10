// Página del PROYECTO Vox-e (/vox-e/ y /es/vox-e/): todo lo que en la V5 ocupaba el inicio,
// encapsulado aquí sin cambiar su contenido: problema, cómo funciona, arquitectura, demo, hoja de ruta,
// seguridad, preguntas del ESP32 y fuentes.
import type { Content } from "@/content/types";
import Shell from "@/App";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import Architecture from "@/components/ArchitectureDiagram";
import Demo from "@/components/Demo";
import Roadmap from "@/components/Roadmap";
import Security from "@/components/Security";
import Faq from "@/components/Faq";
import { Sources } from "@/components/Footer";
import ProjectCursor from "@/components/ProjectCursor";

export default function VoxePage({ c }: { c: Content }) {
  return (
    <Shell skip={c.skip} nav={c.nav} footer={c.footer}>
      <Hero hero={c.hero} backHref={`${c.nav.brandHref}#projects`} />
      <Problem problem={c.problem} />
      <HowItWorks how={c.how} />
      <Architecture arch={c.arch} />
      <Demo demo={c.demo} lang={c.lang} />
      <Roadmap roadmap={c.roadmap} />
      <Security security={c.security} />
      <Faq faq={c.faq} />
      <Sources sources={c.sources} />
      <ProjectCursor />
    </Shell>
  );
}
