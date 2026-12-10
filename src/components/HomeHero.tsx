// Inicio limpio, estilo terminal lo-fi. Una sola idea por pantalla:
//   $ whoami → Damusi → Diego Alonso Martínez Calvillo → $ estado → "> proyecto en proceso: vox-e_"
// Entrada con profundidad: el fondo se acerca despacio y las líneas se "escriben" una tras otra (CSS puro,
// funciona aunque JavaScript no cargue). Al bajar, el texto se aleja (scroll-driven CSS, solo escritorio).
// Fondo: ShapeGrid (React Bits), el único fondo animado de la web y solo aquí (ver HomeGrid.tsx).
// Escritorio: título con Blur Text (React Bits) + "vox-e" con Gradient Text. Botón principal con Star Border.
// Teléfono / movimiento reducido: el mismo contenido, rejilla quieta, sin descargar nada pesado.
import { useEffect, useState, type ComponentType } from "react";
import type { HomeContent } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import GradientText from "./GradientText";
import Typed from "./Typed";
import HomeGrid from "./HomeGrid";
import StarBorder from "./StarBorder";

type Snap = Record<string, number>;
type BlurProps = {
  text: string; trigger: "load"; animateBy: "letters"; delay: number; stepDuration: number; className: string;
  animationFrom: Snap; animationTo: Snap[];
};

// Solo transform + opacity (sin blur): las letras de "Damusi" suben y aparecen, una tras otra.
const LETTER_FROM = { opacity: 0, y: 18 };
const LETTER_TO = [{ opacity: 1, y: 0 }];
const ACCENT_COLORS = ["#DDD6FE", "#C4B5FD", "#8B5CF6", "#C4B5FD"];

export default function HomeHero({ hero, voxeHref }: { hero: HomeContent["hero"]; voxeHref: string }) {
  const { mounted, rich } = useMotionPrefs();
  const [Blur, setBlur] = useState<ComponentType<BlurProps> | null>(null);
  useEffect(() => {
    if (!rich) return;
    let alive = true;
    import("./BlurText").then(m => { if (alive) setBlur(() => m.default as unknown as ComponentType<BlurProps>); });
    return () => { alive = false; };
  }, [rich]);
  // Mientras se descarga Blur Text (solo escritorio) el título queda oculto por CSS, para que no brinque.
  const pending = !mounted || (rich && !Blur);

  return (
    <section className="hero home-hero" id="top" data-accent="lilac" aria-labelledby="hero-title">
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-depth">
          <div className="hero-static-bg" />
          <HomeGrid />
        </div>
        <div className="hero-shade" />
      </div>

      <div className="hero-copy wrap">
        <p className="term-line hero-l1"><Typed text={hero.whoami} /></p>
        <h1 className="hero-title hero-l2" id="hero-title" data-pending={pending ? "" : undefined}>
          {rich && Blur ? (
            <Blur text={hero.name} trigger="load" animateBy="letters" delay={55} stepDuration={0.42} className="title-line"
              animationFrom={LETTER_FROM} animationTo={LETTER_TO} />
          ) : (
            <span className="title-line title-static">{hero.name}</span>
          )}
        </h1>
        <p className="hero-person hero-l3">{hero.person}</p>
        <p className="hero-role hero-l3b">{hero.role}</p>

        <p className="term-line hero-l4"><Typed text={hero.statusCmd} /></p>
        <p className="hero-status hero-l5">
          <span className="status-arrow" aria-hidden="true">&gt;</span> {hero.statusLabel}{" "}
          <a className="status-project" href={voxeHref}>
            {rich ? (
              <GradientText className="grad-word" colors={ACCENT_COLORS} animationSpeed={9} variant="linear" angle={100}>
                {hero.statusProject}
              </GradientText>
            ) : (
              <span className="grad-word grad-static">{hero.statusProject}</span>
            )}
          </a>
          <span className="caret" aria-hidden="true">_</span>
        </p>

        <div className="hero-actions hero-l6">
          <StarBorder as="a" href="#projects">{hero.ctaProjects}</StarBorder>
          <a className="btn btn-ghost" href={voxeHref}>{hero.ctaVoxe} <span className="arrow" aria-hidden="true">&rarr;</span></a>
        </div>
      </div>
    </section>
  );
}
