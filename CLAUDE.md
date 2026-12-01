# App FODMAP — contexto del proyecto

App para seguir la dieta baja en FODMAP. Empezamos por el **buscador de
alimentos** (semáforo verde / amarillo / rojo).

## Estado (2026-12-01)

- `datos/alimentos.js` — ~350 alimentos en 10 categorías, cada uno en su
  nivel: `bajo` (verde), `poco` (amarillo, solo pequeñas cantidades),
  `alto` (rojo). Algunos aparecen en dos niveles a propósito (depende de
  ración o variante, p. ej. quark, salvado de trigo). `notas` guarda
  límites de ración concretos.
- `index.html` — inicio con rejilla de categorías (ilustración + barra
  verde/amarillo/rojo), vista de cada categoría (`#/c/<id>`) con sus
  alimentos separados por nivel, y buscador global o dentro de la categoría.
- `img/<id>.svg` — ilustraciones propias de cada categoría (dibujadas a
  mano en SVG, sin derechos de terceros). Se pueden cambiar por fotos
  manteniendo el nombre del archivo.
- Antes era solo el buscador. Se abre con doble clic (sin
  servidor): carga los datos con `<script>`, no con `fetch`, por eso los
  datos son `.js` y no `.json`.

## Decisiones

- **Fuente de datos: lista de FODCORNER** (elegida por Enrique), que cita
  Monash University. Solo se copian los datos (nombre, categoría, nivel),
  no los textos explicativos de la página.
- El tipo de FODMAP (fructanos, GOS, lactosa…) se da **por categoría**,
  porque la fuente no lo indica alimento por alimento.
- Mostrar siempre que la lista es orientativa y no sustituye a un
  profesional.

## Pendiente de decidir

- Formato final (web instalable PWA / Next.js + Vercel, artifact, nativa).
- Para quién es (uso personal o producto público). Si es público, revisar
  la licencia de los datos antes de publicar.
- Siguientes funciones posibles: diario de síntomas, guía de
  reintroducción, recetas / lista de la compra.
