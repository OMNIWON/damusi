// Contenedor genérico de sección: pone el id (para el menú), el color de acento y el encabezado.
import type { ReactNode } from "react";
import type { Accent } from "@/content/types";
import Typed from "./Typed";

interface SectionProps {
  id: string;
  accent: Accent;
  alt?: boolean; // fondo alterno: negro un poco más claro, sin degradados
  className?: string;
  wrapClassName?: string;
  labelledBy?: string;
  children: ReactNode;
}

export default function Section({ id, accent, alt, className = "", wrapClassName = "", labelledBy, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`section${alt ? " section-alt" : ""}${className ? " " + className : ""}`}
      data-accent={accent}
      aria-labelledby={labelledBy ?? `${id}-title`}
    >
      <div className={`wrap${wrapClassName ? " " + wrapClassName : ""}`}>{children}</div>
    </section>
  );
}

// Encabezado de sección. La primera línea es una línea de terminal que se "escribe":
// - cmd=true  → "$ comando" (inicio: ls proyectos/, cat sobre-mi.txt…)
// - cmd=false → "# 01 · Problema" (comentario; así quedan los títulos de Vox-e sin cambiar su texto)
// Después aparecen el título y el párrafo, por capas (ver SiteEffects: "prompt reveal").
export function SectionHead({ id, eyebrow, title, lead, as = "header", cmd = false }: { id: string; eyebrow: string; title: string; lead?: ReactNode; as?: "header" | "div"; cmd?: boolean }) {
  const Tag = as;
  return (
    <Tag className={as === "header" ? "section-head" : "faq-intro"}>
      <p className={`eyebrow reveal${cmd ? " cmd" : ""}`}><Typed text={eyebrow} /></p>
      <h2 className="section-title reveal" id={`${id}-title`}>{title}</h2>
      {lead ? <p className="section-lead reveal">{lead}</p> : null}
    </Tag>
  );
}
