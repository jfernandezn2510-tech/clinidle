window.CASES_BY_AREA = window.CASES_BY_AREA || {};

window.CASES_BY_AREA.infanto = [
  // --- 3 SENCILLOS ---
  {
    id: "I01",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Inatención e impulsividad en el aula",
    demographics: "Niño · 8 años · 3.º de Primaria (Con ambos padres)",
    chiefComplaint: "Derivado por el colegio porque «no termina las tareas, pierde sus útiles todos los días y se levanta de su asiento en plena clase».",
    observation: "Toca los objetos del escritorio, interrumpe a los padres y mueve constantemente los pies.",
    answer: "Trastorno por déficit de atención/hiperactividad",
    category: "Trastornos del neurodesarrollo",
    explanation: "Patrón persistente (>6 meses) de inatención e hiperactividad-impulsividad iniciado antes de los 12 años, presente en dos contextos (casa y colegio) con interferencia académica directa (DSM-5-TR).",
    differentials: {
      "Trastorno del espectro autista": "Mantiene contacto visual adecuado, reciprocidad afectiva cálida, comprensión de bromas y deseo activo de hacer amigos.",
      "Trastorno negativista desafiante": "No incumple tareas por desafío hostil o rencor, sino por distracción e impulsividad.",
      "Trastorno de ansiedad por separación": "Ingresa contento al colegio sin angustia al separarse de sus padres."
    },
    questions: [
      { id: "i1_a1", cat: "anamnesis", q: "¿Desde qué edad notan estas conductas y ocurren también en casa?", a: "«Desde los 5 años en inicial era igual. En casa tampoco logra quedarse sentado para comer o hacer deberes sin distraerse».", key: "Inicio <12 años + presente en ≥2 contextos", isKey: true, cost: 5 },
      { id: "i1_a2", cat: "anamnesis", q: "¿Cómo fue su desarrollo motor y la adquisición del lenguaje temprano?", a: "«Caminó a los 12 meses y habló con frases completas a los 2 años sin retraso».", key: "Hitos motores y lingüísticos normativos", isKey: false, cost: 5 },
      { id: "i1_a3", cat: "anamnesis", q: "¿Cuál es su dibujo animado favorito y qué merienda lleva al colegio?", a: "«Le encantan los dinosaurios y lleva sándwich de pollo con jugo de durazno».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i1_s1", cat: "sintomas", q: "¿Qué describe exactamente la profesora en el informe escolar?", a: "«Comete errores por descuido, parece no escuchar cuando se le habla directo, responde antes de terminar la pregunta y no espera su turno».", key: "Inatención + hiperactividad-impulsividad", isKey: true, cost: 5 },
      { id: "i1_s2", cat: "sintomas", q: "¿Muestra actitud rencorosa o desafío hostil cuando se le corrige?", a: "«No, es un niño noble; cuando no obedece es porque se distrae o olvida la instrucción, no por desafiar».", key: "Descarta Trastorno Negativista Desafiante", isKey: false, cost: 5 },
      { id: "i1_s3", cat: "sintomas", q: "¿Qué color de mochila prefiere usar para ir a clases?", a: "«Usa una mochila azul con estampado espacial que eligió él mismo».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i1_m1", cat: "mental", q: "Observar reciprocidad social y comunicación no verbal durante el juego.", a: "Cariñoso, busca hacer amigos, mantiene contacto visual adecuado y comprende bromas, aunque interrumpe.", key: "Reciprocidad social conservada (descarta TEA)", isKey: true, cost: 5 },
      { id: "i1_m2", cat: "mental", q: "Evaluar rendimiento en tareas de atención sostenida vs. juego libre.", a: "Abandona fichas largas de cálculo a la mitad, mientras que en juegos rápidos se muestra activo pero impulsivo.", key: "Déficit de atención sostenida e inhibición", isKey: true, cost: 5 },
      { id: "i1_m3", cat: "mental", q: "¿Llora o se niega a separarse de ustedes al llegar al colegio?", a: "«No, entra feliz al aula sin ningún temor de separación».", key: "Descarta Ansiedad por Separación", isKey: false, cost: 5 },

      { id: "i1_d1", cat: "medico", q: "Revisar audiometría, agudeza visual y hábitos de sueño.", a: "Audición, visión y horas de sueño (9 horas diarias) completamente normales.", key: "Descarte sensorial y del sueño limpio", isKey: true, cost: 5 },
      { id: "i1_d2", cat: "medico", q: "Verificar capacidad intelectual y comprensión pedagógica.", a: "CI promedio alto; cuando recibe apoyo individualizado comprende todos los conceptos escolares.", key: "Capacidad intelectual conservada", isKey: false, cost: 5 },
      { id: "i1_d3", cat: "medico", q: "Descartar crisis de ausencia (epilepsia petit mal) en clase.", a: "Electroencefalograma normal; sus distracciones responden a estímulos externos.", key: "Descarte neurológico limpio", isKey: false, cost: 5 }
    ]
  },
  {
    id: "I02",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Silencio persistente en el entorno escolar",
    demographics: "Niña · 7 años · 2.º de Primaria (Acude con su madre)",
    chiefComplaint: "«En casa habla por los codos y canta todo el día, pero desde que empezó el año escolar hace 7 meses no ha dicho ni una sola palabra en el aula».",
    observation: "Se esconde detrás de la madre al saludar, baja la mirada y asiente con la cabeza sin emitir sonido en consulta, pero susurra al oído de su mamá.",
    answer: "Mutismo selectivo",
    category: "Trastornos de ansiedad",
    explanation: "Fracaso constante para hablar en situaciones sociales específicas donde existe expectativa de hacerlo (escuela), pese a hablar con total fluidez en otros entornos (hogar), durante >1 mes e interfiriendo en el rendimiento educativo (DSM-5-TR).",
    differentials: {
      "Trastorno del espectro autista": "En casa habla con vocabulario rico, tiene juego simbólico imaginativo y reciprocidad afectiva cálida sin rigidez.",
      "Trastorno de ansiedad por separación": "Entra al aula sin llorar por separarse de su madre; el bloqueo ocurre específicamente ante la exigencia de hablar.",
      "Trastorno de ansiedad social": "Aunque comparten ansiedad social, la inhibición total y persistente del habla en la escuela define el Mutismo Selectivo."
    },
    questions: [
      { id: "i2_a1", cat: "anamnesis", q: "¿Cuánto tiempo lleva sin hablar en el colegio y cómo se comunica en casa?", a: "«Lleva 7 meses sin hablar en clase ni con sus compañeros. En casa habla con frases completas, vocabulario rico y canta todo el día».", key: "Duración >1 mes + lenguaje fluido en hogar", isKey: true, cost: 5 },
      { id: "i2_a2", cat: "anamnesis", q: "¿Hubo algún cambio reciente de país o idioma diferente al del colegio?", a: "«No, nació aquí y el español es su única lengua materna».", key: "Descarta barrera idiomática", isKey: false, cost: 5 },
      { id: "i2_a3", cat: "anamnesis", q: "¿Qué fruta prefiere comer en el desayuno antes de ir al colegio?", a: "«Le gusta mucho el plátano picado con avena».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i2_s1", cat: "sintomas", q: "¿Cómo se comunica con la maestra cuando necesita algo en clase?", a: "«Se queda paralizada, señala con el dedo o escribe en un papelito, pero no emite voz por ansiedad intensa».", key: "Inhibición del habla por ansiedad en escuela", isKey: true, cost: 5 },
      { id: "i2_s2", cat: "sintomas", q: "¿Cómo afecta este silencio a su evaluación académica?", a: "«La docente no puede evaluar su lectura en voz alta ni participación oral, afectando sus notas».", key: "Interferencia en rendimiento escolar", isKey: true, cost: 5 },
      { id: "i2_s3", cat: "sintomas", q: "¿Llora o se aferra a ti cuando la dejas en la puerta del colegio?", a: "«Entra al aula sin llorar por separarse de mí, el bloqueo ocurre únicamente cuando debe hablar».", key: "Descarta Ansiedad por Separación", isKey: false, cost: 5 },

      { id: "i2_m1", cat: "mental", q: "Evaluar comprensión del lenguaje y juego simbólico con la familia.", a: "Comprende perfectamente todo, juega simbólicamente con sus hermanos y muestra afecto cálido en casa.", key: "Descarta TEA y trastorno del lenguaje", isKey: true, cost: 5 },
      { id: "i2_m2", cat: "mental", q: "Observar comunicación no verbal (gestos, dibujos) durante la sesión.", a: "Dibuja con soltura, sonríe tímidamente y responde mediante gestos sin rigidez.", key: "Intención comunicativa no verbal intacta", isKey: false, cost: 5 },
      { id: "i2_m3", cat: "mental", q: "¿Qué color de crayola eligió primero para dibujar en la mesa?", a: "«Eligió la crayola amarilla».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i2_d1", cat: "medico", q: "Revisar evaluación foniátrica, auditiva y neurológica.", a: "Evaluación otorrinolaringológica y foniátrica completamente normales.", key: "Descarte orgánico/sensorial limpio", isKey: true, cost: 5 },
      { id: "i2_d2", cat: "medico", q: "Verificar que el silencio no se limite al primer mes de adaptación escolar.", a: "Han transcurrido 7 meses continuos del año escolar sin remisión.", key: "Supera umbral temporal (>1 mes)", isKey: false, cost: 5 },
      { id: "i2_d3", cat: "medico", q: "Indagar sobre entorno familiar y descartar indicadores de maltrato.", a: "Entorno familiar protector y evaluado sin indicadores de trauma o maltrato.", key: "Descarta mutismo postraumático", isKey: false, cost: 5 }
    ]
  },
  {
    id: "I03",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Angustia extrema al separarse de la madre",
    demographics: "Niña · 8 años · 3.º de Primaria (Acude con su madre)",
    chiefComplaint: "«Llora desconsoladamente cada mañana en la puerta del colegio, se aferra a mi pierna y dice que tiene miedo de que me pase un accidente si se aleja de mí».",
    observation: "Sentada pegada a su madre sosteniendo su mano con fuerza; pide confirmar cada pocos minutos que la madre no saldrá del edificio.",
    answer: "Trastorno de ansiedad por separación",
    category: "Trastornos de ansiedad",
    explanation: "Miedo o ansiedad excesiva para el nivel de desarrollo concerniente a la separación de las figuras de apego (preocupación persistente por perderlas o que sufran daño, rechazo escolar, pesadillas de separación y quejas físicas matutinas) durante ≥4 semanas en niños (DSM-5-TR).",
    differentials: {
      "Trastorno de ansiedad social": "Cuando su madre está presente, juega y conversa normalmente con otros niños sin miedo al escrutinio social.",
      "Mutismo selectivo": "Habla con fluidez en el aula una vez que logra calmarse y confirmar que su madre está bien.",
      "Fobia específica": "No teme al edificio escolar en sí, sino a perder o separarse de su figura de apego."
    },
    questions: [
      { id: "i3_a1", cat: "anamnesis", q: "¿Desde hace cuánto tiempo ocurre esta angustia al separarse y qué teme exactamente?", a: "«Lleva 3 meses así; llora cada vez que voy a trabajar o la dejo en la escuela porque teme que me secuestren o sufra un accidente».", key: "Duración ≥4 semanas + temor a daño de figura de apego", isKey: true, cost: 5 },
      { id: "i3_a2", cat: "anamnesis", q: "¿Ocurrió algún evento familiar antes de que empezara este temor hace 3 meses?", a: "«Comenzó poco después de una hospitalización breve de la madre por apendicitis».", key: "Precipitante ligado al vínculo de apego", isKey: false, cost: 5 },
      { id: "i3_a3", cat: "anamnesis", q: "¿Qué personaje tiene estampado su pijama favorito?", a: "«Tiene un pijama de unicornios rosados».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i3_s1", cat: "sintomas", q: "¿Qué ocurre por las noches o antes de salir hacia el colegio?", a: "«Se niega a dormir sola, tiene pesadillas sobre separarse de nosotros y presenta dolor de estómago todas las mañanas escolares».", key: "Rechazo a dormir sola + pesadillas + somatización", isKey: true, cost: 5 },
      { id: "i3_s2", cat: "sintomas", q: "¿Ha perdido días de clase debido a estas crisis matutinas?", a: "«Sí, ha faltado 9 días este trimestre porque entra en crisis de llanto al cruzar la puerta».", key: "Rechazo escolar con deterioro académico", isKey: true, cost: 5 },
      { id: "i3_s3", cat: "sintomas", q: "¿Presenta miedo a animales, tormentas o alturas aisladas?", a: "«No, su único temor es estar lejos de su madre o de casa».", key: "Descarta Fobia Específica", isKey: false, cost: 5 },

      { id: "i3_m1", cat: "mental", q: "¿Cómo se comporta cuando está acompañada por ti en parques o reuniones?", a: "«Si estoy presente, juega, conversa y socializa normalmente con otros niños sin timidez».", key: "Ansiedad ligada al apego (descarta Ansiedad Social)", isKey: true, cost: 5 },
      { id: "i3_m2", cat: "mental", q: "¿Logra hablar y participar en clase una vez que logra calmarse?", a: "«Sí, cuando la maestra le permite confirmar que estoy bien, participa y habla con normalidad».", key: "Descarta Mutismo Selectivo", isKey: false, cost: 5 },
      { id: "i3_m3", cat: "mental", q: "¿Cuál es su curso escolar preferido cuando asiste a clases?", a: "«Le gusta mucho arte y manualidades».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i3_d1", cat: "medico", q: "Revisar evaluación pediátrica de los dolores abdominales matutinos.", a: "Examen pediátrico y ecografía abdominal normales; los dolores desaparecen los fines de semana en casa.", key: "Descarte gastrointestinal limpio", isKey: true, cost: 5 },
      { id: "i3_d2", cat: "medico", q: "Verificar duración total (12 semanas) frente al umbral diagnóstico infantil.", a: "Supera el mínimo de 4 semanas exigido para niños y adolescentes.", key: "Cumple criterio temporal ≥4 semanas", isKey: false, cost: 5 },
      { id: "i3_d3", cat: "medico", q: "Descartar trastornos del neurodesarrollo o psicosis.", a: "Desarrollo neurotípico previo y juicio de realidad acorde a sus 8 años.", key: "Descarta TEA y psicosis", isKey: false, cost: 5 }
    ]
  },

  // --- 3 INTERMEDIOS ---
  {
    id: "I04",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Inflexibilidad ante cambios y aislamiento en recreo",
    demographics: "Niño · 6 años · 1.º de Primaria (Acude con su madre)",
    chiefComplaint: "«No juega con otros niños en el recreo, se tapa los oídos con el timbre y hace crisis de llanto si cambiamos la ruta hacia el colegio».",
    observation: "Alinea los carritos de juguete por tamaño y color sin juego simbólico. Contacto visual fugaz y prosodia monótona.",
    answer: "Trastorno del espectro autista",
    category: "Trastornos del neurodesarrollo",
    explanation: "Déficits persistentes en comunicación e interacción social junto con patrones restrictivos y repetitivos de comportamiento (inflexibilidad ante cambios, intereses absorbentes, hipersensibilidad sensorial) presentes desde el desarrollo temprano (DSM-5-TR).",
    differentials: {
      "Trastorno por déficit de atención/hiperactividad": "Aquí el eje no es la distracción o impulsividad, sino el déficit en reciprocidad socioemocional, comunicación no verbal y rigidez sensorial.",
      "Mutismo selectivo": "Las dificultades de reciprocidad social y rigidez ocurren tanto en casa como en el colegio, no es un silencio selectivo.",
      "Trastorno obsesivo-compulsivo": "La alineación de objetos y resistencia al cambio son egosintónicas y presentes desde la primera infancia, sin obsesiones intrusivas."
    },
    questions: [
      { id: "i4_a1", cat: "anamnesis", q: "¿Cómo fue su comunicación y juego simbólico entre los 2 y 4 años?", a: "«Tardó en señalar para mostrar cosas; repetía frases exactas de dibujos animados (ecolalia) y prefería alinear objetos antes que jugar con niños».", key: "Signos presentes en desarrollo temprano + ecolalia", isKey: true, cost: 5 },
      { id: "i4_a2", cat: "anamnesis", q: "¿Respondía a su nombre cuando lo llamaban durante su segundo año de vida?", a: "«Muchas veces parecía no oírnos cuando lo llamábamos, aunque reaccionaba al instante al sonido de comerciales de TV».", key: "Déficit temprano de atención conjunta", isKey: false, cost: 5 },
      { id: "i4_a3", cat: "anamnesis", q: "¿Tienen mascotas en el departamento actualmente?", a: "«No, el edificio no permite perros ni gatos».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i4_s1", cat: "sintomas", q: "¿Cómo reacciona ante cambios imprevistos o sonidos intensos como el timbre?", a: "«Si cambiamos de calle o suena la licuadora se tapa los oídos, aletea las manos y entra en crisis intensa».", key: "Inflexibilidad + estereotipias + hipersensibilidad", isKey: true, cost: 5 },
      { id: "i4_s2", cat: "sintomas", q: "¿Cómo se relaciona con sus compañeros durante el recreo escolar?", a: "«Camina por el borde del patio recitando datos de trenes sin mostrar interés en compartir juegos con sus pares».", key: "Déficit en reciprocidad e interés con pares", isKey: true, cost: 5 },
      { id: "i4_s3", cat: "sintomas", q: "¿En casa conversa con fluidez y comparte juegos imaginarios con sus hermanos?", a: "«No, en casa también habla solo de sus temas fijos y no participa en juegos simbólicos».", key: "Descarta Mutismo Selectivo", isKey: false, cost: 5 },

      { id: "i4_m1", cat: "mental", q: "Observar respuesta al proponer un juego imaginario con muñecos en sesión.", a: "Ignora la propuesta simbólica, evita contacto visual sostenido y habla solo de horarios de trenes con tono monótono.", key: "Déficit comunicación no verbal + intereses restringidos", isKey: true, cost: 5 },
      { id: "i4_m2", cat: "mental", q: "Evaluar comprensión de gestos faciales, bromas o lenguaje figurado.", a: "Interpreta todo de manera estrictamente literal y le cuesta reconocer expresiones emocionales en otros.", key: "Déficit en pragmática social", isKey: false, cost: 5 },
      { id: "i4_m3", cat: "mental", q: "¿Cuántos carritos de juguete suele traer en su bolsillo?", a: "«Siempre trae tres carritos metálicos».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i4_d1", cat: "medico", q: "Revisar potenciales evocados auditivos y evaluación neurológica.", a: "Audición y electroencefalograma normales (descarta hipoacusia).", key: "Descarte auditivo y neurológico limpio", isKey: true, cost: 5 },
      { id: "i4_d2", cat: "medico", q: "Verificar evaluación genética y neuropediátrica.", a: "Sin hallazgos sindrómicos específicos (descarta síndrome de Rett).", key: "Descarte sindrómico limpio", isKey: false, cost: 5 },
      { id: "i4_d3", cat: "medico", q: "Contrastar habilidades cognitivas frente a discapacidad intelectual global.", a: "Habilidades visoespaciales y de memoria mecánica superiores a su edad cronológica.", key: "Descarta discapacidad intelectual aislada", isKey: false, cost: 5 }
    ]
  },
  {
    id: "I05",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Evitación de exposiciones y comedor escolar",
    demographics: "Adolescente · 14 años · 3.º de Secundaria (Con su padre)",
    chiefComplaint: "«Se niega a exponer frente a sus compañeros, evita comer en el comedor escolar y rompe en llanto si le piden leer en voz alta por miedo a que se burlen».",
    observation: "Rubor facial al hablar, postura inhibida, voz baja, aunque mantiene conversación fluida una vez que entra en confianza.",
    answer: "Trastorno de ansiedad social",
    category: "Trastornos de ansiedad",
    explanation: "Miedo o ansiedad intensa en situaciones sociales donde está expuesto al escrutinio de otros (exponer, comer en público, interactuar con pares) durante ≥6 meses, temiendo actuar de modo humillante o ser rechazado (DSM-5-TR).",
    differentials: {
      "Mutismo selectivo": "Conversa con fluidez con sus dos amigos cercanos y en privado; no hay mudez total en toda la jornada escolar.",
      "Trastorno del espectro autista": "Comprende perfectamente ironías, muestra empatía elevada y tiene vínculos recíprocos sanos con sus amigos íntimos.",
      "Trastorno de ansiedad por separación": "Su temor no es alejarse de sus padres, sino ser observado y evaluado negativamente por sus compañeros."
    },
    questions: [
      { id: "i5_a1", cat: "anamnesis", q: "¿Desde hace cuánto tiempo evita participar en clase y cuál es su temor principal?", a: "«Desde hace 9 meses evita exposiciones y reuniones; dice que si se equivoca todos pensarán que es tonto y se burlarán».", key: "Duración ≥6 meses + miedo a evaluación negativa", isKey: true, cost: 5 },
      { id: "i5_a2", cat: "anamnesis", q: "¿Este temor ocurre solo frente a profesores o también al interactuar con adolescentes?", a: "«Ocurre tanto frente a adultos como al conversar con adolescentes de su misma edad».", key: "Ansiedad en entornos con pares (criterio juvenil)", isKey: true, cost: 5 },
      { id: "i5_a3", cat: "anamnesis", q: "¿Qué instrumento musical aprendió a tocar en primaria?", a: "«Tocaba flauta dulce en el taller escolar».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i5_s1", cat: "sintomas", q: "¿Qué siente físicamente cuando tiene que hablar frente al aula?", a: "«Rubor intenso en la cara, temblor en las manos, taquicardia y mente en blanco hasta que logra sentarse».", key: "Respuesta ansiosa inmediata ante escrutinio", isKey: true, cost: 5 },
      { id: "i5_s2", cat: "sintomas", q: "¿Qué otras situaciones cotidianas evita por miedo a ser observado?", a: "«Evita escribir en la pizarra, usar baños públicos y comer en el comedor por temor a que noten que le tiemblan las manos».", key: "Evitación de situaciones de desempeño público", isKey: false, cost: 5 },
      { id: "i5_s3", cat: "sintomas", q: "¿Vive preocupado por catástrofes, accidentes o problemas financieros de la familia?", a: "«No, sus preocupaciones giran exclusivamente en torno a la opinión y juicio de los demás».", key: "Descarta Ansiedad Generalizada", isKey: false, cost: 5 },

      { id: "i5_m1", cat: "mental", q: "Evaluar empatía, comprensión de ironías y calidad de sus amistades íntimas.", a: "Comprende perfectamente el lenguaje figurado, muestra empatía elevada y conversa con fluidez con sus dos amigos cercanos.", key: "Reciprocidad social conservada (descarta TEA)", isKey: true, cost: 5 },
      { id: "i5_m2", cat: "mental", q: "Verificar si guarda silencio absoluto durante toda la jornada escolar.", a: "Habla normalmente con sus amigos en el recreo y responde en voz baja si la profesora le pregunta en privado.", key: "Descarta Mutismo Selectivo", isKey: false, cost: 5 },
      { id: "i5_m3", cat: "mental", q: "¿Qué género literario prefiere leer en sus ratos libres?", a: "«Le gustan las novelas de fantasía juvenil».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i5_d1", cat: "medico", q: "Revisar analítica general y descartar consumo de sustancias.", a: "Perfil tiroideo y analítica general normales; sin consumo de tóxicos.", key: "Descarte orgánico limpio", isKey: true, cost: 5 },
      { id: "i5_d2", cat: "medico", q: "Verificar fluidez del habla y descartar tartamudez o condición física visible.", a: "Fluidez verbal normal sin disfemia ni alteraciones físicas.", key: "Descarta ansiedad secundaria a condición médica", isKey: false, cost: 5 },
      { id: "i5_d3", cat: "medico", q: "Evaluar estado de ánimo en casa y descartar riesgo suicida.", a: "Niega ideación suicida; disfruta actividades artísticas en casa cuando no está expuesto a evaluación.", key: "Sin riesgo autolítico", isKey: false, cost: 5 }
    ]
  },
  {
    id: "I06",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Emisión repetida de orina nocturna en escolar",
    demographics: "Niño · 7 años · 2.º de Primaria (Acude con su madre)",
    chiefComplaint: "«Nunca ha logrado pasar una semana entera sin mojar la cama por las noches; ahora se niega a ir a campamentos escolares por vergüenza».",
    observation: "Niño colaborador, expresivo, refiere sentirse avergonzado por usar pañales nocturnos a su edad.",
    answer: "Enuresis",
    category: "Trastornos de la excreción",
    explanation: "Emisión repetida de orina en la cama de forma involuntaria con una frecuencia de ≥2 veces por semana durante ≥3 meses consecutivos en un niño con edad cronológica de al menos 5 años (7 años), habiéndose descartado causa urológica/endocrina (DSM-5-TR).",
    differentials: {
      "Trastorno negativista desafiante": "La emisión ocurre involuntariamente durante el sueño profundo; el niño desea amanecer seco y colabora con el tratamiento.",
      "Trastorno de ansiedad por separación": "Su negativa a ir a campamentos es por vergüenza a mojar la cama frente a compañeros, no por temor a separarse de sus padres.",
      "Trastorno de síntomas somáticos": "Existe un signo fisiológico objetivo (enuresis nocturna primaria) con fuerte agregación familiar, no quejas somáticas múltiples."
    },
    questions: [
      { id: "i6_a1", cat: "anamnesis", q: "¿Qué edad exacta tiene el niño y cuántas noches por semana moja la cama?", a: "«Tiene 7 años y 4 meses; moja la cama 4 o 5 noches por semana desde siempre sin haber logrado continencia continua».", key: "Edad ≥5 años + frecuencia ≥2/semana >3 meses", isKey: true, cost: 5 },
      { id: "i6_a2", cat: "anamnesis", q: "¿Alguno de los padres presentó dificultades similares en la infancia?", a: "«El padre también presentó enuresis nocturna hasta los 8 años».", key: "Agregación familiar frecuente", isKey: false, cost: 5 },
      { id: "i6_a3", cat: "anamnesis", q: "¿De qué color son las sábanas que prefiere usar en su cama?", a: "«Usa sábanas estampadas de superhéroes».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i6_s1", cat: "sintomas", q: "¿Cómo está afectando esta situación su autoestima y vida social?", a: "«Evita dormir en casa de primos y rechazó ir al campamento escolar por vergüenza a que descubran su pañal».", key: "Malestar significativo e interferencia social", isKey: true, cost: 5 },
      { id: "i6_s2", cat: "sintomas", q: "¿Presenta escapes durante el día o incontinencia fecal?", a: "«Controla perfectamente esfínter anal y durante el día va al baño sin ningún accidente».", key: "Subtipo exclusivamente nocturno", isKey: true, cost: 5 },
      { id: "i6_s3", cat: "sintomas", q: "¿A qué hora suele cenar la familia todas las noches?", a: "«Cenan juntos a las siete y media de la noche».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i6_m1", cat: "mental", q: "Evaluar desarrollo socioemocional y descartar estresores traumáticos.", a: "Desarrollo cognitivo y afectivo acorde a su edad; ambiente familiar estable y contenedor.", key: "Desarrollo psicosocial normal", isKey: true, cost: 5 },
      { id: "i6_m2", cat: "mental", q: "Verificar si la emisión es involuntaria durante el sueño profundo.", a: "Ocurre involuntariamente durante el sueño profundo; el niño expresa deseo genuino de superarlo.", key: "Emisión involuntaria (descarta oposición)", isKey: false, cost: 5 },
      { id: "i6_m3", cat: "mental", q: "Observar disposición del niño hacia el entrenamiento conductual.", a: "Motivado para llevar un calendario de noches secas y participar en las pautas.", key: "Buena alianza terapéutica", isKey: false, cost: 5 },

      { id: "i6_d1", cat: "medico", q: "Revisar urocultivo, glucemia y ecografía renal/vesical.", a: "Urocultivo negativo, glucosa normal, ecografía sin malformaciones y ausencia de diabetes insípida o diuréticos.", key: "Descarte urológico y endocrino limpio", isKey: true, cost: 5 },
      { id: "i6_d2", cat: "medico", q: "Descartar epilepsia nocturna o espina bífida oculta.", a: "Evaluación neurológica y examen físico de columna lumbosacra normales.", key: "Descarte neurológico limpio", isKey: false, cost: 5 },
      { id: "i6_d3", cat: "medico", q: "Confirmar umbral de edad de desarrollo exigido.", a: "Con 7 años cronológicos supera el mínimo de 5 años.", key: "Criterio de edad ≥5 años cumplido", isKey: false, cost: 5 }
    ]
  },

  // --- 3 AVANZADOS ---
  {
    id: "I07",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Desafío persistente a la autoridad sin violencia grave",
    demographics: "Adolescente · 13 años · 2.º de Secundaria (Con su padre)",
    chiefComplaint: "«Discute con todos los profesores, se niega a obedecer reglas en casa y culpa a los demás de todos sus castigos desde hace un año».",
    observation: "Brazos cruzados, gesto desafiante hacia el padre, responde con sarcasmo pero sin mostrar agresividad física ni crueldad.",
    answer: "Trastorno negativista desafiante",
    category: "Trastornos destructivos, del control de los impulsos y de la conducta",
    explanation: "Patrón persistente (>6 meses) de enfado/irritabilidad, discusiones/actitud desafiante y actitud vengativa hacia figuras de autoridad, sin violar los derechos básicos de otros ni las leyes (DSM-5-TR).",
    differentials: {
      "Trastorno de la conducta": "No hay agresión física grave, crueldad, robos, destrucción de propiedad ni violación de derechos fundamentales.",
      "Trastorno de desregulación disruptiva del estado de ánimo": "Entre discusiones con adultos mantiene un ánimo tranquilo con sus amigos; no sufre rabietas explosivas severas ≥3 veces/semana con irritabilidad crónica omnipresente.",
      "Trastorno por déficit de atención/hiperactividad": "Puede sostener la atención por horas en actividades de su interés; incumple normas por desafío deliberado, no por distracción."
    },
    questions: [
      { id: "i7_a1", cat: "anamnesis", q: "¿Desde cuándo mantiene esta actitud desafiante y con quiénes ocurre?", a: "«Lleva más de 10 meses así, tanto con nosotros en casa como con sus docentes en el colegio».", key: "Duración >6 meses + múltiples entornos", isKey: true, cost: 5 },
      { id: "i7_a2", cat: "anamnesis", q: "¿Los conflictos ocurren solo con un hermano o con figuras de autoridad externas?", a: "«Ocurre con ambos padres, inspectores y cuatro profesores distintos (no se limita a un hermano)».", key: "Afecta interacción con no-hermanos", isKey: false, cost: 5 },
      { id: "i7_a3", cat: "anamnesis", q: "¿A qué equipo de fútbol apoya la familia los fines de semana?", a: "«Vamos todos al estadio a ver los partidos locales cuando juega nuestro equipo».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "i7_s1", cat: "sintomas", q: "¿Ha cometido robos, peleas físicas graves, crueldad con animales o fugas de casa?", a: "«Nunca. Jamás ha robado, no pelea a golpes ni maltrata animales; su problema es desafiar órdenes y discutir».", key: "Sin violación de derechos básicos (descarta Conducta)", isKey: true, cost: 5 },
      { id: "i7_s2", cat: "sintomas", q: "¿Cómo es su estado de ánimo cuando está con sus amigos fuera del control de adultos?", a: "«Con sus amigos está tranquilo y de buen humor; no vive en rabia severa todo el día».", key: "Descarta TDDEA (sin irritabilidad omnipresente)", isKey: true, cost: 5 },
      { id: "i7_s3", cat: "sintomas", q: "¿Qué videojuego multijugador suele jugar por las tardes?", a: "«Juega un título de fútbol online con sus compañeros».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i7_m1", cat: "mental", q: "Observar estilo de respuesta cuando se le confronta sobre sus deberes.", a: "Se molesta con facilidad, argumenta todo, desafía activamente las reglas y culpa a los profesores.", key: "Enfado + desafío activo a la autoridad", isKey: true, cost: 5 },
      { id: "i7_m2", cat: "mental", q: "Evaluar empatía y vínculo con compañeros de su misma edad.", a: "Defiende a sus amigos y muestra empatía con pares; su conflicto es vertical con la autoridad.", key: "Emociones prosociales conservadas", isKey: false, cost: 5 },
      { id: "i7_m3", cat: "mental", q: "Verificar comprensión de las normas escolares y capacidad cognitiva.", a: "Comprende perfectamente todas las reglas; las desafía de forma deliberada.", key: "Descarta incomprensión cognitiva", isKey: false, cost: 5 },

      { id: "i7_d1", cat: "medico", q: "Descartar consumo de sustancias o episodios depresivos/maníacos.", a: "Toxicológico negativo; niega tristeza profunda o cambios cíclicos del sueño.", key: "Descarta sustancias y trastornos del ánimo", isKey: true, cost: 5 },
      { id: "i7_d2", cat: "medico", q: "Evaluar capacidad de atención sostenida para descartar TDAH aislado.", a: "Mantiene atención sostenida por horas cuando algo le interesa sin hiperactividad motora.", key: "Descarta TDAH primario", isKey: false, cost: 5 },
      { id: "i7_d3", cat: "medico", q: "Confirmar duración mínima de 6 meses.", a: "Lleva 10 meses de evolución continua.", key: "Cumple duración ≥6 meses", isKey: false, cost: 5 }
    ]
  },
  {
    id: "I08",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Explosiones de cólera e irritabilidad crónica diaria",
    demographics: "Niño · 10 años · 5.º de Primaria (Acude con ambos padres)",
    chiefComplaint: "«Tiene ataques de furia desproporcionados 4 o 5 veces por semana donde rompe cosas y grita, y el resto del día está siempre malhumorado».",
    observation: "Ceño fruncido, postura tensa, responde irritado cuando se le pide esperar unos minutos.",
    answer: "Trastorno de desregulación disruptiva del estado de ánimo",
    category: "Trastornos depresivos",
    explanation: "Accesos de cólera graves y recurrentes (≥3 veces/semana) desproporcionados a la situación, sumados a un estado de ánimo persistentemente irritable o irascible entre los accesos durante ≥12 meses en múltiples entornos (casa y escuela), sin episodios de manía/hipomanía (DSM-5-TR).",
    differentials: {
      "Trastorno negativista desafiante": "Según la jerarquía del DSM-5-TR, cuando se cumplen criterios tanto para TDDEA como para TND, prevalece únicamente el diagnóstico de TDDEA.",
      "Trastorno bipolar I": "No existen episodios distintos de euforia, grandiosidad o disminución de necesidad de sueño; el ánimo basal es crónicamente irritable.",
      "Trastorno de la conducta": "Sus conductas destructivas ocurren durante rabietas de desregulación emocional, sin robos, engaños ni crueldad premeditada."
    },
    questions: [
      { id: "i8_a1", cat: "anamnesis", q: "¿Desde hace cuánto tiempo ocurren estas crisis y cómo es su ánimo entre una crisis y otra?", a: "«Lleva más de 14 meses así. Incluso los días que no explota, está constantemente irritable y enojado casi todo el día».", key: "Duración ≥12 meses + irritabilidad crónica diaria", isKey: true, cost: 5 },
      { id: "i8_a2", cat: "anamnesis", q: "¿A qué edad comenzaron los primeros síntomas y qué edad tiene hoy?", a: "«Iniciaron antes de los 10 años y actualmente tiene 10 años cumplidos (rango diagnóstico 6 a 18 años)».", key: "Inicio <10 años + edad entre 6 y 18 años", isKey: false, cost: 5 },
      { id: "i8_a3", cat: "anamnesis", q: "¿Cuántas cuadras caminan desde el paradero hasta la puerta del colegio?", a: "«Caminan tres cuadras por una avenida arbolada».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "i8_s1", cat: "sintomas", q: "¿Con qué frecuencia ocurren los estallidos de cólera y en qué lugares?", a: "«Ocurren 4 a 5 veces por semana tanto en casa como en el colegio ante frustraciones mínimas como perder un turno».", key: "Accesos graves ≥3/semana en ≥2 contextos", isKey: true, cost: 5 },
      { id: "i8_s2", cat: "sintomas", q: "¿Ha existido algún periodo de 3 o más meses sin síntomas en el último año?", a: "«Nunca; no ha pasado ni un solo mes libre de irritabilidad crónica y estallidos».", key: "Sin periodos asintomáticos ≥3 meses", isKey: false, cost: 5 },
      { id: "i8_s3", cat: "sintomas", q: "¿Comete robos premeditados, incendios o violaciones graves de normas fuera de sus rabietas?", a: "«No, rompe objetos únicamente durante sus explosiones de desregulación emocional».", key: "Descarta Trastorno de la Conducta", isKey: false, cost: 5 },

      { id: "i8_m1", cat: "mental", q: "¿Ha presentado alguna vez periodos de euforia, grandiosidad o dormir pocas horas con exceso de energía?", a: "«Jamás. Nunca ha tenido alegría exagerada ni energía elevada; su estado basal es siempre el mal humor».", key: "Descarta Trastorno Bipolar pediátrico", isKey: true, cost: 5 },
      { id: "i8_m2", cat: "mental", q: "Aplicar regla jerárquica DSM-5-TR frente al Trastorno Negativista Desafiante.", a: "La severidad de los estallidos (≥3/semana) y la irritabilidad crónica diaria >12 meses hacen prevalecer TDDEA sobre TND.", key: "Prevalece TDDEA sobre TND (jerarquía DSM-5-TR)", isKey: true, cost: 5 },
      { id: "i8_m3", cat: "mental", q: "¿Cuál es su asignatura favorita en el colegio?", a: "«Le gusta educación física cuando juegan balón prisionero».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i8_d1", cat: "medico", q: "Revisar electroencefalograma, perfil tiroideo y medicación.", a: "EEG, perfil tiroideo y analítica general normales; no toma fármacos.", key: "Descarte médico y neurológico limpio", isKey: true, cost: 5 },
      { id: "i8_d2", cat: "medico", q: "Diferenciar frente a Trastorno Explosivo Intermitente.", a: "En el Explosivo Intermitente el ánimo entre episodios es normal; aquí hay irritabilidad crónica persistente.", key: "Diferencia de Explosivo Intermitente", isKey: false, cost: 5 },
      { id: "i8_d3", cat: "medico", q: "Descartar Trastorno del Espectro Autista.", a: "Reciprocidad social y comunicación verbal conservadas fuera de las crisis.", key: "Descarta TEA", isKey: false, cost: 5 }
    ]
  },
  {
    id: "I09",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Hurtos, intimidación y violación grave de normas",
    demographics: "Adolescente · 14 años · 3.º de Secundaria (Derivado por tutoría)",
    chiefComplaint: "«Ha robado dinero y celulares en el colegio, intimida físicamente a compañeros menores, incendió tachos de basura y se fuga de casa por las noches».",
    observation: "Mirada fría y desafiante, postura indolente, minimiza el daño causado a sus compañeros sin mostrar culpa ni empatía.",
    answer: "Trastorno de la conducta",
    category: "Trastornos destructivos, del control de los impulsos y de la conducta",
    explanation: "Patrón repetitivo y persistente de comportamiento en el que no se respetan los derechos básicos de otros ni las normas sociales propias de la edad (agresión a personas/animales, destrucción de propiedad, robo y fugas) durante ≥12 meses, con edad <18 años (DSM-5-TR).",
    differentials: {
      "Trastorno negativista desafiante": "Supera ampliamente el TND porque no se limita a discutir con adultos, sino que viola gravemente los derechos de terceros y las leyes.",
      "Trastorno de la personalidad antisocial": "No puede diagnosticarse antes de los 18 años; este cuadro infanto-juvenil es precisamente su precursor diagnóstico.",
      "Trastorno de desregulación disruptiva del estado de ánimo": "Sus actos son instrumentales y orientados al beneficio propio, sin crisis de rabia emocional descontrolada."
    },
    questions: [
      { id: "i9_a1", cat: "anamnesis", q: "¿Desde qué edad comenzaron estas conductas graves y cuánto tiempo llevan ocurriendo?", a: "«Desde los 9 años (inicio infantil) mostraba crueldad con mascotas y peleas; en los últimos 12 meses escaló a robos, extorsión y fugas nocturnas».", key: "Violación grave de derechos básicos ≥12 meses", isKey: true, cost: 5 },
      { id: "i9_a2", cat: "anamnesis", q: "Revisar historial disciplinario escolar y actas policiales.", a: "Expulsado de dos colegios previos y cuenta con un acta policial por hurto en tienda comercial.", key: "Deterioro grave social y académico acreditado", isKey: false, cost: 5 },
      { id: "i9_a3", cat: "anamnesis", q: "¿Qué talla de uniforme escolar utiliza actualmente?", a: "«Usa talla M de adulto».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "i9_s1", cat: "sintomas", q: "¿Qué conductas específicas ha realizado contra compañeros, propiedad o normas familiares?", a: "«Amenaza y golpea a niños menores para quitarles dinero, rompió vidrios del laboratorio e incendió tachos, y se ausenta de casa hasta la madrugada».", key: "Agresión + destrucción + robo + fugas nocturnas", isKey: true, cost: 5 },
      { id: "i9_s2", cat: "sintomas", q: "Evaluar gravedad frente a conductas meramente oposicionistas.", a: "No se limita a desobedecer órdenes verbales; atenta activamente contra la integridad física y propiedad ajena.", key: "Supera umbral de TND por violación de derechos", isKey: false, cost: 5 },
      { id: "i9_s3", cat: "sintomas", q: "¿Qué ruta de transporte usa para desplazarse por la ciudad?", a: "«Usa el transporte público urbano».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "i9_m1", cat: "mental", q: "Evaluar presencia de remordimiento, culpa o preocupación por su rendimiento.", a: "Presenta emociones prosociales limitadas: nula culpa tras herir a otros e indiferencia total ante las sanciones.", key: "Emociones prosociales limitadas (frialdad)", isKey: true, cost: 5 },
      { id: "i9_m2", cat: "mental", q: "¿Cómo justifica el daño causado a los compañeros menores?", a: "«Se encoge de hombros y dice que ellos tienen la culpa por ser débiles y traer dinero».", key: "Ausencia de empatía y racionalización fría", isKey: false, cost: 5 },
      { id: "i9_m3", cat: "mental", q: "Verificar juicio de realidad y organización del pensamiento.", a: "Juicio de realidad conservado; actos planificados e instrumentales.", key: "Sin psicosis", isKey: false, cost: 5 },

      { id: "i9_d1", cat: "medico", q: "Confirmar edad (<18 años) y descartar episodios psicóticos o maníacos.", a: "Tiene 14 años (por lo que aún no corresponde Personalidad Antisocial) y no presenta psicosis ni manía.", key: "Edad <18 años + juicio de realidad conservado", isKey: true, cost: 5 },
      { id: "i9_d2", cat: "medico", q: "Descartar consumo de sustancias como causa exclusiva de los delitos.", a: "Toxicológico negativo; realiza los robos y agresiones en pleno estado de sobriedad.", key: "Descarta conducta inducida solo por sustancias", isKey: false, cost: 5 },
      { id: "i9_d3", cat: "medico", q: "Diferenciar frente a desregulación emocional (TDDEA).", a: "No hay rabietas emocionales descontroladas; sus conductas son frías e instrumentales.", key: "Diferencia de TDDEA", isKey: false, cost: 5 }
    ]
  }
];