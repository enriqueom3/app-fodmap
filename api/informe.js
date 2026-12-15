// Función de servidor en Vercel: lee el último informe semanal (informe.json del repo PRIVADO).
// Lo escribe cada lunes la rutina de Claude en la nube; la app solo lo lee.
//
// También devuelve los nombres cortos de los platos (platos.json, los escribe la rutina cada noche).
//
// GET /api/informe   cabecera x-clave → { data: { ...informe } | null, platos: { idComida: nombre }, sugerir: { comida|cena: [{ id | receta, por }] } }

import { preparar, leer } from "./_github.js";

export default async function handler(req, res) {
  const gh = preparar(req, res, "informe.json");
  if (!gh) return;
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ error: "Método no permitido." });
    return;
  }
  try {
    const [{ data }, pl] = await Promise.all([
      leer(gh),
      leer({ ...gh, url: gh.url.replace(/informe\.json$/, "platos.json") }).catch(() => ({ data: null }))
    ]);
    const obj = v => v && typeof v === "object" ? v : {};
    const platos = obj(pl.data && pl.data.platos), sugerir = obj(pl.data && pl.data.sugerir);
    res.status(200).json({ data, platos, sugerir });
  } catch (e) {
    res.status(502).json({ error: "No se pudo hablar con GitHub." });
  }
}
