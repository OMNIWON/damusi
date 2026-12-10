// Entrada del navegador: "hidrata" el HTML que ya viene pre-renderizado (no lo vuelve a dibujar desde cero).
// Cada página descarga solo lo suyo: el inicio no baja el demo de Vox-e, y solo se baja el idioma de la página.
import { StrictMode, type ReactElement } from "react";
import { hydrateRoot } from "react-dom/client";
import "./styles/index.css";

const html = document.documentElement;
const isEs = html.lang === "es";
const isVoxe = html.dataset.page === "voxe";
const isSim = html.dataset.page === "sim";

let page: ReactElement;
if (isSim) {
  const [{ default: SimPage }, { default: c }] = await Promise.all([
    import("./pages/SimPage"),
    isEs ? import("./content/sim-es") : import("./content/sim-en"),
  ]);
  page = <SimPage c={c} />;
} else if (isVoxe) {
  const [{ default: VoxePage }, { default: c }] = await Promise.all([
    import("./pages/VoxePage"),
    isEs ? import("./content/es") : import("./content/en"),
  ]);
  page = <VoxePage c={c} />;
} else {
  const [{ default: HomePage }, { default: c }] = await Promise.all([
    import("./pages/HomePage"),
    isEs ? import("./content/home-es") : import("./content/home-en"),
  ]);
  page = <HomePage c={c} />;
}

const root = document.getElementById("root");
if (root) hydrateRoot(root, <StrictMode>{page}</StrictMode>);
