// Fondo 3D animado del hero (ShaderGradient, MIT). SOLO se carga en escritorio con mouse
// y sin "reducir movimiento": este archivo va en un chunk aparte (lazy), el teléfono nunca lo descarga.
// - Un solo fondo animado, forma "plane", movimiento lento, colores de la paleta.
// - Máximo 30 cuadros por segundo y en pausa cuando el hero no se ve (ahorra batería y GPU).
// - lightType "3d": no descarga mapas HDR de internet (la CSP bloquearía esa petición de todas formas).
import { useEffect, useRef, useState } from "react";
import { useThree } from "@react-three/fiber";
import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";

const FPS = 30;

// Toma el control del reloj de React Three Fiber y dibuja a 30 FPS como máximo.
function FrameLimiter({ running }: { running: React.RefObject<boolean> }) {
  const setFrameloop = useThree(s => s.setFrameloop);
  const advance = useThree(s => s.advance);

  useEffect(() => {
    setFrameloop("never"); // ya no dibuja solo en cada frame del monitor
    const step = 1000 / FPS;
    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!running.current) return; // hero fuera de pantalla: pausa
      if (t - last < step) return;
      last = t;
      advance(t / 1000); // R3F espera segundos
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [setFrameloop, advance, running]);

  return null;
}

export default function HeroBackground() {
  const hostRef = useRef<HTMLDivElement>(null);
  const running = useRef(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(([e]) => { running.current = e.isIntersecting; });
    io.observe(host);
    const t = window.setTimeout(() => setReady(true), 250); // aparece suave encima del gradiente estático
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);

  return (
    <div ref={hostRef} className={`hero-3d${ready ? " is-ready" : ""}`}>
      <ShaderGradientCanvas pixelDensity={1} fov={45} pointerEvents="none" powerPreference="low-power" lazyLoad={false}>
        <ShaderGradient
          control="props"
          type="plane"
          animate="on"
          uSpeed={0.12}
          uStrength={3.2}
          uDensity={1.2}
          uFrequency={5.5}
          uAmplitude={1}
          positionX={-1.4}
          positionY={0}
          positionZ={0}
          rotationX={0}
          rotationY={10}
          rotationZ={50}
          color1="#7C3AED"
          color2="#2E1065"
          color3="#C4B5FD"
          reflection={0.1}
          cAzimuthAngle={180}
          cPolarAngle={90}
          cDistance={2.4}
          cameraZoom={1}
          lightType="3d"
          brightness={1.1}
          grain="off"
          enableTransition={false}
        />
        <FrameLimiter running={running} />
      </ShaderGradientCanvas>
    </div>
  );
}
