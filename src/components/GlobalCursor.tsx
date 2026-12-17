// Cursor global de Damusi: UN solo TargetCursor montado en el layout (App.tsx), para todas las páginas
// (inicio, Vox-e, simulador, EN y ES) y todas sus secciones. Nada de un cursor por sección.
// - Solo escritorio con ratón y sin "reducir movimiento" (rich). En teléfono / táctil / movimiento reducido
//   no se descarga nada y el cursor normal del sistema queda igual.
// - El cursor normal SIEMPRE se ve (hideDefaultCursor={false}): si este JavaScript falla, no se pierde nada.
// - Suelto es un punto con un anillo pequeño; sobre algo clicable, las esquinas abrazan su rectángulo real.
import { lazy, Suspense } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const TargetCursor = lazy(() => import("./TargetCursor"));

// Todo lo interactivo, más lo marcado a mano con data-cursor. Para excluir algo: data-cursor="off".
export const CURSOR_TARGETS =
  'a[href], button, [role="button"], input:not([type="hidden"]), select, textarea, summary, label[for], [data-cursor]';

export default function GlobalCursor() {
  const { rich } = useMotionPrefs();
  if (!rich) return null;
  return (
    <Suspense fallback={null}>
      <TargetCursor
        targetSelector={CURSOR_TARGETS}
        cursorColor="#8B5CF6"
        cursorColorOnTarget="#C4B5FD"
        spinDuration={0}
        hoverDuration={0.2}
        parallaxOn={true}
        hideDefaultCursor={false}
        size={22}
        cornerSize={10}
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
