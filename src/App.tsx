// Estructura común de todas las páginas: salto al contenido, efectos globales, menú y pie.
// V6.2: sin Splash Cursor (la estela del ratón se quitó por pesada).
// El contenido de cada página (inicio o Vox-e) entra como "children" desde src/pages/.
import type { ReactNode } from "react";
import type { FooterContent, NavContent } from "@/content/types";
import { MotionProvider } from "@/hooks/useMotionPrefs";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SiteEffects from "@/components/SiteEffects";
import GlobalCursor from "@/components/GlobalCursor";

export default function Shell({ skip, nav, footer, children }: { skip: string; nav: NavContent; footer: FooterContent; children: ReactNode }) {
  return (
    <MotionProvider>
      <a className="skip-link" href="#main">{skip}</a>
      <SiteEffects />
      <Nav nav={nav} />
      <main id="main">{children}</main>
      <Footer footer={footer} />
      <GlobalCursor />
    </MotionProvider>
  );
}
