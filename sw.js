// Service worker: guarda la app en el móvil para que funcione sin conexión.
// Estrategia: responde al momento con lo guardado y, en segundo plano, descarga la
// versión nueva para la próxima vez que se abra.
// Al añadir archivos nuevos, añádelos a ARCHIVOS y sube VERSION.
const VERSION = "fodmap-v4";
const ARCHIVOS = [
  "./", "index.html", "manifest.webmanifest", "datos/alimentos.js", "datos/recetas.js",
  "iconos/icono-192.png", "iconos/icono-512.png", "iconos/apple-touch-icon.png", "iconos/favicon-32.png",
  ...["fruta", "verdura", "cereales", "frutos-secos", "legumbres", "lacteos", "proteinas", "dulces", "condimentos", "bebidas"]
    .map(id => `img/${id}.svg`),
  ...["avena-nocturna", "pudin-chia-fresa", "tortilla-espinacas-feta", "tortitas-avena-platano", "risotto-calabaza",
      "ensalada-nizarda", "pollo-cacciatore", "bolonesa", "frittata-verduras", "gratin-salmon-patata",
      "crema-calabaza-zanahoria", "tofu-naranja-arroz", "ensalada-patata-judias", "dip-zanahoria-comino",
      "mousse-chocolate", "arroz-con-leche"].map(id => `img/recetas/${id}.svg`)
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
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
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
