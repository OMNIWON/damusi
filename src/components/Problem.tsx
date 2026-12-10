// Sección "El problema": texto + gráfica de memoria (cuánto necesita cada modelo vs. lo que tiene el ESP32).
import { Fragment, useEffect, useRef, useState } from "react";
import type { Content } from "@/content/types";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import Section, { SectionHead } from "./Section";

export default function Problem({ problem }: { problem: Content["problem"] }) {
  const { mounted, reduced } = useMotionPrefs();
  const chartRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  // Las barras crecen cuando la gráfica entra en pantalla (sin JS o con movimiento reducido ya están llenas).
  useEffect(() => {
    const el = chartRef.current;
    if (!mounted || reduced || !el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [mounted, reduced]);

  const animate = mounted && !reduced;
  const c = problem.chart;

  return (
    <Section id="problem" accent="lilac">
      <SectionHead id="problem" eyebrow={problem.eyebrow} title={problem.title} />
      <div className="problem-grid">
        <div className="problem-text reveal">
          {problem.blocks.map(b => (
            <Fragment key={b.h}>
              <h3>{b.h}</h3>
              {b.p.map((para, i) => <p key={i}>{para}</p>)}
            </Fragment>
          ))}
          <div className="callout">
            <p className="callout-title">{problem.calloutTitle}</p>
            <p>{problem.callout}</p>
          </div>
        </div>
        <figure
          ref={chartRef}
          className={`memory-chart card spot reveal${animate ? " chart-animate" : ""}${visible ? " is-visible" : ""}`}
          aria-labelledby="memory-title"
        >
          <figcaption>
            <span className="chart-title" id="memory-title">{c.title}</span>
            <span className="chart-sub">{c.sub}</span>
          </figcaption>
          <ul className="bars">
            {c.rows.map(r => (
              <li key={r.cls} className={`bar-row ${r.cls}${r.kind === "limit" ? " is-limit" : ""}${r.kind === "host" ? " is-host" : ""}`}>
                <span className="bar-label">{r.label}</span>
                <span className="bar-track" aria-hidden="true"><span className="bar-fill" /></span>
                <span className="bar-value">{r.value}</span>
              </li>
            ))}
          </ul>
          <p className="chart-note">{c.note}</p>
        </figure>
      </div>
    </Section>
  );
}
