// Retrato holográfico de partículas (canvas 2D, sin WebGL ni librerías), SOLO en "Sobre mí" del inicio.
// Técnica: se lee una imagen pequeña (silueta en grises) y cada píxel claro se vuelve un punto
// morado, lila, blanco hueso o dorado. Los puntos se "arman" al aparecer, siguen un poco al ratón (parallax),
// respiran suave y una línea de barrido los ilumina, como un holograma.
// Hoy la imagen es una silueta de ajolote (provisional). Si Alonso aprueba su foto, basta con cambiar `src`
// por una versión en grises de su retrato: el mismo código la convierte en partículas.
// Rendimiento: ~2,900 puntos con fillRect, resolución máx. 1.5x, se detiene cuando no se ve o la pestaña
// está oculta. Solo se descarga en escritorio con ratón y sin "reducir movimiento".
import { useEffect, useRef } from "react";

const SAMPLE_W = 240;
const SAMPLE_H = 288;
const STEP = 3;
const COLORS = ["#8B5CF6", "#C4B5FD", "#7C3AED", "#F5F1E8"]; // morado, lila, violeta, blanco hueso
const GOLD = "#D4A84B";

interface Dot { x: number; y: number; sx: number; sy: number; z: number; r: number; a: number; c: number; ph: number }

export default function HoloParticles({ src, onReady }: { src: string; onReady?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let alive = true;
    let raf = 0;
    let visible = true;
    let dots: Dot[] = [];
    let byColor: Dot[][] = [];
    let w = 0, h = 0, scale = 1, ox = 0, oy = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -9999, py: -9999 };
    let start = 0;

    // Tamaño del canvas = tamaño de su caja, con resolución máxima de 1.5x.
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = box.width; h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.min(w / SAMPLE_W, h / SAMPLE_H);
      ox = (w - SAMPLE_W * scale) / 2;
      oy = (h - SAMPLE_H * scale) / 2;
    };

    // Lee la imagen y crea los puntos (cada punto recuerda de dónde sale para la animación de armado).
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    img.onload = () => {
      if (!alive) return;
      const off = document.createElement("canvas");
      off.width = SAMPLE_W; off.height = SAMPLE_H;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, SAMPLE_W, SAMPLE_H);
      const data = octx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
      const list: Dot[] = [];
      for (let y = 0; y < SAMPLE_H; y += STEP) {
        for (let x = 0; x < SAMPLE_W; x += STEP) {
          const v = data[(y * SAMPLE_W + x) * 4] / 255;
          if (v < 0.12) continue;
          const far = Math.abs(x - SAMPLE_W / 2) / (SAMPLE_W / 2);
          let c: number;
          if (v > 0.93 && far > 0.42 && Math.random() < 0.6) c = COLORS.length; // dorado en las puntas
          else {
            const r = Math.random() * (10.2 + v * 2);
            c = r < 4 ? 0 : r < 7 ? 1 : r < 9 ? 2 : 3;
          }
          const ang = Math.random() * Math.PI * 2;
          const rad = 0.6 + Math.random() * 0.6;
          list.push({
            x: x + (Math.random() - 0.5) * 1.8, y: y + (Math.random() - 0.5) * 1.8,
            sx: SAMPLE_W / 2 + Math.cos(ang) * SAMPLE_W * rad, sy: SAMPLE_H / 2 + Math.sin(ang) * SAMPLE_H * rad,
            z: 0.3 + Math.random() * 0.7, r: 0.9 + 1.3 * v, a: 0.35 + 0.65 * v, c, ph: Math.random() * Math.PI * 2,
          });
        }
      }
      dots = list;
      byColor = [...COLORS, GOLD].map((_, i) => list.filter(d => d.c === i));
      resize();
      start = performance.now();
      onReady?.();
      wake();
    };

    const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

    // Un cuadro: armado (1.4 s), parallax con el ratón, respiración, barrido y empuje suave cerca del ratón.
    const frame = (now: number) => {
      raf = 0;
      if (!alive || !visible || !dots.length) return;
      const t = (now - start) / 1000;
      const k = ease(t / 1.4);
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      const sweep = ((t * 70) % (h + 120)) - 60; // línea de barrido que baja
      ctx.clearRect(0, 0, w, h);
      const fill = [...COLORS, GOLD];
      for (let ci = 0; ci < byColor.length; ci++) {
        ctx.fillStyle = fill[ci];
        const group = byColor[ci];
        for (let i = 0; i < group.length; i++) {
          const d = group[i];
          let X = ox + (d.sx + (d.x - d.sx) * k) * scale + mouse.x * 10 * d.z;
          let Y = oy + (d.sy + (d.y - d.sy) * k) * scale + mouse.y * 8 * d.z + Math.sin(t * 1.3 + d.ph) * 0.7;
          const dx = X - mouse.px, dy = Y - mouse.py;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 3600) {
            const push = (1 - Math.sqrt(dist2) / 60) * 9;
            const inv = 1 / (Math.sqrt(dist2) || 1);
            X += dx * inv * push; Y += dy * inv * push;
          }
          const lit = Math.abs(Y - sweep) < 14 ? 0.35 : 0;
          ctx.globalAlpha = Math.min(1, d.a * (0.25 + 0.75 * k) + lit);
          const s = d.r;
          ctx.fillRect(X - s / 2, Y - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf && alive && visible) raf = requestAnimationFrame(frame); };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.px = e.clientX - box.left;
      mouse.py = e.clientY - box.top;
      mouse.tx = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2)));
      mouse.ty = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2)));
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
    io.observe(canvas);
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const onVis = () => { visible = !document.hidden; if (visible) wake(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
    };
  }, [src, onReady]);

  return <canvas ref={canvasRef} className="holo-canvas" aria-hidden="true" />;
}
