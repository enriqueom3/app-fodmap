// Función de servidor en Vercel: recetas propias de Enrique (nuevas o su versión de una de la app),
// en recetas.json del repo PRIVADO. Igual que /api/diario: cada receta tiene id y fecha de
// modificación (mod) y el servidor junta por id (gana la más reciente). Borrar = { borrado: true }.
//
// GET  /api/recetas   cabecera x-clave → { data: { entradas: { id: receta } } | null }
// PUT  /api/recetas   cabecera x-clave, cuerpo { entradas: { id: receta } } → { ok, data } (ya juntado)

import { preparar, leer, escribir, cuerpo } from "./_github.js";

const TIPOS = ["desayuno", "plato", "picoteo", "postre"];
const NIVELES = ["bajo", "poco", "alto"];
const txt = (s, n) => typeof s === "string" && s.trim() ? s.slice(0, n) : undefined;
const num = x => Number.isFinite(x) ? x : undefined;
const lista = (a, f, max) => Array.isArray(a) ? a.map(f).filter(x => x != null).slice(0, max) : undefined;

function limpiarReceta(e) {
  if (!e || typeof e !== "object" || typeof e.id !== "string" || !e.id || e.id.length > 60) return null;
  const out = { id: e.id, mod: num(e.mod) || 0 };
  if (e.borrado === true) return { ...out, borrado: true };
  const nombre = txt(e.nombre, 120);
  if (!nombre || !TIPOS.includes(e.tipo)) return null;
  Object.assign(out, {
    nombre,
    tipo: e.tipo,
    deApp: e.deApp === true ? true : undefined,
    raciones: num(e.raciones) && e.raciones >= 1 && e.raciones <= 50 ? Math.round(e.raciones) : 2,
    tiempo: txt(e.tiempo, 40),
    ingredientes: lista(e.ingredientes, i => {
      if (!i || typeof i !== "object" || !txt(i.t, 200)) return null;
      return { t: i.t.slice(0, 200), a: txt(i.a, 200), n: NIVELES.includes(i.n) ? i.n : undefined, p: txt(i.p, 120), nota: txt(i.nota, 200),
        lleva: Array.isArray(i.lleva) ? [...new Set(i.lleva.filter(x => ["ajo", "cebolla", "ajo-cebolla", "gluten", "lactosa", "huevo", "inulina", "fructosa", "polioles", "soja"].includes(x)))] : undefined };
    }, 60) || [],
    pasos: lista(e.pasos, p => txt(p, 1000), 40) || [],
    consejos: txt(e.consejos, 1500),
  });
  return out;
}

function limpiar(body) {
  if (!body || typeof body !== "object" || !body.entradas || typeof body.entradas !== "object") return null;
  const r = {};
  for (const e of Object.values(body.entradas).slice(0, 2000)) {
    const x = limpiarReceta(e);
    if (x) r[x.id] = x;
  }
  return r;
}

function juntar(a, b) {
  const r = { ...a };
  for (const [id, e] of Object.entries(b)) if (!r[id] || (e.mod || 0) > (r[id].mod || 0)) r[id] = e;
  return r;
}

export default async function handler(req, res) {
  const gh = preparar(req, res, "recetas.json");
  if (!gh) return;
  try {
    if (req.method === "GET") {
      const { data } = await leer(gh);
      res.status(200).json({ data });
      return;
    }
    if (req.method === "PUT" || req.method === "POST") {
      const nuevas = limpiar(cuerpo(req));
      if (!nuevas) { res.status(400).json({ error: "Datos no válidos." }); return; }
      for (let intento = 0; intento < 3; intento++) {
        const { data, sha } = await leer(gh);
        const antes = (data && data.entradas) || {};
        const entradas = juntar(antes, nuevas);
        if (sha && JSON.stringify(entradas) === JSON.stringify(antes)) { res.status(200).json({ ok: true, data: { entradas } }); return; }
        if (await escribir(gh, { entradas, actualizado: Date.now() }, sha, "Actualiza recetas")) { res.status(200).json({ ok: true, data: { entradas } }); return; }
      }
      res.status(409).json({ error: "Conflicto al guardar; vuelve a intentarlo." });
      return;
    }
    res.setHeader("Allow", "GET, PUT");
    res.status(405).json({ error: "Método no permitido." });
  } catch (e) {
    res.status(502).json({ error: "No se pudo hablar con GitHub." });
  }
}
