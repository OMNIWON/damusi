// Sección "Seguridad": qué hace este sitio para proteger a quien lo visita y qué se planea para Vox-e.
import type { Content } from "@/content/types";
import Section, { SectionHead } from "./Section";

export default function Security({ security }: { security: Content["security"] }) {
  return (
    <Section id="security" accent="purple" alt>
      <SectionHead id="security" eyebrow={security.eyebrow} title={security.title} />
      <div className="security-grid">
        <div className="security-col card spot reveal">
          <h3>{security.siteTitle}</h3>
          <ul className="checklist">{security.site.map((s, i) => <li key={i}>{s}</li>)}</ul>
          {/* Resumen de los encabezados reales que pone Cloudflare Pages (archivo public/_headers). */}
          <ul className="header-list" aria-label={security.headersAria}>
            <li><b>Strict-Transport-Security</b>: max-age=31536000; includeSubDomains; preload</li>
            <li><b>Content-Security-Policy</b>: default-src 'self'; connect-src 'none'; frame-ancestors 'none'; &hellip;</li>
            <li><b>X-Frame-Options</b>: DENY &middot; <b>X-Content-Type-Options</b>: nosniff</li>
            <li><b>Referrer-Policy</b>: strict-origin-when-cross-origin</li>
            <li><b>Permissions-Policy</b>: camera=(), microphone=(), geolocation=(), payment=()</li>
            <li><b>Cross-Origin-Opener-Policy</b>: same-origin &middot; <b>X-XSS-Protection</b>: 0</li>
          </ul>
        </div>
        <div className="security-col card spot reveal">
          <h3>{security.voxeTitle} <span className="muted">{security.planned}</span></h3>
          <ul className="checklist">{security.voxe.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      </div>
    </Section>
  );
}
