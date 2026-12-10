// Fuentes (las referencias numeradas [1]…[22]) y pie de página.
import type { Content, FooterContent } from "@/content/types";

export function Sources({ sources }: { sources: Content["sources"] }) {
  return (
    <section className="section" id="sources" data-accent="lilac" aria-labelledby="sources-title">
      <div className="wrap">
        <h2 className="sources-title" id="sources-title">{sources.title}</h2>
        <p className="sources-note">{sources.note}</p>
        <ol className="sources-list">
          {sources.items.map((s, i) => (
            <li id={`src-${i + 1}`} key={s.href + i}>
              <a href={s.href} rel="noopener noreferrer">{s.label}</a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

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
