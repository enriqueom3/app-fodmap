// Función de servidor en Vercel: lee el último informe semanal (informe.json del repo PRIVADO).
// Lo escribe cada lunes la rutina de Claude en la nube; la app solo lo lee.
//
// GET /api/informe   cabecera x-clave → { data: { ...informe } | null }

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
    const { data } = await leer(gh);
    res.status(200).json({ data });
  } catch (e) {
    res.status(502).json({ error: "No se pudo hablar con GitHub." });
  }
}
