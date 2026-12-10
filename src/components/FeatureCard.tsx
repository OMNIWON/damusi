// Tarjeta de un paso de "Cómo funciona": dibujo SVG simple + título + dónde corre + explicación.
import type { ReactNode } from "react";

export type Visual = "wave" | "wifi" | "text" | "intent" | "speaker" | "handoff";

// Dibujos hechos a mano en SVG (sin imágenes externas). Las clases fv-* les dan color con el acento.
function FeatureVisual({ visual, sample }: { visual: Visual; sample?: [string, string] }) {
  switch (visual) {
    case "wave":
      return (
        <svg viewBox="0 0 220 120"><g className="fv-fill">
          {[[40, 40, 40], [60, 25, 70], [80, 35, 50], [100, 15, 90], [120, 30, 60], [140, 42, 36], [160, 28, 64]].map(([x, y, h]) => (
            <rect key={x} className="wave-bar" x={x} y={y} width="8" height={h} rx="4" />
          ))}
        </g></svg>
      );
    case "wifi":
      return (
        <svg viewBox="0 0 220 120">
          <circle className="fv-fill" cx="110" cy="96" r="7" />
          <path className="fv-stroke wifi-arc" d="M88 78a32 32 0 0 1 44 0" />
          <path className="fv-stroke wifi-arc a2" d="M72 62a54 54 0 0 1 76 0" />
          <path className="fv-stroke wifi-arc a3" d="M56 46a76 76 0 0 1 108 0" />
        </svg>
      );
    case "text":
      return (
        <svg viewBox="0 0 220 120">
          <rect className="fv-soft" x="30" y="22" width="160" height="76" rx="10" />
          <text className="fv-text" x="46" y="52">{sample?.[0]}</text>
          <text className="fv-text" x="46" y="74">{sample?.[1]}</text>
          <rect className="fv-fill" x="166" y="62" width="3" height="16" />
        </svg>
      );
    case "intent":
      return (
        <svg viewBox="0 0 220 120">
          <rect className="fv-soft" x="20" y="24" width="84" height="28" rx="14" /><text className="fv-text" x="34" y="43">add_item</text>
          <rect className="fv-soft" x="116" y="24" width="84" height="28" rx="14" /><text className="fv-text" x="136" y="43">qty: 2</text>
          <rect className="fv-stroke" x="46" y="68" width="128" height="28" rx="14" /><text className="fv-text" x="64" y="87">chicken_taco</text>
        </svg>
      );
    case "speaker":
      return (
        <svg viewBox="0 0 220 120">
          <path className="fv-stroke" d="M70 50h18l24-20v60l-24-20H70z" />
          <path className="fv-stroke wifi-arc" d="M128 46a20 20 0 0 1 0 28" />
          <path className="fv-stroke wifi-arc a2" d="M140 36a34 34 0 0 1 0 48" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 120">
          <circle className="fv-soft" cx="70" cy="48" r="14" />
          <path className="fv-soft" d="M44 96c4-16 14-24 26-24s22 8 26 24" />
          <path className="fv-stroke" d="M112 60h52m-14-14 14 14-14 14" />
          <circle className="fv-stroke" cx="184" cy="48" r="14" />
          <path className="fv-stroke" d="M158 96c4-16 14-24 26-24s22 8 26 24" />
        </svg>
      );
  }
}

interface FeatureCardProps {
  num: number;
  title: string;
  where: string;
  visual: Visual;
  sample?: [string, string];
  children: ReactNode;
}

export default function FeatureCard({ num, title, where, visual, sample, children }: FeatureCardProps) {
  return (
    <article className="feature-card card lift spot reveal">
      <div className="feature-visual" aria-hidden="true">
        <FeatureVisual visual={visual} sample={sample} />
      </div>
      <div className="feature-body">
        <div className="feature-top"><h3>{title}</h3><span className="feature-num">{String(num).padStart(2, "0")}</span></div>
        <span className="feature-where">{where}</span>
        <p>{children}</p>
      </div>
    </article>
  );
}
