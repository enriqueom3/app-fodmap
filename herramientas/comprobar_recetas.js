// Comprueba todas las recetas contra la lista de alimentos.
// Uso (desde la carpeta del proyecto):  node herramientas/comprobar_recetas.js
// Falla si: un ingrediente apunta a un alimento que no existe, un ingrediente es rojo,
// un amarillo no lleva nota de ración, falta la ilustración, hay ids repetidos,
// o la tabla de sustituciones (datos/sustituciones.js) apunta a algo que no existe o no es verde.
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
global.window = {};
for (const f of ["datos/alimentos.js", "datos/recetas.js", "datos/recetas-caseras.js", "datos/recetas-diario.js", "datos/sustituciones.js", "datos/equivalencias.js"])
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
// ---------- Sustituciones ----------
const S = window.SUSTITUCIONES, recPorId = Object.fromEntries(window.RECETAS.recetas.map(r => [r.id, r]));
const esBajo = n => niv[n] && niv[n].has("bajo");
const revisarSust = (donde, lista) => lista.forEach(n => {
  if (!niv[n]) { console.log("SUSTITUTO NO EXISTE:", donde, "→", n); errores++; }
  else if (!esBajo(n)) { console.log("SUSTITUTO NO VERDE:", donde, "→", n); errores++; }
});
for (const [k, lista] of Object.entries(S.sustitutos)) {
  if (!niv[k]) { console.log("ALIMENTO DE SUSTITUTOS NO EXISTE:", k); errores++; }
  revisarSust(k, lista);
}
for (const [id, e] of Object.entries(S.recetas)) {
  const r = recPorId[id];
  if (!r) { console.log("RECETA EN SUSTITUCIONES NO EXISTE:", id); errores++; continue; }
  const usados = new Set(r.ingredientes.map(i => i.a).filter(Boolean));
  for (const n of [...(e.f || []), ...(e.p || []), ...Object.keys(e.cambios || {})])
    if (!usados.has(n)) { console.log("NO ESTÁ EN LA RECETA:", id, "→", n); errores++; }
  for (const [k, lista] of Object.entries(e.cambios || {})) revisarSust(id + "/" + k, lista);
}
for (const r of window.RECETAS.recetas) if (!S.recetas[r.id]) { console.log("receta sin esenciales definidos:", r.id); avisos++; }
for (const [nivel, lista] of Object.entries(window.ALIMENTOS.lactosa)) for (const n of lista)
  if (!niv[n]) { console.log("LACTOSA: ALIMENTO NO EXISTE:", nivel, "→", n); errores++; }
for (const k of Object.keys(window.ALIMENTOS.alias)) if (!niv[k]) { console.log("ALIAS DE ALIMENTO QUE NO EXISTE:", k); errores++; }
for (const k of Object.keys(window.ALIMENTOS.notas)) if (!niv[k]) { console.log("NOTA DE ALIMENTO QUE NO EXISTE:", k); errores++; }
for (const k of Object.keys(S.nombreCorto)) if (!niv[k]) { console.log("NOMBRE CORTO DE ALIMENTO QUE NO EXISTE:", k); errores++; }
for (const [k, v] of Object.entries(window.EQUIVALENCIAS || {}))
  for (const n of [].concat(v)) if (!niv[n]) { console.log("EQUIVALENCIA APUNTA A ALIMENTO QUE NO EXISTE:", k, "→", n); errores++; }

console.log(`${window.RECETAS.recetas.length} recetas`, porTipo, `| errores ${errores} | avisos ${avisos}`);
process.exit(errores ? 1 : 0);
