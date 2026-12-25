// Service worker: guarda la app en el móvil para que funcione sin conexión.
// Estrategia: responde al momento con lo guardado y, en segundo plano, descarga la
// versión nueva para la próxima vez que se abra.
// La lista de imágenes sale de los propios datos (categorías y recetas), así que
// al añadir recetas no hay que tocar este archivo; solo subir VERSION.
const VERSION = "fodmap-v105";
const DATOS = ["datos/alimentos.js", "datos/recetas.js", "datos/recetas-caseras.js", "datos/recetas-diario.js", "datos/sustituciones.js", "datos/equivalencias.js", "datos/sintomas.js", "datos/fichas.js", "datos/guias.js"];

self.window = self;
importScripts(...DATOS);

const ARCHIVOS = [
  "./", "index.html", "manifest.webmanifest", "fuentes/montserrat-latin.woff2", ...DATOS,
  "iconos/icono-192.png", "iconos/icono-512.png", "iconos/apple-touch-icon.png", "iconos/favicon-32.png",
  ...self.ALIMENTOS.categorias.map(c => `img/${c.id}.svg`),
  ...self.RECETAS.recetas.map(r => `img/recetas/${r.id}.svg`),
  ...["desayuno", "plato", "picoteo", "postre"].map(t => `img/recetas/_tuya-${t}.svg`)
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const guardado = await cache.match(req, { ignoreSearch: true });
    const red = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (guardado) { e.waitUntil(red); return guardado; }
    const res = await red;
    if (res) return res;
    if (req.mode === "navigate") return cache.match("index.html");
    return Response.error();
  }));
});
