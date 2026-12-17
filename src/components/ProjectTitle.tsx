// Título de una página de proyecto (Vox-e, simulador):
// - Blur Text (React Bits) SOLO en el título principal, solo en escritorio; se descarga aparte.
// - Gradient Text (React Bits) SOLO en la palabra de acento: el estado ("en proceso", "terminado").
// Teléfono / movimiento reducido: texto normal y degradado estático (nada que descargar).
import { useEffect, useState, type ComponentType } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import GradientText from "./GradientText";

type Snap = Record<string, number>;
type BlurProps = { text: string; trigger: "load"; animateBy: "letters"; delay: number; stepDuration: number; className: string; animationFrom: Snap; animationTo: Snap[] };
const FROM = { opacity: 0, y: 16 };
const TO = [{ opacity: 1, y: 0 }];
const ACCENT = ["#DDD6FE", "#C4B5FD", "#8B5CF6", "#C4B5FD"];

export default function ProjectTitle({ title, stateLabel, state, travelName }: { title: string; stateLabel: string; state: string; travelName?: string }) {
  const { mounted, rich } = useMotionPrefs();
  const [Blur, setBlur] = useState<ComponentType<BlurProps> | null>(null);
  useEffect(() => {
    if (!rich) return;
    let alive = true;
    import("./BlurText").then(m => { if (alive) setBlur(() => m.default as unknown as ComponentType<BlurProps>); });
    return () => { alive = false; };
  }, [rich]);
  const pending = !mounted || (rich && !Blur);
  return (
    <>
      {/* travelName: view-transition-name compartido con la tarjeta del inicio, para que el
          título "viaje" en la transición de ruta (solo donde aplica, p. ej. Vox-e). */}
      <h1 className={`hero-title hero-l2${travelName ? ` ${travelName}` : ""}`} id="hero-title" data-pending={pending ? "" : undefined}>
        {rich && Blur ? (
          <Blur text={title} trigger="load" animateBy="letters" delay={40} stepDuration={0.4} className="title-line" animationFrom={FROM} animationTo={TO} />
        ) : (
          <span className="title-line">{title}</span>
        )}
      </h1>
      <p className="project-state hero-l3">
        <span className="status-arrow" aria-hidden="true">&gt;</span> {stateLabel}{" "}
        {rich ? (
          <GradientText className="grad-word" colors={ACCENT} animationSpeed={9} variant="linear" angle={100}>{state}</GradientText>
        ) : (
          <span className="grad-word grad-static">{state}</span>
        )}
      </p>
    </>
  );
}
