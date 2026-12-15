// Función de servidor en Vercel: guarda y lee los ajustes personales en un repo PRIVADO de GitHub.
// Igual que la app de la maleta, pero protegida con contraseña comprobada en el servidor.
//
// Variables de entorno en Vercel (Settings → Environment Variables):
//   GITHUB_TOKEN  clave de GitHub con permiso solo de «Contents: Read and write» sobre el repo de datos
//   APP_CLAVE     contraseña que se escribe una vez en cada móvil
//   DATOS_REPO    (opcional) "dueño/repo" de los datos; por defecto enriqueom3/app-fodmap-datos
//
// GET  /api/ajustes   cabecera x-clave → { data: {...} | null }
// PUT  /api/ajustes   cabecera x-clave, cuerpo { noMeGusta: [...], sientaMal: [...], lactosa: bool, fase, favoritas: [...], actualizado: número }

import { preparar, leer, escribir, cuerpo } from "./_github.js";

const nombres = a => Array.isArray(a)
  ? [...new Set(a.filter(x => typeof x === "string" && x.length <= 200))].slice(0, 1000)
  : [];

const FASES = ["sin", "eliminacion", "reintroduccion", "personalizacion"];
const GRUPOS = ["fructanos", "gos", "lactosa", "fructosa", "manitol", "sorbitol"];
const dia = s => (typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null);
// Fase de la dieta y retos de reintroducción: solo valores conocidos
function limpiarFase(f) {
  if (!f || typeof f !== "object" || !FASES.includes(f.f)) return undefined;
  const retos = (Array.isArray(f.retos) ? f.retos : []).slice(0, 200)
    .map(r => (r && GRUPOS.includes(r.g) && dia(r.ini) ? { g: r.g, ini: dia(r.ini), fin: dia(r.fin), res: ["ok", "mal", "dudoso"].includes(r.res) ? r.res : null } : null))
    .filter(Boolean);
  return { f: f.f, desde: dia(f.desde), retos };
}

// Favoritas: [{ k, n, m }] (clave de receta o de comida, nombre y momento)
const MOMENTOS = ["desayuno", "media", "comida", "merienda", "cena", "picoteo"];
const favs = a => Array.isArray(a)
  ? a.filter(f => f && typeof f.k === "string" && f.k.length <= 300 && typeof f.n === "string" && f.n.length <= 200)
      .map(f => ({ k: f.k, n: f.n, m: MOMENTOS.includes(f.m) ? f.m : "comida" })).slice(0, 300)
  : [];

// Plan de 7 días: { "AAAA-MM-DD|comida|cena": { k, n, fijo } }
function limpiarPlan(p) {
  if (!p || typeof p !== "object" || Array.isArray(p)) return {};
  const r = {};
  for (const [id, v] of Object.entries(p).slice(0, 60)) {
    if (!/^\d{4}-\d{2}-\d{2}\|(comida|cena)$/.test(id) || !v || typeof v.k !== "string" || v.k.length > 300 || typeof v.n !== "string" || v.n.length > 200) continue;
    r[id] = { k: v.k, n: v.n, fijo: v.fijo === true };
  }
  return r;
}

// Lo descartado con «Otra» en el plan: [{ n, m, t }] (nombre del plato, comida|cena, cuándo); los 200 últimos
const descartes = a => Array.isArray(a)
  ? a.filter(d => d && typeof d.n === "string" && d.n.length <= 200 && Number.isFinite(d.t))
      .map(d => ({ n: d.n, m: d.m === "cena" ? "cena" : "comida", t: d.t })).slice(-200)
  : [];

// Solo dejamos pasar datos con la forma esperada (y de tamaño razonable)
function limpiar(body) {
  if (!body || typeof body !== "object") return null;
  const actualizado = Number.isFinite(body.actualizado) ? body.actualizado : Date.now();
  const fase = limpiarFase(body.fase);
  return { noMeGusta: nombres(body.noMeGusta), sientaMal: nombres(body.sientaMal), lactosa: body.lactosa === true, favoritas: favs(body.favoritas), plan: limpiarPlan(body.plan), descartes: descartes(body.descartes), ...(fase ? { fase } : {}), actualizado };
}

export default async function handler(req, res) {
  const gh = preparar(req, res, "ajustes.json");
  if (!gh) return;
  try {
    if (req.method === "GET") {
      const { data } = await leer(gh);
      res.status(200).json({ data });
      return;
    }
    if (req.method === "PUT" || req.method === "POST") {
      const data = limpiar(cuerpo(req));
      if (!data) { res.status(400).json({ error: "Datos no válidos." }); return; }
      // Reintenta una vez si otro móvil ha guardado justo a la vez (conflicto de versión)
      for (let intento = 0; intento < 2; intento++) {
        const { sha } = await leer(gh);
        if (await escribir(gh, data, sha, "Actualiza ajustes")) { res.status(200).json({ ok: true, data }); return; }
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
