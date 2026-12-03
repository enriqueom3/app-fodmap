// Piezas comunes de las funciones de Vercel que guardan en el repo PRIVADO de GitHub.
// (Los archivos que empiezan por «_» no son rutas: /api/_github no existe.)
import crypto from "node:crypto";

// Comparación en tiempo constante (sobre hashes para que la longitud no importe)
function mismaClave(a, b) {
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

// Comprueba configuración y contraseña. Devuelve { url, token } o null (ya ha respondido).
export function preparar(req, res, ruta) {
  res.setHeader("Cache-Control", "no-store");
  const { GITHUB_TOKEN, APP_CLAVE } = process.env;
  const repo = process.env.DATOS_REPO || "enriqueom3/app-fodmap-datos";
  if (!GITHUB_TOKEN || !APP_CLAVE) {
    res.status(503).json({ error: "Falta configurar GITHUB_TOKEN y APP_CLAVE en Vercel." });
    return null;
  }
  if (!mismaClave(req.headers["x-clave"], APP_CLAVE)) {
    res.status(401).json({ error: "Contraseña incorrecta." });
    return null;
  }
  return { url: `https://api.github.com/repos/${repo}/contents/${ruta}`, token: GITHUB_TOKEN };
}

export async function leer({ url, token }) {
  const r = await fetch(url, { headers: cabecerasGitHub(token) });
  if (r.status === 404) return { data: null, sha: undefined };
  if (!r.ok) throw new Error("GitHub GET " + r.status);
  const j = await r.json();
  let b64 = j.content;
  // Archivos de más de 1 MB: el contenido no viene incluido, se pide el blob
  if (!b64 && j.git_url) {
    const b = await fetch(j.git_url, { headers: cabecerasGitHub(token) });
    if (!b.ok) throw new Error("GitHub blob " + b.status);
    b64 = (await b.json()).content;
  }
  return { data: JSON.parse(Buffer.from(b64 || "", "base64").toString("utf-8") || "null"), sha: j.sha };
}

// Escribe el archivo. Devuelve true, o false si hubo conflicto de versión (otro dispositivo guardó a la vez).
export async function escribir({ url, token }, data, sha, mensaje, bonito = true) {
  const r = await fetch(url, {
    method: "PUT",
    headers: { ...cabecerasGitHub(token), "Content-Type": "application/json" },
    body: JSON.stringify({
      message: mensaje,
      content: Buffer.from(JSON.stringify(data, null, bonito ? 2 : 0), "utf-8").toString("base64"),
      ...(sha ? { sha } : {}),
    }),
  });
  if (r.ok) return true;
  if (r.status === 409 || r.status === 422) return false;
  throw new Error("GitHub PUT " + r.status);
}

export function cuerpo(req) {
  return typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body;
}

// Otro archivo del mismo repo privado (p. ej. una foto)
export function otraRuta(gh, ruta) {
  return { ...gh, url: gh.url.replace(/\/contents\/.*$/, "/contents/" + ruta) };
}

// Lee un archivo tal cual, en base64 (para las fotos). Devuelve { b64, sha } o null si no existe.
export async function leerBase64({ url, token }) {
  const r = await fetch(url, { headers: cabecerasGitHub(token) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error("GitHub GET " + r.status);
  const j = await r.json();
  let b64 = j.content;
  if (!b64 && j.git_url) {
    const b = await fetch(j.git_url, { headers: cabecerasGitHub(token) });
    if (!b.ok) throw new Error("GitHub blob " + b.status);
    b64 = (await b.json()).content;
  }
  return { b64: String(b64 || "").replace(/\s/g, ""), sha: j.sha };
}

// Escribe un archivo que ya viene en base64 (fotos). Devuelve true/false como escribir().
export async function escribirBase64({ url, token }, b64, sha, mensaje) {
  const r = await fetch(url, {
    method: "PUT",
    headers: { ...cabecerasGitHub(token), "Content-Type": "application/json" },
    body: JSON.stringify({ message: mensaje, content: b64, ...(sha ? { sha } : {}) }),
  });
  if (r.ok) return true;
  if (r.status === 409 || r.status === 422) return false;
  throw new Error("GitHub PUT " + r.status);
}

export async function borrarArchivo({ url, token }, sha, mensaje) {
  const r = await fetch(url, {
    method: "DELETE",
    headers: { ...cabecerasGitHub(token), "Content-Type": "application/json" },
    body: JSON.stringify({ message: mensaje, sha }),
  });
  return r.ok || r.status === 404;
}
