// Función de servidor en Vercel: diario de comidas, síntomas y deposiciones en el repo PRIVADO
// (archivo diario.json). Misma contraseña y clave de GitHub que /api/ajustes.
//
// Cada apunte tiene un id propio y una fecha de modificación (mod). Al guardar, el servidor
// JUNTA lo que llega con lo que ya hay (por id, gana el más reciente), así dos dispositivos
// pueden apuntar cosas a la vez sin pisarse. Borrar = apunte con { borrado: true }.
//
// GET  /api/diario   cabecera x-clave → { data: { entradas: { id: apunte } } | null }
// PUT  /api/diario   cabecera x-clave, cuerpo { entradas: { id: apunte } } → { ok, data } (ya juntado)

import { preparar, leer, escribir, cuerpo } from "./_github.js";

const MAX_ENTRADAS = 50000;
const txt = (s, n) => typeof s === "string" && s.length ? s.slice(0, n) : undefined;
const num = x => Number.isFinite(x) ? x : undefined;
const lista = (a, f, max = 60) => Array.isArray(a) ? a.map(f).filter(x => x != null).slice(0, max) : undefined;

const LLEVA = ["ajo", "cebolla", "ajo-cebolla", "gluten", "lactosa", "huevo", "inulina", "fructosa", "polioles", "soja"];
// { "a:Pavo": ["ajo-cebolla"], "p:fiambre de pavo": ["lactosa"] }
function limpiarLleva(o) {
  if (!o || typeof o !== "object" || Array.isArray(o)) return undefined;
  const r = {};
  for (const [k, v] of Object.entries(o).slice(0, 60)) {
    if (typeof k !== "string" || k.length > 210 || !Array.isArray(v)) continue;
    const ls = [...new Set(v.filter(x => LLEVA.includes(x)))];
    if (ls.length) r[k] = ls;
  }
  return Object.keys(r).length ? r : undefined;
}

function limpiarEntrada(e) {
  if (!e || typeof e !== "object" || typeof e.id !== "string" || !e.id || e.id.length > 40) return null;
  const out = { id: e.id, mod: num(e.mod) || 0 };
  if (e.borrado === true) return { ...out, borrado: true };
  if (!["comida", "sintoma", "heces", "estres", "medicacion", "deporte"].includes(e.tipo) || num(e.t) === undefined) return null;
  Object.assign(out, {
    tipo: e.tipo,
    t: e.t,
    momento: txt(e.momento, 30),
    lugar: ["casa", "comedor", "fuera"].includes(e.lugar) ? e.lugar : undefined,
    recetas: lista(e.recetas, x => txt(x, 80)),
    alimentos: lista(e.alimentos, x => txt(x, 200)),
    propios: lista(e.propios, x => txt(x, 120)),
    sin: lista(e.sin, x => txt(x, 300), 200), // "receta|Alimento" quitado de una receta ese día
    sintomas: lista(e.sintomas, s => s && typeof s.s === "string" ? { s: s.s.slice(0, 40), i: [1, 2, 3].includes(s.i) ? s.i : 1 } : null, 20),
    de: txt(e.de, 40),
    tras: txt(e.tras, 20),
    lleva: limpiarLleva(e.lleva),
    bristol: [1, 2, 3, 4, 5, 6, 7].includes(e.bristol) ? e.bristol : undefined,
    estres: [1, 2, 3, 4, 5].includes(e.estres) ? e.estres : undefined, // estrés del día (1 nada … 5 mucho)
    meds: lista(e.meds, x => txt(x, 80), 20), // medicación tomada (nombres)
    deporte: txt(e.deporte, 60), // deporte: nombre, minutos, intensidad (1 suave … 3 intensa), cómo acabó y la tripa durante
    min: Number.isInteger(e.min) && e.min > 0 && e.min <= 1440 ? e.min : undefined,
    intensidad: [1, 2, 3].includes(e.intensidad) ? e.intensidad : undefined,
    sensacion: ["energia", "normal", "cansado", "agotado"].includes(e.sensacion) ? e.sensacion : undefined,
    tripa: ["bien", "algo", "mal"].includes(e.tripa) ? e.tripa : undefined,
    nota: txt(e.nota, 1000),
  });
  return out;
}

function limpiar(body) {
  if (!body || typeof body !== "object" || !body.entradas || typeof body.entradas !== "object") return null;
  const r = {};
  for (const e of Object.values(body.entradas).slice(0, MAX_ENTRADAS)) {
    const x = limpiarEntrada(e);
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
  const gh = preparar(req, res, "diario.json");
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
        const todo = { entradas, actualizado: Date.now() };
        // Si no cambia nada, no se crea un commit
        if (sha && JSON.stringify(entradas) === JSON.stringify(antes)) { res.status(200).json({ ok: true, data: { entradas } }); return; }
        if (await escribir(gh, todo, sha, "Actualiza diario", false)) { res.status(200).json({ ok: true, data: { entradas } }); return; }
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
