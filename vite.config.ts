import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(fileURLToPath(import.meta.url));

// Política de seguridad (CSP) que se mete en el HTML SOLO en el build de producción.
// En desarrollo Vite necesita scripts inline para recargar en caliente, por eso no se pone ahí.
// La misma política (más frame-ancestors) está en public/_headers para Cloudflare Pages.
const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; " +
  "connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; manifest-src 'self'; " +
  "worker-src 'none'; upgrade-insecure-requests";

function cspMeta(): Plugin {
  return {
    name: "damusi-csp-meta",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(
        "<!--csp-->",
        `<meta http-equiv="Content-Security-Policy" content="${CSP}">`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cspMeta()],
  resolve: {
    alias: { "@": path.resolve(root, "src") },
  },
  build: {
    // Los archivos con hash van a /static/ para poder cachearlos "para siempre".
    assetsDir: "static",
    target: "es2022",
    sourcemap: false,
    // Vite NO debe convertir nada en data: URLs (la CSP solo permite archivos propios).
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: path.resolve(root, "index.html"),
        es: path.resolve(root, "es/index.html"),
        voxe: path.resolve(root, "vox-e/index.html"),
        voxeEs: path.resolve(root, "es/vox-e/index.html"),
        sim: path.resolve(root, "simulador/index.html"),
        simEs: path.resolve(root, "es/simulador/index.html"),
      },
    },
  },
  // Vite inyecta este polyfill como código, no como script inline.
});
