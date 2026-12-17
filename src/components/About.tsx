// "Sobre mí" holográfico (V7). Idea tomada de un hero editorial con retrato de partículas, sin copiar
// marca, textos, fotos ni plantilla: titular gigante en capas, líneas de terminal y un "holograma".
// - El holograma es una ILUSTRACIÓN (silueta de ajolote) mientras Alonso no apruebe una foto suya.
//   No se inventa su rostro. Lo dice el pie de la imagen.
// - Escritorio con ratón: el canvas de partículas se descarga solo cuando "Sobre mí" se acerca a la pantalla.
// - Teléfono / táctil / movimiento reducido: imagen fija (WebP) con el mismo dibujo, sin descargar el canvas.
// - El texto nunca va encima de las partículas: columnas separadas, contraste alto.
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import Typed from "./Typed";

const HoloParticles = lazy(() => import("./HoloParticles"));
const SOURCE = "/assets/img/about-holo-source.png"; // silueta en grises que se convierte en partículas
const FALLBACK = "/assets/img/about-holo-fallback.webp"; // mismo dibujo ya hecho partículas (estático)

export default function About({ about }: { about: HomeContent["about"] }) {
  const { rich } = useMotionPrefs();
  const sectionRef = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  // Carga diferida: el canvas solo se descarga cuando la sección está a ~400 px de verse.
  useEffect(() => {
    if (!rich || !sectionRef.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "400px 0px" });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, [rich]);

  // Profundidad del titular: las capas se separan un poco siguiendo al ratón (solo escritorio, CSS `translate`).
  useEffect(() => {
    const el = sectionRef.current;
    if (!rich || !el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const box = el.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) return;
        el.style.setProperty("--hx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty("--hy", (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, [rich]);

  return (
    <section ref={sectionRef} className="section section-alt holo-about" id="about" data-accent="lilac" aria-labelledby="about-title">
      <div className="wrap">
        <div className="holo-grid">
          <div className="holo-copy">
            <p className="eyebrow cmd reveal"><Typed text={about.cmd} /></p>
            <h2 className="holo-title" id="about-title">
              <span className="sr-only">{about.title}</span>
              <span className="holo-word" aria-hidden="true">
                <span className="holo-layer holo-l3">{about.big}</span>
                <span className="holo-layer holo-l2">{about.big}</span>
                <span className="holo-layer holo-l1">{about.big}</span>
              </span>
            </h2>
            <dl className="holo-micro reveal">
              {about.micro.map(m => (
                <div key={m.k}><dt>&gt; {m.k}:</dt><dd>{m.v}</dd></div>
              ))}
            </dl>
            <div className="holo-body">
              {about.body.map(t => <p key={t} className="reveal">{t}</p>)}
            </div>
          </div>
          <figure className={`holo-art reveal${ready ? " is-live" : ""}`}>
            <img className="holo-fallback" src={FALLBACK} width={600} height={720} alt={about.artAlt} loading="lazy" decoding="async" />
            {rich && near ? (
              <Suspense fallback={null}>
                <HoloParticles src={SOURCE} onReady={onReady} />
              </Suspense>
            ) : null}
            <span className="holo-scan" aria-hidden="true" />
            <figcaption>{about.artNote}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
