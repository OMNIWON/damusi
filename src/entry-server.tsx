// Entrada del pre-render (solo se usa al construir, en Node): convierte cada página en HTML estático
// para que se vea completa sin esperar a JavaScript, y para que Google la lea bien.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import HomePage from "./pages/HomePage";
import VoxePage from "./pages/VoxePage";
import SimPage from "./pages/SimPage";
import simEn from "./content/sim-en";
import simEs from "./content/sim-es";
import homeEn from "./content/home-en";
import homeEs from "./content/home-es";
import en from "./content/en";
import es from "./content/es";
import type { Lang } from "./content/types";

export type Page = "home" | "voxe" | "sim";

export function render(lang: Lang, page: Page): string {
  const node =
    page === "sim"
      ? <SimPage c={lang === "es" ? simEs : simEn} />
      : page === "voxe"
      ? <VoxePage c={lang === "es" ? es : en} />
      : <HomePage c={lang === "es" ? homeEs : homeEn} />;
  return renderToString(<StrictMode>{node}</StrictMode>);
}
