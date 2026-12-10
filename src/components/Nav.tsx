// Barra de navegación: logo, enlaces (a secciones o a otra página), EN/ES, contacto y menú en teléfono.
// La usan el inicio y la página de Vox-e, cada una con sus propios enlaces.
import { useEffect, useRef, useState } from "react";
import type { NavContent } from "@/content/types";
import LanguageSwitch from "./LanguageSwitch";

export default function Nav({ nav }: { nav: NavContent }) {
  const [open, setOpen] = useState(false); // menú abierto (solo teléfono / tablet)
  const [scrolled, setScrolled] = useState(false); // fondo sólido después de bajar un poco
  const [active, setActive] = useState<string | null>(null); // sección visible ahora
  const listRef = useRef<HTMLUListElement>(null);

  // Fondo del menú al hacer scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Qué sección se está viendo (para resaltar su enlace).
  useEffect(() => {
    const ids = [...nav.links.flatMap(l => (l.id ? [l.id] : [])), "contact"];
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(s => io.observe(s));
    const top = () => { if (window.scrollY < 200) setActive(null); };
    window.addEventListener("scroll", top, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", top); };
  }, [nav.links]);

  // Escape cierra el menú del teléfono.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className={`nav-shell wrap${open ? " nav-open" : ""}`} aria-label={nav.aria}>
        {/* Marca estilo terminal: "~/damusi" con el cursor del prompt. */}
        <a className="brand" href={nav.brandHref} aria-label={nav.brandAria}>
          <span className="brand-tilde" aria-hidden="true">~/</span>
          <span>damusi</span>
        </a>

        <ul className="nav-links" id="nav-links" ref={listRef} onClick={e => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
          {nav.links.map(l => (
            <li key={l.id ?? l.href}>
              <a href={l.id ? `#${l.id}` : l.href} aria-current={l.id && active === l.id ? "true" : undefined}>{l.label}</a>
            </li>
          ))}
          <li className="nav-contact-mobile"><a href={nav.contactHref}>{nav.contact}</a></li>
        </ul>

        <div className="nav-actions">
          <LanguageSwitch nav={nav} />
          <a className="btn btn-small btn-ghost nav-cta-desktop" href={nav.contactHref}>{nav.contact}</a>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? nav.menuClose : nav.menuOpen}
            onClick={() => setOpen(o => !o)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
