// Star Border (React Bits, MIT + Commons Clause) para los botones PRINCIPALES.
// Se usa el diseño CSS de Star Border (dos destellos que recorren el borde arriba y abajo),
// NO la versión nueva del registro, que dibuja cada botón en un <canvas> con un bucle de animación
// continuo: eso rompería la regla "un solo canvas animado en la página".
// - Solo transform + opacity (CSS), sin JavaScript de animación.
// - Con "reducir movimiento" el destello se queda quieto; el borde violeta se sigue viendo.
// - Sin estilos inline (la CSP los bloquea): colores y velocidad están en StarBorder.css.
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
// Su CSS (StarBorder.css) se importa en styles/index.css para que llegue con el HTML, sin parpadeo.

type Common = { children: ReactNode; className?: string };
type AsLink = Common & { as: "a" } & AnchorHTMLAttributes<HTMLAnchorElement>;
type AsButton = Common & { as?: "button" } & ButtonHTMLAttributes<HTMLButtonElement>;

export default function StarBorder(props: AsLink | AsButton) {
  const { children, className = "", as, ...rest } = props;
  const cls = `btn btn-primary star-border${className ? " " + className : ""}`;
  const inner = (
    <>
      <span className="star-border__glow star-border__glow--bottom" aria-hidden="true" />
      <span className="star-border__glow star-border__glow--top" aria-hidden="true" />
      <span className="star-border__inner">{children}</span>
    </>
  );
  if (as === "a") return <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>{inner}</a>;
  const b = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button className={cls} type={b.type ?? "button"} {...b}>{inner}</button>;
}
