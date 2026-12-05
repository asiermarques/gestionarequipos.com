// Ajusta el <head> estático de dist/index.html, que motivators-board genera en inglés.
// El título y el idioma ya los pone la app al arrancar, pero los buscadores y las previsualizaciones
// de enlaces leen el HTML sin ejecutar JS.
import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("./dist/index.html", import.meta.url);
const title = "Tablero de motivadores · Gestionar Equipos";
const description =
  "Ordena las cartas de motivadores de menos a más importante, marca cuáles se cumplen hoy y guarda el resultado como un enlace. Para one-to-ones, retrospectivas y sesiones de coaching.";

const html = readFileSync(file, "utf8")
  .replace(/<html lang="[^"]*">/, '<html lang="es">')
  .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
  .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`)
  .replace(/<meta name="color-scheme" content="[^"]*"/, '<meta name="color-scheme" content="light"')
  .replace(/You need to enable JavaScript to run this app\./, "Necesitas activar JavaScript para usar el tablero.");

writeFileSync(file, html);
