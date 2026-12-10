// Botón EN / ES. Cada idioma es una página estática (/ y /es/, /vox-e/ y /es/vox-e/), así que es un enlace normal:
// funciona sin JavaScript y cada idioma tiene su propia URL para Google.
import type { NavContent } from "@/content/types";

export default function LanguageSwitch({ nav }: { nav: NavContent }) {
  const other = nav.otherLang;
  const otherLang = other.code.toLowerCase();
  return (
    <div className="lang-switch" role="group" aria-label={nav.langAria}>
      <span aria-current="page" lang={nav.currentCode.toLowerCase()}>{nav.currentCode}</span>
      <a href={other.href} hrefLang={otherLang} lang={otherLang} aria-label={other.aria}>
        {other.code}
      </a>
    </div>
  );
}
