// Gráfica de memoria (cuánto necesita cada modelo vs. lo que tiene cada ubicación).
// Viviía dentro de "Problem"; ahora es del archivo ESP32. Barras que crecen cuando entra
// en pantalla (IntersectionObserver); sin JS o con movimiento reducido ya están llenas.
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

export default function MemoryChart({ chart, titleId }: { chart: Content["archive"]["chart"]; titleId: string }) {
  const { mounted, reduced } = useMotionPrefs();
  const chartRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = chartRef.current;
    if (!mounted || reduced || !el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [mounted, reduced]);

  const animate = mounted && !reduced;
  return (
    <figure
      ref={chartRef}
      className={`memory-chart card spot reveal${animate ? " chart-animate" : ""}${visible ? " is-visible" : ""}`}
      aria-labelledby={titleId}
    >
      <figcaption>
        <span className="chart-title" id={titleId}>{chart.title}</span>
        <span className="chart-sub">{chart.sub}</span>
      </figcaption>
      <ul className="bars">
        {chart.rows.map(r => (
          <li key={r.cls} className={`bar-row ${r.cls}${r.kind === "limit" ? " is-limit" : ""}${r.kind === "host" ? " is-host" : ""}`}>
            <span className="bar-label">{r.label}</span>
            <span className="bar-track" aria-hidden="true"><span className="bar-fill" /></span>
            <span className="bar-value">{r.value}</span>
          </li>
        ))}
      </ul>
      <p className="chart-note">{chart.note}</p>
    </figure>
  );
}
