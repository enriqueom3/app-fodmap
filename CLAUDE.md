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
- `sw.js` (modo sin conexión): **subir `VERSION`** en cada cambio; si no, los
  móviles siguen con la copia vieja. Archivos nuevos que no sean imágenes de
  categorías o recetas sí hay que añadirlos a `ARCHIVOS`.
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
- `datos/recetas-caseras.js`: recetas del día a día (filete con patata, pollo
  con arroz, tortilla…) montadas solo con alimentos de la lista; `origen:
  "casera"`, sin enlace externo. Se muestran antes que las de Monash.
  Enrique pidió expresamente este tipo de platos sencillos: priorizarlos.
- **Antes de publicar recetas:** `node herramientas/comprobar_recetas.js`
  (debe dar «errores 0»: ingredientes que existen, ninguno rojo, amarillos
  con nota, ilustración presente, ids únicos).
- Ilustraciones de recetas nuevas: añadirlas en
  `herramientas/ilustraciones_recetas.py` combinando piezas (plato, cuenco,
  filete, patatas, arroz…) y ejecutar `python herramientas/ilustraciones_recetas.py`.
- `sw.js` saca la lista de imágenes de los datos: con recetas nuevas solo
  hay que subir `VERSION`.

## Lo que no te gusta (2026-12-01)

- Botón de ojo tachado en cada alimento → se oculta de listas y búsqueda.
  Se guarda en el propio móvil (`localStorage`, clave `fodmap.noMeGusta`,
  lista de nombres exactos de `alimentos.js`). No hay cuentas ni servidor.
- Se ven y recuperan en la pestaña **Ajustes** (`#/ajustes`); aviso con «Deshacer».
- Recetas: se **rehacen** sin lo que no gusta, con las reglas de
  `datos/sustituciones.js`: fijo (base del plato) → se oculta; si hay
  sustituto verde que guste → se cambia; si no, principal → se oculta y
  secundario → se quita. La ficha explica qué ha cambiado.
- **Cada receta nueva necesita su entrada en `sustituciones.js`** (f/p y, si
  hace falta, cambios propios); el comprobador avisa si falta.
- Ojo: lo oculto en Safari y en la app instalada en iPhone no se comparte.
- **«Me sienta mal» a mano (v76)**: triángulo junto al ojo en cada alimento → `sientaMal` (mismo efecto que
  «no me gusta»: se oculta y las recetas se rehacen). Antes solo se podía desde el informe del diario.
  Para que funcione con especias concretas, las recetas con comino usan `a: "Comino"` (no «Todas las especias»).
- **Filtro «Tuyas» en Recetas (v76)**: chip y tarjeta «Tus recetas» (`state.tipo = "_tuyas"`): las `tuya` y `version`.

## Modo familiar / conviviente (v77, 2026-12-15)

- Ajustes › «Quién usa este móvil»: «Hago la dieta» o «Familiar o conviviente» (`localStorage fodmap.modo` =
  "familiar", por dispositivo, no se sincroniza). Misma contraseña (lo decidió Enrique): ocultar pestañas NO
  protege el diario; con la contraseña se puede leer todo.
- En modo familiar: pestañas Comer, Evitar (`#/evitar`, `vistaEvitar`) y Ajustes (solo el selector y la
  conexión). `ruta()` envuelve a `rutaBase()` y redirige Diario → Comer y Entender → Evitar (salvo el informe
  de un alimento o receta). Sin ojo/triángulo, sin «La he comido», «Editar» ni «Nueva receta»: el familiar
  no cambia los datos de la persona.
- Evitar: fase, «Le sienta mal», grupos con reto «mal», lactosa, no le gusta, altos por categoría y qué mirar
  en la etiqueta. En Comer el familiar SÍ ve lo oculto, con etiqueta «Le sienta mal» o «No le gusta» (v78).
  Pendiente si hace falta: lista de la compra.
- **v81 (2026-12-15) — rediseño del modo familiar, parte 1.** Pestañas: **Cómo está** (`#/como`, `vistaComo`;
  `ruta()` lleva ahí el Diario) · Evitar · Comer · Ajustes. Cómo está: semana de 7 días teñida (`zonaDeEs`, misma
  escala que el Diario; sin apuntes = sin color), tarjeta de hoy con cara y barra de 7 días (bien / regular / mal /
  sin apuntar), comidas de hoy con hora (✓ bien, ⚡ con los síntomas, «–» ya venía mal; huecos de desayuno, comida y
  cena si faltan) y días anteriores plegables (`state.comoAbiertos`, «Ver 7 días más» → `state.comoDias`). Nada de
  heces, medicación, estrés, deporte ni notas.
- **Favoritas** (`fodmap.favoritas`, sincronizadas en `ajustes.json` → `favoritas: [{k, n, m}]`; `k` = `r:<receta>`
  o `c:<firmaComida>`): ♡ en «Sus comidas» y en cada receta (solo modo familiar). En Comer › Alimentos, arriba:
  Favoritas y **Sus comidas** (`susComidas`: comidas del diario agrupadas por `firmaComida`, por momento en `GMOM`:
  desayunos, comidas, cenas, meriendas y picoteo; veces y cuántas con molestias).
- **v82 (2026-12-15) — Qué comer y plan de 7 días.** La pestaña Evitar (`#/evitar`, `vistaEvitar`) pasa a llamarse
  **Qué comer**: arriba, «🚫 No puede comer · 😕 No le gusta» en un solo plegable (`state.qcAbierto`) con una fila por
  categoría (`details.qc-cat`): rojo = le sienta mal (con borde), lactosa si es intolerante y, salvo en
  personalización, lo alto que no tiene versión baja; gris = no le gusta. Debajo, **plan de 7 días** (`planHtml`):
  comida y cena de hoy a +6; si hoy ya apuntó ese momento sale «Ya la ha comido». Candidatas (`candidatas`):
  favoritas → sus comidas sin molestias y sin nada excluido → recetas «plato» aptas (`recetaApta`), sin repetir en la
  semana. 🔓 Fijar / 🔄 Otra / ♡. `planDat` (`fodmap.plan`) guarda solo lo tocado (`{ "AAAA-MM-DD|comida": {k, n,
  fijo} }`), se sincroniza en `ajustes.json` → `plan` (validado en `api/ajustes.js`) y se borra lo pasado.
- **Nombres de platos sin cortar (v82):** `nombreComida` resume («Pollo con arroz blanco y 3 cosas más»; receta +
  extras) y, si existe, usa `platos.json → platos[id de la comida]` (nombre resumido por la rutina nocturna; v83). En
  Cómo está, tocar una comida despliega el detalle (ingredientes, síntomas y cuántas horas después, «Ver receta»).
  Quitados los recortes con «…» de `.ent-res`, `.pl-val`, `.st-res`, `.rep-txt`, tarjetas de receta y favoritas:
  el texto pasa a la línea siguiente.
