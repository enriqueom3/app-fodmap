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
};
