// Función de servidor en Vercel: guarda y lee los ajustes personales en un repo PRIVADO de GitHub.
// Igual que la app de la maleta, pero protegida con contraseña comprobada en el servidor.
//
// Variables de entorno en Vercel (Settings → Environment Variables):
//   GITHUB_TOKEN  clave de GitHub con permiso solo de «Contents: Read and write» sobre el repo de datos
//   APP_CLAVE     contraseña que se escribe una vez en cada móvil
//   DATOS_REPO    (opcional) "dueño/repo" de los datos; por defecto enriqueom3/app-fodmap-datos
//
// GET  /api/ajustes   cabecera x-clave → { data: {...} | null }
// PUT  /api/ajustes   cabecera x-clave, cuerpo { noMeGusta: [...], lactosa: bool, actualizado: número }

import crypto from "node:crypto";

const RUTA = "ajustes.json";

function mismaClave(a, b) {
  // Comparación en tiempo constante (sobre hashes para que la longitud no importe)
  const h = s => crypto.createHash("sha256").update(String(s || "")).digest();
  return crypto.timingSafeEqual(h(a), h(b));
}

function cabecerasGitHub(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "app-fodmap",
  };
}

// Solo dejamos pasar datos con la forma esperada (y de tamaño razonable)
function limpiar(body) {
  if (!body || typeof body !== "object") return null;
  const noMeGusta = Array.isArray(body.noMeGusta)
    ? [...new Set(body.noMeGusta.filter(x => typeof x === "string" && x.length <= 200))].slice(0, 1000)
    : [];
  const actualizado = Number.isFinite(body.actualizado) ? body.actualizado : Date.now();
  return { noMeGusta, lactosa: body.lactosa === true, actualizado };
}

async function leer(url, token) {
  const r = await fetch(url, { headers: cabecerasGitHub(token) });
  if (r.status === 404) return { data: null, sha: undefined };
  if (!r.ok) throw new Error("GitHub GET " + r.status);
  const j = await r.json();
  return { data: JSON.parse(Buffer.from(j.content, "base64").toString("utf-8")), sha: j.sha };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const { GITHUB_TOKEN, APP_CLAVE } = process.env;
  const repo = process.env.DATOS_REPO || "enriqueom3/app-fodmap-datos";

  if (!GITHUB_TOKEN || !APP_CLAVE) {
    res.status(503).json({ error: "Falta configurar GITHUB_TOKEN y APP_CLAVE en Vercel." });
    return;
  }
  if (!mismaClave(req.headers["x-clave"], APP_CLAVE)) {
    res.status(401).json({ error: "Contraseña incorrecta." });
    return;
  }

  const url = `https://api.github.com/repos/${repo}/contents/${RUTA}`;
  try {
    if (req.method === "GET") {
      const { data } = await leer(url, GITHUB_TOKEN);
      res.status(200).json({ data });
      return;
    }
    if (req.method === "PUT" || req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body;
      const data = limpiar(body);
      if (!data) { res.status(400).json({ error: "Datos no válidos." }); return; }
      // Reintenta una vez si otro móvil ha guardado justo a la vez (conflicto de versión)
      for (let intento = 0; intento < 2; intento++) {
        const { sha } = await leer(url, GITHUB_TOKEN);
        const r = await fetch(url, {
          method: "PUT",
          headers: { ...cabecerasGitHub(GITHUB_TOKEN), "Content-Type": "application/json" },
          body: JSON.stringify({
            message: "Actualiza ajustes",
            content: Buffer.from(JSON.stringify(data, null, 2), "utf-8").toString("base64"),
            ...(sha ? { sha } : {}),
          }),
        });
        if (r.ok) { res.status(200).json({ ok: true, data }); return; }
        if (r.status !== 409 && r.status !== 422) throw new Error("GitHub PUT " + r.status);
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
