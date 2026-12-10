// Splash Cursor (React Bits) SOLO en escritorio con mouse y sin "reducir movimiento".
// En teléfono / táctil no se descarga ni se monta: se usa el toque normal.
// Colores de la paleta (morado oscuro, violeta, lila), intensidad baja para que no distraiga.
import { lazy, Suspense } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const SplashCursor = lazy(() => import("./SplashCursor"));

export default function CursorEffect() {
  const { rich } = useMotionPrefs();
  if (!rich) return null;
  return (
    <Suspense fallback={null}>
      <SplashCursor
        colors={["#4C1D95", "#7C3AED", "#8B5CF6", "#C4B5FD"]}
        rainbow={false}
        colorSpeed={0.4}
        intensity={0.28}
        size={0.7}
        force={0.8}
        swirl={2}
        trail={0.55}
        quality="low"
        clickSplash={false}
        intro={false}
        zIndex={90}
      />
    </Suspense>
  );
}
