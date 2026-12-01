// Recetas bajas en FODMAP.
// Origen: recetario de Monash University (https://monashfodmap.com/recipe/), en inglés.
// Los pasos están reescritos con nuestras palabras; cantidades en métrico.
// Ilustración de cada receta: img/recetas/<id>.svg (el campo emoji ya no se usa).
// Cada ingrediente se ha comprobado contra datos/alimentos.js:
//   a: "Nombre exacto en la lista"  → la app muestra su color del semáforo
//   n: "bajo" | "poco"              → nivel puesto a mano si no está en la lista
//   sin a ni n                      → ingrediente neutro (sal, agua, levadura…)
//   nota                            → aclaración de ración o variante
// "adaptada" explica qué se ha cambiado respecto a la original para que sea segura.

window.RECETAS = {
  tipos: [
    { id: "desayuno", nombre: "Desayunos", color: "#f6e6c6" },
    { id: "plato", nombre: "Comidas y cenas", color: "#dcefd5" },
    { id: "picoteo", nombre: "Picoteo", color: "#ffe1d6" },
    { id: "postre", nombre: "Postres", color: "#fbdce2" }
  ],
  recetas: [
    {
      id: "avena-nocturna", tipo: "desayuno", emoji: "🥣", nombre: "Avena de la noche anterior",
      raciones: 2, tiempo: "10 min + toda la noche",
      fuente: "https://monashfodmap.com/recipe/overnight-oats/",
      ingredientes: [
        { t: "Copos de avena, 80 g", a: "Avena y copos de avena (hasta unos 50 g)", nota: "40 g por ración" },
        { t: "Almendras, 10 unidades", a: "Almendras", nota: "5 por ración" },
        { t: "Pipas de calabaza, 2 cucharadas", a: "Pipas de calabaza" },
        { t: "Canela molida, 2 cucharaditas", a: "Todas las especias puras (excepto ajo y cebolla en polvo)" },
        { t: "Arándanos rojos deshidratados, 15 g", a: "Arándanos rojos (deshidratados)", nota: "Poca cantidad: 7 g por ración" },
        { t: "Leche sin lactosa o bebida de almendra, 125 ml", a: "Productos sin lactosa (p. ej. leche, yogur, quark)" },
        { t: "Agua, 125 ml" },
        { t: "Kiwi o ⅓ de plátano poco maduro, 150 g", a: "Kiwi" },
        { t: "Yogur sin lactosa, 2 cucharadas", a: "Productos sin lactosa (p. ej. leche, yogur, quark)" },
        { t: "Sirope de arce, 1 cucharadita (opcional)", a: "Sirope de arce" }
      ],
      pasos: [
        "Tritura un poco la avena con las almendras (o usa avena fina y almendra laminada).",
        "Mézclalo en un táper con las pipas, la canela y los arándanos.",
        "Añade la leche y el agua, tapa y déjalo en la nevera toda la noche.",
        "Por la mañana añade el yogur, la fruta troceada y, si quieres, el sirope."
      ],
      consejos: "Aguanta hasta 4 días en la nevera. Para una sola ración, usa la mitad de todo.",
      adaptada: "Leche siempre sin lactosa o vegetal apta (la de vaca normal es alta)."
    },
    {
      id: "pudin-chia-fresa", tipo: "desayuno", emoji: "🍓", nombre: "Pudin de chía y fresa",
      raciones: 4, tiempo: "5 min + 2 h de nevera",
      fuente: "https://monashfodmap.com/recipe/strawberry-chia-pudding/",
      ingredientes: [
        { t: "Bebida de almendra, 500 ml", a: "Bebida de almendra" },
        { t: "Fresas, 200 g", a: "Fresa", nota: "50 g por ración: cantidad pequeña" },
        { t: "Semillas de chía, 95 g", a: "Semillas de chía" },
        { t: "Sirope de arce, 2 cucharadas", a: "Sirope de arce" }
      ],
      pasos: [
        "Tritura la bebida de almendra con las fresas.",
        "Pásalo a un cuenco y mezcla con la chía y el sirope.",
        "Tapa y deja en la nevera al menos 2 horas, hasta que espese."
      ],
      consejos: "A algunas personas la chía les sienta mal aunque sea baja en FODMAP: pruébala cuando estés sin síntomas."
    },
    {
      id: "tortilla-espinacas-feta", tipo: "desayuno", emoji: "🍳", nombre: "Tortilla francesa de espinacas, feta y piñones",
      raciones: 1, tiempo: "10 min",
      fuente: "https://monashfodmap.com/recipe/spinach-feta-pinenut-omelette/",
      ingredientes: [
        { t: "Huevos grandes, 2", a: "Huevos" },
        { t: "Leche sin lactosa, 1 cucharada", a: "Productos sin lactosa (p. ej. leche, yogur, quark)" },
        { t: "Mantequilla, 1 cucharadita", a: "Mantequilla" },
        { t: "Espinacas baby, 1 taza (40 g)", a: "Espinacas" },
        { t: "Queso feta desmenuzado, 35 g", a: "Queso feta" },
        { t: "Piñones tostados, 1 cucharada (10 g)", a: "Piñones", nota: "Poca cantidad: 10 g está bien" },
        { t: "Pimienta" }
      ],
      pasos: [
        "Saltea las espinacas en una sartén con unas gotas de aceite hasta que bajen; añade el feta para que se temple y aparta.",
        "Bate los huevos con la leche y la pimienta.",
        "Derrite la mantequilla en una sartén antiadherente a fuego medio.",
        "Echa el huevo, extiéndelo y tapa un momento hasta que casi cuaje.",
        "Pon el relleno en una mitad, espolvorea los piñones y dobla la tortilla."
      ],
      consejos: "Sin frutos secos: cambia los piñones por pipas de calabaza. Acompaña con pan de masa madre de fermentación larga o sin gluten."
    },
    {
      id: "tortitas-avena-platano", tipo: "desayuno", emoji: "🥞", nombre: "Tortitas de avena y plátano",
      raciones: 6, tiempo: "40 min",
      fuente: "https://monashfodmap.com/recipe/oat-and-banana-pancakes/",
      ingredientes: [
        { t: "Copos de avena, 100 g", a: "Avena y copos de avena (hasta unos 50 g)" },
        { t: "Salvado de avena, 40 g", a: "Salvado de avena", nota: "Unos 7 g por ración: cantidad pequeña" },
        { t: "Harina de arroz, 100 g", a: "Harina de arroz" },
        { t: "Huevos, 2", a: "Huevos" },
        { t: "Plátano poco maduro (firme), 150 g", a: "Plátano (poco maduro)", nota: "Que no esté maduro: el maduro es alto" },
        { t: "Leche sin lactosa, 200 ml", a: "Productos sin lactosa (p. ej. leche, yogur, quark)" },
        { t: "Levadura química, 2 cucharaditas" },
        { t: "Canela, ¾ de cucharadita (opcional)", a: "Todas las especias puras (excepto ajo y cebolla en polvo)" },
        { t: "Una pizca de sal" }
      ],
      pasos: [
        "Tritura la avena, el salvado, la harina, la levadura, la canela y la sal hasta que quede fino.",
        "Añade el plátano, los huevos y la leche y bate hasta tener una masa algo líquida.",
        "Déjala reposar 15 minutos; si espesa demasiado, añade un chorrito de leche.",
        "Calienta una sartén con un poco de mantequilla o aceite y echa 2 cucharadas de masa por tortita.",
        "Cuando salgan burbujas, dale la vuelta y deja un minuto más."
      ],
      consejos: "Se congelan bien separadas con papel de horno. Encima: fresas, arándanos, yogur sin lactosa o sirope de arce."
    },
    {
      id: "risotto-calabaza", tipo: "plato", emoji: "🎃", nombre: "Risotto de calabaza asada y tomillo",
      raciones: 4, tiempo: "55 min",
      fuente: "https://monashfodmap.com/recipe/roast-pumpkin-thyme-risotto/",
      ingredientes: [
        { t: "Calabaza kabocha o Hokkaido en dados, 800 g", a: "Calabaza (Hokkaido, kabocha)", nota: "La calabaza violín (butternut) es amarilla: mejor kabocha" },
        { t: "Caldo de verduras casero sin ajo ni cebolla, 750 ml", n: "bajo", nota: "El caldo de brik suele llevar ajo o cebolla (alto)" },
        { t: "Aceite de oliva aromatizado con ajo, 2 cucharadas", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Tomillo fresco, 1 cucharada", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Arroz arborio, 250 g", a: "Arroz" },
        { t: "Vino blanco, 160 ml", a: "Vino (tinto y blanco)" },
        { t: "Pipas de calabaza, 45 g", a: "Pipas de calabaza" },
        { t: "Queso feta, 50 g", a: "Queso feta" }
      ],
      pasos: [
        "Asa la calabaza a 200 °C con una cucharada del aceite de ajo unos 25 minutos, hasta que esté tierna.",
        "Mientras, mantén el caldo caliente en un cazo.",
        "En otra cazuela, rehoga el tomillo y el arroz con el resto del aceite, echa el vino y deja que reduzca a la mitad.",
        "Añade el caldo poco a poco, removiendo, durante unos 15 minutos.",
        "Incorpora la calabaza y el caldo que quede, cocina 5 minutos más y deja reposar tapado 5 minutos.",
        "Sirve con las pipas, el feta desmenuzado y un poco más de tomillo."
      ],
      adaptada: "Calabaza kabocha y caldo casero sin ajo ni cebolla."
    },
    {
      id: "ensalada-nizarda", tipo: "plato", emoji: "🥗", nombre: "Ensalada nizarda con atún",
      raciones: 1, tiempo: "25 min",
      fuente: "https://monashfodmap.com/recipe/nicoise-salad-tuna/",
      ingredientes: [
        { t: "Judías verdes, 70 g", a: "Judías verdes" },
        { t: "Patata cocida, 1", a: "Patatas" },
        { t: "Lechuga, 1 taza", a: "Lechugas y hojas de ensalada" },
        { t: "Tomates cherry, 3", a: "Tomates cherry", nota: "3 unidades: cantidad pequeña" },
        { t: "Aceitunas sin hueso, 20 g", a: "Aceitunas" },
        { t: "Anchoa en aceite, 1 filete", a: "Pescado azul (salmón, atún, sardina, caballa)" },
        { t: "Atún en aceite, 1 lata (95 g)", a: "Pescado azul (salmón, atún, sardina, caballa)" },
        { t: "Mostaza, ½ cucharadita", a: "Mostaza" },
        { t: "Vinagre de arroz o de manzana, 1 cucharada", a: "Vinagre de manzana" },
        { t: "Huevo cocido, 1", a: "Huevos" }
      ],
      pasos: [
        "Cuece la patata en dados empezando en agua fría, 12-15 minutos; escúrrela.",
        "Escalda las judías 1 minuto en agua hirviendo y pásalas por agua fría.",
        "Mezcla en un bol las judías, la lechuga, los tomates, las aceitunas, la anchoa, el atún con su aceite, la mostaza, el vinagre y la patata.",
        "Salpimienta y pon encima el huevo cocido en mitades."
      ],
      consejos: "Puedes cambiar la patata por arroz o quinoa."
    },
    {
      id: "pollo-cacciatore", tipo: "plato", emoji: "🍗", nombre: "Pollo a la cazadora",
      raciones: 8, tiempo: "50 min",
      fuente: "https://monashfodmap.com/recipe/chicken-cacciatore/",
      ingredientes: [
        { t: "Aceite de oliva o aceite con ajo, 4 cucharadas", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Cebolleta, solo la parte verde, 1 manojo", a: "Cebolleta (solo la parte verde)" },
        { t: "Berenjena, 1 mediana", a: "Berenjena" },
        { t: "Zanahorias, 2 grandes", a: "Zanahorias" },
        { t: "Apio nabo pelado, 1 mediano", a: "Apio nabo" },
        { t: "Pimiento rojo, 1 mediano", a: "Pimientos rojos, naranjas y amarillos", nota: "Unos 25 g por ración: cantidad pequeña" },
        { t: "Tomate troceado en conserva, 800 g", a: "Tomate en conserva (entero o troceado)" },
        { t: "Caldo de pollo casero sin ajo ni cebolla o agua, 250 ml", n: "bajo", nota: "Evita el caldo de brik con ajo o cebolla" },
        { t: "Orégano seco, 1 cucharadita y 2 ramitas de romero", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Azúcar, 1 cucharadita", a: "Azúcar blanco, moreno y de caña" },
        { t: "Setas de ostra en tiras, 150 g", a: "Seta de ostra", nota: "Otras setas frescas son altas" },
        { t: "Aceitunas sin hueso, 90 g", a: "Aceitunas" },
        { t: "Contramuslos de pollo sin piel, 1 kg", a: "Pollo" },
        { t: "Albahaca o perejil, un puñado", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Sal y pimienta" }
      ],
      pasos: [
        "Trocea las verduras. Calienta el aceite y rehoga a fuego fuerte las verduras, la cebolleta, las hierbas, el azúcar y la pimienta unos 8 minutos.",
        "Añade el pollo, las setas, el tomate y el caldo.",
        "Tapa y cocina a fuego medio 20-30 minutos, hasta que el pollo esté hecho y la salsa espese.",
        "Justo antes de servir, añade las aceitunas y la albahaca y ajusta de sal."
      ],
      consejos: "Se congela bien. Acompaña con arroz, puré de patata o pasta de arroz o maíz.",
      adaptada: "Solo setas de ostra y caldo sin ajo ni cebolla."
    },
    {
      id: "bolonesa", tipo: "plato", emoji: "🍝", nombre: "Espaguetis a la boloñesa",
      raciones: 6, tiempo: "45 min",
      fuente: "https://monashfodmap.com/recipe/spaghetti-bolognaise-sauce/",
      ingredientes: [
        { t: "Carne picada de ternera, 500 g", a: "Ternera" },
        { t: "Beicon en daditos, 150 g", a: "Beicon" },
        { t: "Zanahoria en daditos, 1 grande", a: "Zanahorias" },
        { t: "Parte verde de puerro o cebolleta, 50 g", a: "Puerro (solo la parte verde)" },
        { t: "Pimiento rojo en daditos, ½", a: "Pimientos rojos, naranjas y amarillos", nota: "Unos 20 g por ración: cantidad pequeña" },
        { t: "Concentrado de tomate, 130 g", a: "Concentrado de tomate" },
        { t: "Aceite de oliva, 1 cucharada", a: "Todos los aceites vegetales" },
        { t: "Aceite con ajo, 1 cucharadita", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Tomillo y pimienta negra, 1 cucharadita de cada", a: "Todas las especias puras (excepto ajo y cebolla en polvo)" },
        { t: "Agua hirviendo, 350 ml" },
        { t: "Perejil picado, un puñado", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Espaguetis de arroz o de maíz, 80 g por persona", a: "Pasta de arroz", nota: "La pasta de trigo es alta" }
      ],
      pasos: [
        "Calienta los dos aceites y sofríe el beicon, el puerro, la zanahoria, el pimiento, el tomillo y la pimienta 5-8 minutos.",
        "Baja el fuego, añade el concentrado y la carne y deshazla mientras se dora.",
        "Echa el agua hirviendo, lleva a ebullición, tapa y deja 15 minutos a fuego suave.",
        "Apaga el fuego, añade el perejil y sirve sobre la pasta cocida."
      ],
      consejos: "No hace falta sal: el beicon ya sala. Aguanta 4 días en la nevera y se congela bien.",
      adaptada: "Pasta de arroz o maíz en lugar de trigo."
    },
    {
      id: "frittata-verduras", tipo: "plato", emoji: "🥦", nombre: "Frittata de verduras",
      raciones: 4, tiempo: "1 h 25 min",
      fuente: "https://monashfodmap.com/recipe/vegetable-frittata/",
      ingredientes: [
        { t: "Boniato en dados, 150 g", a: "Boniato (batata)", nota: "Unos 35 g por ración: cantidad pequeña" },
        { t: "Aceite de oliva, 2 cucharadas", a: "Todos los aceites vegetales" },
        { t: "Pimentón, 1 cucharadita", a: "Todas las especias puras (excepto ajo y cebolla en polvo)" },
        { t: "Cebolleta, solo la parte verde, 3", a: "Cebolleta (solo la parte verde)" },
        { t: "Ramilletes de brócoli, 300 g", a: "Brócoli (ramilletes)", nota: "Solo ramilletes: los tallos son amarillos" },
        { t: "Calabacín rallado, 250 g", a: "Calabacín", nota: "Unos 60 g por ración: cantidad pequeña" },
        { t: "Huevos, 5", a: "Huevos" },
        { t: "Leche sin lactosa, 2 cucharadas", a: "Productos sin lactosa (p. ej. leche, yogur, quark)" },
        { t: "Albahaca, perejil y cebollino, un buen puñado", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Queso feta, 55 g", a: "Queso feta" },
        { t: "Sal y pimienta" }
      ],
      pasos: [
        "Mezcla el boniato con la mitad del aceite y el pimentón y ásalo a 180 °C unos 45 minutos.",
        "En una sartén de 22 cm que pueda ir al horno, rehoga la cebolleta, dora el brócoli y añade el calabacín 2 minutos.",
        "Bate los huevos con la leche y las hierbas hasta que queden espumosos.",
        "Añade el boniato a la sartén, vierte el huevo, reparte el feta y cocina a fuego bajo unos 8 minutos.",
        "Termina en el grill del horno hasta que esté cuajada y dorada."
      ],
      adaptada: "Menos calabacín que la original (250 g en vez de 300 g) para quedarse en ración pequeña."
    },
    {
      id: "gratin-salmon-patata", tipo: "plato", emoji: "🐟", nombre: "Gratén de patata y salmón",
      raciones: 2, tiempo: "20 min",
      fuente: "https://monashfodmap.com/recipe/easy-salmon-and-potato-gratin/",
      ingredientes: [
        { t: "Patatas peladas, 200 g", a: "Patatas" },
        { t: "Salmón en conserva escurrido, 90 g", a: "Pescado azul (salmón, atún, sardina, caballa)" },
        { t: "Maíz en crema (lata), 2 cucharadas", a: "Maíz dulce (fresco, también en mazorca)", nota: "1 cucharada por ración: cantidad pequeña" },
        { t: "Mayonesa, 2 cucharadas", a: "Mayonesa", nota: "Mayonesa normal: la japonesa puede llevar ajo" },
        { t: "Bebida de almendra, 1 cucharada", a: "Bebida de almendra" },
        { t: "Mostaza de grano, 1 cucharadita", a: "Mostaza" },
        { t: "Orégano seco, ½ cucharadita", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Mozzarella rallada, 30 g", a: "Mozzarella" },
        { t: "Aceite, sal y pimienta", a: "Todos los aceites vegetales" }
      ],
      pasos: [
        "Precalienta el horno a 180 °C.",
        "Corta las patatas en láminas muy finas (3 mm).",
        "Mezcla todo menos la patata y el queso, y envuelve bien las láminas con la mezcla.",
        "Pásalo a una fuente engrasada y cubre con la mozzarella.",
        "Hornea unos 13-15 minutos, hasta que la patata esté tierna y dorada."
      ],
      consejos: "Comprueba que la patata está hecha: el tiempo depende del grosor y del horno.",
      adaptada: "Mayonesa normal en vez de japonesa."
    },
    {
      id: "crema-calabaza-zanahoria", tipo: "plato", emoji: "🥕", nombre: "Crema de calabaza y zanahoria asadas",
      raciones: 6, tiempo: "1 h 10 min",
      fuente: "https://monashfodmap.com/recipe/roasted-pumpkin-carrot-soup/",
      ingredientes: [
        { t: "Calabaza kabocha en trozos, 1 kg", a: "Calabaza (Hokkaido, kabocha)" },
        { t: "Zanahorias en trozos, 800 g", a: "Zanahorias" },
        { t: "Aceite de oliva, 2 cucharadas", a: "Todos los aceites vegetales" },
        { t: "Aceite con ajo, 2 cucharadas", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Semillas de mostaza, cilantro, comino, cúrcuma y cardamomo molidos", a: "Todas las especias puras (excepto ajo y cebolla en polvo)" },
        { t: "Guindilla en polvo, una pizca (opcional)", a: "Guindilla" },
        { t: "Caldo casero sin ajo ni cebolla, 1 litro", n: "bajo", nota: "El caldo de brik suele llevar ajo o cebolla" },
        { t: "Agua, 500 ml" }
      ],
      pasos: [
        "Asa la calabaza y la zanahoria a 210 °C con una cucharada de cada aceite, 30-35 minutos.",
        "En una olla, calienta el aceite restante y tuesta las especias hasta que las semillas salten.",
        "Añade las verduras asadas, el caldo y el agua; lleva a ebullición y deja 15 minutos tapado.",
        "Deja templar un poco y tritura hasta que quede fina."
      ],
      consejos: "Se congela bien. Queda muy rica con una cucharada de yogur sin lactosa.",
      adaptada: "Calabaza kabocha y caldo casero sin ajo ni cebolla."
    },
    {
      id: "tofu-naranja-arroz", tipo: "plato", emoji: "🍚", nombre: "Tofu marinado con naranja, verduras y arroz",
      raciones: 2, tiempo: "15 min + 2 h de marinado",
      fuente: "https://monashfodmap.com/recipe/marinated-tofu-asian-greens-rice/",
      ingredientes: [
        { t: "Tofu firme en dados, 200 g", a: "Tofu firme", nota: "El tofu de seda es alto" },
        { t: "Zumo de 1 naranja (80 ml)", a: "Zumo de naranja (recién exprimido)", nota: "40 ml por ración: cantidad pequeña" },
        { t: "Salsa de soja, 1 cucharada", a: "Salsa de soja" },
        { t: "Azúcar, 2 cucharaditas", a: "Azúcar blanco, moreno y de caña" },
        { t: "Jengibre fresco rallado, 2 cucharaditas (opcional)", a: "Jengibre" },
        { t: "Maicena, 1 cucharadita", a: "Maicena (almidón de maíz)" },
        { t: "Aceite para freír", a: "Todos los aceites vegetales" },
        { t: "Col china o espinacas, 150 g", a: "Col china", nota: "El pak choi es amarillo" },
        { t: "Arroz, 75 g en crudo por persona", a: "Arroz" },
        { t: "Sésamo y unas gotas de aceite de sésamo", a: "Semillas de sésamo" }
      ],
      pasos: [
        "Mezcla el zumo, la soja, el azúcar y el jengibre; añade el tofu y déjalo en la nevera de 2 a 12 horas.",
        "Cuece el arroz.",
        "Saca el tofu (guarda la marinada) y fríelo en aceite caliente hasta que esté dorado.",
        "Disuelve la maicena en la marinada, échala a la sartén para hacer la salsa y añade la verdura hasta que se ablande.",
        "Sirve sobre el arroz con sésamo y unas gotas de aceite de sésamo."
      ],
      adaptada: "Se especifica la verdura (col china) y la cantidad de arroz, que la original no detallaba."
    },
    {
      id: "ensalada-patata-judias", tipo: "plato", emoji: "🥔", nombre: "Ensalada de patata, judías verdes y beicon",
      raciones: 5, tiempo: "45 min",
      fuente: "https://monashfodmap.com/recipe/potato-salad-green-beans-mustard-vinaigrette/",
      ingredientes: [
        { t: "Patatas pequeñas, 500 g", a: "Patatas" },
        { t: "Beicon en tiras, 120 g", a: "Beicon" },
        { t: "Judías verdes, 400 g", a: "Judías verdes" },
        { t: "Cebollino y perejil picados, 2 cucharadas de cada", a: "Todas las hierbas aromáticas (frescas y secas)" },
        { t: "Nueces tostadas, 30 g", a: "Nueces" },
        { t: "Aceite con ajo, 4 cucharadas", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Vinagre balsámico, 2 cucharadas", a: "Vinagre balsámico", nota: "Poco más de 1 cucharadita por ración: cantidad pequeña" },
        { t: "Mostaza de grano y de Dijon, 1 cucharadita en total", a: "Mostaza" },
        { t: "Pimienta negra" }
      ],
      pasos: [
        "Cuece las patatas 12-15 minutos y déjalas enfriar (mejor de un día para otro).",
        "Cuece las judías 3-4 minutos y enfríalas.",
        "Dora el beicon hasta que quede crujiente y escúrrelo.",
        "Bate el aceite, el vinagre, las mostazas y la pimienta.",
        "Mezcla todo con las hierbas y las nueces, aliña y sirve fría."
      ],
      consejos: "Versión vegetariana: sin beicon y con rabanitos o espinacas. Para más proteína, añade huevo cocido."
    },
    {
      id: "dip-zanahoria-comino", tipo: "picoteo", emoji: "🥕", nombre: "Paté de zanahoria y comino",
      raciones: 4, tiempo: "35 min",
      fuente: "https://monashfodmap.com/recipe/carrot-cumin-dip/",
      ingredientes: [
        { t: "Zanahorias peladas, 500 g", a: "Zanahorias" },
        { t: "Aceite con ajo, 1½ cucharadas", a: "Aceite aromatizado con ajo o cebolla (sin trozos)" },
        { t: "Comino, 1 cucharadita", a: "Todas las especias puras (excepto ajo y cebolla en polvo)" },
        { t: "Sal y pimienta" }
      ],
      pasos: [
        "Cuece las zanahorias en agua con sal unos 30 minutos, hasta que estén muy tiernas.",
        "Escúrrelas y tritúralas con el aceite y el comino.",
        "Ajusta de sal y pimienta."
      ],
      consejos: "Ración: unos 100 g. Para mojar: tortitas de arroz, pepino, pimiento verde o bastones de zanahoria. Dura 2 días en la nevera."
    },
    {
      id: "mousse-chocolate", tipo: "postre", emoji: "🍫", nombre: "Mousse de chocolate",
      raciones: 6, tiempo: "20 min + 1 h de nevera",
      fuente: "https://monashfodmap.com/recipe/chocolate-mousse/",
      ingredientes: [
        { t: "Chocolate negro para postres, 300 g", a: "Chocolate negro", nota: "Usa chocolate negro: con leche o blanco es amarillo" },
        { t: "Huevos, 3", a: "Huevos" },
        { t: "Azúcar, 55 g", a: "Azúcar blanco, moreno y de caña" },
        { t: "Cacao en polvo, 1 cucharada", a: "Cacao en polvo" },
        { t: "Nata para montar sin lactosa, 300 ml", a: "Productos sin lactosa (p. ej. leche, yogur, quark)", nota: "La nata normal es amarilla" }
      ],
      pasos: [
        "Funde el chocolate al baño maría sin que el bol toque el agua y deja que temple.",
        "Bate los huevos con el azúcar unos 5 minutos, hasta que blanqueen y doblen su volumen.",
        "Incorpora el cacao y el chocolate fundido con movimientos suaves.",
        "Monta la nata y mézclala con cuidado.",
        "Reparte en 6 vasitos y deja al menos 1 hora en la nevera."
      ],
      consejos: "Lleva huevo crudo: usa huevos muy frescos. Sácala 15 minutos antes de servir."
    },
    {
      id: "arroz-con-leche", tipo: "postre", emoji: "🍮", nombre: "Arroz con leche sin lactosa",
      raciones: 4, tiempo: "35 min",
      fuente: "https://monashfodmap.com/recipe/rice-pudding/",
      ingredientes: [
        { t: "Leche sin lactosa, 1 litro", a: "Productos sin lactosa (p. ej. leche, yogur, quark)" },
        { t: "Arroz redondo o basmati, 100 g", a: "Arroz" },
        { t: "Azúcar, 1-2 cucharadas", a: "Azúcar blanco, moreno y de caña" },
        { t: "Canela en rama y piel de limón (opcional)", a: "Limones" },
        { t: "Canela molida para servir", a: "Todas las especias puras (excepto ajo y cebolla en polvo)" }
      ],
      pasos: [
        "Calienta la leche (con la canela en rama y la piel de limón, si los usas) hasta que esté a punto de hervir.",
        "Baja el fuego y añade el arroz.",
        "Añade el azúcar y cocina unos 20-25 minutos, removiendo a menudo, hasta que el arroz esté tierno y cremoso.",
        "Retira la canela y la piel y sirve templado o frío con canela molida."
      ],
      consejos: "Encima también van bien arándanos, fruta de la pasión o unas nueces. Guárdalo en la nevera antes de 2 horas; dura 3 días."
    }
  ]
};
