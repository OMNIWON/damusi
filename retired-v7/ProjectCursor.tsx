// Monta el TargetCursor SOLO en páginas de proyecto (Vox-e y simulador).
// Solo escritorio con ratón y sin "reducir movimiento" (rich). En teléfono, táctil o movimiento reducido
// no se descarga nada. Configuración obligatoria del encargo, en paleta Damusi.
import { lazy, Suspense } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const TargetCursor = lazy(() => import("./TargetCursor"));

export default function ProjectCursor() {
  const { rich } = useMotionPrefs();
  if (!rich) return null;
  return (
    <Suspense fallback={null}>
      <TargetCursor
        targetSelector=".cursor-target"
        cursorColor="#8B5CF6"
        cursorColorOnTarget="#C4B5FD"
        spinDuration={2}
        hoverDuration={0.2}
        parallaxOn={true}
        hideDefaultCursor={false}
        size={36}
        cornerSize={12}
        thickness={2}
        padding={6}
        matchRadius={true}
        dotSize={4}
        blendMode="normal"
        showLabel={true}
        clickEffect={true}
      />
    </Suspense>
  );
}
