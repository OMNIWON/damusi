// Anatomía de Vox-e (patrón "Fábrica", traducido a Damusi): diagrama ligero de las piezas
// del diseño actual. Nodos como botones conectados por una línea guía; al activar uno,
// su explicación simple (Feynman) se muestra debajo. HTML/CSS, sin canvas ni SVG pesado.
// Teclado: botones reales con aria-pressed. Táctil y reduced-motion: sin animación extra.
import { useState } from "react";
import type { Content } from "@/content/types";

export default function Anatomy({ anatomy }: { anatomy: Content["now"]["anatomy"] }) {
  const [active, setActive] = useState(0);
  const node = anatomy.nodes[active];
  return (
    <div className="anatomy card spot" role="group" aria-label="Anatomía de Vox-e">
      <ol className="anatomy-spine">
        {anatomy.nodes.map((n, i) => (
          <li key={n.id} className="anatomy-item">
            <button
              type="button"
              className={`anatomy-node${i === active ? " is-active" : ""}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="anatomy-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="anatomy-label">{n.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="anatomy-caption" role="status">
        <p className="anatomy-caption-label">{node.label}</p>
        <p className="anatomy-caption-text">{node.caption}</p>
      </div>
      <p className="anatomy-note">{anatomy.note}</p>
    </div>
  );
}
