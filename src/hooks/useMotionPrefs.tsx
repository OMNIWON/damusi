// Decide qué versión de las animaciones usar: la completa (escritorio) o la simple (teléfono / táctil).
// Se detecta con media queries reales (ancho + tipo de puntero), nunca con el user-agent.
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// Escritorio = pantalla ancha Y mouse/trackpad (puntero fino que puede hacer hover).
export const DESKTOP_QUERY = "(min-width: 961px) and (hover: hover) and (pointer: fine)";
export const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

export interface MotionPrefs {
  mounted: boolean; // false en el HTML pre-renderizado y en el primer render del navegador
  desktop: boolean; // true solo en escritorio con mouse
  reduced: boolean; // true si la persona pidió "reducir movimiento" en su sistema
  rich: boolean; // atajo: escritorio Y sin movimiento reducido → animaciones completas
}

// Valor seguro por defecto: sin animaciones pesadas (así es el HTML estático).
const SAFE: MotionPrefs = { mounted: false, desktop: false, reduced: true, rich: false };
const MotionContext = createContext<MotionPrefs>(SAFE);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<MotionPrefs>(SAFE);

  useEffect(() => {
    const desktopMq = window.matchMedia(DESKTOP_QUERY);
    const reducedMq = window.matchMedia(REDUCED_QUERY);
    const update = () => {
      const desktop = desktopMq.matches;
      const reduced = reducedMq.matches;
      setPrefs({ mounted: true, desktop, reduced, rich: desktop && !reduced });
    };
    update();
    desktopMq.addEventListener("change", update);
    reducedMq.addEventListener("change", update);
    return () => {
      desktopMq.removeEventListener("change", update);
      reducedMq.removeEventListener("change", update);
    };
  }, []);

  return <MotionContext.Provider value={prefs}>{children}</MotionContext.Provider>;
}

export const useMotionPrefs = () => useContext(MotionContext);
