// Función de servidor en Vercel: guarda y lee los ajustes personales en un repo PRIVADO de GitHub.
// Igual que la app de la maleta, pero protegida con contraseña comprobada en el servidor.
//
// Variables de entorno en Vercel (Settings → Environment Variables):
//   GITHUB_TOKEN  clave de GitHub con permiso solo de «Contents: Read and write» sobre el repo de datos
//   APP_CLAVE     contraseña que se escribe una vez en cada móvil
//   DATOS_REPO    (opcional) "dueño/repo" de los datos; por defecto enriqueom3/app-fodmap-datos
//
// GET  /api/ajustes   cabecera x-clave → { data: {...} | null }
// PUT  /api/ajustes   cabecera x-clave, cuerpo { noMeGusta: [...], sientaMal: [...], lactosa: bool, actualizado: número }

import { preparar, leer, escribir, cuerpo } from "./_github.js";

const nombres = a => Array.isArray(a)
  ? [...new Set(a.filter(x => typeof x === "string" && x.length <= 200))].slice(0, 1000)
  : [];

// Solo dejamos pasar datos con la forma esperada (y de tamaño razonable)
function limpiar(body) {
  if (!body || typeof body !== "object") return null;
  const actualizado = Number.isFinite(body.actualizado) ? body.actualizado : Date.now();
  return { noMeGusta: nombres(body.noMeGusta), sientaMal: nombres(body.sientaMal), lactosa: body.lactosa === true, actualizado };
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
