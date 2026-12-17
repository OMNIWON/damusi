// Página del PROYECTO Vox-e (/vox-e/ y /es/vox-e/).
// Coherencia 2026: producto primero — problema/solución, flujo real, anatomía, estado y
// puertas, demo, hoja de ruta, seguridad, preguntas — y la investigación ESP32 como archivo
// histórico colapsado al final, con sus fuentes.
import type { Content } from "@/content/types";
import Shell from "@/App";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import VoxeNow from "@/components/VoxeNow";
import Demo from "@/components/Demo";
import Roadmap from "@/components/Roadmap";
import Security from "@/components/Security";
import Faq from "@/components/Faq";
import Archive from "@/components/Archive";

export default function VoxePage({ c }: { c: Content }) {
  return (
    <Shell skip={c.skip} nav={c.nav} footer={c.footer}>
      <Hero hero={c.hero} backHref={`${c.nav.brandHref}#projects`} />
      <Problem problem={c.problem} />
      <VoxeNow now={c.now} />
      <Demo demo={c.demo} lang={c.lang} />
      <Roadmap roadmap={c.roadmap} />
      <Security security={c.security} />
      <Faq faq={c.faq} />
      <Archive archive={c.archive} />
    </Shell>
  );
}