- **Platos casi iguales juntos (v82):** en `susComidas`, las variantes del mismo grupo de momento que comparten al
  menos la mitad de lo que llevan (Jaccard ≥ 0,5) se juntan en la que más se repite: «Casi siempre así · N veces» y
  «A veces también: kiwi, zumo…». Enrique lo pidió porque el desayuno es casi igual cada día.

- **v83 (2026-12-15) — Invitado, rutinas separadas, plan que aprende.**
  - El modo familiar se llama ahora **«Invitado»** en la app (internamente sigue siendo `familiar` / `fodmap.modo = "familiar"`).
  - **Dos rutinas en la nube** (decidido por Enrique: la gestión con Sonnet, el análisis con Opus):
    - **Revisión nocturna** (Sonnet, cada día 04:00 Madrid, `trig_01835G4n2Ro3rfr99jMeCAoB`, la del disparador «Pedir revisión
      ahora»): fotos de etiquetas, clasificar, recetas «De tu diario», síntomas a mano, unificar comidas, Notion y además
      **`platos.json`** en el repo PRIVADO: `{ actualizado, platos: { idComida: "Nombre corto" }, sugerir: { comida: [...],
      cena: [...] } }`. Los platos que en el fondo son el mismo comparten el nombre base (lo que va antes de « + »).
      `sugerir` = lo que aprende a recomendar (le sienta bien, favoritas, lo fijado en el plan, el último informe):
      `{ id: idComida | receta: idReceta, por: "motivo" }`, recalculado cada noche.
    - **Análisis semanal** (Opus, lunes 07:00 Madrid, `trig_015rE5L6SFY582zDrf3tFXEa`, sin conectores): solo escribe
      `informe.json` e `informes/`.
  - `api/informe.js` devuelve también `platos` y `sugerir` (lee `platos.json`); la app lo guarda en `fodmap.platos`.
  - Plan (`candidatas`): favoritas → `sugerir` de la rutina (subtítulo «✨ motivo») → sus comidas → recetas aptas; sin
    repetir el mismo nombre base. Botón **☰ Elegir** en cada hueco: lista con buscador de todo lo apto; elegir = fijar.
  - `susComidas` junta también las variantes con el mismo nombre base.
  - Ajustes: **«Compartir la app»** (`navigator.share`, si no copia el enlace de Vercel; la contraseña NO va en el mensaje).
  - Modo noche: tarjetas más claras que el fondo y borde sutil para que las secciones se distingan.
  - **v84**: Ajustes › «Añadir a la pantalla de inicio»: botón con `beforeinstallprompt` (Chrome/Android); en iPhone,
    instrucciones de Safari; oculto si ya está instalada. «Pedir revisión ahora» lanza las DOS rutinas (las dos tienen el
    disparador de GitHub: push que toca `peticiones/**` en app-fodmap-datos).
  - **v85**: en iPhone también hay botón «Añadir al inicio» (abre la hoja de Compartir con `navigator.share`; ahí se elige
    «Añadir a pantalla de inicio»; Apple no deja instalar con un botón directo). El plan **aprende de «🔄 Otra»**:
    `descartes` (`fodmap.descartes`, en `ajustes.json` → `descartes: [{ n, m, t }]`, 200 últimos, validado en
    `api/ajustes.js`); en `candidatas` lo descartado en 60 días baja (más veces, más abajo) y la rutina nocturna lo resta.
  - **v86 Bienvenida**: la primera vez que se abre INSTALADA (`display-mode: standalone` o `navigator.standalone`) y sin
    `fodmap.bienvenida`, pantalla completa `#bienv`: «¿Quién usa este móvil?» Paciente / Invitado (pone `fodmap.modo`) y
    luego la contraseña (usa `conectar`; si ya hay contraseña se salta). «Ahora no» / «Más tarde» la cierran para siempre.
    Para probarla en el navegador: añadir `?bienvenida` a la dirección.
  - **v87**: iconos de línea (no emojis) en la bienvenida. **v88 (Enrique: «simplificar el inicio»)**: Cómo está = semana +
    tarjeta de hoy + botón negro **«¿Qué puede comer?»** (`.cs-comer` → `#/evitar`) + comidas de hoy (sin huecos) + días
    anteriores. «🚫 No puede comer · 😕 No le gusta» (`noComeHtml`) pasa a Comer › Alimentos, arriba; Qué comer = solo el plan.
  - **v89**: en el plan y en «☰ Elegir», cada propuesta lleva etiqueta: verde **«✓ Ya lo ha comido · N veces · última hace X
    días»** (`comidoInfo`: por clave de plato o receta del diario, o por nombre base) u ocre **«✨ Idea nueva»** (nunca apuntado).
  - **v90 (Enrique: «muy sencillita»)**: pestañas de invitado **Inicio · Qué comer · Buscar (lupa) · Ajustes** (la de Comer se
    rebautiza en `aplicarModo`). **Inicio** (`vistaComo`): una tarjeta con la cara de hoy y la semana dentro (tocar un día →
    `#/comido` con ese día abierto) y dos botones cuadrados: «¿Qué ha comido ya?» (`#/comido`, `vistaComido`: hoy y días
    anteriores) y «¿Qué puede comer?» (`#/evitar`). **Qué comer**: arriba «En qué momento está» (`faseFamHtml`: fase, reto en
    marcha, grupos que le sientan mal) y el plan con un `details.pl-dia` por día: hoy abierto (lo ya comido sale con `filaComo` y
    se despliega), el resto plegado con el resumen (`state.plDias`). **Buscar** (`#/alimentos`, `famBuscarHtml`): título «Buscar
    alimento», buscador y botones a subpáginas con «‹» (`subCab`, `vistaBsub`): `#/b/fav`, `#/b/sus`, `#/b/todos`, `#/recetas`
    (título con ‹) y `#/b/nocome` (`noComeHtml(true)`). En invitado, `#volver` hace `history.back()`.
  - **v91 «menos es más» (Enrique: mínimo indispensable + las acciones; importa mucho lo visual)**. Reglas de diseño
    (Apple HIG tipografía, Refactoring UI, Chrome `text-wrap`): jerarquía con peso y color, no con muchos tamaños; quitar
    textos de relleno; iconos de LÍNEA del mismo estilo (nada de emojis mezclados); todo alineado a la izquierda; títulos con
    `text-wrap: balance` y párrafos con `pretty`. Plan: cada hueco = momento, plato, «✓ Ya lo ha comido» o «Idea nueva» y tres
    botones (↻ Otra, ☰ Elegir, ♡); sin «Fijar» (Elegir ya fija). Días plegados solo con el nombre. Sin leyendas ni subtítulos.
  - **v92 iconos elegantes**: en el modo invitado no quedan emojis. Juego propio de iconos de línea `LI` (`L(path)`, trazo 1.6):
    momentos (`MOM_ICO`), caras de hoy (`caraIco(zona)`, color por zona), fases (`FASE_ICO`), nota, Inicio y Buscar. Para un
    icono nuevo, añadirlo a `LI` con el mismo trazo; no usar emojis en el modo invitado.
  - **v93 Inicio**: tarjeta «Hoy» (etiqueta, cara de línea con su color, «Muy bien» y «N comidas · ninguna le sentó mal») con
    los últimos 7 días como puntos de color (`.ini-d`, solo se ven, no se tocan). Debajo, dos filas de lado a lado (`.ini-fila`):
    «¿Qué ha comido ya?» (blanca) y «¿Qué puede comer?» (negra), con flecha. Ya no hay botones cuadrados.
  - **v94 Qué comer**: cada propuesta del plan = texto a la izquierda y columna compacta a la derecha (`.pl-col`: Otra,
    Elegir, Guardar); la lista de Elegir ocupa todo el ancho debajo. Lo ya comido lleva etiqueta junto al momento
    (`.pl-hecho`: «✓ Ya comido · le sentó bien», «… le sentó mal» o «ya venía mal»). Fase: icono, nombre, «Día N», barra de
    4 pasos (sin dieta → personalización), una frase y chips (reto en marcha, grupos que le sientan mal).
  - **v96 Buscar (invitado)**: título «Buscar»; arriba a la derecha (`#cab-busca`) un círculo con la leche tachada (solo si
    está activo «sin lactosa», es un indicador) y la lupa, que abre el buscador (`state.buscaAbierta`; cerrado, `.sticky`
    no se ve). Secciones en filas de lado a lado (`.ini-fila`, como en Inicio). Botones del plan más bajos (25 px): la
    columna no pasa de la altura del texto.
  - **v97**: el botón de buscar es una píldora alargada «🔍 Buscar» (`.cb-pill`). Al tocarla, el buscador ocupa toda la
    pantalla (`body.bq-over`: sin cabecera, sin barra de pestañas ni pie; buscador arriba con «Cancelar» `#bq-cerrar`).
    Al cambiar de ruta se cierra solo.
  - **v98 (Enrique: «quita lo de que no puedo comer, cámbialo por que sí que puedo comer»)**: en Qué comer, la tarjeta de fase
    ya no muestra lo que le sienta mal; muestra en verde los grupos que ya tolera y el botón «Qué sí puede comer» →
    `#/b/sipuede` (`siPuedeHtml`): por categorías plegadas, verde «sin problema» (nivel bajo) y ocre «solo un poco» (solo
    poca cantidad), sin lo que le sienta mal, no le gusta ni (si es intolerante) lleva lactosa. «No puede comer» sigue en Buscar.
  - **v99 (corrección de Enrique: «que haya sección con que sí y otra que no, una al lado de la otra»)**: la tarjeta de fase
    lleva dos botones lado a lado (`.qf-dos`): verde «Sí puede comer» → `#/b/sipuede` y rojo «No puede comer» → `#/b/nocome`.
    Chips: grupos que tolera (✓, verde) y que le sientan mal (✕, rojo).

