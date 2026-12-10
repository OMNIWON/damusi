// Página de INICIO: Damusi como portafolio de Diego Alonso.
// Inicio limpio (terminal) → proyectos (5 tarjetas, Vox-e destacado) → sobre mí → contacto.
import type { HomeContent } from "@/content/types";
import Shell from "@/App";
import HomeHero from "@/components/HomeHero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function HomePage({ c }: { c: HomeContent }) {
  const voxeHref = c.projects.items.find(p => p.featured)?.href ?? (c.lang === "es" ? "/es/vox-e/" : "/vox-e/");
  return (
    <Shell skip={c.skip} nav={c.nav} footer={c.footer}>
      <HomeHero hero={c.hero} voxeHref={voxeHref} />
      <Projects projects={c.projects} />
      <About about={c.about} />
      <Contact contact={c.contact} />
    </Shell>
  );
}
