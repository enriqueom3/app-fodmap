// Lista de alimentos FODMAP — semáforo de 3 niveles.
// Fuente: lista de FODCORNER (actualizada oct. 2026), que a su vez cita Monash University.
// https://fodcorner.com/es-mc/blogs/gesundheit/liste-fodmap-intestin-irritable-pour-le-regime-fodmap
// Niveles: "bajo" = verde (apto en raciones normales), "poco" = amarillo (solo pequeñas cantidades),
//          "alto" = rojo (mejor evitar en la fase de eliminación).
// Algunos alimentos aparecen en dos niveles: depende de la ración o de la variante.

window.ALIMENTOS = {
  fuente: {
    nombre: "FODCORNER — Lista FODMAP (basada en Monash University)",
    url: "https://fodcorner.com/es-mc/blogs/gesundheit/liste-fodmap-intestin-irritable-pour-le-regime-fodmap",
    consultado: "2026-12-01"
  },
  // Lactosa (para quien marca «intolerante a la lactosa» en Ajustes). Es independiente del semáforo FODMAP.
  //   sin  = sin lactosa de forma natural (< 0,1 g/100 g) o producto sin lactosa
  //   poca = muy poca (0-3 g/100 g): la mayoría de intolerantes lo tolera en raciones normales
  //   con  = lleva lactosa: las recetas lo cambian o lo quitan
  // Fuentes: tabla de quesos de Lactofree/Arla (arlafoods.co.uk), J Transl Med 2020 (doi 10.1186/s12967-020-02429-2).
  lactosa: {
    sin: ["Queso curado (p. ej. parmesano, Gruyère)", "Ghee", "Mantequilla clarificada",
          "Productos sin lactosa (p. ej. leche, yogur, quark)", "Café con leche sin lactosa",
          "Helado sin lactosa (sin inulina ni polioles)", "Flan y natillas sin lactosa"],
    poca: ["Queso semicurado (p. ej. Appenzeller, Gouda, Tilsiter)", "Queso blando (p. ej. camembert)", "Mozzarella",
           "Queso feta", "Halloumi", "Mantequilla"],
    con: ["Leche", "Yogur", "Kéfir (leche de vaca)", "Nata", "Quark (queso fresco batido)",
          "Quesos frescos (p. ej. queso cottage, Philadelphia)", "Requesón o ricotta (queso de suero)", "Mascarpone",
          "Queso fresco de cabra", "Leche condensada", "Leche en polvo", "Suero de leche", "Suero de leche en polvo",
          "Suero de mantequilla", "Lactosa", "Chocolate con leche", "Chocolate blanco", "Café con leche de vaca (p. ej. capuchino)",
          "Helado con leche", "Natillas, flan y arroz con leche (con leche normal)"]
  },
  // Palabras extra para que la búsqueda encuentre estos alimentos (p. ej. "carne" → pollo, ternera…)
  alias: {
    "Pollo": "carne ave pechuga muslo contramuslo", "Pavo": "carne ave pechuga", "Ternera": "carne vaca filete",
    "Cerdo": "carne lomo solomillo chuleta", "Cordero": "carne chuleta", "Conejo": "carne",
    "Pescado blanco (merluza, bacalao, dorada, lubina)": "pescado", "Pescado azul (salmón, atún, sardina, caballa)": "pescado anchoa",
    "Calamar, sepia y pulpo": "pescado marisco calamares", "Gambas": "marisco langostinos", "Mejillones": "marisco",
    "Galletas de trigo sencillas (1 o 2, p. ej. María o de mantequilla)": "galleta digestive dulce", "Galletas sin gluten (sin miel, inulina ni polioles)": "galleta dulce",
    "Galletas con miel, sirope de agave, inulina o fruta seca": "galleta dulce", "Bollería de trigo (p. ej. croissant, magdalenas, donuts)": "bolleria cruasan magdalena donut bollo dulce",
    "Pasteles y tartas de trigo": "pastel tarta bizcocho dulce postre", "Helado con leche": "helado postre", "Helado sin lactosa (sin inulina ni polioles)": "helado postre",
    "Natillas, flan y arroz con leche (con leche normal)": "postre natillas flan", "Flan y natillas sin lactosa": "postre natillas flan",
    "Chicles y caramelos sin azúcar (con polioles)": "chuches golosinas chicle", "Caramelos de azúcar (sin polioles)": "chuches golosinas gominolas",
    "Chocolate negro": "dulce cacao", "Turrón y mazapán": "navidad dulce", "Tortitas de arroz o de maíz": "picoteo snack"
  },
  notas: {
    "Pollo": "Toda la carne y el pescado frescos son bajos en FODMAP si no van rebozados, marinados ni embutidos.",
    "Ternera": "Toda la carne y el pescado frescos son bajos en FODMAP si no van rebozados, marinados ni embutidos.",
    "Cerdo": "Toda la carne y el pescado frescos son bajos en FODMAP si no van rebozados, marinados ni embutidos.",
    "Pescado blanco (merluza, bacalao, dorada, lubina)": "Bajo en FODMAP siempre que no vaya rebozado ni marinado.",
    "Pescado azul (salmón, atún, sardina, caballa)": "Bajo en FODMAP siempre que no vaya rebozado ni marinado. En conserva, mejor al natural o en aceite.",
    "Tomate": "El límite está más o menos en medio tomate.",
    "Plátano (maduro)": "Un tercio de plátano maduro suele tolerarse; uno entero es demasiado.",
    "Uvas": "Solo en cantidades muy pequeñas.",
    "Sandía": "Solo en cantidades muy pequeñas.",
    "Cereza": "Solo en cantidades muy pequeñas.",
    "Kétchup (una cucharada)": "Una cucharada está bien.",
    "Avena y copos de avena (hasta unos 50 g)": "Hasta unos 50 g por ración.",
    "Galletas de trigo sencillas (1 o 2, p. ej. María o de mantequilla)": "Una o dos suelen sentar bien; un paquete ya es mucho trigo. Mira que no lleven miel, inulina ni fruta seca.",
    "Bollería de trigo (p. ej. croissant, magdalenas, donuts)": "Es sobre todo por el trigo: un bocado suele tolerarse, una pieza entera ya suma bastante.",
    "Turrón y mazapán": "La almendra en cantidad es alta en FODMAP y el turrón suele llevar miel.",
    "Palomitas de maíz": "Mejor caseras o solo con sal: las de microondas a veces llevan saborizantes con ajo o cebolla.",
    "Chocolate con leche": "Unos 20 g van bien; en más cantidad suma la lactosa."
  },
  categorias: [
    {
      id: "fruta", nombre: "Fruta", emoji: "🍓", tipos: "Fructosa, sorbitol",
      bajo: ["Arándanos", "Arándanos rojos (frescos)", "Carambola", "Clementina", "Fruta de la pasión", "Guayaba (madura)", "Higo chumbo", "Kiwi", "Kumquat", "Lima", "Limones", "Mandarina", "Melón cantalupo", "Melón honeydew", "Naranja", "Néctar de arándano rojo (aprox. 25 % de zumo)", "Papaya", "Piña (fresca)", "Pitahaya", "Plátano (poco maduro)", "Plátano baby (también maduro)", "Ruibarbo", "Zumo de lima", "Zumo de limón"],
      poco: ["Aguacate", "Albaricoque", "Arándanos rojos (deshidratados)", "Caqui", "Chips de plátano", "Frambuesa", "Fresa", "Granada", "Lichi", "Mango", "Melocotón amarillo", "Moras", "Nectarina", "Piña (en lata)", "Pomelo", "Zumo de naranja (recién exprimido)"],
      alto: ["Albaricoque", "Bayas de goji (deshidratadas)", "Cereza", "Ciruela", "Ciruela damascena", "Concentrado de zumo de frutas", "Dátiles", "Fruta deshidratada en general", "Higos frescos", "Higos secos", "Manzana", "Moras", "Papaya (deshidratada)", "Pasas", "Pasas sultanas", "Pera", "Pera nashi", "Piña (deshidratada)", "Plátano (maduro)", "Rambután", "Sandía", "Uvas"]
    },
    {
      id: "verdura", nombre: "Verduras y hortalizas", emoji: "🥦", tipos: "Fructanos (cebolla, ajo), manitol (setas)",
      bajo: ["Acelgas", "Alga nori (hojas)", "Apio nabo", "Berenjena", "Brócoli (ramilletes)", "Brotes de alfalfa", "Brotes de bambú", "Brotes de judía mungo", "Brotes de soja (normalmente de judía mungo)", "Calabaza (Hokkaido, kabocha)", "Calabaza espagueti", "Calabaza patisson", "Cebolleta (solo la parte verde)", "Champiñones en conserva (escurridos)", "Chirivía", "Col blanca", "Col china", "Col rizada (kale)", "Coliflor", "Colinabo", "Edamame", "Endibia", "Espinacas", "Judías verdes", "Lechugas y hojas de ensalada", "Lombarda", "Maíz en grano (en lata)", "Mazorquitas de maíz (en conserva)", "Pepinos", "Pimiento verde", "Plátano macho", "Puerro (solo la parte verde)", "Rabanito", "Rábano blanco (daikon)", "Radicchio (achicoria roja)", "Remolacha encurtida", "Rúcula", "Seta de ostra", "Tirabeques", "Tomate en conserva (entero o troceado)", "Zanahorias"],
      poco: ["Apio en rama", "Brócoli (tallos)", "Calabacín", "Calabaza violín (butternut)", "Col blanca", "Col de Milán", "Coles de Bruselas", "Corazones de alcachofa en conserva (en salmuera)", "Hinojo", "Maíz dulce (fresco, también en mazorca)", "Nabo sueco", "Okra", "Pak choi", "Pimientos rojos, naranjas y amarillos", "Tomate", "Tomates cherry", "Tomates secos"],
      alto: ["Ajo", "Alcachofa", "Boletus", "Cebollas", "Chalotas", "Champiñón (fresco)", "Chucrut (col blanca)", "Corazones de alcachofa en aceite", "Espárragos", "Guisantes", "Puerro (parte blanca)", "Raíz de achicoria", "Remolacha", "Salsifí negro", "Seta shiitake", "Setas y champiñones frescos (la mayoría)"]
    },
    {
      id: "cereales", nombre: "Cereales, pan y patatas", emoji: "🍞", tipos: "Fructanos (trigo, centeno, cebada)",
      bajo: ["Almidón de tapioca", "Almidón de trigo", "Arroz", "Avena y copos de avena (hasta unos 50 g)", "Castañas", "Copos de arroz y tortitas de arroz", "Copos de maíz (sin malta de cebada) y tortitas de maíz", "Fécula de patata", "Harina de arroz", "Harina de maíz", "Harina de mijo", "Harina de teff", "Harina de trigo sarraceno", "Maicena (almidón de maíz)", "Maíz", "Mijo y copos de mijo", "Palomitas de maíz", "Pan de masa madre 100 % espelta", "Pan de masa madre de trigo (fermentación larga)", "Pasta de arroz", "Pasta de maíz", "Pasta de trigo sarraceno (100 % trigo sarraceno)", "Patatas", "Patatas fritas de bolsa (solo con sal)", "Polenta", "Quinoa y copos de quinoa", "Sorgo", "Teff", "Tortillas de maíz", "Trigo sarraceno"],
      poco: ["Amaranto (inflado)", "Arroz inflado", "Boniato (batata)", "Bulgur", "Cebada", "Centeno", "Cuscús (de trigo)", "Escaña menor (einkorn)", "Espelta", "Farro (escaña mayor)", "Grünkern (espelta verde)", "Harinas y pastas de soja, altramuz, guisante, etc.", "Mandioca", "Pan de maíz", "Pan de masa madre de avena", "Pan sin gluten (sin inulina, harina de soja o de guisantes)", "Pasta de espelta", "Salvado de avena", "Salvado de trigo", "Sémola de trigo", "Trigo", "Trigo duro precocido (p. ej. Ebly)", "Trigo khorasan (kamut)"],
      alto: ["Biscotes de trigo", "Bulgur (trigo duro)", "Cebada (entera)", "Centeno (entero)", "Copos de cebada", "Copos de espelta", "Crackers de trigo", "Cuscús (trigo duro)", "Germen de trigo", "Harina de amaranto", "Harina de cebada", "Harina de centeno", "Harina de escaña menor", "Harina de espelta", "Harina de farro", "Harina de trigo", "Pan crujiente de centeno", "Pan de centeno", "Pan de masa madre de centeno", "Pan de trigo", "Pasta de trigo", "Salvado de trigo", "Trigo (entero)"]
    },
    {
      id: "frutos-secos", nombre: "Frutos secos, semillas, aceites y grasas", emoji: "🥜", tipos: "",
      bajo: ["Aceitunas", "Cacahuetes", "Chufas", "Leche de coco light (en lata)", "Nueces", "Nueces de Brasil", "Nueces de macadamia", "Nueces pecanas", "Pipas de calabaza", "Salsa de soja", "Semillas de amapola", "Semillas de cáñamo (peladas)", "Semillas de chía", "Semillas de sésamo", "Tahini (pasta de sésamo)", "Aceite aromatizado con ajo o cebolla (sin trozos)", "Aceite y grasa de coco", "Crema de cacahuete", "Ghee", "Mantequilla", "Mantequilla clarificada", "Margarina", "Todos los aceites vegetales"],
      poco: ["Almendra molida", "Almendras", "Avellanas", "Coco (fresco)", "Coco rallado", "Crema de almendras", "Leche de coco (en lata)", "Piñones", "Pipas de girasol", "Semillas de lino (linaza)"],
      alto: ["Anacardos", "Harina de coco", "Pistachos"]
    },
    {
      id: "legumbres", nombre: "Legumbres, soja y tofu", emoji: "🫘", tipos: "GOS (galactooligosacáridos)",
      bajo: ["Bebida de proteína de soja (revisa la etiqueta)", "Edamame", "Tempeh", "Tofu firme"],
      poco: ["Alubias blancas en conserva (enjuagadas)", "Alubias negras en conserva (enjuagadas)", "Alubias rojas en conserva (enjuagadas)", "Garbanzos en conserva (enjuagados)", "Lentejas en conserva (enjuagadas)"],
      alto: ["Alubias con tomate (baked beans)", "Alubias rojas tipo kidney (secas, cocidas en casa)", "Alubias rojas, negras o blancas (secas, cocidas en casa)", "Bebida de soja de habas enteras (la mayoría de las marcas)", "Falafel", "Garbanzos (secos, cocidos en casa)", "Guisantes", "Habas de soja", "Harina de soja", "Judías azuki", "Judías de Lima", "Lentejas (secas, cocidas en casa)", "Soja texturizada (TVP)", "Tofu de seda (suave, cremoso)"]
    },
    {
      id: "lacteos", nombre: "Leche, lácteos y alternativas vegetales", emoji: "🧀", tipos: "Lactosa",
      bajo: ["Bebida de almendra", "Bebida de arroz", "Bebida de coco (sin azúcar)", "Bebida de proteína de soja (revisa la etiqueta)", "Ghee", "Mantequilla", "Mantequilla clarificada", "Mozzarella", "Productos sin lactosa (p. ej. leche, yogur, quark)", "Queso blando (p. ej. camembert)", "Queso curado (p. ej. parmesano, Gruyère)", "Queso feta", "Queso fresco de cabra", "Queso semicurado (p. ej. Appenzeller, Gouda, Tilsiter)", "Yogur de coco"],
      poco: ["Bebida de avena", "Bebida de cáñamo", "Halloumi", "Leche de coco (en lata)", "Mascarpone", "Nata", "Quark (queso fresco batido)", "Quesos frescos (p. ej. queso cottage, Philadelphia)", "Requesón o ricotta (queso de suero)"],
      alto: ["Bebida de soja de habas enteras (la mayoría de las marcas)", "Kéfir (leche de vaca)", "Lactosa", "Leche", "Leche condensada", "Leche en polvo", "Quark (queso fresco batido)", "Suero de leche", "Suero de leche en polvo", "Suero de mantequilla", "Yogur", "Yogur de soja"]
    },
    {
      id: "proteinas", nombre: "Huevos, pescado y carne", emoji: "🥚", tipos: "",
      bajo: ["Beicon", "Cecina (carne seca)", "Gambas", "Huevos", "Jamón cocido", "Jamón curado", "Mejillones", "Sardinas en aceite (en conserva)", "Pollo", "Pavo", "Ternera", "Cerdo", "Cordero", "Conejo", "Pescado blanco (merluza, bacalao, dorada, lubina)", "Pescado azul (salmón, atún, sardina, caballa)", "Calamar, sepia y pulpo"],
      poco: [],
      alto: ["Embutidos con cebolla, ajo o trigo (p. ej. chorizo)", "Pescado empanado o marinado (p. ej. palitos de pescado)", "Sustitutos de la carne con cebolla, ajo o legumbres (p. ej. hamburguesas vegetales)"]
    },
    {
      id: "dulces", nombre: "Azúcares y edulcorantes", emoji: "🍯", tipos: "Fructosa, polioles (sorbitol, manitol, xilitol, maltitol, isomalt)",
      bajo: ["Azúcar blanco, moreno y de caña", "Azúcar cande", "Azúcar de palma", "Azúcar glas", "Cacao en polvo", "Dextrosa (glucosa)", "Edulcorantes artificiales (p. ej. aspartamo, sacarina, ciclamato, acesulfamo)", "Eritritol E968", "Estevia (sin aditivos como la inulina)", "Glicerol E422", "Mermelada (fresa, frambuesa)", "Sirope de arce", "Sirope de arroz"],
      poco: [],
      alto: ["Azúcar de abedul (xilitol)", "Azúcar y sirope de flor de coco", "Fructosa (azúcar de la fruta)", "Harina de algarroba", "Inulina y oligofructosa (FOS)", "Isomalt E953", "Jarabe de fructosa", "Jarabe de glucosa y fructosa (isoglucosa)", "Maltitol E965", "Manitol E421", "Melaza", "Miel", "Polidextrosa", "Sirope de agave", "Sirope de manzana", "Sirope de pera", "Sorbitol E420", "Xilitol E967"]
    },
    {
      // Categoría añadida en la app (2026-12-03), no viene de FODCORNER: reúne lo dulce que se compra hecho.
      // Criterio Monash: el trigo (fructanos) suma con la cantidad; la miel, los siropes de agave o fructosa,
      // la inulina y los polioles suben cualquier dulce a rojo. Las etiquetas de «Tus productos» lo afinan.
      id: "postres", nombre: "Dulces, galletas y postres", emoji: "🍪", tipos: "Fructanos (trigo), lactosa, polioles, miel y siropes",
      bajo: ["Chocolate negro", "Galletas sin gluten (sin miel, inulina ni polioles)", "Tortitas de arroz o de maíz", "Palomitas de maíz", "Merengue", "Gelatina de sabores", "Caramelos de azúcar (sin polioles)", "Helado sin lactosa (sin inulina ni polioles)", "Flan y natillas sin lactosa"],
      poco: ["Chocolate con leche", "Chocolate blanco", "Galletas de trigo sencillas (1 o 2, p. ej. María o de mantequilla)"],
      alto: ["Bollería de trigo (p. ej. croissant, magdalenas, donuts)", "Pasteles y tartas de trigo", "Galletas con miel, sirope de agave, inulina o fruta seca", "Barritas de cereales con miel, fruta seca o inulina", "Helado con leche", "Natillas, flan y arroz con leche (con leche normal)", "Chicles y caramelos sin azúcar (con polioles)", "Turrón y mazapán"]
    },
    {
      id: "condimentos", nombre: "Hierbas, especias y condimentos", emoji: "🌿", tipos: "Fructanos (ajo, cebolla)",
      bajo: ["Aceitunas", "Alcaparras (en vinagre)", "Cebolleta (parte verde)", "Concentrado de tomate", "Guindilla", "Hierba limón (citronela)", "Jalapeños (encurtidos)", "Jengibre", "Mayonesa", "Miso", "Mostaza", "Pepinillo en vinagre", "Rábano picante", "Salsa de ostras", "Salsa de pescado", "Salsa de soja", "Salsa Worcestershire", "Todas las especias puras (excepto ajo y cebolla en polvo)", "Todas las hierbas aromáticas (frescas y secas)", "Vinagre de manzana", "Wasabi en polvo"],
      poco: ["Kétchup (una cucharada)", "Tomate seco", "Vinagre balsámico"],
      alto: ["Ajo", "Caldo de verduras (con ajo o cebolla)", "Cebolla", "Cebolleta (parte blanca)", "Chalota", "Mezclas de especias y adobos (con ajo, chalota, cebolla o setas secas)", "Pasta de wasabi"]
    },
    {
      id: "bebidas", nombre: "Bebidas y alcohol", emoji: "☕", tipos: "Fructanos (manzanilla, hinojo, oolong, chai largo)",
      bajo: ["Agua (del grifo o mineral)", "Café con leche sin lactosa", "Café solo", "Café soluble (solo)", "Cerveza", "Ginebra", "Infusión de hierbas (p. ej. menta)", "Té blanco", "Té chai (infusión corta)", "Té de rooibos", "Té matcha", "Té negro (infusión corta)", "Té verde", "Vino (tinto y blanco)", "Vino espumoso", "Vodka", "Whisky", "Zumo de tomate"],
      poco: ["Agua de coco", "Kombucha", "Té negro (infusión larga)"],
      alto: ["Café con leche de vaca (p. ej. capuchino)", "Café de cereales", "Infusión de hinojo", "Infusión de manzanilla", "Ron", "Sidra", "Té chai (infusión larga)", "Té oolong", "Vino dulce (de postre)", "Zumo de manzana, pera, mango y multifrutas"]
    }
  ]
};