## Ajustes, lactosa y tipos de carne (2026-12-01)

- Tercera pestaña **Ajustes**: interruptor «Soy intolerante a la lactosa»
  (`localStorage` `fodmap.lactosa` = "1") y la lista de lo que no gusta.
- `alimentos.js` → `lactosa: { sin, poca, con }`. Con el modo activado:
  lo de «con» se trata como excluido en las recetas (se cambia o se quita
  con las mismas reglas que «no me gusta»); «poca» se permite con aviso;
  los quesos «sin» llevan la etiqueta «Sin lactosa». Fuentes: Lactofree/Arla
  y J Transl Med 2020. Es independiente del semáforo FODMAP.
- La carne y el pescado ya no son «Todo tipo de…»: Pollo, Pavo, Ternera,
  Cerdo, Cordero, Conejo, Pescado blanco, Pescado azul, Calamar/sepia/pulpo.
  Se sustituyen entre sí (ternera → cerdo, pollo → pavo, blanco ↔ azul).
  `alias` en `alimentos.js` hace que buscar «carne» o «pescado» los encuentre.

## Guardar en GitHub vía Vercel (2026-12-01)

- Igual que hacía la app de la maleta antes de su «versión pública»: la app
  está también en **Vercel** (proyecto `app-fodmap`, cuenta
  enriqueom3-nulliusinverba) y `api/ajustes.js` lee/escribe `ajustes.json`
  en el repo **privado** `enriqueom3/app-fodmap-datos`.
- Variables en Vercel (las pone Enrique, nunca Claude): `GITHUB_TOKEN`
  (fine-grained, solo ese repo, Contents read/write) y `APP_CLAVE`
  (contraseña). Sin ellas la función responde 503.
- Sincroniza solo, sin botón: sube cada cambio a los 0,8 s (reintenta cada
  15 s si falla) y trae cambios al abrir, al volver a la app y cada 20 s.
- En la app: Ajustes → «Guardar en GitHub», contraseña una vez por
  dispositivo (se guarda en `localStorage` `fodmap.clave`). Cada cambio se
  sube a los 0,8 s; al abrir o volver a la app se trae lo último (gana lo
  más reciente por `actualizado`).
- GitHub Pages sigue publicando, pero ahí no hay `/api`: la sincronización
  solo funciona desde la dirección de Vercel.

## Diario de comidas y síntomas (2026-12-02)

- Primera pestaña **Diario** (`#/`; Alimentos pasa a `#/alimentos`). Semana con
  puntos por día, botones Comida / Síntoma / Heces (escala de Bristol) y
  «Dictar». Formularios en `#/d/comida|sintoma|heces`, `#/d/comida/<receta>`
  (desde «La he comido» en una receta), `#/d/voz` y `#/d/e/<id>` (editar).
- En la comida se pueden apuntar los síntomas y cuándo empezaron (se guardan
  como apunte `sintoma` con `de: <id comida>`). Una receta apuntada permite
  desmarcar ingredientes de ese día (`sin: ["receta|Alimento"]`); los extras
  se añaden como alimentos sueltos. Enrique pidió esta flexibilidad (huevos
  con arroz, a veces con tomate frito o queso).
