// Recetas caseras del día a día, montadas solo con alimentos de la lista.
// Mismas reglas que recetas.js: cada ingrediente con a: (nombre exacto en alimentos.js) o n: (a mano).
// Sin fuente externa: la comprobación es contra nuestra lista. Se añaden al principio de RECETAS.
// Ilustración: img/recetas/<id>.svg (generadas con herramientas/ilustraciones_recetas.py).

(() => {
  const POLLO = "Pollo", TERNERA = "Ternera", CERDO = "Cerdo", BLANCO = "Pescado blanco (merluza, bacalao, dorada, lubina)", AZUL = "Pescado azul (salmón, atún, sardina, caballa)", CALAMAR = "Calamar, sepia y pulpo", ACEITE = "Todos los aceites vegetales",
    AJO = "Aceite aromatizado con ajo o cebolla (sin trozos)", HIERBAS = "Todas las hierbas aromáticas (frescas y secas)",
    ESPECIAS = "Todas las especias puras (excepto ajo y cebolla en polvo)", SIN_LACTOSA = "Productos sin lactosa (p. ej. leche, yogur, quark)",
    CALDO = { t: "Caldo casero sin ajo ni cebolla o agua", n: "bajo", nota: "El caldo de brik suele llevar ajo o cebolla (alto)" };
  const sal = { t: "Sal y pimienta" };

  const caseras = [
    // ---------- Comidas y cenas ----------
    {
      id: "filete-ternera-patata", tipo: "plato", nombre: "Filete de ternera con patata asada",
      raciones: 2, tiempo: "45 min",
      ingredientes: [
        { t: "Filetes de ternera, 2 (unos 150 g cada uno)", a: TERNERA },
        { t: "Patatas medianas, 3", a: "Patatas" },
        { t: "Aceite de oliva, 3 cucharadas", a: ACEITE },
        { t: "Romero y tomillo", a: HIERBAS },
        { t: "Pimentón dulce, ½ cucharadita", a: ESPECIAS },
        { t: "Pimiento verde, 1 (opcional)", a: "Pimiento verde" },
        sal
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Corta las patatas en gajos con piel.",
        "Mézclalas con 2 cucharadas de aceite, el pimentón, el romero, sal y pimienta, y extiéndelas en una bandeja.",
        "Asa 35-40 minutos, dándoles la vuelta a mitad, hasta que estén doradas. Si pones pimiento verde, añádelo en tiras a los 20 minutos.",
        "Al final, calienta una plancha muy fuerte con un hilo de aceite y haz los filetes 1-2 minutos por lado.",
        "Sala los filetes al servir y acompaña con las patatas."
      ],
      consejos: "Para ir más rápido, cuece las patatas 8 minutos antes de asarlas o hazlas en freidora de aire (20 min a 200 °C)."
    },
    {
      id: "pollo-plancha-arroz", tipo: "plato", nombre: "Pechuga de pollo a la plancha con arroz",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Pechuga de pollo en filetes, 300 g", a: POLLO },
        { t: "Arroz, 150 g en crudo", a: "Arroz" },
        { t: "Aceite de oliva, 2 cucharadas", a: ACEITE },
        { t: "Zumo de ½ limón", a: "Limones" },
        { t: "Perejil u orégano", a: HIERBAS },
        { t: "Lechuga y pepino para acompañar", a: "Lechugas y hojas de ensalada" },
        sal
      ],
      pasos: [
        "Cuece el arroz en agua con sal el tiempo que indique el paquete y escúrrelo.",
        "Mientras, aliña los filetes con el limón, una cucharada de aceite, orégano, sal y pimienta.",
        "Haz el pollo en una plancha bien caliente 3-4 minutos por lado, hasta que no quede rosado por dentro.",
        "Sirve con el arroz y una ensalada de lechuga y pepino aliñada con aceite."
      ],
      consejos: "Para darle color al arroz, saltéalo un minuto con una pizca de cúrcuma y aceite con ajo."
    },
    {
      id: "salmon-horno-patatas", tipo: "plato", nombre: "Salmón al horno con patatas y judías verdes",
      raciones: 2, tiempo: "40 min",
      ingredientes: [
        { t: "Lomos de salmón, 2", a: AZUL },
        { t: "Patatas, 2 medianas", a: "Patatas" },
        { t: "Judías verdes, 200 g", a: "Judías verdes" },
        { t: "Limón, 1", a: "Limones" },
        { t: "Eneldo o perejil", a: HIERBAS },
        { t: "Aceite de oliva, 3 cucharadas", a: ACEITE },
        sal
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Corta las patatas en rodajas finas, alíñalas con aceite y sal y hornéalas 20 minutos.",
        "Añade a la bandeja las judías verdes y el salmón, con un chorrito de aceite, sal, eneldo y rodajas de limón.",
        "Hornea 12-15 minutos más, hasta que el salmón se separe en láminas."
      ]
    },
    {
      id: "merluza-plancha-ensalada", tipo: "plato", nombre: "Merluza a la plancha con ensalada",
      raciones: 2, tiempo: "15 min",
      ingredientes: [
        { t: "Lomos de merluza, 2", a: BLANCO },
        { t: "Lechuga, ½", a: "Lechugas y hojas de ensalada" },
        { t: "Pepino, ½", a: "Pepinos" },
        { t: "Zanahoria rallada, 1", a: "Zanahorias" },
        { t: "Tomate, 1", a: "Tomate", nota: "Medio tomate por ración como máximo" },
        { t: "Aceite de oliva y vinagre de manzana", a: "Vinagre de manzana" },
        { t: "Aceite con ajo y perejil para el pescado", a: AJO },
        sal
      ],
      pasos: [
        "Prepara la ensalada con la lechuga, el pepino, la zanahoria y el tomate, y alíñala con aceite, vinagre y sal.",
        "Seca bien la merluza y sálala.",
        "Hazla en una plancha caliente con un poco de aceite, primero por la piel, 3 minutos por lado.",
        "Riégala con un hilo de aceite con ajo y perejil picado."
      ]
    },
    {
      id: "tortilla-patatas", tipo: "plato", nombre: "Tortilla de patatas (sin cebolla)",
      raciones: 4, tiempo: "40 min",
      ingredientes: [
        { t: "Patatas, 600 g", a: "Patatas" },
        { t: "Huevos, 6", a: "Huevos" },
        { t: "Aceite de oliva para pochar", a: ACEITE },
        { t: "Parte verde de cebolleta, un puñado (opcional)", a: "Cebolleta (solo la parte verde)", nota: "Da un toque a cebolla sin FODMAP" },
        { t: "Sal" }
      ],
      pasos: [
        "Pela las patatas y córtalas en láminas finas. Sálalas.",
        "Pócha las patatas en abundante aceite a fuego medio unos 20 minutos, sin que se doren mucho. Añade la cebolleta al final.",
        "Escúrrelas y mézclalas con los huevos batidos y sal. Deja reposar 5 minutos.",
        "Cuaja en una sartén con un poco de aceite, dale la vuelta con un plato y termina por el otro lado."
      ]
    },
    {
      id: "lomo-pimientos", tipo: "plato", nombre: "Lomo de cerdo a la plancha con pimientos verdes",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Filetes de lomo de cerdo, 4", a: CERDO },
        { t: "Pimientos verdes (italianos o de Padrón), 200 g", a: "Pimiento verde" },
        { t: "Patatas, 2 (opcional)", a: "Patatas" },
        { t: "Aceite de oliva", a: ACEITE },
        { t: "Sal gruesa" }
      ],
      pasos: [
        "Si pones patatas, córtalas en dados y fríelas o ásalas hasta que estén doradas.",
        "Fríe los pimientos en una sartén con aceite a fuego medio hasta que se arruguen. Sálalos.",
        "Haz el lomo en la plancha caliente 2 minutos por lado y sálalo al servir."
      ]
    },
    {
      id: "pollo-horno-patatas", tipo: "plato", nombre: "Pollo al horno con patatas y zanahorias",
      raciones: 4, tiempo: "1 h 10 min",
      ingredientes: [
        { t: "Muslos o contramuslos de pollo, 8", a: POLLO },
        { t: "Patatas, 4", a: "Patatas" },
        { t: "Zanahorias, 3", a: "Zanahorias" },
        { t: "Limón, 1", a: "Limones" },
        { t: "Vino blanco, 1 vaso", a: "Vino (tinto y blanco)" },
        { t: "Romero, tomillo y laurel", a: HIERBAS },
        { t: "Aceite con ajo, 3 cucharadas", a: AJO },
        sal
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Corta las patatas y las zanahorias en trozos y ponlas en una fuente.",
        "Coloca el pollo encima, salpimienta y riega con el aceite con ajo, el zumo de limón y las hierbas.",
        "Hornea 30 minutos, añade el vino y hornea 30 minutos más, regando el pollo con el jugo un par de veces."
      ]
    },
    {
      id: "arroz-con-pollo", tipo: "plato", nombre: "Arroz con pollo y verduras",
      raciones: 4, tiempo: "50 min",
      ingredientes: [
        { t: "Pollo troceado, 600 g", a: POLLO },
        { t: "Arroz redondo, 300 g", a: "Arroz" },
        { t: "Pimiento verde, 1", a: "Pimiento verde" },
        { t: "Judías verdes planas, 150 g", a: "Judías verdes" },
        { t: "Tomate triturado en conserva, 150 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Pimentón dulce y unas hebras de azafrán", a: ESPECIAS },
        { t: "Aceite con ajo, 3 cucharadas", a: AJO },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 1 litro" },
        { t: "Sal" }
      ],
      pasos: [
        "En una paellera o cazuela ancha, dora el pollo salado con el aceite. Apártalo a un lado.",
        "Sofríe el pimiento y las judías troceados 5 minutos. Añade el tomate y deja que se reduzca.",
        "Echa el pimentón, remueve un segundo y añade el caldo caliente con el azafrán. Ajusta de sal.",
        "Cuando hierva, reparte el arroz y cocina 18 minutos sin remover (fuerte al principio, suave al final).",
        "Deja reposar 5 minutos tapado con un paño."
      ],
      adaptada: "Sin garrofón (legumbre alta) y con caldo sin ajo ni cebolla."
    },
    {
      id: "huevos-rotos-jamon", tipo: "plato", nombre: "Huevos rotos con jamón",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Patatas, 3", a: "Patatas" },
        { t: "Huevos, 4", a: "Huevos" },
        { t: "Jamón curado, 80 g", a: "Jamón curado" },
        { t: "Aceite de oliva para freír", a: ACEITE },
        { t: "Sal" }
      ],
      pasos: [
        "Corta las patatas en bastones o láminas y fríelas en aceite hasta que estén doradas. Sálalas y ponlas en el plato.",
        "Fríe los huevos dejando la yema líquida y colócalos encima.",
        "Añade el jamón en tiras y rompe los huevos sobre las patatas al servir."
      ]
    },
    {
      id: "arroz-tres-delicias", tipo: "plato", nombre: "Arroz tres delicias",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Arroz cocido, 300 g (unos 120 g en crudo)", a: "Arroz" },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Jamón cocido en dados, 80 g", a: "Jamón cocido" },
        { t: "Zanahoria en daditos, 1", a: "Zanahorias" },
        { t: "Maíz en grano de lata, 3 cucharadas", a: "Maíz en grano (en lata)" },
        { t: "Parte verde de cebolleta", a: "Cebolleta (solo la parte verde)" },
        { t: "Salsa de soja, 2 cucharadas", a: "Salsa de soja" },
        { t: "Aceite, 2 cucharadas", a: ACEITE }
      ],
      pasos: [
        "Haz una tortilla fina con los huevos batidos, córtala en tiras y aparta.",
        "Saltea la zanahoria en un poco de aceite 3 minutos; añade el jamón y el maíz.",
        "Añade el arroz frío y saltea a fuego fuerte 3-4 minutos.",
        "Incorpora la tortilla, la cebolleta y la salsa de soja, y mezcla bien."
      ],
      adaptada: "Sin guisantes, que son altos en FODMAP."
    },
    {
      id: "gambas-ajillo", tipo: "plato", nombre: "Gambas al ajillo (sin ajo en el plato)",
      raciones: 2, tiempo: "15 min",
      ingredientes: [
        { t: "Gambas peladas, 300 g", a: "Gambas" },
        { t: "Aceite de oliva, 6 cucharadas", a: ACEITE },
        { t: "Dientes de ajo, 3 (solo para aromatizar, se retiran)", a: AJO, nota: "Los FODMAP del ajo no pasan al aceite: retira los ajos antes de comer" },
        { t: "Guindilla, 1", a: "Guindilla" },
        { t: "Perejil picado", a: HIERBAS },
        { t: "Sal" }
      ],
      pasos: [
        "Calienta el aceite a fuego suave con los ajos en láminas gruesas y la guindilla, hasta que los ajos se doren.",
        "Retira y tira los ajos: el aceite ya tiene el sabor.",
        "Sube el fuego, añade las gambas saladas y cocínalas 2 minutos, hasta que cambien de color.",
        "Espolvorea perejil y sirve en la cazuela. Para mojar, pan de masa madre de fermentación larga."
      ]
    },
    {
      id: "albondigas-tomate", tipo: "plato", nombre: "Albóndigas en salsa de tomate",
      raciones: 4, tiempo: "50 min",
      ingredientes: [
        { t: "Carne picada de ternera, 250 g", a: TERNERA, nota: "Carne picada pura: los preparados para hamburguesa pueden llevar cebolla" },
        { t: "Carne picada de cerdo, 250 g", a: CERDO },
        { t: "Huevo, 1", a: "Huevos" },
        { t: "Copos de avena finos, 40 g", a: "Avena y copos de avena (hasta unos 50 g)" },
        { t: "Perejil picado", a: HIERBAS },
        { t: "Harina de arroz para rebozar", a: "Harina de arroz" },
        { t: "Tomate triturado en conserva, 400 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Azúcar, una pizca", a: "Azúcar blanco, moreno y de caña" },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 1 vaso" },
        sal
      ],
      pasos: [
        "Mezcla la carne con el huevo, la avena, el perejil, sal y pimienta. Forma bolas del tamaño de una nuez.",
        "Pásalas por harina de arroz y dóralas en una sartén con aceite. Resérvalas.",
        "En una cazuela, calienta el aceite con ajo, añade el tomate y la pizca de azúcar y cocina 10 minutos.",
        "Añade el caldo y las albóndigas y cuece tapado 15-20 minutos a fuego suave."
      ],
      consejos: "Acompaña con arroz blanco o patatas fritas. Se congelan muy bien."
    },
    {
      id: "pollo-curry-coco", tipo: "plato", nombre: "Pollo al curry suave con coco y arroz",
      raciones: 4, tiempo: "35 min",
      ingredientes: [
        { t: "Pechuga o contramuslo de pollo en dados, 600 g", a: POLLO },
        { t: "Leche de coco light, 200 ml", a: "Leche de coco light (en lata)", nota: "La light es baja; la normal, solo en poca cantidad" },
        { t: "Tomate troceado en conserva, 200 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Cúrcuma, comino, cilantro molido y jengibre, 1 cucharadita de cada", a: ESPECIAS, nota: "No uses curry en polvo de mezcla: suele llevar ajo o cebolla" },
        { t: "Espinacas, 2 puñados", a: "Espinacas" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Arroz basmati, 300 g en crudo", a: "Arroz" },
        { t: "Cilantro fresco", a: HIERBAS },
        { t: "Sal" }
      ],
      pasos: [
        "Cuece el arroz.",
        "Dora el pollo salado en el aceite con ajo. Añade las especias y remueve 30 segundos.",
        "Echa el tomate y la leche de coco y cocina 15 minutos a fuego suave.",
        "Añade las espinacas al final hasta que bajen y sirve con el arroz y cilantro."
      ]
    },
    {
      id: "sopa-pollo-fideos", tipo: "plato", nombre: "Sopa de pollo con fideos de arroz",
      raciones: 4, tiempo: "1 h 30 min",
      ingredientes: [
        { t: "Carcasa y muslo de pollo, 1 de cada", a: POLLO },
        { t: "Zanahorias, 2", a: "Zanahorias" },
        { t: "Chirivía, 1", a: "Chirivía" },
        { t: "Apio nabo, un trozo", a: "Apio nabo" },
        { t: "Parte verde de 1 puerro", a: "Puerro (solo la parte verde)" },
        { t: "Fideos de arroz, 120 g", a: "Pasta de arroz" },
        { t: "Perejil", a: HIERBAS },
        { t: "Agua, 2 litros y sal" }
      ],
      pasos: [
        "Pon el pollo, las verduras y el agua en una olla. Lleva a ebullición y quita la espuma.",
        "Cuece a fuego suave 1 hora (20 minutos en olla rápida). Sala al final.",
        "Cuela el caldo, desmiga el pollo y trocea la zanahoria.",
        "Cuece los fideos en el caldo el tiempo del paquete y sirve con el pollo, la zanahoria y perejil."
      ],
      consejos: "Este caldo sirve como «caldo casero sin ajo ni cebolla» para el resto de recetas. Congélalo en raciones."
    },
    {
      id: "crema-zanahoria-patata", tipo: "plato", nombre: "Crema de zanahoria y patata",
      raciones: 4, tiempo: "35 min",
      ingredientes: [
        { t: "Zanahorias, 600 g", a: "Zanahorias" },
        { t: "Patata, 1 grande", a: "Patatas" },
        { t: "Parte verde de 1 puerro", a: "Puerro (solo la parte verde)" },
        { t: "Aceite de oliva, 2 cucharadas", a: ACEITE },
        { t: "Comino, ½ cucharadita", a: ESPECIAS },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 1 litro" },
        { t: "Sal" }
      ],
      pasos: [
        "Rehoga el puerro en el aceite 3 minutos.",
        "Añade la zanahoria y la patata troceadas y el comino, y cubre con el caldo.",
        "Cuece 20-25 minutos, hasta que estén tiernas. Sala.",
        "Tritura hasta que quede fina. Si espesa, añade un poco más de caldo."
      ]
    },
    {
      id: "pasta-atun-tomate", tipo: "plato", nombre: "Macarrones de arroz con atún y tomate",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Macarrones de arroz o maíz, 160 g", a: "Pasta de arroz", nota: "La pasta de trigo es alta" },
        { t: "Tomate triturado en conserva, 250 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Atún en aceite, 2 latas", a: AZUL },
        { t: "Aceitunas negras, un puñado", a: "Aceitunas" },
        { t: "Orégano", a: HIERBAS },
        { t: "Aceite con ajo, 1 cucharada", a: AJO },
        { t: "Queso parmesano rallado (opcional)", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Sal" }
      ],
      pasos: [
        "Cuece la pasta en agua con sal el tiempo del paquete (la de arroz se pasa rápido: pruébala antes).",
        "Mientras, calienta el aceite con ajo, añade el tomate y el orégano y cocina 10 minutos.",
        "Añade el atún escurrido y las aceitunas.",
        "Mezcla con la pasta y sirve con parmesano por encima."
      ]
    },
    {
      id: "pisto-berenjena", tipo: "plato", nombre: "Pisto de berenjena y pimiento verde con huevo",
      raciones: 2, tiempo: "40 min",
      ingredientes: [
        { t: "Berenjena, 1 grande", a: "Berenjena" },
        { t: "Pimientos verdes, 2", a: "Pimiento verde" },
        { t: "Tomate triturado en conserva, 300 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Parte verde de cebolleta", a: "Cebolleta (solo la parte verde)" },
        { t: "Aceite con ajo, 3 cucharadas", a: AJO },
        { t: "Azúcar, una pizca", a: "Azúcar blanco, moreno y de caña" },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Sal" }
      ],
      pasos: [
        "Corta la berenjena y los pimientos en dados.",
        "Pócha los pimientos en el aceite con ajo 10 minutos; añade la berenjena y cocina 10 minutos más.",
        "Añade el tomate, la cebolleta, la sal y el azúcar, y deja 15 minutos a fuego suave.",
        "Sirve con un huevo frito encima."
      ],
      adaptada: "Sin cebolla ni calabacín (el calabacín solo en poca cantidad)."
    },
    {
      id: "dorada-horno", tipo: "plato", nombre: "Dorada al horno con patatas panaderas",
      raciones: 2, tiempo: "50 min",
      ingredientes: [
        { t: "Dorada limpia, 1 grande", a: BLANCO },
        { t: "Patatas, 3", a: "Patatas" },
        { t: "Pimiento verde, 1", a: "Pimiento verde" },
        { t: "Limón, 1", a: "Limones" },
        { t: "Vino blanco, ½ vaso", a: "Vino (tinto y blanco)" },
        { t: "Aceite de oliva", a: ACEITE },
        { t: "Perejil", a: HIERBAS },
        { t: "Sal" }
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Corta las patatas en rodajas y el pimiento en tiras.",
        "Ponlos en una fuente con aceite y sal y hornea 25 minutos.",
        "Coloca la dorada encima con rodajas de limón dentro, sal, aceite y el vino.",
        "Hornea 18-20 minutos más y espolvorea perejil."
      ]
    },
    {
      id: "judias-patata-huevo", tipo: "plato", nombre: "Judías verdes con patata y huevo",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Judías verdes, 300 g", a: "Judías verdes" },
        { t: "Patatas, 2", a: "Patatas" },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Pimentón dulce, ½ cucharadita", a: ESPECIAS },
        { t: "Sal" }
      ],
      pasos: [
        "Cuece las patatas en trozos y las judías en agua con sal unos 15-20 minutos. Cuece los huevos 10 minutos aparte.",
        "Escurre las verduras.",
        "Calienta el aceite con ajo, aparta del fuego, añade el pimentón y riega las verduras.",
        "Sirve con el huevo cocido en cuartos."
      ]
    },
    {
      id: "revuelto-espinacas-gambas", tipo: "plato", nombre: "Revuelto de espinacas y gambas",
      raciones: 2, tiempo: "15 min",
      ingredientes: [
        { t: "Huevos, 4", a: "Huevos" },
        { t: "Espinacas frescas, 200 g", a: "Espinacas" },
        { t: "Gambas peladas, 150 g", a: "Gambas" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Sal" }
      ],
      pasos: [
        "Saltea las gambas en el aceite con ajo 1 minuto y apártalas.",
        "En la misma sartén, saltea las espinacas hasta que bajen.",
        "Añade los huevos batidos con sal y remueve a fuego suave hasta que cuajen jugosos.",
        "Incorpora las gambas y sirve."
      ]
    },
    {
      id: "ensalada-quinoa-pollo", tipo: "plato", nombre: "Ensalada de quinoa con pollo y feta",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Quinoa, 120 g en crudo", a: "Quinoa y copos de quinoa" },
        { t: "Pechuga de pollo a la plancha, 200 g", a: POLLO },
        { t: "Pepino, ½", a: "Pepinos" },
        { t: "Tomates cherry, 6", a: "Tomates cherry", nota: "3 por ración: cantidad pequeña" },
        { t: "Aceitunas, un puñado", a: "Aceitunas" },
        { t: "Queso feta, 60 g", a: "Queso feta" },
        { t: "Zumo de limón y aceite de oliva", a: "Limones" },
        { t: "Menta o perejil", a: HIERBAS },
        { t: "Sal" }
      ],
      pasos: [
        "Lava la quinoa y cuécela en el doble de agua 12-15 minutos. Escurre y deja enfriar.",
        "Corta el pollo, el pepino y los tomates.",
        "Mezcla todo con las aceitunas, el feta desmenuzado y las hierbas.",
        "Aliña con limón, aceite y sal."
      ]
    },
    {
      id: "hamburguesa-casera", tipo: "plato", nombre: "Hamburguesa casera con patatas",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Carne picada de ternera pura, 300 g", a: TERNERA, nota: "Que sea carne pura: las burger preparadas suelen llevar cebolla" },
        { t: "Pan de masa madre de espelta o sin gluten, 2 piezas", a: "Pan de masa madre 100 % espelta" },
        { t: "Queso semicurado, 2 lonchas", a: "Queso semicurado (p. ej. Appenzeller, Gouda, Tilsiter)" },
        { t: "Lechuga", a: "Lechugas y hojas de ensalada" },
        { t: "Tomate, 2 rodajas", a: "Tomate", nota: "Unas rodajas: cantidad pequeña" },
        { t: "Kétchup, 1 cucharada por persona", a: "Kétchup (una cucharada)", nota: "Una cucharada por persona como máximo" },
        { t: "Patatas para freír o asar, 2", a: "Patatas" },
        sal
      ],
      pasos: [
        "Haz las patatas fritas, al horno o en freidora de aire.",
        "Forma 2 hamburguesas con la carne, sal y pimienta, sin apretar demasiado.",
        "Hazlas en una plancha muy caliente 3-4 minutos por lado; pon el queso encima al final para que se funda.",
        "Monta en el pan tostado con lechuga, tomate y kétchup."
      ],
      adaptada: "Pan de masa madre de espelta o sin gluten en vez de pan de trigo normal."
    },
    {
      id: "brochetas-pollo", tipo: "plato", nombre: "Brochetas de pollo y verduras",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Pechuga de pollo en dados, 300 g", a: POLLO },
        { t: "Pimiento verde, 1", a: "Pimiento verde" },
        { t: "Berenjena pequeña, 1", a: "Berenjena" },
        { t: "Tomates cherry, 6", a: "Tomates cherry", nota: "3 por ración: cantidad pequeña" },
        { t: "Aceite, zumo de limón, pimentón y orégano para el adobo", a: ESPECIAS },
        { t: "Arroz o patata para acompañar", a: "Arroz" },
        { t: "Sal" }
      ],
      pasos: [
        "Mezcla el pollo con 2 cucharadas de aceite, el limón, el pimentón, el orégano y sal. Deja 15 minutos.",
        "Corta las verduras en trozos parecidos al pollo.",
        "Ensarta alternando pollo y verduras.",
        "Hazlas en la plancha o el horno a 220 °C unos 12-15 minutos, girándolas."
      ]
    },
    {
      id: "calamares-plancha", tipo: "plato", nombre: "Calamares a la plancha con patata cocida",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Calamares limpios, 400 g", a: CALAMAR, nota: "Marisco sin rebozar: bajo en FODMAP" },
        { t: "Patatas, 2", a: "Patatas" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Perejil picado", a: HIERBAS },
        { t: "Limón", a: "Limones" },
        { t: "Sal" }
      ],
      pasos: [
        "Cuece las patatas en trozos con sal 15 minutos.",
        "Corta los calamares en anillas o tiras y sécalos bien.",
        "Hazlos en una plancha muy caliente 2-3 minutos, sin moverlos mucho. Sálalos.",
        "Riega con el aceite con ajo y el perejil, y sirve con la patata y limón."
      ],
      consejos: "Evita los calamares rebozados: la harina de trigo del rebozado es alta."
    },

    // ---------- Desayunos ----------
    {
      id: "tostada-tomate", tipo: "desayuno", nombre: "Tostada con tomate, aceite y jamón",
      raciones: 1, tiempo: "5 min",
      ingredientes: [
        { t: "Pan de masa madre de trigo de fermentación larga, 2 rebanadas", a: "Pan de masa madre de trigo (fermentación larga)", nota: "Masa madre de verdad, no pan de molde" },
        { t: "Tomate maduro, ½", a: "Tomate", nota: "Medio tomate: el límite de ración" },
        { t: "Aceite de oliva virgen extra", a: ACEITE },
        { t: "Jamón curado, 30 g (opcional)", a: "Jamón curado" },
        { t: "Sal" }
      ],
      pasos: [
        "Tuesta el pan.",
        "Ralla el medio tomate y extiéndelo por encima.",
        "Añade aceite, sal y, si quieres, el jamón."
      ],
      consejos: "Con aceite aromatizado con ajo tienes el sabor del pan con ajo sin FODMAP."
    },
    {
      id: "yogur-kiwi-nueces", tipo: "desayuno", nombre: "Yogur sin lactosa con kiwi y nueces",
      raciones: 1, tiempo: "3 min",
      ingredientes: [
        { t: "Yogur natural sin lactosa, 1", a: SIN_LACTOSA },
        { t: "Kiwi, 1", a: "Kiwi" },
        { t: "Nueces, 5 mitades", a: "Nueces" },
        { t: "Copos de avena, 2 cucharadas", a: "Avena y copos de avena (hasta unos 50 g)" },
        { t: "Sirope de arce, 1 cucharadita (opcional)", a: "Sirope de arce" }
      ],
      pasos: [
        "Pon el yogur en un bol.",
        "Añade el kiwi en trozos, las nueces y la avena.",
        "Endulza con el sirope si quieres."
      ]
    },
    {
      id: "huevos-revueltos-tostada", tipo: "desayuno", nombre: "Huevos revueltos con tostada",
      raciones: 1, tiempo: "8 min",
      ingredientes: [
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Mantequilla, 1 cucharadita", a: "Mantequilla" },
        { t: "Leche sin lactosa, 1 cucharada", a: SIN_LACTOSA },
        { t: "Cebollino o parte verde de cebolleta", a: "Cebolleta (solo la parte verde)" },
        { t: "Pan de masa madre de fermentación larga, 1 rebanada", a: "Pan de masa madre de trigo (fermentación larga)" },
        sal
      ],
      pasos: [
        "Bate los huevos con la leche, sal y pimienta.",
        "Derrite la mantequilla a fuego suave, echa los huevos y remueve despacio con una espátula.",
        "Retira cuando aún estén jugosos y añade el cebollino.",
        "Sirve sobre el pan tostado."
      ]
    },
    {
      id: "porridge-arandanos", tipo: "desayuno", nombre: "Porridge de avena con arándanos",
      raciones: 1, tiempo: "8 min",
      ingredientes: [
        { t: "Copos de avena, 40 g", a: "Avena y copos de avena (hasta unos 50 g)" },
        { t: "Leche sin lactosa o bebida de almendra, 250 ml", a: SIN_LACTOSA },
        { t: "Arándanos, un puñado", a: "Arándanos" },
        { t: "Canela", a: ESPECIAS },
        { t: "Sirope de arce, 1 cucharadita", a: "Sirope de arce" }
      ],
      pasos: [
        "Calienta la avena con la leche a fuego medio, removiendo, 4-5 minutos hasta que espese.",
        "Sirve con los arándanos, canela y el sirope."
      ]
    },
    {
      id: "tostada-cacahuete-platano", tipo: "desayuno", nombre: "Tostada con crema de cacahuete y plátano",
      raciones: 1, tiempo: "5 min",
      ingredientes: [
        { t: "Pan de masa madre de fermentación larga, 1 rebanada", a: "Pan de masa madre de trigo (fermentación larga)" },
        { t: "Crema de cacahuete 100 %, 1 cucharada", a: "Crema de cacahuete" },
        { t: "Plátano poco maduro, ½", a: "Plátano (poco maduro)", nota: "Que no esté maduro: el maduro es alto" },
        { t: "Canela (opcional)", a: ESPECIAS }
      ],
      pasos: [
        "Tuesta el pan y úntalo con la crema de cacahuete.",
        "Pon el plátano en rodajas encima y espolvorea canela."
      ]
    },

    // ---------- Picoteo ----------
    {
      id: "palomitas-caseras", tipo: "picoteo", nombre: "Palomitas caseras",
      raciones: 2, tiempo: "5 min",
      ingredientes: [
        { t: "Maíz para palomitas, 60 g", a: "Palomitas de maíz" },
        { t: "Aceite de oliva o de girasol, 1 cucharada", a: ACEITE },
        { t: "Sal" }
      ],
      pasos: [
        "Calienta el aceite en una olla con tapa y añade el maíz.",
        "Tapa y mueve la olla de vez en cuando hasta que deje de explotar.",
        "Sala y sirve."
      ],
      consejos: "Evita las de microondas con sabores: pueden llevar cebolla, ajo o mantequilla con lactosa."
    },
    {
      id: "tabla-queso-aceitunas", tipo: "picoteo", nombre: "Tabla de queso curado, jamón y aceitunas",
      raciones: 2, tiempo: "5 min",
      ingredientes: [
        { t: "Queso curado, 80 g", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Jamón curado, 60 g", a: "Jamón curado" },
        { t: "Aceitunas, un cuenco", a: "Aceitunas" },
        { t: "Nueces, un puñado", a: "Nueces" },
        { t: "Tortitas de arroz o de maíz", a: "Copos de arroz y tortitas de arroz" }
      ],
      pasos: [
        "Corta el queso en lascas.",
        "Colócalo en una tabla con el jamón, las aceitunas, las nueces y las tortitas."
      ]
    },
    {
      id: "huevo-bastones", tipo: "picoteo", nombre: "Huevo duro con bastones de zanahoria y pepino",
      raciones: 1, tiempo: "12 min",
      ingredientes: [
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Pepino, ½", a: "Pepinos" },
        { t: "Mayonesa o aceite con ajo para mojar (opcional)", a: "Mayonesa" },
        { t: "Sal" }
      ],
      pasos: [
        "Cuece los huevos 10 minutos y enfríalos en agua.",
        "Corta la zanahoria y el pepino en bastones.",
        "Sirve con un poco de sal y, si quieres, mayonesa para mojar."
      ]
    },
    {
      id: "tortitas-arroz-queso", tipo: "picoteo", nombre: "Tortitas de arroz con queso fresco de cabra y pepino",
      raciones: 1, tiempo: "3 min",
      ingredientes: [
        { t: "Tortitas de arroz, 3", a: "Copos de arroz y tortitas de arroz" },
        { t: "Queso fresco de cabra, 40 g", a: "Queso fresco de cabra" },
        { t: "Pepino en rodajas", a: "Pepinos" },
        { t: "Aceite de oliva, orégano y pimienta", a: HIERBAS }
      ],
      pasos: [
        "Unta las tortitas con el queso.",
        "Pon el pepino encima, un hilo de aceite, orégano y pimienta."
      ]
    },
    {
      id: "batido-fresa", tipo: "picoteo", nombre: "Batido de fresa y plátano",
      raciones: 1, tiempo: "3 min",
      ingredientes: [
        { t: "Bebida de almendra o leche sin lactosa, 250 ml", a: "Bebida de almendra" },
        { t: "Fresas, 5", a: "Fresa", nota: "5 fresas: cantidad pequeña" },
        { t: "Plátano poco maduro, ½", a: "Plátano (poco maduro)" },
        { t: "Hielo y canela al gusto", a: ESPECIAS }
      ],
      pasos: ["Tritura todo hasta que quede fino y sirve frío."]
    },

    // ---------- Postres ----------
    {
      id: "natillas", tipo: "postre", nombre: "Natillas sin lactosa",
      raciones: 4, tiempo: "20 min + nevera",
      ingredientes: [
        { t: "Leche sin lactosa, 500 ml", a: SIN_LACTOSA },
        { t: "Yemas de huevo, 3", a: "Huevos" },
        { t: "Azúcar, 70 g", a: "Azúcar blanco, moreno y de caña" },
        { t: "Maicena, 20 g", a: "Maicena (almidón de maíz)" },
        { t: "Piel de limón y canela en rama", a: "Limones" },
        { t: "Canela molida para servir", a: ESPECIAS }
      ],
      pasos: [
        "Calienta casi toda la leche con la piel de limón y la canela. Retira y deja infusionar 10 minutos.",
        "Bate las yemas con el azúcar, la maicena y el resto de la leche fría.",
        "Cuela la leche caliente sobre la mezcla, vuelve al fuego suave y remueve sin parar hasta que espese, sin que hierva.",
        "Reparte en cuencos, enfría y sirve con canela."
      ]
    },
    {
      id: "yogur-coco-frutos-rojos", tipo: "postre", nombre: "Yogur de coco con frutos rojos",
      raciones: 1, tiempo: "3 min",
      ingredientes: [
        { t: "Yogur de coco, 125 g", a: "Yogur de coco" },
        { t: "Arándanos, un puñado", a: "Arándanos" },
        { t: "Frambuesas, 10", a: "Frambuesa", nota: "10 frambuesas: cantidad pequeña" },
        { t: "Pipas de calabaza, 1 cucharada", a: "Pipas de calabaza" }
      ],
      pasos: ["Pon el yogur en un bol y añade la fruta y las pipas por encima."]
    },
    {
      id: "fresas-chocolate", tipo: "postre", nombre: "Fresas con chocolate negro",
      raciones: 2, tiempo: "10 min + 15 min de nevera",
      ingredientes: [
        { t: "Fresas, 10", a: "Fresa", nota: "5 fresas por ración: cantidad pequeña" },
        { t: "Chocolate negro, 40 g", a: "Chocolate negro", nota: "Negro: con leche o blanco es amarillo" }
      ],
      pasos: [
        "Funde el chocolate al microondas en tandas de 20 segundos, removiendo.",
        "Baña media fresa en el chocolate y déjalas sobre papel de horno.",
        "Mete 15 minutos en la nevera para que se endurezca."
      ]
    },
    {
      id: "pina-asada", tipo: "postre", nombre: "Piña asada con canela",
      raciones: 2, tiempo: "15 min",
      ingredientes: [
        { t: "Piña fresca, 4 rodajas", a: "Piña (fresca)", nota: "Fresca: la de lata es amarilla" },
        { t: "Azúcar moreno, 1 cucharada", a: "Azúcar blanco, moreno y de caña" },
        { t: "Canela", a: ESPECIAS },
        { t: "Yogur sin lactosa para acompañar (opcional)", a: SIN_LACTOSA }
      ],
      pasos: [
        "Espolvorea las rodajas de piña con el azúcar y la canela.",
        "Hazlas en una sartén o plancha caliente 3 minutos por lado, hasta que se caramelicen.",
        "Sirve templadas, solas o con yogur."
      ]
    }
  ];

  for (const r of caseras) r.origen = "casera";
  window.RECETAS.recetas.unshift(...caseras);
})();
