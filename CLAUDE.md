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
- `img/<id>.svg` y `img/recetas/<id>.svg` — ilustraciones propias de cada categoría y receta (dibujadas a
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

## Publicación (decidido 2026-12-01)

- **Web instalable (PWA) en GitHub Pages**, repo público
  `enriqueom3/app-fodmap`, rama `main`, raíz `/`.
  Dirección: https://enriqueom3.github.io/app-fodmap/
- Publicar = `git commit` + `git push`; Pages se actualiza solo en ~1 min.
- Sin compilación ni dependencias: HTML/CSS/JS tal cual. Rutas siempre
  **relativas** (la web vive en `/app-fodmap/`, no en la raíz del dominio).
- `sw.js` (modo sin conexión): al añadir archivos, meterlos en `ARCHIVOS`
  y **subir `VERSION`**; si no, los móviles siguen con la copia vieja.
- Iconos en `iconos/` (generados con PIL: semáforo sobre fondo crema).
- Vista previa local: configuración `fodmap` en
  `13.ARTIFICIAL INTELLIGENCE/.claude/launch.json` (python http.server 8765).

## Recetas (2026-12-01)

- Pestaña «Recetas» en la barra inferior (rutas `#/recetas` y `#/r/<id>`).
- `datos/recetas.js`: 16 recetas del recetario de Monash University
  (https://monashfodmap.com/recipe/), con pasos reescritos en castellano.
- **Regla al añadir recetas:** cada ingrediente lleva `a:` con el nombre
  EXACTO de `alimentos.js` (o `n:` a mano si no está en la lista). Ninguno
  puede ser rojo; los amarillos llevan `nota` con la ración por persona.
  Si hay que cambiar algo para que sea segura, explicarlo en `adaptada`.
- Comprobación automática (debe dar «errores 0»): ver el script de node en
  el historial o rehacerlo: cruza `a:` contra la lista y avisa de rojos y
  de amarillos sin nota.

## Pendiente de decidir

- Para quién es (uso personal o producto público). La lista de datos viene
  de FODCORNER y el repo es público: revisar su licencia si se va a
  promocionar o vender.
- Siguientes funciones posibles: diario de síntomas, guía de
  reintroducción, lista de la compra.

## Prioridad

- **Pensada sobre todo para el móvil** (lo pidió Enrique): botones de al menos
  40-48 px, zonas seguras del notch, nada que dependa de pasar el ratón,
  probar siempre a 375 px de ancho.