- Cada comida puede llevar momento (al elegirlo se pone su hora aproximada:
  desayuno 9, media mañana 12, comida 14, merienda 17, cena 21; sin momento o
  picoteo, la hora actual) y lugar (`lugar`: "casa" | "comedor" | "fuera"; comedor de empresa desde v80, PARA LA RUTINA: compáralo también). El lugar
  entra en el análisis («síntomas solo cuando comes fuera») y en el diario
  sale la comparación casa/fuera a partir de 3 comidas de cada.
- Historial: una comida cuenta «con síntomas» si se apuntaron con ella o hay
  síntomas (o heces Bristol 6-7) en las 8 h siguientes (con la regla «leña al
  fuego», ver abajo). Etiquetas en alimentos
  y recetas a partir de 3 veces, comparando con/sin; si un alimento solo da
  síntomas cuando va con otro, se señala al otro. «No me sienta bien»
  (`sientaMal`, sincronizado en ajustes.json) oculta y adapta recetas igual
  que «no me gusta».
- Dictado: Web Speech API (`es-ES`) + intérprete por palabras clave en
  `interpretar()`; siempre rellena el formulario para revisar, nunca guarda solo.
- Guardado: `localStorage` `fodmap.diario` (id → apunte, con `mod`; borrar =
  `{borrado:true}`) y `api/diario.js` → `diario.json` del repo privado; el
  servidor junta por id (gana el `mod` mayor), así no se pisan dispositivos.
