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
        { t: "Cúrcuma, cilantro molido y jengibre, 1 cucharadita de cada", a: ESPECIAS, nota: "No uses curry en polvo de mezcla: suele llevar ajo o cebolla" },
        { t: "Comino, 1 cucharadita", a: "Comino" },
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
        { t: "Comino, ½ cucharadita", a: "Comino" },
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
    },
    // ---------- Menús de la guía de la AEG (dieta baja en FODMAP, enero de 2026), adaptados a la lista ----------
    {
      id: "solomillo-pure", tipo: "plato", nombre: "Solomillo de ternera con puré de patata",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Solomillo de ternera, 2 medallones (unos 150 g cada uno)", a: TERNERA },
        { t: "Patatas, 3 medianas", a: "Patatas" },
        { t: "Leche sin lactosa, 100 ml", a: SIN_LACTOSA },
        { t: "Mantequilla, 1 cucharada", a: "Mantequilla" },
        { t: "Aceite de oliva, 1 cucharada", a: ACEITE },
        sal
      ],
      pasos: [
        "Pela las patatas, córtalas en trozos y cuécelas en agua con sal 20 minutos, hasta que estén tiernas.",
        "Escúrrelas y aplástalas con la mantequilla y la leche caliente hasta tener un puré fino. Ajusta de sal.",
        "Mientras, calienta una plancha muy fuerte con el aceite y haz los medallones 2-3 minutos por lado.",
        "Sirve el solomillo con el puré."
      ],
      consejos: "Una pizca de nuez moscada en el puré le da el toque de siempre sin añadir FODMAP."
    },
    {
      id: "arroz-salteado-verduras", tipo: "plato", nombre: "Arroz salteado con verduras y pavo",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Arroz, 150 g en crudo (o arroz ya cocido del día anterior)", a: "Arroz" },
        { t: "Pechuga de pavo en tiras, 250 g", a: "Pavo" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Pimiento verde, 1", a: "Pimiento verde" },
        { t: "Brócoli, solo los ramilletes, un puñado", a: "Brócoli (ramilletes)" },
        { t: "Salsa de soja, 1 cucharada", a: "Salsa de soja" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO }
      ],
      pasos: [
        "Cuece el arroz y déjalo enfriar (si es del día anterior, mejor: se suelta más).",
        "Corta la zanahoria en bastones finos, el pimiento en tiras y el brócoli en ramilletes pequeños.",
        "Saltea el pavo en un wok o sartén grande con una cucharada de aceite, a fuego fuerte, 4 minutos. Sácalo.",
        "Saltea las verduras con el resto del aceite 5 minutos: que queden crujientes.",
        "Añade el arroz, el pavo y la salsa de soja, y saltea 2 minutos más."
      ],
      consejos: "Del brócoli, solo las cabezas: los tallos son más altos en FODMAP."
    },
    {
      id: "macarrones-sarraceno-tomate", tipo: "plato", nombre: "Macarrones de trigo sarraceno con tomate casero y parmesano",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Macarrones de trigo sarraceno (100 %), 160 g", a: "Pasta de trigo sarraceno (100 % trigo sarraceno)" },
        { t: "Tomate triturado en conserva, 400 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Orégano o albahaca", a: HIERBAS },
        { t: "Parmesano rallado, 30 g", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Una pizca de azúcar", a: "Azúcar blanco, moreno y de caña" },
        sal
      ],
      pasos: [
        "Calienta el aceite en una sartén, añade el tomate, el orégano, sal y la pizca de azúcar.",
        "Deja que se haga a fuego suave 15 minutos, removiendo de vez en cuando, hasta que espese.",
        "Mientras, cuece la pasta en agua con sal el tiempo del paquete y escúrrela.",
        "Mézclala con la salsa y sirve con el parmesano por encima."
      ],
      consejos: "Este tomate casero sirve para todas las recetas: el tomate frito de bote suele llevar cebolla y ajo."
    },
    {
      id: "ensalada-patata-atun", tipo: "plato", nombre: "Ensalada de patata con atún, huevo y aceitunas",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Patatas, 3 medianas", a: "Patatas" },
        { t: "Atún en conserva, 2 latas", a: AZUL },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Tomate, ½", a: "Tomate", nota: "Medio tomate en total (unos 50 g por persona como mucho)" },
        { t: "Aceitunas, un puñado", a: "Aceitunas" },
        { t: "Aceite de oliva y vinagre de vino", a: ACEITE },
        sal
      ],
      pasos: [
        "Cuece las patatas con piel 20-25 minutos y los huevos 10 minutos. Enfría ambos.",
        "Pela y trocea las patatas y los huevos. Ralla la zanahoria y pica el tomate.",
        "Mezcla todo con el atún escurrido y las aceitunas.",
        "Aliña con aceite, un chorrito de vinagre y sal."
      ]
    },
    {
      id: "acelgas-jamon", tipo: "plato", nombre: "Acelgas salteadas con jamón",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Acelgas, 1 manojo (unos 500 g)", a: "Acelgas" },
        { t: "Jamón serrano en taquitos, 80 g", a: "Jamón curado" },
        { t: "Patata, 1 (opcional)", a: "Patatas" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Pimentón dulce, una pizca", a: ESPECIAS }
      ],
      pasos: [
        "Lava las acelgas, separa las pencas de las hojas y córtalas en trozos.",
        "Cuece las pencas (y la patata en dados, si la pones) 8 minutos en agua con sal; añade las hojas y cuece 3 minutos más. Escurre bien.",
        "Saltea el jamón en el aceite 1 minuto, añade las acelgas y el pimentón y saltea 2-3 minutos."
      ]
    },
    {
      id: "ensalada-mozzarella-aguacate", tipo: "plato", nombre: "Ensalada de brotes con mozzarella y aguacate",
      raciones: 2, tiempo: "10 min",
      ingredientes: [
        { t: "Brotes verdes y lechuga, 2 puñados", a: "Lechugas y hojas de ensalada" },
        { t: "Mozzarella, 1 bola (125 g)", a: "Mozzarella" },
        { t: "Aguacate, ¼", a: "Aguacate", nota: "Como mucho 60 g por persona (un octavo de aguacate)" },
        { t: "Tomates cherry, 4", a: "Tomates cherry", nota: "2 por persona" },
        { t: "Aceite de oliva y albahaca", a: ACEITE },
        sal
      ],
      pasos: [
        "Pon los brotes en una fuente.",
        "Añade la mozzarella en trozos, el aguacate en láminas finas y los tomates por la mitad.",
        "Aliña con aceite, sal y unas hojas de albahaca."
      ],
      consejos: "Si eres intolerante a la lactosa, usa mozzarella sin lactosa."
    },
    {
      id: "arroz-conejo", tipo: "plato", nombre: "Arroz con conejo",
      raciones: 3, tiempo: "50 min",
      ingredientes: [
        { t: "Conejo troceado, 1/2 (unos 600 g)", a: "Conejo" },
        { t: "Arroz redondo, 240 g", a: "Arroz" },
        { t: "Pimiento rojo, ¼", a: "Pimientos rojos, naranjas y amarillos", nota: "Unos 30 g por persona como mucho" },
        { t: "Judías verdes, un puñado", a: "Judías verdes" },
        { t: "Tomate triturado, 3 cucharadas", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite con ajo, 3 cucharadas", a: AJO },
        { t: "Pimentón dulce, azafrán y romero", a: ESPECIAS },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 750 ml" },
        sal
      ],
      pasos: [
        "Dora el conejo salpimentado en el aceite, en una paella o cazuela ancha, 10 minutos.",
        "Añade las judías y el pimiento en trozos y rehoga 5 minutos. Añade el tomate y el pimentón y remueve 1 minuto.",
        "Echa el caldo caliente, el azafrán y el romero, y cuece 10 minutos.",
        "Reparte el arroz, prueba de sal y cuece 18 minutos sin remover. Deja reposar 5 minutos antes de servir."
      ]
    },
    {
      id: "fideos-espelta-cerdo", tipo: "plato", nombre: "Fideos de espelta a la cazuela con cerdo",
      raciones: 2, tiempo: "35 min",
      ingredientes: [
        { t: "Fideos de espelta, 140 g", a: "Pasta de espelta", nota: "Unos 70 g en crudo por persona" },
        { t: "Carne magra de cerdo en dados, 250 g", a: CERDO },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Tomate triturado, 3 cucharadas", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Pimentón dulce", a: ESPECIAS },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 600 ml" },
        sal
      ],
      pasos: [
        "Dora el cerdo salpimentado en el aceite en una cazuela, 5 minutos.",
        "Añade la zanahoria en rodajas y el tomate, y rehoga 5 minutos. Añade el pimentón.",
        "Echa el caldo y cuece 10 minutos.",
        "Añade los fideos y cuece el tiempo del paquete, hasta que estén tiernos y quede un poco de caldo."
      ]
    },
    {
      id: "sopa-pescado-fideos", tipo: "plato", nombre: "Sopa de pescado con fideos de arroz",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Merluza o rape en dados, 250 g", a: BLANCO },
        { t: "Gambas peladas, 100 g", a: "Gambas" },
        { t: "Fideos de arroz, 80 g", a: "Pasta de arroz" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Parte verde del puerro, 1 trozo", a: "Puerro (solo la parte verde)" },
        { t: "Aceite de oliva, 1 cucharada", a: ACEITE },
        { t: "Perejil", a: HIERBAS },
        sal
      ],
      pasos: [
        "Hierve 1 litro de agua con la zanahoria en rodajas, el verde del puerro, el perejil y sal 15 minutos. Saca el puerro.",
        "Añade los fideos y cuece 3 minutos.",
        "Añade el pescado y las gambas y cuece 3-4 minutos más, sin que hierva fuerte.",
        "Sirve con un hilo de aceite y perejil picado."
      ],
      consejos: "La parte verde del puerro da sabor de sopa de siempre sin los FODMAP de la parte blanca."
    },
    {
      id: "ensalada-cesar", tipo: "plato", nombre: "Ensalada César sin lactosa",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Lechuga romana, 1", a: "Lechugas y hojas de ensalada" },
        { t: "Pechuga de pollo, 250 g", a: POLLO },
        { t: "Pan de espelta de masa madre, 2 rebanadas", a: "Pan de masa madre 100 % espelta" },
        { t: "Parmesano en lascas, 30 g", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Yogur natural sin lactosa, 2 cucharadas", a: SIN_LACTOSA },
        { t: "Mostaza, 1 cucharadita", a: "Mostaza" },
        { t: "Aceite de oliva y zumo de limón", a: ACEITE },
        sal
      ],
      pasos: [
        "Haz el pollo a la plancha 4 minutos por lado y córtalo en tiras.",
        "Corta el pan en daditos y tuéstalo en la sartén con un hilo de aceite.",
        "Mezcla el yogur, la mostaza, una cucharada de aceite, unas gotas de limón y sal: es la salsa.",
        "Trocea la lechuga y ponle el pollo, los picatostes, el parmesano y la salsa."
      ]
    },
    {
      id: "pollo-limon", tipo: "plato", nombre: "Pollo al limón",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Pechuga o contramuslo de pollo en trozos, 350 g", a: POLLO },
        { t: "Zumo y ralladura de 1 limón", a: "Limones" },
        { t: "Maicena, 1 cucharadita", a: "Maicena (almidón de maíz)" },
        { t: "Aceite de oliva, 2 cucharadas", a: ACEITE },
        { t: "Tomillo o perejil", a: HIERBAS },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 100 ml" },
        sal
      ],
      pasos: [
        "Dora el pollo salpimentado en el aceite 6-8 minutos.",
        "Disuelve la maicena en el caldo frío con el zumo y la ralladura de limón.",
        "Échalo sobre el pollo y cuece 3 minutos, removiendo, hasta que la salsa espese.",
        "Sirve con tomillo o perejil. Va bien con arroz blanco."
      ]
    },
    {
      id: "berenjena-horno", tipo: "plato", nombre: "Berenjena al horno con tortilla francesa",
      raciones: 2, tiempo: "35 min",
      ingredientes: [
        { t: "Berenjena, 1 grande", a: "Berenjena" },
        { t: "Huevos, 4", a: "Huevos" },
        { t: "Aceite de oliva, 3 cucharadas", a: ACEITE },
        { t: "Orégano o tomillo", a: HIERBAS },
        sal
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Corta la berenjena por la mitad a lo largo y hazle cortes en rejilla sin llegar a la piel.",
        "Riégala con 2 cucharadas de aceite, sal y orégano, y ásala 25-30 minutos hasta que esté tierna.",
        "Al final, bate los huevos con sal y haz dos tortillas francesas en una sartén con el resto del aceite.",
        "Sirve la berenjena con la tortilla."
      ],
      consejos: "Media berenjena por persona es una ración normal: la guía la limita a unos 75 g si la comes con otras verduras de la misma comida."
    },
    {
      id: "merluza-espinacas", tipo: "plato", nombre: "Merluza con espinacas salteadas",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Lomos de merluza, 2", a: BLANCO },
        { t: "Espinacas frescas, 150 g", a: "Espinacas" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Zumo de limón", a: "Limones" },
        sal
      ],
      pasos: [
        "Saltea las espinacas en una cucharada de aceite 2 minutos, hasta que bajen. Sala y reserva.",
        "Seca bien la merluza, sálala y hazla a la plancha con el resto del aceite 3-4 minutos por lado, empezando por la piel.",
        "Sirve sobre las espinacas con unas gotas de limón."
      ]
    },
    {
      id: "bacalao-papillote", tipo: "plato", nombre: "Bacalao en papillote con calabacín y boniato asado",
      raciones: 2, tiempo: "35 min",
      ingredientes: [
        { t: "Lomos de bacalao fresco, 2", a: BLANCO },
        { t: "Calabacín, ½", a: "Calabacín", nota: "Unos 65 g por persona" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Boniato, 1 pequeño", a: "Boniato (batata)", nota: "Como mucho 75 g por persona" },
        { t: "Aceite de oliva, 2 cucharadas", a: ACEITE },
        { t: "Eneldo o perejil", a: HIERBAS },
        sal
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Corta el boniato en rodajas, alíñalo con aceite y sal y ásalo 25 minutos.",
        "Corta el calabacín y la zanahoria en tiras finas.",
        "Sobre papel de horno pon las verduras, el bacalao encima, sal, hierbas y un hilo de aceite. Cierra el paquete.",
        "Hornea los últimos 12-15 minutos junto al boniato. Abre el paquete en la mesa."
      ]
    },
    {
      id: "wok-fideos-pollo", tipo: "plato", nombre: "Wok de fideos de arroz con verduras y pollo",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Fideos de arroz, 140 g", a: "Pasta de arroz" },
        { t: "Pechuga de pollo en tiras, 250 g", a: POLLO },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Pimiento verde, ½", a: "Pimiento verde" },
        { t: "Brotes de soja, un puñado", a: "Brotes de soja (normalmente de judía mungo)" },
        { t: "Salsa de soja, 2 cucharadas", a: "Salsa de soja" },
        { t: "Jengibre fresco rallado, 1 cucharadita", a: "Jengibre" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO }
      ],
      pasos: [
        "Pon los fideos en remojo en agua caliente el tiempo del paquete y escúrrelos.",
        "Saltea el pollo en el wok con una cucharada de aceite a fuego fuerte 4 minutos. Sácalo.",
        "Saltea la zanahoria y el pimiento en tiras con el jengibre 3 minutos.",
        "Añade los fideos, el pollo, los brotes y la salsa de soja, y saltea 2 minutos."
      ]
    },
    {
      id: "endivias-yogur-nueces", tipo: "plato", nombre: "Endivias con salsa de yogur, parmesano y nueces",
      raciones: 2, tiempo: "10 min",
      ingredientes: [
        { t: "Endivias, 2", a: "Endibia" },
        { t: "Yogur natural sin lactosa, 1", a: SIN_LACTOSA },
        { t: "Parmesano en láminas, 20 g", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Nueces, un puñado", a: "Nueces" },
        { t: "Aceite de oliva, zumo de limón y cebollino", a: ACEITE },
        sal
      ],
      pasos: [
        "Separa las hojas de las endivias y colócalas en una fuente.",
        "Mezcla el yogur con una cucharada de aceite, unas gotas de limón, sal y cebollino picado.",
        "Pon la salsa sobre las hojas y termina con el parmesano y las nueces troceadas."
      ]
    },
    {
      id: "polenta-bolonesa", tipo: "plato", nombre: "Polenta con salsa boloñesa (sin cebolla)",
      raciones: 2, tiempo: "35 min",
      ingredientes: [
        { t: "Polenta instantánea, 120 g", a: "Polenta" },
        { t: "Carne picada de ternera, 250 g", a: TERNERA },
        { t: "Tomate triturado, 400 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Orégano y albahaca", a: HIERBAS },
        { t: "Parmesano rallado (opcional)", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        sal
      ],
      pasos: [
        "Rehoga la zanahoria rallada en el aceite 5 minutos. Añade la carne y dórala, deshaciéndola.",
        "Añade el tomate, las hierbas y sal, y cuece a fuego suave 20 minutos.",
        "Mientras, cuece la polenta en agua con sal (unas 4 veces su peso) removiendo, el tiempo del paquete.",
        "Sirve la polenta con la boloñesa por encima y, si quieres, parmesano."
      ]
    },
    {
      id: "crema-patata-puerro", tipo: "plato", nombre: "Crema de patata y hojas de puerro",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Patatas, 3 medianas", a: "Patatas" },
        { t: "Parte verde de 2 puerros", a: "Puerro (solo la parte verde)" },
        { t: "Aceite de oliva, 2 cucharadas", a: ACEITE },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 700 ml" },
        { t: "Leche sin lactosa, un chorrito (opcional)", a: SIN_LACTOSA },
        sal
      ],
      pasos: [
        "Lava bien el verde del puerro y córtalo fino. Rehógalo en el aceite 5 minutos.",
        "Añade las patatas en trozos y el caldo, y cuece 20 minutos.",
        "Tritura hasta que quede fina; si quieres más cremosa, añade un chorrito de leche sin lactosa. Ajusta de sal."
      ],
      consejos: "Es la versión baja en FODMAP de la crema de puerros: la parte blanca es la que da problemas."
    },
    {
      id: "espaguetis-pesto", tipo: "plato", nombre: "Espaguetis de trigo sarraceno con pesto casero",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Espaguetis de trigo sarraceno (100 %), 160 g", a: "Pasta de trigo sarraceno (100 % trigo sarraceno)" },
        { t: "Albahaca fresca, 1 manojo", a: HIERBAS },
        { t: "Avellanas tostadas, 20 g", a: "Avellanas", nota: "10 g por persona (la guía permite hasta 30 g al día)" },
        { t: "Parmesano rallado, 30 g", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Aceite de oliva (o con ajo), 5 cucharadas", a: AJO },
        sal
      ],
      pasos: [
        "Tritura la albahaca, las avellanas, el parmesano, el aceite y una pizca de sal hasta tener una pasta.",
        "Cuece la pasta en agua con sal el tiempo del paquete.",
        "Escúrrela guardando un poco del agua, y mézclala con el pesto, aflojándolo con esa agua si hace falta."
      ],
      consejos: "El pesto de bote lleva ajo: el aceite con ajo da el mismo sabor sin los FODMAP."
    },
    {
      id: "pizza-sarraceno", tipo: "plato", nombre: "Pizza casera de trigo sarraceno con mozzarella, pimientos y atún",
      raciones: 2, tiempo: "40 min",
      ingredientes: [
        { t: "Harina de trigo sarraceno, 150 g", a: "Harina de trigo sarraceno" },
        { t: "Harina de arroz, 50 g", a: "Harina de arroz" },
        { t: "Levadura química (polvo de hornear), 1 cucharadita", n: "bajo" },
        { t: "Tomate triturado, 4 cucharadas", a: "Tomate en conserva (entero o troceado)" },
        { t: "Mozzarella, 125 g", a: "Mozzarella" },
        { t: "Pimiento verde, ½", a: "Pimiento verde" },
        { t: "Pimiento rojo, unas tiras", a: "Pimientos rojos, naranjas y amarillos", nota: "Unos 30 g por persona" },
        { t: "Atún en conserva, 1 lata", a: AZUL },
        { t: "Aceite de oliva y orégano", a: ACEITE },
        sal
      ],
      pasos: [
        "Precalienta el horno a 220 °C. Mezcla las harinas, la levadura, una pizca de sal, 2 cucharadas de aceite y unos 150 ml de agua: una masa blanda.",
        "Extiéndela fina sobre papel de horno con las manos mojadas y hornéala 8 minutos sola.",
        "Ponle el tomate, la mozzarella en trozos, los pimientos en tiras, el atún y orégano.",
        "Hornea 10-12 minutos más, hasta que el queso se funda."
      ],
      consejos: "Si eres intolerante a la lactosa, usa mozzarella sin lactosa."
    },
    {
      id: "ensalada-canonigos-naranja", tipo: "plato", nombre: "Ensalada de canónigos, naranja y avellanas",
      raciones: 2, tiempo: "10 min",
      ingredientes: [
        { t: "Canónigos, 2 puñados", a: "Canónigos" },
        { t: "Naranja, 1", a: "Naranja" },
        { t: "Avellanas tostadas, 30 g", a: "Avellanas", nota: "15 g por persona (la guía permite hasta 30 g al día)" },
        { t: "Aceite de oliva y vinagre de vino", a: ACEITE },
        sal
      ],
      pasos: [
        "Pela la naranja a lo vivo y córtala en gajos, guardando el jugo.",
        "Pon los canónigos, la naranja y las avellanas troceadas.",
        "Aliña con aceite, un chorrito de vinagre, el jugo de la naranja y sal."
      ]
    },
    {
      id: "ensalada-quinoa-escarola", tipo: "plato", nombre: "Ensalada de quinoa con escarola, tomate y zanahoria",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Quinoa, 120 g en crudo", a: "Quinoa y copos de quinoa" },
        { t: "Escarola, 2 puñados", a: "Escarola" },
        { t: "Tomate, ½", a: "Tomate", nota: "Unos 50 g por persona como mucho" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Aceitunas, un puñado", a: "Aceitunas" },
        { t: "Aceite de oliva y zumo de limón", a: ACEITE },
        sal
      ],
      pasos: [
        "Lava la quinoa y cuécela en el doble de agua con sal 12-15 minutos. Déjala enfriar.",
        "Corta la escarola, pica el tomate y ralla la zanahoria.",
        "Mezcla todo con la quinoa y las aceitunas, y aliña con aceite, limón y sal."
      ],
      consejos: "Con un muslo de pollo al horno es un plato completo, como en el menú de la guía."
    },
    {
      id: "poke-atun", tipo: "plato", nombre: "Poke bowl de arroz con atún y edamame",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Arroz basmati, 150 g en crudo", a: "Arroz" },
        { t: "Atún (fresco a la plancha o en conserva), 200 g", a: AZUL },
        { t: "Edamame pelado, 60 g", a: "Edamame" },
        { t: "Tomates cherry, 6", a: "Tomates cherry", nota: "3 por persona" },
        { t: "Brotes de soja, un puñado", a: "Brotes de soja (normalmente de judía mungo)" },
        { t: "Cebollino o parte verde de la cebolleta", a: "Cebolleta (solo la parte verde)" },
        { t: "Salsa de soja y semillas de sésamo", a: "Salsa de soja" }
      ],
      pasos: [
        "Cuece el arroz y déjalo templar.",
        "Cuece el edamame 4 minutos si es congelado.",
        "Reparte el arroz en dos cuencos y pon encima, por montoncitos, el atún, el edamame, los tomates y los brotes.",
        "Termina con cebollino picado, un chorrito de salsa de soja y sésamo."
      ]
    },
    {
      id: "arroz-cubana", tipo: "plato", nombre: "Arroz a la cubana con huevo",
      raciones: 2, tiempo: "25 min",
      ingredientes: [
        { t: "Arroz, 150 g en crudo", a: "Arroz" },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Tomate triturado, 200 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Plátano poco maduro, 1 (opcional)", a: "Plátano (poco maduro)" },
        sal
      ],
      pasos: [
        "Cuece el arroz en agua con sal y escúrrelo.",
        "Haz una salsa de tomate casera: el tomate con una cucharada de aceite y sal, 10 minutos a fuego suave.",
        "Fríe o escalfa los huevos. Si pones plátano, dóralo en rodajas en la sartén.",
        "Sirve el arroz con el tomate, el huevo y el plátano."
      ],
      consejos: "El plátano, mejor poco maduro (con la piel aún algo verde): el maduro es alto en FODMAP."
    },
    {
      id: "estofado-rape", tipo: "plato", nombre: "Estofado de rape con patata, zanahoria y judías verdes",
      raciones: 2, tiempo: "35 min",
      ingredientes: [
        { t: "Rape o merluza en trozos, 300 g", a: BLANCO },
        { t: "Patatas, 2", a: "Patatas" },
        { t: "Zanahoria, 1", a: "Zanahorias" },
        { t: "Judías verdes, un puñado", a: "Judías verdes" },
        { t: "Tomate triturado, 2 cucharadas", a: "Tomate en conserva (entero o troceado)" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Pimentón dulce y laurel", a: ESPECIAS },
        { ...CALDO, t: "Caldo casero de pescado sin ajo ni cebolla o agua, 500 ml" },
        sal
      ],
      pasos: [
        "Rehoga la zanahoria en rodajas en el aceite 3 minutos. Añade el tomate y el pimentón.",
        "Añade las patatas cascadas en trozos, las judías troceadas, el laurel y el caldo. Cuece 15 minutos.",
        "Añade el pescado salado y cuece 5 minutos más, moviendo la cazuela en vez de remover."
      ]
    },
    {
      id: "ensalada-pasta-espelta", tipo: "plato", nombre: "Ensalada de pasta de espelta con huevo y pepino",
      raciones: 2, tiempo: "20 min",
      ingredientes: [
        { t: "Pasta corta de espelta, 140 g", a: "Pasta de espelta", nota: "Unos 70 g en crudo por persona" },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Pepino, ½", a: "Pepinos" },
        { t: "Tomates cherry, 6", a: "Tomates cherry", nota: "3 por persona" },
        { t: "Brotes verdes, un puñado", a: "Lechugas y hojas de ensalada" },
        { t: "Aceite de oliva y vinagre de vino", a: ACEITE },
        sal
      ],
      pasos: [
        "Cuece la pasta y los huevos (10 minutos). Enfría ambos con agua fría.",
        "Corta el pepino en dados, los tomates por la mitad y los huevos en cuartos.",
        "Mezcla todo con los brotes y aliña con aceite, vinagre y sal."
      ]
    },
    {
      id: "pastel-patata-carne", tipo: "plato", nombre: "Pastel de patata y carne gratinado",
      raciones: 3, tiempo: "50 min",
      ingredientes: [
        { t: "Patatas, 4 medianas", a: "Patatas" },
        { t: "Carne picada de ternera magra, 300 g", a: TERNERA },
        { t: "Tomate triturado, 200 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Leche sin lactosa, 100 ml", a: SIN_LACTOSA },
        { t: "Parmesano rallado, 40 g", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Orégano y pimentón", a: ESPECIAS },
        sal
      ],
      pasos: [
        "Cuece las patatas peladas 20 minutos y haz un puré con la leche y sal.",
        "Dora la carne en el aceite, añade el tomate, el orégano, el pimentón y sal, y cuece 10 minutos.",
        "En una fuente de horno pon la carne y cúbrela con el puré.",
        "Espolvorea el parmesano y gratina a 220 °C 10-15 minutos, hasta que se dore."
      ],
      consejos: "Acompáñalo con una ensalada de endivias y pepino, como en el menú de la guía."
    },
    {
      id: "mejillones-vapor", tipo: "plato", nombre: "Mejillones al vapor con limón",
      raciones: 2, tiempo: "15 min",
      ingredientes: [
        { t: "Mejillones, 1 kg", a: "Mejillones" },
        { t: "Limón, 1", a: "Limones" },
        { t: "Laurel y perejil", a: HIERBAS },
        { t: "Vino blanco, un chorrito (opcional)", a: "Vino (tinto y blanco)" }
      ],
      pasos: [
        "Limpia los mejillones: quita las barbas y frota las conchas. Tira los que estén abiertos.",
        "Ponlos en una olla con el laurel, unas rodajas de limón y el vino, tapa y pon a fuego fuerte.",
        "En 4-5 minutos se abren: sácalos en cuanto lo hagan. Tira los que sigan cerrados.",
        "Sirve con perejil picado y limón."
      ]
    },
    {
      id: "hamburguesa-conejo", tipo: "plato", nombre: "Hamburguesa de conejo con boniato y kale",
      raciones: 2, tiempo: "35 min",
      ingredientes: [
        { t: "Carne de conejo picada, 300 g", a: "Conejo" },
        { t: "Huevo, 1", a: "Huevos" },
        { t: "Boniato, 1 pequeño", a: "Boniato (batata)", nota: "Como mucho 75 g por persona" },
        { t: "Col rizada (kale), 2 puñados", a: "Col rizada (kale)" },
        { t: "Aceite con ajo, 2 cucharadas", a: AJO },
        { t: "Perejil y pimentón", a: ESPECIAS },
        sal
      ],
      pasos: [
        "Precalienta el horno a 200 °C. Corta el boniato en bastones, alíñalo con aceite y sal y ásalo 25 minutos.",
        "Mezcla la carne con el huevo, perejil picado, pimentón y sal. Forma dos hamburguesas.",
        "Hazlas a la plancha 4-5 minutos por lado, hasta que estén hechas por dentro.",
        "Saltea la kale sin los tallos duros en una cucharada de aceite 3 minutos. Sirve todo junto."
      ]
    },
    {
      id: "crema-chirivia-zanahoria", tipo: "plato", nombre: "Crema de chirivía y zanahoria",
      raciones: 2, tiempo: "30 min",
      ingredientes: [
        { t: "Chirivías, 2", a: "Chirivía" },
        { t: "Zanahorias, 2", a: "Zanahorias" },
        { t: "Patata, 1", a: "Patatas" },
        { t: "Aceite de oliva, 2 cucharadas", a: ACEITE },
        { t: "Jengibre o comino, una pizca", a: ESPECIAS },
        { ...CALDO, t: "Caldo casero sin ajo ni cebolla o agua, 700 ml" },
        sal
      ],
      pasos: [
        "Pela y trocea las chirivías, las zanahorias y la patata.",
        "Rehógalas en el aceite 5 minutos con la especia.",
        "Añade el caldo y cuece 20 minutos.",
        "Tritura hasta que quede fina y ajusta de sal."
      ]
    },
    {
      id: "ensalada-espinacas-huevo", tipo: "plato", nombre: "Ensalada de espinacas con huevo duro y parmesano",
      raciones: 2, tiempo: "15 min",
      ingredientes: [
        { t: "Espinacas tiernas, 2 puñados", a: "Espinacas" },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Parmesano en lascas, 20 g", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Pipas de calabaza, 1 cucharada", a: "Pipas de calabaza" },
        { t: "Aceite de oliva y vinagre de vino", a: ACEITE },
        sal
      ],
      pasos: [
        "Cuece los huevos 10 minutos, enfríalos y córtalos en cuartos.",
        "Pon las espinacas con el huevo, el parmesano y las pipas.",
        "Aliña con aceite, vinagre y sal."
      ],
      consejos: "Con una rebanada de pan de espelta de masa madre es una cena completa."
    },
    {
      id: "ensalada-rucula-naranja", tipo: "plato", nombre: "Ensalada de rúcula, naranja, aguacate y mozzarella",
      raciones: 2, tiempo: "10 min",
      ingredientes: [
        { t: "Rúcula, 2 puñados", a: "Rúcula" },
        { t: "Naranja, 1", a: "Naranja" },
        { t: "Aguacate, ¼", a: "Aguacate", nota: "Como mucho 60 g por persona (un octavo de aguacate)" },
        { t: "Mozzarella, 100 g", a: "Mozzarella" },
        { t: "Aceite de oliva", a: ACEITE },
        sal
      ],
      pasos: [
        "Pela la naranja a lo vivo y córtala en rodajas.",
        "Pon la rúcula, la naranja, el aguacate en láminas y la mozzarella en trozos.",
        "Aliña con aceite y sal."
      ],
      consejos: "Si eres intolerante a la lactosa, usa mozzarella sin lactosa."
    },
    {
      id: "bocadillo-espelta-pavo", tipo: "desayuno", nombre: "Bocadillo de pan de espelta con pavo y queso",
      raciones: 1, tiempo: "5 min",
      ingredientes: [
        { t: "Pan de espelta de masa madre, 2 rebanadas", a: "Pan de masa madre 100 % espelta" },
        { t: "Pavo natural en lonchas, 3", a: "Pavo" },
        { t: "Queso curado, 2 lonchas", a: "Queso curado (p. ej. parmesano, Gruyère)" },
        { t: "Aceite de oliva, un hilo", a: ACEITE },
        { t: "Kiwi o mandarina para acompañar", a: "Kiwi" }
      ],
      pasos: [
        "Tuesta el pan y riégalo con un hilo de aceite.",
        "Pon el pavo y el queso.",
        "Acompaña con una pieza de fruta permitida."
      ],
      consejos: "Mira la etiqueta del pavo: elige uno con más del 90 % de carne y sin cebolla, ajo ni lactosa."
    },
    {
      id: "merienda-tortitas-fruta", tipo: "picoteo", nombre: "Tortitas de arroz con fruta y leche sin lactosa",
      raciones: 1, tiempo: "2 min",
      ingredientes: [
        { t: "Tortitas de arroz o de maíz, 2", a: "Copos de arroz y tortitas de arroz" },
        { t: "Kiwi, mandarina o naranja, 1 pieza", a: "Kiwi" },
        { t: "Vaso de leche sin lactosa o bebida de arroz", a: SIN_LACTOSA }
      ],
      pasos: [
        "Una merienda de la guía: dos tortitas, una pieza de fruta permitida y un vaso de leche sin lactosa o bebida vegetal.",
        "Si quieres, unta las tortitas con una cucharadita de crema de cacahuete."
      ]
    }
  ];

  for (const r of caseras) r.origen = "casera";
  window.RECETAS.recetas.unshift(...caseras);
})();
