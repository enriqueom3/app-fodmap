// Recetas de platos que Enrique ha apuntado en su diario («De tu diario»).
// Las añade la revisión semanal cuando un plato nuevo es apto bajo en FODMAP.
// Mismas reglas que recetas-caseras.js: cada ingrediente con a: (nombre EXACTO de alimentos.js)
// o n: (nivel a mano); ninguno rojo; los amarillos con nota de ración.
// Cada receta necesita su ilustración (herramientas/ilustraciones_recetas.py) y su entrada en
// datos/sustituciones.js. Comprobar con: node herramientas/comprobar_recetas.js

(() => {
  const ACEITE = "Todos los aceites vegetales", SIN_LACTOSA = "Productos sin lactosa (p. ej. leche, yogur, quark)";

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
    {
      id: "macarrones-ternera-sin-gluten", tipo: "plato", nombre: "Macarrones sin gluten con ternera y queso sin lactosa",
      raciones: 1, tiempo: "20 min",
      ingredientes: [
        { t: "Macarrones de maíz, 80 g en crudo", a: "Pasta de maíz" },
        { t: "Ternera picada o en dados, 120 g", a: "Ternera" },
        { t: "Queso sin lactosa rallado, 2 cucharadas", a: SIN_LACTOSA, nota: "Mira que sea sin lactosa y sin ajo ni cebolla en polvo" },
        { t: "Aceite de oliva, 1 cucharada", a: ACEITE }
      ],
      pasos: [
        "Cuece los macarrones en agua con sal el tiempo que diga el paquete (la pasta de maíz se pasa pronto: vigílala). Escúrrelos.",
        "Dora la ternera en una sartén con el aceite hasta que esté hecha por dentro.",
        "Mezcla la pasta con la carne y espolvorea el queso sin lactosa por encima.",
        "Tapa un minuto para que el queso se funda y sirve caliente."
      ],
      consejos: "Si añades salsa de tomate, que sea casera o sin ajo ni cebolla: la comercial suele llevarlos. En el queso, mira que ponga «sin lactosa»."
    },
  ];

  for (const r of delDiario) r.origen = "diario";
  window.RECETAS.recetas.unshift(...delDiario);
})();
