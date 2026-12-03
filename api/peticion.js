// Función de servidor en Vercel: pedir a la rutina de Claude una revisión fuera del lunes.
// Escribe peticiones/ultima.json en el repo PRIVADO; ese cambio despierta la rutina
// (disparador de GitHub: push que toca peticiones/**). Solo una petición cada 20 minutos.
//
// GET  /api/peticion   cabecera x-clave → { data: { pedido } | null }
// POST /api/peticion   cabecera x-clave → { ok, data: { pedido } }  (429 si se pidió hace poco)

import { preparar, leer, escribir } from "./_github.js";

const ESPERA = 20 * 60e3;

export default async function handler(req, res) {
  const gh = preparar(req, res, "peticiones/ultima.json");
  if (!gh) return;
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    res.status(405).json({ error: "Método no permitido." });
    return;
  }
  try {
    const { data, sha } = await leer(gh);
    if (req.method === "GET") { res.status(200).json({ data }); return; }
    const antes = data && Date.parse(data.pedido);
    if (antes && Date.now() - antes < ESPERA) { res.status(429).json({ error: "Ya se pidió hace poco.", data }); return; }
    const nuevo = { pedido: new Date().toISOString() };
    const ok = await escribir(gh, nuevo, sha, "Petición de revisión desde la app");
    if (!ok) { res.status(409).json({ error: "Otro dispositivo lo pidió a la vez. Inténtalo otra vez." }); return; }
    res.status(200).json({ ok: true, data: nuevo });
  } catch (e) {
    res.status(502).json({ error: "No se pudo hablar con GitHub." });
  }
}
