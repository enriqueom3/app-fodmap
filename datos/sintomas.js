// Síntomas escritos a mano en el diario («＋ Otro») que ya se han revisado.
// Los añade la revisión semanal (rutina de Claude en la nube).
//
// Síntomas fijos de la app (ids): hinchazon, gases, dolor, retortijones, urgencia, nauseas, reflujo, cansancio.
//
// extra: síntomas nuevos que pasan a salir en la lista como uno más → { id, n }
//   (id en minúsculas sin tildes ni espacios, n = nombre que se ve).
// equivalencias: texto tal como lo escribió Enrique (da igual mayúsculas y tildes) →
//   id de un síntoma (fijo o de extra), o "" si se ha revisado y se deja tal cual.

window.SINTOMAS_DATOS = {
  extra: [{ id: "dolordecabeza", n: "Dolor de cabeza" }],
  equivalencias: { "dolor de cabeza": "dolordecabeza", "ardor en garganta": "reflujo" }
};
