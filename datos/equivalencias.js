// Alimentos y platos apuntados en el diario que NO estaban en la lista con ese nombre.
// Se rellena en la revisión semanal: al aparecer aquí, dejan de salir como «pendientes»
// y cuentan para el historial de los alimentos a los que apuntan.
//
// Clave: lo que se escribió en el diario (da igual mayúsculas y tildes).
// Valor: nombre EXACTO de alimentos.js, o lista de nombres (para platos o productos con
// varios ingredientes). Lista vacía [] = revisado, pero sin datos FODMAP para clasificarlo.
window.EQUIVALENCIAS = {
  // Palabras de todos los días (puestas a mano al crear el diario)
  "aceite": "Todos los aceites vegetales",
  "aceite oliva": "Todos los aceites vegetales",
  "aceite de oliva": "Todos los aceites vegetales",
  "aove": "Todos los aceites vegetales",
  "aceite girasol": "Todos los aceites vegetales",
  "aceite de girasol": "Todos los aceites vegetales",
  "cafe": "Café solo",
  "cafe solo": "Café solo",
  "cafe con leche": "Café con leche de vaca (p. ej. capuchino)",
  "leche sin lactosa": "Productos sin lactosa (p. ej. leche, yogur, quark)",
  "yogur sin lactosa": "Productos sin lactosa (p. ej. leche, yogur, quark)",
  "agua": "Agua (del grifo o mineral)",
  "azucar": "Azúcar blanco, moreno y de caña",
  "vino": "Vino (tinto y blanco)",
  "patatas fritas": ["Patatas", "Todos los aceites vegetales"],
  "patata frita": ["Patatas", "Todos los aceites vegetales"],
  "patatas fritas de bolsa": "Patatas fritas de bolsa (solo con sal)",
  // Revisión semanal 2026-12-02 (Monash: polenta/maíz y tortitas de arroz, bajos; receta Monash de pan de maíz)
  "tortita de maiz con pavo": ["Copos de maíz (sin malta de cebada) y tortitas de maíz", "Pavo"],
  "bizcocho de maiz casero": ["Harina de maíz", "Huevos", "Azúcar blanco, moreno y de caña", "Todos los aceites vegetales"],
  // Revisión semanal 2026-12-02 (2.ª): composición habitual de cada plato (Monash/FODCORNER para el nivel de cada ingrediente; recetas típicas españolas)
  "arroz con trocitos de jamon y huevos fritos": ["Arroz", "Jamón cocido", "Huevos", "Todos los aceites vegetales"],
  "tortilla de patata mercadona": ["Huevos", "Patatas", "Cebolla", "Todos los aceites vegetales"],
  "loncha de pavo": "Pavo",
  "croqueta de jamon": ["Jamón curado", "Harina de trigo", "Leche", "Cebolla", "Todos los aceites vegetales"],
  "queso ideazabal": "Queso curado (p. ej. parmesano, Gruyère)",
  "picos de pan sin gluten": "Pan sin gluten (sin inulina, harina de soja o de guisantes)",
  "patata asada": "Patatas",
  "pollo asado con patata asada": ["Pollo", "Patatas"],
  "patatas fritas caseras": ["Patatas", "Todos los aceites vegetales"],
  "chuleton de ternera": "Ternera",
  "tarta de queso": ["Quesos frescos (p. ej. queso cottage, Philadelphia)", "Huevos", "Azúcar blanco, moreno y de caña", "Nata"],
  "kefir sin lactosa": "Productos sin lactosa (p. ej. leche, yogur, quark)",
  "paella": ["Arroz", "Pollo", "Gambas", "Mejillones", "Pimientos rojos, naranjas y amarillos", "Tomate", "Ajo", "Todos los aceites vegetales"],
  // Revisión semanal 2026-12-02 (3.ª): diario antiguo importado de Notion. Niveles por ingrediente (Monash/FODCORNER); platos = composición habitual
  "hamburguesa": ["Ternera", "Pan de trigo"],
  "hamburguesitas": ["Ternera", "Pan de trigo"],
  "comida picante": [],
  "bizcocho casero": ["Harina de trigo", "Huevos", "Azúcar blanco, moreno y de caña", "Todos los aceites vegetales", "Leche"],
  "tostada de pan": "Pan de trigo",
  "pan": "Pan de trigo",
  "oregano": "Todas las hierbas aromáticas (frescas y secas)",
  "sopa de verduras": [],
  "tortilla de patata": ["Huevos", "Patatas", "Cebolla", "Todos los aceites vegetales"],
  "jamon": "Jamón curado",
  "pure de calabaza con curcuma": ["Calabaza violín (butternut)", "Leche", "Todas las especias puras (excepto ajo y cebolla en polvo)"],
  "pure de calabaza": "Calabaza violín (butternut)",
  "galletas maria": ["Harina de trigo", "Azúcar blanco, moreno y de caña", "Todos los aceites vegetales"],
  "galletas digestive": ["Harina de trigo", "Azúcar blanco, moreno y de caña", "Todos los aceites vegetales"],
  "galletas napolitanas": ["Harina de trigo", "Azúcar blanco, moreno y de caña", "Cacao en polvo", "Todos los aceites vegetales"],
  "cookie de chocolate": ["Harina de trigo", "Azúcar blanco, moreno y de caña", "Chocolate negro", "Mantequilla"],
  "queso sin lactosa": "Productos sin lactosa (p. ej. leche, yogur, quark)",
  "queso": "Queso semicurado (p. ej. Appenzeller, Gouda, Tilsiter)",
  "paella suave": ["Arroz", "Pollo", "Todos los aceites vegetales"],
  "salmorejo": ["Tomate", "Pan de trigo", "Ajo", "Todos los aceites vegetales", "Huevos"],
  "cazon": "Pescado blanco (merluza, bacalao, dorada, lubina)",
  "pollo frito": ["Pollo", "Todos los aceites vegetales"],
  "helado almendrado": ["Leche", "Nata", "Azúcar blanco, moreno y de caña", "Almendras"],
  "helado de nueces": ["Leche", "Nata", "Azúcar blanco, moreno y de caña", "Nueces"],
  "ropa vieja": ["Garbanzos (secos, cocidos en casa)", "Ternera", "Patatas", "Zanahorias"],
  "zumo de frutas": "Zumo de manzana, pera, mango y multifrutas",
  "aquarius": [],
  // Revisión semanal 2026-12-03: composición habitual (ingredientes básicos ya clasificados en la lista)
  "pollo plancha con oregano": ["Pollo", "Todas las hierbas aromáticas (frescas y secas)"],
  "estofado de carne patatas y zanahoria": ["Ternera", "Patatas", "Zanahorias", "Todos los aceites vegetales"],
  // Revisión semanal 2026-12-04: composición habitual (ingredientes ya clasificados en la lista; producto con foto leída de la etiqueta)
  "pechuga pollo plnacha con oregano": ["Pollo", "Todas las hierbas aromáticas (frescas y secas)"],
  "pollo plancha oregano": ["Pollo", "Todas las hierbas aromáticas (frescas y secas)"],
  "huevo duro": "Huevos",
  "sopa de fideos judias pollo y zanahorias": ["Pasta de trigo", "Judías verdes", "Pollo", "Zanahorias"],
  "croquetas sin gluten de cocido light": ["Ternera", "Harina de maíz", "Leche", "Cebolla", "Todos los aceites vegetales"],
  "galleta maria sin gluten gullon": ["Harina de maíz", "Todos los aceites vegetales", "Azúcar blanco, moreno y de caña", "Harina de arroz", "Harina de soja"],
  "galletas maria gullon sin gluten": ["Harina de maíz", "Todos los aceites vegetales", "Azúcar blanco, moreno y de caña", "Harina de arroz", "Harina de soja"],
  // Revisión semanal 2026-12-06: tortitas y platos de cuchara (ingredientes ya clasificados en la lista)
  "tortita de maiz": "Copos de maíz (sin malta de cebada) y tortitas de maíz",
  "tortitas de maiz": "Copos de maíz (sin malta de cebada) y tortitas de maíz",
  "pure calabacin patata y calabaza": ["Calabacín", "Patatas", "Calabaza violín (butternut)"],
  "guiso carne cerdo con zanahoria": ["Cerdo", "Zanahorias", "Todos los aceites vegetales"],
  // Revisión semanal 2026-12-06 (2): platos de pescado (ingredientes ya clasificados en la lista)
  "patata gambas y atun": ["Patatas", "Gambas", "Pescado azul (salmón, atún, sardina, caballa)"],
  "merluza plancha": "Pescado blanco (merluza, bacalao, dorada, lubina)",
  // Revisión semanal 2026-12-07: plato de huevo y pavo (ingredientes ya clasificados)
  "tortilla francesa de pavo": ["Huevos", "Pavo", "Todos los aceites vegetales"],
  // Revisión semanal 2026-12-08: plato casero (ingredientes ya clasificados; «carne» sin especificar = ternera)
  "patatas con carne y zanahoria": ["Patatas", "Ternera", "Zanahorias"],
  // Revisión semanal 2026-12-09: platos caseros (ingredientes ya clasificados)
  "arroz con pollo y zanahoria": ["Arroz", "Pollo", "Zanahorias"],
  "tortilla francesa atun natural": ["Huevos", "Pescado azul (salmón, atún, sardina, caballa)", "Todos los aceites vegetales"],
  // Revisión semanal 2026-12-10: plato casero (ingredientes ya clasificados)
  "acelgas con patatas": ["Acelgas", "Patatas"],
  // Revisión semanal 2026-12-11: plato casero (ingredientes ya clasificados; los guisantes son altos)
  // Revisión semanal 2026-12-12: estofado con champiñón (champiñón fresco = alto en manitol)
  "estofado carne patatas zanahoria y champinon": ["Ternera", "Patatas", "Zanahorias", "Champiñón (fresco)", "Todos los aceites vegetales"],
  "menestra de ternera y verduras con zanahoria patata judia verde y guisantes": ["Ternera", "Zanahorias", "Patatas", "Judías verdes", "Guisantes"],
  // Revisión semanal 2026-12-13: pasta sin gluten (maíz/arroz, baja en FODMAP), ternera y queso sin lactosa
  "macarrones sin gluten con ternera y quesos sin lactosa": ["Pasta de maíz", "Ternera", "Productos sin lactosa (p. ej. leche, yogur, quark)"],
  // Revisión semanal 2026-12-14: zanahoria cocida (Monash: zanahoria baja); judías verdes con jamón (judías hasta 75 g; jamón curado, el habitual en España)
  "zanahoria cocida": "Zanahorias",
  "judias con jamon salteado": ["Judías verdes", "Jamón curado", "Todos los aceites vegetales"],
  // Revisión nocturna 2026-12-15: smoothie (plátano maduro = alto; naranja exprimida = poco; resto bajo), pollo, patata industrial, yogur y rooibos sin lactosa
  "smoothie zumo de naranja, platano, espinoca, menta, piña, kiwi": ["Zumo de naranja (recién exprimido)", "Plátano (maduro)", "Espinacas", "Todas las hierbas aromáticas (frescas y secas)", "Piña (fresca)", "Kiwi"],
  "pollo plancha": ["Pollo", "Todos los aceites vegetales"],
  "pollo plancha pimienta negra": ["Pollo", "Todas las especias puras (excepto ajo y cebolla en polvo)", "Todos los aceites vegetales"],
  "patata frita (industrial)": ["Patatas", "Todos los aceites vegetales"],
  "yogurt sin lactosa": "Productos sin lactosa (p. ej. leche, yogur, quark)",
  "rooibos con leche sin lactosa": ["Té de rooibos", "Productos sin lactosa (p. ej. leche, yogur, quark)"],
  // Revisión nocturna 2026-12-17: platos escritos a mano (ingredientes de la lista; atún = pescado azul; bistec = ternera; orégano = hierbas)
  "ensalada tomate, lechuga, tomate, zanahoria y atun": ["Tomate", "Lechugas y hojas de ensalada", "Zanahorias", "Pescado azul (salmón, atún, sardina, caballa)"],
  "bistec de ternera con arroz": ["Ternera", "Arroz"],
  "yogur sin lactosa con trozos de fresa": ["Productos sin lactosa (p. ej. leche, yogur, quark)", "Fresa"],
  "salteado berenjena, pimiento verde y pollo con oregano": ["Berenjena", "Pimiento verde", "Pollo", "Todas las hierbas aromáticas (frescas y secas)"],
  // Revisión nocturna 2026-12-19: platos escritos a mano (gallineta = pescado blanco; emperador/pez espada = pescado azul; cebollino = hierbas aromáticas; pimienta = especia pura)
  "gallineta a la plancha": ["Pescado blanco (merluza, bacalao, dorada, lubina)", "Todos los aceites vegetales"],
  "emperador plancha con pimienta negra": ["Pescado azul (salmón, atún, sardina, caballa)", "Todas las especias puras (excepto ajo y cebolla en polvo)", "Todos los aceites vegetales"],
  "pollo plancha con cebollino": ["Pollo", "Todas las hierbas aromáticas (frescas y secas)", "Todos los aceites vegetales"],
  "tortilla de jamon": ["Huevos", "Jamón cocido", "Todos los aceites vegetales"],
  // Revisión nocturna 2026-12-20: platos escritos a mano (limón = Limones; guisado con aceite)
  "ternera guisada con zanahoria": ["Ternera", "Zanahorias", "Todos los aceites vegetales"],
  "pollo plancha oregano y limon": ["Pollo", "Todas las hierbas aromáticas (frescas y secas)", "Limones", "Todos los aceites vegetales"],
  // Revisión nocturna 2026-12-23: platos escritos a mano (atún = pescado azul; filete/bistec de ternera = Ternera; manzana y guisantes y champiñón fresco son altos en FODMAP)
  "judias verdes atun y cherry": ["Judías verdes", "Pescado azul (salmón, atún, sardina, caballa)", "Tomates cherry"],
  "huevos fritos con patatas en airfryer": ["Huevos", "Patatas", "Todos los aceites vegetales"],
  "ensalada zanahoria manzana lechuga nueces": ["Zanahorias", "Manzana", "Lechugas y hojas de ensalada", "Nueces"],
  "menestra guisantes zanahoria champiñon judias y jamon": ["Guisantes", "Zanahorias", "Champiñón (fresco)", "Judías verdes", "Jamón cocido"],
  "filete de ternera": "Ternera",
  "bistec ternera": "Ternera",
};
