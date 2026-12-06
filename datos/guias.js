// Guías con evidencia. Regla: una afirmación solo se da por establecida si al menos DOS fuentes distintas coinciden.
// Si solo hay una, se muestra marcada como «un solo estudio». Cada fuente se comprobó en PubMed (2026-12-05).
// Los datos numéricos son los de los resúmenes de los propios artículos.
window.GUIAS = {
  refs: {
    w18: { a: "Whelan K, Martin LD, Staudacher HM, Lomer MCE", t: "The low FODMAP diet in the management of irritable bowel syndrome: an evidence-based review of FODMAP restriction, reintroduction and personalisation in clinical practice", r: "J Hum Nutr Diet", y: 2018, pmid: "29336079", tipo: "Revisión" },
    acg21: { a: "Lacy BE, et al.", t: "ACG Clinical Guideline: Management of Irritable Bowel Syndrome", r: "Am J Gastroenterol", y: 2021, pmid: "33315591", tipo: "Guía clínica (GRADE)" },
    bda16: { a: "McKenzie YA, et al.", t: "British Dietetic Association systematic review and evidence-based practice guidelines for the dietary management of irritable bowel syndrome in adults (2016 update)", r: "J Hum Nutr Diet", y: 2016, pmid: "27272325", tipo: "Guía clínica (revisión sistemática)" },
    bsg21: { a: "Vasant DH, et al.", t: "British Society of Gastroenterology guidelines on the management of irritable bowel syndrome", r: "Gut", y: 2021, pmid: "33903147", tipo: "Guía clínica (GRADE)" },
    rej22: { a: "Rej A, et al.", t: "Diet and irritable bowel syndrome: an update from a UK consensus meeting", r: "BMC Med", y: 2022, pmid: "36096789", tipo: "Consenso de expertos" },
    halmos14: { a: "Halmos EP, Power VA, Shepherd SJ, Gibson PR, Muir JG", t: "A diet low in FODMAPs reduces symptoms of irritable bowel syndrome", r: "Gastroenterology", y: 2014, pmid: "24076059", tipo: "Ensayo aleatorizado cruzado (30 pacientes con SII)" },
    stau17: { a: "Staudacher HM, et al.", t: "A diet low in FODMAPs reduces symptoms in patients with irritable bowel syndrome and a probiotic restores Bifidobacterium species: a randomized controlled trial", r: "Gastroenterology", y: 2017, pmid: "28625832", tipo: "Ensayo aleatorizado con placebo" },
    black22: { a: "Black CJ, Staudacher HM, Ford AC", t: "Efficacy of a low FODMAP diet in irritable bowel syndrome: systematic review and network meta-analysis", r: "Gut", y: 2022, pmid: "34376515", tipo: "Metaanálisis en red (13 ensayos, 944 pacientes)" },
    vdh24: { a: "Van den Houte K, et al.", t: "Efficacy and findings of a blinded randomized reintroduction phase for the low FODMAP diet in irritable bowel syndrome", r: "Gastroenterology", y: 2024, pmid: "38401741", tipo: "Ensayo aleatorizado ciego (117 pacientes)" },
    esw25: { a: "Eswaran S, Jencks KJ, Singh P, et al.", t: "All FODMAPs aren't created equal: results of a randomized reintroduction trial in patients with irritable bowel syndrome", r: "Clin Gastroenterol Hepatol", y: 2025, pmid: "38729390", tipo: "Ensayo aleatorizado ciego (21 pacientes en reintroducción)" },
    shep08: { a: "Shepherd SJ, Parker FC, Muir JG, Gibson PR", t: "Dietary triggers of abdominal symptoms in patients with irritable bowel syndrome: randomized placebo-controlled evidence", r: "Clin Gastroenterol Hepatol", y: 2008, pmid: "18456565", tipo: "Ensayo aleatorizado con placebo (25 pacientes)" },
    whelan24: { a: "Whelan K, Ford AC, Burton-Murray H, Staudacher HM", t: "Dietary management of irritable bowel syndrome: considerations, challenges, and solutions", r: "Lancet Gastroenterol Hepatol", y: 2024, pmid: "39521003", tipo: "Revisión" },
    sultan22: { a: "Sultan N, Varney JE, Halmos EP, et al.", t: "How to Implement the 3-Phase FODMAP Diet Into Gastroenterological Practice", r: "J Neurogastroenterol Motil", y: 2022, pmid: "35799231", tipo: "Revisión" },
    aeg26: { a: "Ibarra M, March S, Marqués B (Asociación Española de Gastroenterología)", t: "Dietas empíricas para el tratamiento del síndrome de intestino irritable: dieta baja en FODMAP", r: "Recomendaciones de la AEG, revisadas en enero de 2026", y: 2026, tipo: "Guía práctica de dietistas-nutricionistas" },
    ok18: { a: "O'Keeffe M, et al.", t: "Long-term impact of the low-FODMAP diet on gastrointestinal symptoms, dietary intake, patient acceptability, and healthcare utilization in irritable bowel syndrome", r: "Neurogastroenterol Motil", y: 2018, pmid: "28707437", tipo: "Estudio prospectivo (103 pacientes)" }
  },
  guias: [
    {
      id: "acumulacion", emoji: "⚖️",
      titulo: "Acumulación de FODMAP y errores habituales",
      resumen: "Por qué algo que toleras puede sentarte mal si lo juntas con otras cosas, y los fallos que más confunden al reintroducir.",
      secciones: [
        { t: "La cantidad cuenta", af: [
          { x: "Los síntomas dependen de la cantidad: cuanto más FODMAP, más síntomas.", r: ["shep08", "aeg26"], n: "En el ensayo con placebo, los síntomas aparecieron según la dosis: no estaban bien controlados en el 70 % con fructosa, el 77 % con fructanos y el 79 % con la mezcla, frente al 14 % con glucosa." },
          { x: "Varios alimentos que toleras por separado pueden sentarte mal juntos, porque cuenta la carga total de una comida o de un día.", r: ["aeg26"], solo: true },
          { x: "Antes de volver a quitar un grupo, prueba a reducir cantidades, espaciarlas durante el día y no juntar varios alimentos moderados en la misma comida.", r: ["aeg26"], solo: true }
        ] },
        { t: "Errores al reintroducir", af: [
          { x: "Se prueba un solo grupo de FODMAP cada vez, con el resto de la dieta estable (mismos alimentos, cantidades y horarios).", r: ["aeg26", "vdh24", "esw25"] },
          { x: "Entre una prueba y la siguiente se deja un descanso para que los síntomas vuelvan a lo normal.", r: ["aeg26", "shep08"], n: "La guía de la AEG propone 2-3 días o hasta volver a como estabas; en el ensayo de 2008 el descanso fue de al menos 10 días." },
          { x: "Una molestia leve aislada no basta para concluir: cuenta lo que se repite y empeora al subir la cantidad.", r: ["aeg26", "vdh24", "esw25"], n: "Con la glucosa de control (sin FODMAP) reaparecieron síntomas en el 26 % de los pacientes." },
          { x: "Mejor no probar en días poco representativos: mucho estrés, celebraciones, mal descanso o cambios de rutina.", r: ["aeg26"], solo: true }
        ] },
        { t: "Lo que no es la comida", af: [
          { x: "El estrés, el descanso, la actividad física o el ciclo menstrual pueden cambiar cómo notas los síntomas.", r: ["aeg26"], solo: true },
          { x: "Las dietas restrictivas tienen riesgos: no convienen a quien tiene riesgo de desnutrición, ya se restringe mucho o tiene (o puede tener) un trastorno de la conducta alimentaria.", r: ["aeg26", "whelan24", "sultan22"] }
        ] }
      ],
      app: [
        "En «Entender» puedes ver tu estrés junto a los síntomas: si un día malo coincide con mucho estrés, no culpes enseguida a la comida.",
        "La revisión semanal de Claude busca días con muchos alimentos amarillos juntos (acumulación).",
        "Los retos de reintroducción te avisan de descansar 2-3 días entre grupos."
      ],
      aviso: "Esto es información, no un tratamiento. Si tienes sangre en las heces, pérdida de peso sin explicación o dolor intenso, ve primero al médico."
    },
    {
      id: "reintroduccion", emoji: "🧪",
      titulo: "Eliminación y reintroducción",
      resumen: "Qué dice la investigación sobre las tres fases de la dieta baja en FODMAP y cómo probar los alimentos de uno en uno.",
      secciones: [
        { t: "Qué es y para qué sirve", af: [
          { x: "La dieta baja en FODMAP no es una dieta para siempre: tiene tres fases (restricción, reintroducción y personalización).", r: ["w18", "ok18"] },
          { x: "La dieta baja en FODMAP reduce los síntomas del colon irritable frente a la dieta habitual o a otras pautas.", r: ["halmos14", "stau17", "black22", "acg21"], n: "En el metaanálisis en red quedó la primera frente a la dieta habitual (riesgo de no mejorar 0,67; IC 95 %: 0,48–0,91). En el ensayo con placebo, alivio adecuado en el 57–61 % con la dieta frente al 38–39 % con una dieta simulada." },
          { x: "Se recomienda hacerla con un dietista, no por cuenta propia.", r: ["bda16", "w18", "rej22"] }
        ] },
        { t: "Fase 1 · Restricción", af: [
          { x: "En los ensayos la restricción duró pocas semanas: de 2 a 6 (21 días, 4 semanas, 6 semanas y 2–4 semanas según el estudio).", r: ["halmos14", "stau17", "vdh24", "esw25"] },
          { x: "Solo se pasa a reintroducir si la restricción ha reducido los síntomas.", r: ["w18", "vdh24", "esw25"] }
        ] },
        { t: "Fase 2 · Reintroducción", af: [
          { x: "Se prueba un tipo de FODMAP cada vez (fructanos, GOS, lactosa, fructosa, manitol, sorbitol) para saber cuáles te sientan mal.", r: ["vdh24", "esw25"], n: "Los dos ensayos aleatorizados reintrodujeron cada FODMAP por separado: uno con 6 polvos y una glucosa de control, el otro durante 7 días cada FODMAP." },
          { x: "Los fructanos y los GOS (trigo, cebolla, ajo, legumbres) están entre los desencadenantes más probables.", r: ["vdh24", "esw25"], n: "Con fructanos hubo recaída en el 56 % de los pacientes y con GOS en el 35 %; ambos empeoraron el dolor abdominal en el otro ensayo." },
          { x: "Aunque no tomes ningún FODMAP puedes notar síntomas: por eso un solo día malo no demuestra nada.", r: ["vdh24", "esw25"], n: "Con la glucosa de control reaparecieron síntomas en el 26 % de los pacientes, y en el otro ensayo la hinchazón y el dolor empeoraron durante todo el estudio, con independencia del FODMAP." },
          { x: "Cada persona reacciona a un conjunto distinto de FODMAP: en promedio, 2,5 por paciente.", r: ["vdh24"], solo: true },
          { x: "Los síntomas tardan entre 1 y 3 días en aparecer (polioles el día 1, fructanos y GOS el 2, lactosa el 3).", r: ["vdh24"], solo: true },
          { x: "Los desencadenantes más frecuentes fueron los fructanos (56 %) y el manitol (54 %).", r: ["vdh24"], solo: true }
        ] },
        { t: "Fase 3 · Personalización y largo plazo", af: [
          { x: "Tras reintroducir, la dieta pasa a ser lo menos restrictiva posible: solo se excluyen tus desencadenantes personales.", r: ["w18", "ok18"] },
          { x: "A largo plazo hay evidencia emergente de que sigue funcionando, aunque es menos sólida que la de corto plazo.", r: ["rej22", "ok18"] },
          { x: "Mantener la restricción se asocia con menos bifidobacterias intestinales, y las guías piden cautela por su efecto en la microbiota.", r: ["stau17", "acg21"], n: "En el ensayo con placebo, las bifidobacterias fueron menos abundantes con la dieta baja en FODMAP; la diversidad de la microbiota no cambió." },
          { x: "En un seguimiento largo, el 82 % mantuvo una dieta adaptada (unos 20,6 g de FODMAP al día) y el 57 % refirió alivio satisfactorio, sin problemas de nutrición.", r: ["ok18"], solo: true }
        ] },
        { t: "Límites de la evidencia", af: [
          { x: "Casi toda la investigación se centra en la fase de restricción, y los ensayos publicados tienen riesgo de sesgo: la evidencia de la reintroducción es limitada.", r: ["ok18", "acg21"] },
          { x: "Una guía clínica (ACG 2021) recomienda solo una prueba limitada de la dieta baja en FODMAP, no un uso indefinido.", r: ["acg21"], solo: true }
        ] }
      ],
      app: [
        "Probar cada grupo por separado, empezando por los que más gustan, y esperar a que pasen los síntomas antes del siguiente.",
        "Repetir un reto dudoso: un solo día malo no basta (ver arriba).",
        "Si aparecen síntomas fuertes, parar y consultar con tu médico o dietista."
      ],
      aviso: "Esto es información, no un tratamiento. El colon irritable se diagnostica descartando otras enfermedades: si tienes sangre en las heces, pérdida de peso sin explicación o dolor intenso, ve primero al médico."
    }
  ]
};
