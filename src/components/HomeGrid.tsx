// Fondo de la sección whoami (SOLO en el inicio): la rejilla ShapeGrid de React Bits.
// Es el único fondo animado de toda la web (ya no hay ShaderGradient ni Splash Cursor).
// - Escritorio con ratón: se desliza despacio en diagonal (speed 0.3) y las celdas reaccionan al ratón.
// - Teléfono / táctil: pausada (un solo dibujo estático), sin drift, sin hover y sin clic.
// - "Reducir movimiento": pausada y estática.
// - Se descarga aparte (lazy): mientras llega, se ve el fondo negro normal.
import { lazy, Suspense, useEffect, useState } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const ShapeGrid = lazy(() => import("./ShapeGrid"));

export default function HomeGrid() {
  const { mounted, rich } = useMotionPrefs();
  const [dpr, setDpr] = useState(1);
  useEffect(() => { setDpr(Math.min(window.devicePixelRatio || 1, 1.5)); }, []); // nunca más de 1.5x
  if (!mounted) return null; // el HTML pre-renderizado no trae canvas
  const paused = !rich; // móvil, táctil o movimiento reducido → quieta
  return (
    <div className="home-grid">
      <Suspense fallback={null}>
        <ShapeGrid
          shape="square"
          direction="diagonal"
          lineColor="#2E1065"
          hoverColor="#8B5CF6"
          hoverFillColor="#C4B5FD"
          fillOpacity={0.15}
          cellSize={48}
          speed={0.3}
          tiltX={0}
          tiltY={0}
          rainbow={false}
          radius={1.5}
          trail={0.4}
          glow={0.2}
          twinkle={0}
          fade={1}
          clickCascade={false}
          intro={!paused /* en pausa la intro dejaría la rejilla oculta: se dibuja completa */}
          opacity={0.6}
          backgroundColor="transparent"
          paused={paused}
          dpr={dpr}
        />
      </Suspense>
    </div>
  );
}
