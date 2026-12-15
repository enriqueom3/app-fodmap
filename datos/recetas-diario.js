// Recetas de platos que Enrique ha apuntado en su diario («De tu diario»).
// Las añade la revisión semanal cuando un plato nuevo es apto bajo en FODMAP.
// Mismas reglas que recetas-caseras.js: cada ingrediente con a: (nombre EXACTO de alimentos.js)
// o n: (nivel a mano); ninguno rojo; los amarillos con nota de ración.
// Cada receta necesita su ilustración (herramientas/ilustraciones_recetas.py) y su entrada en
// datos/sustituciones.js. Comprobar con: node herramientas/comprobar_recetas.js

(() => {
  const ACEITE = "Todos los aceites vegetales", SIN_LACTOSA = "Productos sin lactosa (p. ej. leche, yogur, quark)",
    ESPECIAS = "Todas las especias puras (excepto ajo y cebolla en polvo)",
    CALDO = { t: "Caldo casero sin ajo ni cebolla o agua", n: "bajo", nota: "El caldo de brik suele llevar ajo o cebolla (alto)" };

  const delDiario = [
    {
      id: "tortitas-maiz-pavo", tipo: "desayuno", nombre: "Tortitas de maíz con pavo",
      raciones: 1, tiempo: "5 min",
      ingredientes: [
        { t: "Tortitas de maíz, 3", a: "Copos de maíz (sin malta de cebada) y tortitas de maíz", nota: "Mira que sean solo de maíz (sin trigo ni centeno)" },
        { t: "Pechuga de pavo en lonchas, 60 g", a: "Pavo", nota: "En fiambre, elige uno sin ajo, cebolla ni lactosa en los ingredientes" },
        { t: "Un hilo de aceite de oliva (opcional)", a: ACEITE },
        { t: "Tomate en rodajas (opcional)", a: "Tomate", nota: "Hasta medio tomate por ración" }
      ],
      pasos: [
        "Pon las tortitas en un plato y, si quieres, échales un hilo de aceite.",
        "Reparte encima las lonchas de pavo y, si te apetece, unas rodajas de tomate.",
        "Cómelas al momento para que no se ablanden."
      ],
      consejos: "El fiambre de pavo es lo único a vigilar: muchos llevan cebolla, ajo en polvo o lactosa. La pechuga de pavo a la plancha hecha en casa es la opción más segura."
    },
    {
      id: "bizcocho-maiz", tipo: "postre", nombre: "Bizcocho de maíz casero",
      raciones: 8, tiempo: "50 min",
      ingredientes: [
        { t: "Harina de maíz fina, 200 g", a: "Harina de maíz" },
        { t: "Maicena, 50 g", a: "Maicena (almidón de maíz)" },
        { t: "Huevos, 3", a: "Huevos" },
        { t: "Azúcar, 150 g", a: "Azúcar blanco, moreno y de caña" },
        { t: "Aceite de girasol, 100 ml", a: ACEITE },
        { t: "Leche sin lactosa, 120 ml", a: SIN_LACTOSA },
        { t: "Levadura química (polvo de hornear), 1 sobre de 16 g", n: "bajo" },
        { t: "Ralladura de 1 limón (opcional)", a: "Limones" }
      ],
      pasos: [
        "Precalienta el horno a 180 °C y engrasa un molde alargado con un poco de aceite.",
        "Bate los huevos con el azúcar hasta que blanqueen y doblen su volumen.",
        "Añade el aceite, la leche sin lactosa y la ralladura de limón, y mezcla.",
        "Tamiza encima la harina de maíz, la maicena y la levadura, e intégralas con movimientos suaves.",
        "Vierte en el molde y hornea 35-40 minutos, hasta que al pinchar con un palillo salga limpio.",
        "Deja templar 10 minutos antes de desmoldar."
      ],
      consejos: "Una ración es una porción normal (1/8 del bizcocho). Es sin trigo; si eres celíaco, mira que la levadura y la harina de maíz digan «sin gluten».",
      adaptada: "Versión típica de bizcocho de maíz montada con alimentos de la lista. Si tu receta lleva otra cosa (harina de trigo, yogur, mantequilla…), dilo y se ajusta."
    },
    {
      id: "pollo-plancha-patata-asada", tipo: "plato", nombre: "Pollo a la plancha con patata asada",
      raciones: 1, tiempo: "35 min",
      ingredientes: [
        { t: "Pechuga de pollo, 150 g", a: "Pollo" },
        { t: "Patata mediana, 1", a: "Patatas" },
        { t: "Orégano, una pizca", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Aceite de oliva, 1 cucharada", a: ACEITE },
        { t: "Huevo duro (opcional), 1", a: "Huevos" }
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Lava la patata, pínchala con un tenedor y hornéala 30-40 minutos hasta que esté blanda.",
        "Salpimienta la pechuga y espolvorea el orégano.",
        "Caliéntala en una plancha con un poco de aceite, 4-5 minutos por lado, hasta que esté hecha por dentro.",
        "Sirve con la patata abierta y un hilo de aceite. Si quieres, añade un huevo duro."
      ],
      consejos: "Usa solo orégano o hierbas sueltas: las mezclas de especias y adobos pueden llevar ajo o cebolla en polvo."
    },
    {
      id: "tortitas-maiz-nueces", tipo: "picoteo", nombre: "Tortitas de maíz con nueces",
      raciones: 1, tiempo: "2 min",
      ingredientes: [
        { t: "Tortitas de maíz, 3", a: "Copos de maíz (sin malta de cebada) y tortitas de maíz", nota: "Mira que sean solo de maíz (sin trigo ni centeno)" },
        { t: "Nueces, un puñado (30 g)", a: "Nueces", nota: "Un puñado al día (30 g)" }
      ],
      pasos: [
        "Pon las tortitas en un plato.",
        "Parte las nueces en trozos y acompáñalas o espárcelas por encima.",
        "Tómalo a media mañana o como picoteo."
      ],
      consejos: "Mira la etiqueta de las tortitas: que solo lleven maíz, sin trigo ni inulina. Las nueces, mejor sin sal ni aderezos."
    },
    // Platos de Enrique (2026-12-15): los que repite en el diario y el estofado que come a menudo
    {
      id: "estofado-ternera-patata", tipo: "plato", nombre: "Estofado de ternera con patatas y zanahoria",
      raciones: 4, tiempo: "1 h 45 min",
      ingredientes: [
        { t: "Ternera para guisar (aguja o morcillo) en tacos, 600 g", a: "Ternera" },
        { t: "Patatas, 4 medianas", a: "Patatas" },
        { t: "Zanahorias, 3", a: "Zanahorias" },
        { t: "Pimiento verde, 1", a: "Pimiento verde" },
        { t: "Parte verde de 1 puerro", a: "Puerro (solo la parte verde)" },
        { t: "Tomate triturado en conserva, 200 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Vino blanco, 1 vaso pequeño (100 ml)", a: "Vino (tinto y blanco)" },
        { t: "Aceite con ajo, 2 cucharadas", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Laurel, 2 hojas, y pimentón dulce, ½ cucharadita", a: ESPECIAS },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 750 ml" },
        { t: "Sal y pimienta" }
      ],
      pasos: [
        "Salpimienta la carne y dórala a fuego fuerte en una cazuela con el aceite con ajo, por tandas. Sácala.",
        "En la misma cazuela, sofríe 5 minutos el pimiento y la parte verde del puerro picados.",
        "Añade el tomate y el pimentón, remueve un minuto y echa el vino. Deja que se evapore el alcohol 2-3 minutos.",
        "Vuelve a meter la carne, pon el laurel y cubre con el caldo. Tapa y cuece a fuego suave 1 hora (20-25 minutos en olla exprés).",
        "Añade las zanahorias en rodajas y las patatas chascadas en trozos. Cuece 25-30 minutos más, hasta que la patata esté tierna.",
        "Deja reposar 5 minutos antes de servir. La salsa espesa sola con el almidón de la patata."
      ],
      consejos: "Lo que suele estropear un estofado son la cebolla, el ajo y las pastillas de caldo. El aceite con ajo y la parte verde del puerro dan el sabor sin los fructanos. Está aún mejor al día siguiente y se congela bien.",
      adaptada: "Estofado tradicional sin cebolla ni ajo en trozo: el sabor lo dan el aceite con ajo (solo el aceite) y la parte verde del puerro."
    },
    {
      id: "macarrones-sg-ternera-queso", tipo: "plato", nombre: "Macarrones sin gluten con ternera y queso",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Macarrones sin gluten (de maíz y arroz), 160 g", a: "Pasta de maíz", nota: "Mira que no lleven harina de legumbres ni inulina" },
        { t: "Carne picada de ternera, 200 g", a: "Ternera", nota: "Mejor picada en el momento: la envasada puede llevar ajo o cebolla" },
        { t: "Tomate triturado en conserva, 250 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite de oliva, 1 cucharada", a: ACEITE },
        { t: "Orégano, una pizca", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Queso curado o rallado sin lactosa, 40 g", a: "Queso curado (p. ej. parmesano, Gruyère)", nota: "El curado apenas tiene lactosa; si usas queso rallado, que diga «sin lactosa»" },
        { t: "Sal" }
      ],
      pasos: [
        "Cuece los macarrones en agua con sal el tiempo del paquete. Escúrrelos sin enjuagar.",
        "Mientras, dora la carne en una sartén con el aceite, deshaciéndola con la cuchara.",
        "Añade el tomate, el orégano y sal, y deja que se haga 10 minutos a fuego suave.",
        "Mezcla los macarrones con la salsa y sirve con el queso por encima. Si quieres, gratínalo 5 minutos en el horno."
      ],
      consejos: "La pasta sin gluten se pasa enseguida: sácala un minuto antes de lo que diga el paquete. El tomate frito comercial suele llevar cebolla; el triturado en conserva, no."
    },
    {
      id: "paella-suave", tipo: "plato", nombre: "Paella suave de pollo",
      raciones: 4, tiempo: "50 min",
      ingredientes: [
        { t: "Arroz redondo, 320 g", a: "Arroz" },
        { t: "Pollo troceado (contramuslo), 500 g", a: "Pollo" },
        { t: "Judías verdes planas, 150 g", a: "Judías verdes" },
        { t: "Tomate triturado en conserva, 100 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite con ajo, 3 cucharadas", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Azafrán, unas hebras, y pimentón dulce, ½ cucharadita", a: ESPECIAS },
        { t: "Romero, una ramita", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 1 litro" },
        { t: "Sal" }
      ],
      pasos: [
        "Dora el pollo salado en la paella con el aceite con ajo, a fuego medio, unos 10 minutos.",
        "Añade las judías verdes troceadas y rehoga 3 minutos.",
        "Echa el tomate y el pimentón y remueve un minuto sin que se queme.",
        "Vierte el caldo caliente con el azafrán, prueba de sal y, cuando hierva, reparte el arroz.",
        "Cuece 10 minutos a fuego fuerte y 8 más a fuego suave, sin remover. Pon el romero los últimos minutos.",
        "Apaga y deja reposar 5 minutos tapada con un paño."
      ],
      consejos: "«Suave» quiere decir sin cebolla, sin ajo en trozo y sin pastilla de caldo. El garrofón (alubia blanca grande) de la paella valenciana es alto en FODMAP: aquí no lleva.",
      adaptada: "Versión de paella de pollo sin garrofón, sin ajo en trozo y con caldo casero. Si la tuya es de marisco o lleva otra cosa, dilo y se ajusta."
    },
    {
      id: "merluza-plancha-zanahoria", tipo: "plato", nombre: "Merluza a la plancha con zanahoria cocida",
      raciones: 1, tiempo: "20 min",
      ingredientes: [
        { t: "Merluza en lomo o filete, 180 g", a: "Pescado blanco (merluza, bacalao, dorada, lubina)" },
        { t: "Zanahorias, 2", a: "Zanahorias" },
        { t: "Aceite de oliva, 1 cucharada", a: ACEITE },
        { t: "Zumo de limón, un chorrito", a: "Zumo de limón" },
        { t: "Perejil picado", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Sal" }
      ],
      pasos: [
        "Pela las zanahorias, córtalas en rodajas y cuécelas en agua con sal 12-15 minutos, hasta que estén tiernas.",
        "Seca bien la merluza, sálala y hazla en una plancha caliente con unas gotas de aceite, 3-4 minutos por lado (primero por la piel).",
        "Sirve con la zanahoria escurrida, un hilo de aceite, el limón y el perejil."
      ],
      consejos: "Una cena ligera y muy segura: todo es verde. La zanahoria cocida se digiere mejor que cruda si tienes la tripa revuelta."
    },
    {
      id: "pure-calabacin-patata-calabaza", tipo: "plato", nombre: "Puré de calabacín, patata y calabaza",
      raciones: 4, tiempo: "35 min",
      ingredientes: [
        { t: "Calabacín, 1 mediano (300 g)", a: "Calabacín", nota: "Hasta 75 g por ración: con 300 g para 4 vas bien" },
        { t: "Calabaza japonesa (kabocha) o calabaza de cabello, 400 g", a: "Calabaza (Hokkaido, kabocha)", nota: "La calabaza violín (butternut), solo en poca cantidad" },
        { t: "Patatas, 2 medianas", a: "Patatas" },
        { t: "Parte verde de 1 puerro", a: "Puerro (solo la parte verde)" },
        { t: "Aceite de oliva, 2 cucharadas", a: ACEITE },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 700 ml" },
        { t: "Sal" }
      ],
      pasos: [
        "Rehoga la parte verde del puerro picada en una olla con el aceite 3 minutos.",
        "Añade la calabaza, la patata y el calabacín pelados y troceados, y rehoga 2 minutos más.",
        "Cubre con el caldo, sala y cuece 20 minutos, hasta que todo esté blando.",
        "Tritura hasta que quede fino. Si queda espeso, añade un poco de caldo o agua."
      ],
      consejos: "El calabacín y la calabaza violín son amarillos: van bien en la cantidad de la receta, pero no dobles la ración. Se congela bien en raciones."
    },
  ];

  for (const r of delDiario) r.origen = "diario";
  window.RECETAS.recetas.unshift(...delDiario);
})();
