// Función de servidor en Vercel: fotos de la etiqueta de los productos (ingredientes de unas galletas…)
// en el repo PRIVADO. Las fotos van a fotos/<id>.jpg y la lista a productos.json:
//   { productos: { "<clave>": { nombre, fotos: [{ id, subida }], mod, analisis? } } }
// clave = "a:<nombre exacto de alimentos.js>" o "p:<texto escrito, en minúsculas y sin tildes>".
// `analisis` lo escribe la revisión de Claude al leer las fotos; la app solo lo enseña y lo usa.
//
// GET    /api/productos            → { data: { productos } | null }
// GET    /api/productos?foto=<id>  → { data: "<jpeg en base64>" }
// POST   /api/productos            cuerpo { clave, nombre, imagen: "<jpeg en base64>" } → { ok, data }
// DELETE /api/productos            cuerpo { clave, foto: "<id>" } → { ok, data }

import crypto from "node:crypto";
import { preparar, leer, escribir, cuerpo, otraRuta, leerBase64, escribirBase64, borrarArchivo } from "./_github.js";

const MAX_FOTO = 3_000_000; // base64 (≈2,2 MB de imagen); la app las comprime a ≈0,5 MB
const MAX_FOTOS = 6;
const idValido = s => typeof s === "string" && /^[a-z0-9-]{6,40}$/.test(s);
const claveValida = s => typeof s === "string" && /^[ap]:.{1,200}$/.test(s);


export default async function handler(req, res) {
  const gh = preparar(req, res, "productos.json");
  if (!gh) return;
  try {
    if (req.method === "GET") {
      const foto = req.query && req.query.foto;
      if (foto) {
        if (!idValido(foto)) { res.status(400).json({ error: "Foto no válida." }); return; }
        const f = await leerBase64(otraRuta(gh, `fotos/${foto}.jpg`));
        if (!f) { res.status(404).json({ error: "No existe esa foto." }); return; }
        res.status(200).json({ data: f.b64 });
        return;
      }
      const { data } = await leer(gh);
      res.status(200).json({ data });
      return;
    }
    const b = cuerpo(req) || {};
    if (!claveValida(b.clave)) { res.status(400).json({ error: "Producto no válido." }); return; }

    if (req.method === "POST") {
      const img = typeof b.imagen === "string" ? b.imagen.replace(/^data:image\/\w+;base64,/, "") : "";
      if (!img || img.length > MAX_FOTO || !/^[A-Za-z0-9+/=]+$/.test(img)) { res.status(400).json({ error: "La foto no es válida o es muy grande." }); return; }
      const nombre = typeof b.nombre === "string" && b.nombre.trim() ? b.nombre.trim().slice(0, 120) : b.clave.slice(2);
      const id = Date.now().toString(36) + "-" + crypto.randomBytes(3).toString("hex");
      if (!(await escribirBase64(otraRuta(gh, `fotos/${id}.jpg`), img, undefined, `Foto de ${nombre}`))) {
        res.status(409).json({ error: "No se pudo guardar la foto; vuelve a intentarlo." }); return;
      }
      for (let intento = 0; intento < 3; intento++) {
        const { data, sha } = await leer(gh);
        const productos = (data && data.productos) || {};
        const p = productos[b.clave] || { nombre, fotos: [] };
        if ((p.fotos || []).length >= MAX_FOTOS) { res.status(400).json({ error: `Como mucho ${MAX_FOTOS} fotos por producto.` }); return; }
        productos[b.clave] = { ...p, nombre: p.nombre || nombre, fotos: [...(p.fotos || []), { id, subida: new Date().toISOString() }], mod: Date.now() };
        if (await escribir(gh, { productos }, sha, `Foto de ${nombre}`)) { res.status(200).json({ ok: true, data: { productos } }); return; }
      }
      res.status(409).json({ error: "Conflicto al guardar; vuelve a intentarlo." });
      return;
    }

    if (req.method === "DELETE") {
      if (!idValido(b.foto)) { res.status(400).json({ error: "Foto no válida." }); return; }
      for (let intento = 0; intento < 3; intento++) {
        const { data, sha } = await leer(gh);
        const productos = (data && data.productos) || {};
        const p = productos[b.clave];
        if (!p) { res.status(200).json({ ok: true, data: { productos } }); return; }
        const fotos = (p.fotos || []).filter(f => f.id !== b.foto);
        // Sin fotos y sin análisis, el producto desaparece de la lista
        if (!fotos.length && !p.analisis) delete productos[b.clave];
        else productos[b.clave] = { ...p, fotos, mod: Date.now() };
        if (await escribir(gh, { productos }, sha, `Quita una foto de ${p.nombre}`)) {
          const ruta = otraRuta(gh, `fotos/${b.foto}.jpg`);
          const f = await leerBase64(ruta).catch(() => null);
          if (f) await borrarArchivo(ruta, f.sha, `Quita una foto de ${p.nombre}`).catch(() => {});
          res.status(200).json({ ok: true, data: { productos } });
          return;
        }
      }
      res.status(409).json({ error: "Conflicto al guardar; vuelve a intentarlo." });
      return;
    }
    res.setHeader("Allow", "GET, POST, DELETE");
    res.status(405).json({ error: "Método no permitido." });
  } catch (e) {
    res.status(502).json({ error: "No se pudo hablar con GitHub." });
  }
}
