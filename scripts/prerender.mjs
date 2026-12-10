// Pre-render: mete el HTML de React dentro de las 4 páginas: inicio (EN/ES) y Vox-e (EN/ES).
// Así la página se ve completa sin esperar a JavaScript (y funciona aunque JS esté apagado).
// También revisa reglas de seguridad: nada de estilos inline ni scripts inline (la CSP los bloquearía).
import { readFile, writeFile, rm, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const ssrDir = resolve(root, "dist-ssr");
const entry = (await readdir(ssrDir)).find(f => /^entry-server\.(m?js)$/.test(f));
if (!entry) throw new Error("No se encontró dist-ssr/entry-server.js");
const { render } = await import(pathToFileURL(resolve(ssrDir, entry)).href);

const pages = [
  ["en", "home", resolve(root, "dist/index.html")],
  ["es", "home", resolve(root, "dist/es/index.html")],
  ["en", "voxe", resolve(root, "dist/vox-e/index.html")],
  ["es", "voxe", resolve(root, "dist/es/vox-e/index.html")],
  ["en", "sim", resolve(root, "dist/simulador/index.html")],
  ["es", "sim", resolve(root, "dist/es/simulador/index.html")],
];

for (const [lang, page, file] of pages) {
  if (!existsSync(file)) throw new Error(`Falta ${file}`);
  const template = await readFile(file, "utf8");
  if (!template.includes("<!--app-->")) throw new Error(`${file} no tiene el marcador <!--app-->`);
  const appHtml = render(lang, page);
  const html = template.replace("<!--app-->", appHtml);

  // Reglas de seguridad del HTML final:
  const inlineStyle = html.match(/<[^>]+\sstyle="[^"]*"[^>]*>/);
  if (inlineStyle) throw new Error(`Estilo inline en ${lang}: ${inlineStyle[0].slice(0, 160)}`);
  const inlineScript = html.match(/<script(?![^>]*\ssrc=)[^>]*>/i);
  if (inlineScript) throw new Error(`Script inline en ${lang}: ${inlineScript[0]}`);
  if (/\sdangerouslySetInnerHTML|javascript:/i.test(html)) throw new Error(`Patrón inseguro en ${lang}`);
  if (!html.includes('http-equiv="Content-Security-Policy"')) throw new Error(`Falta la CSP en ${lang}`);

  await writeFile(file, html, "utf8");
  console.log(`pre-render OK: ${lang}/${page} → ${file} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
}

await rm(ssrDir, { recursive: true, force: true }); // el código del servidor no se publica
