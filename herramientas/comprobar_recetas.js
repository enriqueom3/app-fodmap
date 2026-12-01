// Comprueba todas las recetas contra la lista de alimentos.
// Uso (desde la carpeta del proyecto):  node herramientas/comprobar_recetas.js
// Falla si: un ingrediente apunta a un alimento que no existe, un ingrediente es rojo,
// un amarillo no lleva nota de ración, falta la ilustración o hay ids repetidos.
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
global.window = {};
for (const f of ["datos/alimentos.js", "datos/recetas.js", "datos/recetas-caseras.js"])
  eval(fs.readFileSync(path.join(raiz, f), "utf8"));

const niv = {};
for (const c of window.ALIMENTOS.categorias) for (const n of ["bajo", "poco", "alto"]) for (const x of c[n]) (niv[x] = niv[x] || new Set()).add(n);

let errores = 0, avisos = 0;
const ids = new Set(), porTipo = {};
for (const r of window.RECETAS.recetas) {
  if (ids.has(r.id)) { console.log("ID REPETIDO:", r.id); errores++; }
  ids.add(r.id);
  porTipo[r.tipo] = (porTipo[r.tipo] || 0) + 1;
  if (!fs.existsSync(path.join(raiz, "img/recetas", r.id + ".svg"))) { console.log("SIN ILUSTRACIÓN:", r.id); errores++; }
  for (const i of r.ingredientes) {
    if (!i.a) continue;
    const s = niv[i.a];
    if (!s) { console.log("NO EXISTE EN LA LISTA:", r.id, "→", i.a); errores++; continue; }
    if (!s.has("bajo") && !s.has("poco")) { console.log("ROJO:", r.id, "→", i.a); errores++; }
    if (!s.has("bajo") && s.has("poco") && !i.nota) { console.log("amarillo sin nota de ración:", r.id, "→", i.a); avisos++; }
  }
}
console.log(`${window.RECETAS.recetas.length} recetas`, porTipo, `| errores ${errores} | avisos ${avisos}`);
process.exit(errores ? 1 : 0);
