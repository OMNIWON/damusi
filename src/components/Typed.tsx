// Texto "escrito a máquina" estilo terminal: cada letra aparece una tras otra (solo opacity, nada de width).
// Es la pieza del movimiento propio de Damusi: primero se escribe el comando, luego aparece el contenido.
// Accesible: el lector de pantalla lee el texto completo (sr-only); las letras sueltas están ocultas para él.
// El retraso de cada letra sale del CSS (nth-child), así no hay estilos inline y la CSP sigue estricta.
export default function Typed({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="typed" aria-hidden="true">
        {Array.from(text).map((ch, i) => (
          <span key={i}>{ch === " " ? "\u00A0" : ch}</span>
        ))}
      </span>
    </>
  );
}