- **Alimentos que no están en la lista** se apuntan igual («propios») y salen
  como «pendiente de clasificar». La **revisión semanal** (rutina de Claude en la
  nube, lunes 08:00 UTC, funciona con el ordenador apagado; se gestiona en
  https://claude.ai/code/routines/trig_01835G4n2Ro3rfr99jMeCAoB) lee `diario.json`, clasifica los pendientes y los mete en
  `datos/alimentos.js` (si son alimentos) y/o en `datos/equivalencias.js`
  (texto escrito → nombre(s) exactos; `[]` = revisado sin datos). Después:
  comprobador, subir `VERSION` de `sw.js`, commit y push.

- **Recetas «De tu diario»** (`datos/recetas-diario.js`, `origen: "diario"`,
  etiqueta 📓): solo platos COMBINADOS (2 o más ingredientes) que Enrique
  repite (apuntados en al menos 2 días distintos); un alimento suelto no es
  receta (lo pidió así: «tortita de maíz con pavo» sí, «tortita de maíz» no).
  Solo si son aptos (ningún ingrediente rojo). Las añade la revisión semanal,
  con ilustración, entrada en sustituciones.js y comprobador sin errores.
  Enrique (2026-12-15): «mis platos tienes que meterlos como recetas». Revisar el diario y no
  dejar platos repetidos sin receta. v79 añadió a mano: estofado de ternera con patata y zanahoria,
  macarrones sin gluten con ternera y queso, paella suave de pollo, merluza con zanahoria y puré de
  calabacín, patata y calabaza.
- **Recetas tuyas** (2026-12-02): botón «＋ Nueva receta» y «✎ Editar» en cada
  receta (rutas `#/re/nueva`, `#/re/<id>`). Se guardan en `localStorage`
  `fodmap.misRecetas` y en `recetas.json` del repo privado (`api/recetas.js`,
  se juntan por id como el diario). Nuevas: id `u-…`, `origen: "tuya"`,
  ilustración genérica `img/recetas/_tuya-<tipo>.svg`. Editar una de la app
  crea «tu versión» con el MISMO id (`deApp: true`) que la sustituye solo para
  Enrique; «Volver a la original» la borra. `montarRecetas()` junta BASE +
  las suyas. Ingredientes: `a` (lista), `p` (escrito a mano, se clasifica en
  la revisión semanal) y `lleva`. Si algo es alto, avisa pero deja guardar.
- **«Lleva…»** (desplegable) en productos (fiambres, salsas, pan): ajo, cebolla, gluten, lactosa, huevo, inulina, miel o fructosa, polioles, soja (rojo: ajo, cebolla, inulina, fructosa, polioles; «ajo-cebolla» antiguo se sigue leyendo). Antes:
  ajo o cebolla. En comidas se guarda en el apunte como `lleva: { "a:Pavo":
  ["ajo-cebolla"] }` y se recuerda para la próxima vez; en recetas, en cada
  ingrediente. Ajo o cebolla = punto rojo. Cuenta en el análisis como posible
  culpable («síntomas solo cuando lleva gluten»).
- **Informe semanal**: la misma rutina analiza la semana anterior y escribe
  `informe.json` (y una copia en `informes/AAAA-MM-DD.json`) en el repo
  PRIVADO; es lo único que escribe allí. `api/informe.js` lo lee y se muestra
  en la pestaña **Stats** (el Diario solo avisa en una línea si hay uno nuevo). Formato: `{ semana: {desde, hasta}, creado, resumen, mes: {...}, anio: {...},
  cifras: [{n, v}], patrones: [{titulo, detalle, confianza: baja|media|alta}],
  sugerencias: [texto], aviso }`. Nunca va al repo público.
- **Informe por apartados (v59, 2026-12-06) — PARA LA RUTINA: esto amplía el
  formato del prompt y manda sobre él.** La app enseña el informe de Claude
  por apartados, cada uno con sus gráficas y datos (los calcula la app):
  `sintomas` (síntomas, intensidad, zonas del cuerpo), `sienta` (qué parece
  sentarle mal, vigilar o bien), `comes` (lo que más come, casa o fuera,
  momentos, efecto acumulativo), `depos` (deposiciones y Bristol), `meds`
  (medicación) y `estres` (estrés y síntomas). En la semana, `mes` y `anio`
  añade `secciones: { sintomas: "…", sienta: "…", comes: "…", depos: "…",
  meds: "…", deporte: "…", estres: "…" }` (`deporte`: tiempo, qué deporte, síntomas los días con y sin deporte y en las 6 h después de cada sesión, la tripa durante): 1-3 frases por apartado con la CONCLUSIÓN de ese
  período, con las cifras clave y la comparación con el período anterior (p. ej.
  «5 episodios, 2 menos que la semana anterior; casi todos hinchazón leve por la
  tarde»); omite los apartados sin datos. Cada patrón lleva `seccion` con uno de
  esos ids (sin `seccion` si no encaja; sale en «Más cosas que ha visto»).
  `sugerencias` = RECOMENDACIONES para la semana que viene (la app las pone al
  final, aparte, en dorado): 2-5, concretas y accionables, sin repetir las
  conclusiones. En Entender, si hay informe del período, los apartados ya no
  salen como tarjetas sueltas: están dentro del informe (tarjeta verde).
- **Deporte en el diario (v65, 2026-12-07)**: botón «Deporte» junto a Medicina. Apunte `tipo: "deporte"` con `deporte` (nombre; lista `DEPORTES` en index.html con emoji, primero los que más hace Enrique, buscador y «Añadir» si no está), `min` (minutos), `intensidad` (1 suave, 2 moderada, 3 intensa), `sensacion` (energia | normal | cansado | agotado) y `tripa` (bien | algo | mal: cómo fue la tripa durante), más `nota`. `api/diario.js` acepta esos campos. Como la medicación, no cuenta como «día apuntado» en las estadísticas de síntomas. PARA LA RUTINA: tenlo en cuenta como contexto (ejercicio intenso o justo después de comer puede dar urgencia o gases; el ejercicio suave suele ayudar al tránsito y al estrés). En Entender e informes tiene su apartado 🏅 Deporte (v66, `deporteStats`).
- **v60**: apartados del informe plegables (abiertos por defecto); cada apartado lleva «Qué significa» (`lectura`, la calcula la app en `seccionesDe`) además de la conclusión de Claude; «Lo que comes» cuenta por ALIMENTO (`alimentosMas`: recetas y platos se abren en sus ingredientes); Estrés con anillo por niveles (`anilloEstres`) y media; filas `.fila-s` en dos líneas (nombre y cifra arriba, barra abajo) para que no se corten.
- **Modo noche (v59)**: `@media (prefers-color-scheme: dark)` al final del
  `<style>` cambia las variables (fondo `#141411`); sigue al móvil.

## Diseño, Stats y formulario sencillo (2026-12-03)

- **Estilo** (pedido: «less is more», referencias de apps limpias): tema claro
  mediterráneo (fondo arena `#f3efe7`, tarjetas `#fffdf9` sin borde y con
  sombra suave `--sh`, acento oliva `#4e5a2c`; semáforo oliva / ocre / terracota
  en `--bajo/--poco/--alto`). Solo tema claro (sin modo oscuro). Botones y
  chips en píldora, barra de pestañas flotante. El bloque «Tema» va al final
  del `<style>`.
- **Diario**: icono de calendario arriba a la derecha (`#cab-accion`,
  `state.mesAbierto`) que despliega el mes encima de la tira de la semana
  (días como círculos; oscuro = con apuntes, oliva = elegido). Cada comida sale
  plegada (hora, momento, puntos de color por alimento, nombres en una línea,
  ⚡ si tuvo síntomas); al tocarla se despliega con el detalle y «✎ Editar»
  (`state.entAbiertas`).
- **Formulario de comida**: «Dónde» = casa por defecto siempre. «Repetir
  <momento> anterior» solo sale tras elegir el momento y sin nada añadido, con
  las 3 últimas comidas distintas de ese momento (`ultimasDelMomento`). «Lo que
  más comes» ya no está en el formulario: pasó a Stats.
- Segunda pestaña **Stats** (antes «Informe»; rutas internas siguen siendo
  `#/informe…`). `#/informe`: Semana / Mes / Año (`state.statsPer` 7/30/365);
  «Cómo has estado» = línea en CINCO franjas desde v73 (`zonaDia`, por episodios
  de síntoma del día según su intensidad mayor: muy bien = ninguno, bien = 1-2
  leves, regular = 3+ leves o un moderado, mal = 2+ moderados o un fuerte, muy
  mal = un fuerte con otro moderado o fuerte, o un fuerte con 4+ síntomas a la vez (`fm`); el color de los días de la
  semana en Hoy usa lo mismo; «Días bien» = muy bien + bien; días sin apuntes = hueco; en Año
  un punto por semana); tarjeta oscura del informe de Claude; Síntomas (filas
  que abren el detalle); Qué te sienta (semáforo); Lo que más comes;
  Deposiciones; Estrés (desde 5 días). Subvistas: `#/informe/claude` (informe
  semanal completo), `#/informe/sienta` (listas mal / vigilar / bien + casa o
  fuera) y `#/informe/s/<id>` (un síntoma: veces, fuertes, horas desde la
  comida, intensidad, qué había comido antes frente a lo normal, a qué hora
  aparece y la lista de cada vez con lo comido y la nota).
- **Regla «echar leña al fuego»** (Enrique: a veces algo sienta mal solo porque
  ya estaba mal; «cuenta solo si después hay recaída o síntomas más fuertes»):
  si hubo síntomas en las 6 h ANTES de una comida (que no sean de esa comida),
  solo cuenta «con síntomas» si después (8 h o apuntados con ella) hay uno más
  fuerte que el mayor de antes, o uno que llega 4 h o más después del último de
  antes (recaída). Si no, va a `yaMal`: no cuenta ni a favor ni en contra de los
  alimentos y en el Diario sale «ya venías con molestias». Constantes en
  `historial()`: `VENTANA` 8 h, `PREVIA` 6 h, `RECAIDA` 4 h. La rutina semanal
  aplica la misma regla.

- **Estrés del día**: fila plegable bajo la fecha en el Diario; nivel 1-5 (nada,
  poco, algo, bastante, mucho) y nota opcional. Se guarda como apunte
  `{ tipo: "estres", id: "estres-AAAA-MM-DD", t: mediodía, estres, nota }`
  (uno por día; quitar = borrado). La rutina semanal también lo analiza.

- **Síntomas escritos a mano** (2026-12-02): chip «＋ Otro» en la lista de
  síntomas (comida y síntoma). Se guarda el texto tal cual en `sintomas[].s`
  (minúsculas, máx. 40). Si coincide con el nombre de uno de la lista, se usa
  ese. Los que no están salen como pendientes en el Diario y como chip en
  próximos apuntes. La revisión semanal los clasifica en `datos/sintomas.js`:
  `extra` (síntoma nuevo `{id, n}` que pasa a la lista) y `equivalencias`
  (texto → id fijo o de extra; `""` = revisado, se queda tal cual).

## Diario, Stats y Ajustes, segunda vuelta (2026-12-03)

- **Diario**: arriba a la derecha, botón «Hoy» (número del día; vuelve a hoy) junto
  al calendario. Semana, mes y botones de apuntar van dentro de un panel blanco
  (`.panel-dia`); debajo, la fecha con una raya y los apuntes del día. Los
  síntomas también salen plegados (puntos por intensidad: ocre leve, naranja
  moderado, terracota fuerte). En una comida abierta, recetas y alimentos son
  enlaces a su informe.
- **Dictar**: apagado por defecto; se enciende en Ajustes › Diario
  (`localStorage fodmap.dictar`). Apagado, no sale ni el botón del Diario ni el
  «🎤 Dictar» del formulario (la ruta `#/d/voz` sigue funcionando).
- **Ajustes**: la explicación de lactosa va plegada. Sección «Revisión de
  Claude»: lo pendiente de clasificar (antes en el Diario) y «Pedir revisión
  ahora» → `POST /api/peticion` escribe `peticiones/ultima.json` en el repo
  PRIVADO (máximo una vez cada 20 min); un disparador de GitHub de la rutina
  (push que toca `peticiones/**`) la lanza. Si el disparador no salta, puede
  faltar la app de GitHub de Claude en app-fodmap-datos.
- **Stats**: días sin apuntes, desde el primer apunte y antes de hoy, cuentan
  como «muy bien» provisional (punto hueco; no suman en el recuento de las cinco franjas).
  El informe de Claude va con el período: Semana = campos de arriba de
  informe.json; Mes = `informe.mes`; Año = `informe.anio` (misma forma, con
  `desde`/`hasta`); rutas `#/informe/claude`, `/mes`, `/anio`. Secciones
  plegables (`details.st`, `state.stAbiertas`): Síntomas (personita con zonas
  cabeza / pecho / estómago / tripa / bajo vientre / todo el cuerpo en verde,
  amarillo o rojo, y debajo la lista), Qué te sienta, Lo que más comes,
  Deposiciones, Estrés. En un síntoma, «Cuánto tarda en aparecer» (horas desde
  la comida por tramos) sustituye a la hora del día.
- **Informe de cada alimento o receta**: `#/informe/a/<nombre>` y
  `#/informe/r/<id>` (`vistaItem`): veces, con síntomas después, horas hasta los
  síntomas, veredicto, qué síntomas salen, con qué se suele comer y cada vez. Se
  abre desde Qué te sienta, Lo que más comes, el detalle de un síntoma, el nombre
  de cada alimento en la pestaña Alimentos, «Ver informe ›» en cada receta y el
  Diario.

## Fotos de la etiqueta de los productos (2026-12-03)

- Alimentos → «Tus productos» (`#/productos`) y la ficha de cada uno (`#/producto/<clave>`); también se llega desde el informe de un alimento («📷 Foto de la etiqueta»). Clave: `a:<nombre de alimentos.js>` o `p:<texto normalizado con norm()>`.
- `api/productos.js` guarda la foto en `fotos/<id>.jpg` del repo PRIVADO y la lista en `productos.json` (`{ productos: { clave: { nombre, fotos: [{ id, subida }], mod, analisis? } } }`); GET `?foto=<id>` devuelve la imagen en base64; DELETE quita una foto. Máximo 6 por producto. La app reduce la foto a 1600 px en JPEG antes de subirla. Sin conexión no se puede subir.
- El `analisis` (`ingredientes`, `lleva`, `altos`, `nivel`, `resumen`, `fecha`, `fotos` ya leídas) lo escribe la revisión de Claude (Parte A0 del prompt). La app lo enseña y usa `analisis.lleva` en los análisis (`llevaFoto` en `historial()` y como valor por defecto en `llevaRecordado`) cuando ese día no se marcó a mano qué lleva.
- Notion: columna «Etiqueta (foto)» en la base Alimentos.
- `api/diario.js` acepta ya los apuntes `medicacion` con `meds` (antes el servidor los descartaba y se quedaban solo en el móvil).
- «Repetir … anterior» en el formulario de comida no repite dos comidas con lo mismo (compara los nombres normalizados, sin importar orden, mayúsculas ni espacios).

## Icono de cada producto y categoría Dulces (2026-12-03, v37)
- La revisión de Claude escribe en `analisis` dos campos más: `icono` (SVG 120×90 dibujado en el estilo de img/, del producto, no de la etiqueta) y `categoria` (id de una categoría de alimentos.js). La app pinta el icono como `<img src="data:image/svg+xml,...">` (no ejecuta nada; se ignora si no empieza por `<svg` o pasa de 12 000 caracteres): en «Tus productos», arriba de la ficha, en el diario (lo escrito a mano con producto) y en la sección «📷 Tus productos» dentro de su categoría. Sin icono se ve la foto, como antes.
- Nueva categoría `postres` «Dulces, galletas y postres» (img/postres.svg) entre Azúcares y Condimentos. No viene de FODCORNER: criterio Monash (trigo según cantidad; miel, siropes, inulina y polioles = alto). Los chocolates pasaron de «Azúcares y edulcorantes» a esta.

## Tirar hacia abajo para actualizar (2026-12-03)

- Gesto propio (`#ptr`, `refrescar()` en index.html): con la página arriba del todo, tirar hacia abajo más de 72 px y soltar. No se activa en formularios del diario, en el editor de recetas ni con la hoja de estrés abierta.
- Al soltar: `reg.update()` del service worker (si hay versión nueva, recarga la app) y `sincronizar(true)`, que espera a ajustes, diario, recetas e informes y se salta la espera de 10 min de `traerInforme`.
- `html,body{overscroll-behavior-y:contain}` evita el refresco propio del navegador cuando se abre en Chrome y no como app.

## Medicación (2026-12-03)

- Botón «Medicina» (💊) en el Diario → `#/d/medicacion`. Apunte
  `{ tipo: "medicacion", t, meds: ["Spasmoctyl"], nota }`: `t` es cuándo se tomó;
  `meds` admite varios. Lista = `MEDS_BASE` (Spasmoctyl = bromuro de otilonio,
  Omeprazol) + los nombres ya usados; «＋ Otra» añade uno escrito a mano. Punto azul
  (`--med`) en la semana y el mes.
- Una toma NO hace que el día cuente como «apuntado» (sigue siendo «bien»
  provisional si no hay más) ni mueve el primer día del historial.
- Stats: sección plegable «Medicación» (tomas y días por medicamento en el período).
  Informe de cada uno en `#/informe/m/<nombre>` (`vistaMed`): tomas, hora habitual,
  veces con molestias en las 4 h antes y si en las 6 h después fue mejor / igual /
  peor, días con y sin tomarlo (desde la primera toma, con 3 o más de cada) y cada
  toma. Nunca sugiere cambiar la medicación.
- Rutina: analiza la medicación en la Parte B y en Notion la copia en el Diario
  (Tipo «Medicación», propiedad «Medicación») y en la base **Medicación**
  (`collection://42babf33-c612-81c4-a7da-000be800ad18`: Nombre, Principio activo,
  Para qué, Cómo lo tomo, Tomas, Última toma, Nota).

## Fichas de alimentos (2026-12-05, v39)

- Enrique pidió copiar con orgullo las ideas de GutAI (gutai.io, app para colon irritable): no escáner ni comunidad; sí fichas de alimentos, guía de reintroducción, puntuación intestinal, modo SOS, informe PDF para el médico, plan diario y lista de la compra. Es solo para uso personal (no se monetiza). Dijo que su información es pública y que se puede usar sin copiar palabra por palabra.
- `datos/fichas.js` (`window.FICHAS`): 224 fichas (`items` por slug de GutAI: nivel A/B/C, tipos de FODMAP, ración, consejo, alternativas, relacionados, síntomas), `tipos` (explicación propia de cada FODMAP), `niveles`, `fuentes` (Monash, Halmos 2014, NIDDK) y `mapa` (nombre de `alimentos.js` → slug; 206 enlazados). Se generó bajando las páginas de gutai.io; los consejos (35 de momento) están reescritos con palabras propias, el resto faltan.
- App: ficha dentro de la página de cada alimento (`#/informe/a/<nombre>`), página propia `#/f/<slug>` y listado con buscador `#/fichas` (botón «Fichas de alimentos» en Alimentos). `FI`, `fichaHtml`, `vistaFicha`, `vistaFichas` en `index.html`.
- Hecho aparte: GutAI cita el nivel por ración de Monash; nuestra lista base sigue siendo FODCORNER. Si difieren, las fichas mandan para la ración.
- Pendiente de la lista de GutAI: guía de reintroducción por fases, puntuación intestinal diaria, modo SOS, informe PDF, plan diario, lista de la compra, guías largas (blog) y resto de consejos.

## Guías con evidencia (2026-12-05, v40)

- **Regla de Enrique:** las guías de la app deben basarse en artículos científicos contrastados y **una afirmación solo se da por establecida si coinciden al menos DOS fuentes**. Si hay una sola, se muestra marcada «⚠ Un solo estudio». Nada de citas de memoria: cada fuente se comprueba en PubMed (eutils) antes de añadirla; en esta sesión una atribución del buscador resultó equivocada (el ensayo de Eswaran no es de Van den Houte).
- `datos/guias.js` (`window.GUIAS`): `refs` (11 fuentes con PMID) y `guias` (secciones → afirmaciones `{x, r:[refs], solo?, n?}`; `n` = cifras del resumen del artículo). Rutas `#/guias` y `#/guia/<id>` (botón «Guías con evidencia» en Alimentos). Primera guía: «Eliminación y reintroducción» (12 afirmaciones con 2+ fuentes y 5 con un solo estudio).
- Fuentes verificadas: Whelan 2018 (JHND, 29336079), ACG 2021 (33315591), BDA 2016 (27272325), BSG 2021 (33903147, sin usar aún), Rej 2022 consenso UK (36096789), Halmos 2014 (24076059), Staudacher 2017 (28625832), Black 2022 metaanálisis (34376515), Van den Houte 2024 (38401741), Eswaran 2025 (38729390), O'Keeffe 2018 (28707437).
- Al añadir guías nuevas: buscar y leer el resumen en PubMed, citar cifras solo del resumen, y poner «solo» si hay una sola fuente. La sección «Cómo lo usamos en la app» es propuesta propia, no evidencia.
- Siguiente: seguimiento de reintroducción en la app (un grupo FODMAP cada vez, con el diario), puntuación intestinal, modo SOS, informe PDF, plan diario y lista de la compra.

## Rediseño «menos es más» (2026-12-05, v41-v42)

- **Qué es la app (palabras de Enrique):** nace de sus problemas digestivos, para encontrar el motivo, la razón y un posible tratamiento. Tres patas: (1) **diario** fácil e intuitivo de su sistema digestivo; (2) **alimentación**: qué como, qué tal me sienta y qué comer en cada fase; (3) **análisis** con la rutina de Claude, gráficos y estadísticas fáciles de entender. Más: diseño premium (que no parezca una app genérica de IA), fluidez y optimización, y **seguridad esencial** (sobre todo que nadie lea sus datos de salud). Objetivo: complejidad por dentro, sencillez por fuera. Regla para decidir qué entra: ¿sirve para apuntar rápido, saber qué como y cómo me sienta, o entender qué me pasa?
- **Decisiones:** 4 pestañas (Hoy · Comer · Entender · Ajustes); la app gestiona la **fase** (sin dieta / eliminación / reintroducción / personalización), sugiere el cambio pero lo confirma Enrique; estructura primero, diseño después (con referencias de expertos en diseño y animación); lista de la compra descartada por ahora; modo SOS descartado. En Hoy le gustan los dos botones de arriba (elegir mes/día y volver a hoy), las 4 categorías (comida, síntoma, heces, medicina) y las sugerencias y selecciones automáticas al apuntar comidas.
- **v41 Seguridad:** `api/_github.js` frena intentos (5 fallos desde la misma IP = 15 min, 429; en memoria, mejor esfuerzo) y `vercel.json` añade cabeceras (CSP con `unsafe-inline` por el script de la página, HSTS, X-Frame-Options, Referrer-Policy no-referrer, Permissions-Policy). Pendiente: regla de rate limit en el firewall de Vercel (la conexión MCP no tiene acceso), contraseña larga, comprobar que el token de GitHub solo llega al repo de datos.
- **v42 Estructura:** pestañas `diario` (Hoy), `comer` (Alimentos y Recetas con un selector `segComer`; las rutas siguen siendo `#/alimentos` y `#/recetas`, `state.comerSub` recuerda la última), `informe` (Entender; al final «Aprender» con las guías; las guías iluminan Entender) y `ajustes`. `tabActiva(rt)` decide qué pestaña se ilumina. Hoy: resumen del día (🍽️ ⚡ 🚽 💊), franjas Mañana/Tarde/Noche con 6 o más entradas, y heces y medicación en una sola línea.
- **v43 Comer (paso 3):** Enrique eligió **Alimentos y Recetas separados y limpios** (no mezclados). En Alimentos, las dos tarjetas grandes se sustituyen por una fila fina `.atajos` («Tus productos» y «Fichas» con contador). En la página de un alimento/receta (`vistaItem`) va primero la ficha y luego «Cómo te sienta a ti» (tus datos); `tabActiva` ilumina Comer al abrir un alimento o receta (`rt.item.k` a/r).
- **v44 Fase y reintroducción (paso 4):** `faseDat = {f, desde, retos:[{g, ini, fin, res}]}` (localStorage `fodmap.fase`, sincronizado con GitHub dentro de `ajustes.json`; `api/ajustes.js` lo valida con `limpiarFase`). Fases: sin / eliminacion / reintroduccion / personalizacion. Pantalla `#/fase` (`vistaFase`, cuelga de Entender): fase actual, propuesta de la app (`sugerenciaFase`: p. ej. eliminación ≥14 días y días con molestias a la mitad → reintroducir; 6 semanas → no alargar; 3 semanas sin mejora → médico) que Enrique confirma con un botón, selector manual, y retos por grupo (fructanos, GOS, lactosa, fructosa, manitol, sorbitol; 3 días cada uno; `datosReto` compara los días con molestias con la semana anterior y sugiere tolera / mal / dudoso, que Enrique confirma). Todo con «Deshacer». Visible en: tarjeta fina en Hoy (`faseCardHtml`), línea en Comer (`faseNotaComer`) y aviso en la ficha (`faseNotaFicha`). Ejemplos de cada grupo en `GRUPOS[].ejs` (slugs de fichas). Los retos son propuesta de la app a partir de la guía, no un protocolo con 2 fuentes.
- **v45 Entender (paso 5):** arriba, la tarjeta de fase (`faseCardHtml`) y una frase-resumen (`resumenPeriodo`): «N de M días con molestias», comparación con el período anterior (`ultimosDias(n, atras)`; mejor/peor si cambia ≥10 puntos) y el alimento que más se repite antes de los síntomas. Cuentan todos los días desde el primer apunte (los vacíos como «bien» provisional). Debajo, igual que antes: gráfica y secciones plegables.
- **v46 Diseño (paso 6), elegido elemento a elemento con prototipos (carpeta `prototipo/`, no se sube):** colores C1 (arena y oliva, terracota solo para avisos), letra Montserrat alojada en `fuentes/montserrat-latin.woff2` (la CSP solo permite fuentes propias; no usar Google Fonts). Todo va en un bloque CSS «v46» al final del `<style>` que pisa lo anterior. Hoy: cabecera «Hoy N» + calendario en una píldora de cristal; semana con días teñidos por cómo fue el día (`z-bien/z-reg/z-mal`, mismo criterio que la gráfica); apuntes con la hora fuera de la tarjeta. Barra de abajo oscura de cristal con una píldora blanca que se desliza (`.tab-pill`, `moverPildora`); solo la pestaña activa muestra su nombre. Al cambiar de sección el contenido entra deslizándose (`animarCambio`). Comer: selector Alimentos/Recetas en la cabecera (`#cab-seg`), buscador de cristal con lupa, categorías en tarjetas anchas de color, toda la fila de un alimento abre su detalle. Entender: Semana/Mes/Año como tres iconos en la cabecera (`segPeriodo`), resumen con anillo de días bien, apartados en rejilla de tarjetas (`plegable` los recoge en `stCol` y `stGrid` los pinta; al tocar uno se abre debajo). Se respeta «reducir movimiento».
- **v47 Ajustes de diseño:** casi negro (`--negro`) en la barra de abajo y en todo lo elegido (cabeceras, chips, día). Hoy «lo mínimo» (`.hoy-c`): días sueltos con un punto de color, cuatro botones redondos con iconos de línea (`ICO_APUNTE`), fase como texto junto a la fecha (tarjeta solo si hay reto), apuntes en una sola tarjeta con separadores. Estrés: icono en la cabecera con su color (`pintarEstresCab`; sin marcar = poco, verde, pero no se guarda nada) que abre el selector; y la primera vez del día, si ayer no tiene estrés, un banner lo pregunta (`bannerEstresAyer`, `fodmap.estresPreguntado` en este dispositivo). Recetas: tarjetas anchas por tipo como las categorías (`data-rtipo`). Gráfica de Entender con las etiquetas en una columna aparte; anillo con la cifra y «de N».
- **Siguiente:** Idea pendiente: que un grupo en «te sienta mal» oculte/avise también en las listas de Comer y en las recetas. Más adelante: puntuación intestinal diaria (un número en Hoy) y PDF para el médico (botón en Entender).

## Notion: página «FODMAP APP» (2026-12-02)

- Desde 2026-12-13 viven en el proyecto **App FODMAP** de Emprendimiento con IA › Sala de máquinas ›
  Proyectos (página 435abf33c6128195b6c7f213746f66e4; la antigua «FODMAP APP» de SALUD solo enlaza ahí).
  Mismos ids de colección, así que la rutina no cambia. Son cuatro bases: **Diario**
  (`collection://42aabf33-c612-8198-ab76-000b0e167e78`), **Alimentos**,
  (`collection://42aabf33-c612-8148-845c-000b666a20d7`), **Recetas**
  (`collection://42aabf33-c612-81f8-9473-000baa101af8`) y **Medicación** (ver arriba). Son una copia para
  consultar; la fuente sigue siendo la app (`diario.json` del repo privado).
  Cada fila del Diario lleva «ID app» para no duplicar al volver a volcar.
- Volcado inicial hecho a mano desde Claude. Desde el 2026-12-02 la rutina semanal
  (Parte C del prompt, conector de Notion) crea y actualiza las filas por «ID app»
  (Alimentos por nombre) y borra las de apuntes con `borrado`. Solo app → Notion.
- Los días antiguos de ANÁLISIS DIGESTIVO (30-04 a 06-08-2026) se importaron a
  `diario.json` con ids `nt-AAAAMMDD-…`; lo no reconocido va en `propios`.

## Pendiente de decidir

- Para quién es (uso personal o producto público). La lista de datos viene
  de FODCORNER y el repo es público: revisar su licencia si se va a
  promocionar o vender.
- Siguientes funciones posibles: guía de
  reintroducción, lista de la compra.

## Prioridad

- **Pensada sobre todo para el móvil** (lo pidió Enrique): botones de al menos
  40-48 px, zonas seguras del notch, nada que dependa de pasar el ratón,
  probar siempre a 375 px de ancho.

## Guía de la AEG (2026-12-06, v55)

- PDF `dieta-baja-fodmaps.pdf` (Asociación Española de Gastroenterología, dietas empíricas para el SII, revisada en enero de 2026). Se lee con `pdftotext -enc UTF-8 -table` (Git Bash lo trae); `-layout` mezcla las columnas «permitidos» y «evitar».
- Reintroducción: cada grupo de `GRUPOS` lleva `pauta` (alimento de prueba y cantidad del día 1, 2 y 3). El reto en marcha muestra «Hoy toca…», y tras cerrar uno se proponen `DESCANSO` = 3 días de pausa (aviso, no bloquea). La eliminación avisa a los 28 días (máximo de la AEG); antes era a las 6 semanas.
- `alimentos.js` → `aeg`: nota por alimento (ración máxima o «lo pone entre lo que evitar») que sale como «Guía AEG» en la fila. El semáforo sigue siendo el de FODCORNER: si la AEG discrepa, solo se avisa (regla de las dos fuentes). 51 alimentos nuevos que solo vienen de la AEG llevan «Única fuente».
- v56: guía `acumulacion` en `guias.js` (carga total, errores al reintroducir, factores que no son comida); la referencia `aeg26` no tiene PMID y sale sin enlace. 34 recetas nuevas al final de `recetas-caseras.js` sacadas de los menús de la AEG, con sus sustituciones y dibujos (`ilustraciones_recetas.py` tiene piezas nuevas: `gajo_naranja`, `mejillon`, `dados`, `puntos`, `remolino`).
