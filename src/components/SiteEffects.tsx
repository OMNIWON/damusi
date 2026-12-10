// Efectos globales (no dibuja nada visible, salvo la barra de progreso):
// 1) Lenis: SOLO suaviza el scroll, en escritorio y sin "reducir movimiento". No anima nada más.
// 2) "Prompt reveal", el movimiento propio de Damusi: cuando una sección entra en pantalla, primero se
//    "escribe" su línea de terminal ($ comando o # título) y después aparecen el título y el contenido, por capas.
//    - Solo transform + opacity, con transiciones CSS (se pueden interrumpir y revertir sin saltos).
//    - Escritorio: 500 ms, sube 16 px. Teléfono: 320 ms, sube 8 px. Movimiento reducido: nada.
//    - Lo que ya se ve al cargar NO se anima (el texto no brinca).
//    - Usa IntersectionObserver: sin GSAP, sin librerías, casi nada de JavaScript.
// 3) Barra de progreso de lectura (transform: scaleX).
import { useEffect, useRef } from "react";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const STEP_MS = 70; // separación entre capas
const AFTER_TYPING_MS = 260; // el contenido espera a que la línea de terminal termine de escribirse
const MAX_DELAY_MS = 700;

export default function SiteEffects() {
  const { mounted, reduced, rich } = useMotionPrefs();
  const barRef = useRef<HTMLSpanElement>(null);

  // 1) Lenis (scroll suave) solo en escritorio. Se descarga aparte (el teléfono nunca lo baja).
  useEffect(() => {
    if (!rich) return;
    let alive = true;
    let destroy: (() => void) | undefined;
    import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      const lenis = new Lenis({ autoRaf: true, anchors: { offset: -88 }, lerp: 0.12 });
      destroy = () => lenis.destroy();
    });
    return () => { alive = false; destroy?.(); };
  }, [rich]);

  // 2) Prompt reveal. Se marca con data-in (no con className) para que React no lo borre al re-renderizar.
  useEffect(() => {
    if (!mounted || reduced) return;
    const html = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const vh = window.innerHeight;
    els.forEach(el => { if (el.getBoundingClientRect().top < vh * 0.9) el.dataset.in = ""; });
    html.classList.add("motion-on");

    let batch: HTMLElement[] = [];
    let raf = 0;
    const flush = () => {
      raf = 0;
      batch.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      const typedFirst = batch[0]?.classList.contains("eyebrow");
      batch.forEach((el, i) => {
        const delay = i === 0 ? 0 : Math.min(MAX_DELAY_MS, (typedFirst ? AFTER_TYPING_MS : 0) + i * STEP_MS);
        el.style.transitionDelay = `${delay}ms`;
        el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
        el.dataset.in = "";
      });
      batch = [];
    };
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        batch.push(e.target as HTMLElement);
        io.unobserve(e.target);
      });
      if (batch.length && !raf) raf = requestAnimationFrame(flush);
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(el => { if (!("in" in el.dataset)) io.observe(el); });

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      html.classList.remove("motion-on");
      els.forEach(el => { delete el.dataset.in; el.style.transitionDelay = ""; });
    };
  }, [mounted, reduced]);

  // 3) Barra de progreso (escribe el transform directo, sin re-render de React).
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return <div className="page-progress" aria-hidden="true"><span ref={barRef} /></div>;
}
