// Decay Card (React Bits, MIT + Commons Clause) para las FOTOS de proyectos, adaptada a Damusi.
// Del componente original se conserva: la tarjeta-imagen, el seguimiento suave del ratón
// (traslado + giro pequeño con suavizado exponencial, "travel" y "tilt") y la leyenda encima.
// Lo que NO se usa: su shader WebGL de "decaimiento". El encargo prohíbe componentes con WebGL o canvas
// pesado, así que el efecto es solo transform + opacity:
//   - la foto se mueve dentro de su marco (nunca se sale, porque está un poco ampliada),
//   - un velo lila aparece con opacity mientras el ratón está encima.
// Escritorio: efecto suave (~250 ms en asentarse). Teléfono / táctil / "reducir movimiento": estática.
// La imagen es un <img> normal: WebP, width/height, alt (EN/ES) y lazy loading (salvo la primera).
import { useEffect, useRef, type ReactNode } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

interface DecayCardProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: ReactNode;
  eager?: boolean; // true solo para la primera imagen de la página
  travel?: number; // px máximos de traslado
  tilt?: number; // grados máximos de giro
  className?: string;
  children?: ReactNode; // extras dentro del marco (por ejemplo, la etiqueta de la placa)
  cursorLabel?: string; // si se da, el cursor global se engancha a la foto (data-cursor) con esa etiqueta
}

const soften = (value: number, bound: number) => Math.max(-bound, Math.min(bound, value));

export default function DecayCard({ src, width, height, alt, caption, eager, travel = 8, tilt = 1.2, className = "", children, cursorLabel }: DecayCardProps) {
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLImageElement>(null);
  const veilRef = useRef<HTMLSpanElement>(null);
  const { rich } = useMotionPrefs();

  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    const veil = veilRef.current;
    if (!rich || !root || !media || !veil) return; // teléfono o movimiento reducido: nada se mueve
    const st = { x: 0, y: 0, r: 0, level: 0, tx: 0, ty: 0, tr: 0, want: 0 };
    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const follow = 1 - Math.exp(-dt / 0.08); // ~250 ms para llegar (rango 150-300 ms)
      st.x += (st.tx - st.x) * follow;
      st.y += (st.ty - st.y) * follow;
      st.r += (st.tr - st.r) * follow;
      st.level += (st.want - st.level) * follow;
      media.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotate(${st.r.toFixed(3)}deg) scale(1.06)`;
      veil.style.opacity = st.level.toFixed(3);
      const moving = Math.abs(st.tx - st.x) + Math.abs(st.ty - st.y) + Math.abs(st.tr - st.r) + Math.abs(st.want - st.level) > 0.01;
      if (moving) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      st.tx = soften(nx * travel, travel);
      st.ty = soften(ny * travel, travel);
      st.tr = nx * tilt;
      st.want = 1;
      wake();
    };
    const onLeave = () => { st.tx = 0; st.ty = 0; st.tr = 0; st.want = 0; wake(); };
    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      media.style.transform = "";
      veil.style.opacity = "";
    };
  }, [rich, travel, tilt]);

  return (
    <figure ref={rootRef} className={`decay-card${className ? " " + className : ""}`} data-cursor={cursorLabel ? "" : undefined} data-cursor-label={cursorLabel}>
      <img
        ref={mediaRef}
        className="decay-card__media"
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
      <span ref={veilRef} className="decay-card__veil" aria-hidden="true" />
      {children}
      {caption ? <figcaption className="decay-card__content">{caption}</figcaption> : null}
    </figure>
  );
}
