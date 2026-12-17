// Pie de página. Las fuentes ([1]…[22]) viven ahora dentro del archivo ESP32 (Archive.tsx),
// que sigue poniendo los anclajes id="src-N" que usan las citas.
import type { FooterContent } from "@/content/types";

export default function Footer({ footer }: { footer: FooterContent }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p>{footer.line1}</p>
          <p>{footer.line2}</p>
        </div>
        <div className="footer-credits"><p>{footer.credits}</p></div>
      </div>
    </footer>
  );
}
