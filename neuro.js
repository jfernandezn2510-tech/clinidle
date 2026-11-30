window.CASES_BY_AREA = window.CASES_BY_AREA || {};

window.CASES_BY_AREA.neuro = [
  // --- 3 SENCILLOS ---
  {
    id: "N01",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Olvidos recientes y desorientación progresiva",
    demographics: "Mujer · 74 años · Profesora jubilada (Acude con su hija)",
    chiefComplaint: "«Hace dos años repite las mismas preguntas cada diez minutos, deja ollas en el fuego y la semana pasada se perdió regresando del mercado de su barrio».",
    observation: "Afecto cálido y socialmente conservado ('fachada social intacta'); minimiza sus olvidos y mira a su hija cuando no recuerda fechas.",
    answer: "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer",
    category: "Trastornos neurocognitivos",
    explanation: "Inicio insidioso y progresión gradual de deterioro cognitivo con predominio amnésico temprano (amnesia anterógrada hipocampal), desorientación espacial y pérdida de independencia en actividades instrumentales de la vida diaria (DSM-5-TR).",
    differentials: {
      "Trastorno depresivo mayor": "En la pseudodemencia depresiva el inicio es subagudo, el paciente se queja dramáticamente de su mala memoria y mejora con pistas; aquí hay anosognosia parcial y falla el almacenamiento real.",
      "Trastorno neurocognitivo mayor vascular": "El deterioro vascular suele presentar inicio abrupto tras un evento cerebrovascular y evolución escalonada con signos neurológicos focales.",
      "Delirium": "El delirium es un cuadro agudo de horas o días con fluctuación del nivel de conciencia y atención, no un declive lento de 2 años."
    },
    questions: [
      { id: "n1_a1", cat: "anamnesis", q: "¿Cómo comenzaron los olvidos y cuál ha sido su evolución en el tiempo?", a: "«Empezó hace unos 2 años de forma muy lenta; al principio olvidaba recados, pero cada mes va empeorando de manera continua».", key: "Inicio insidioso y progresión gradual (2 años)", isKey: true, cost: 5 },
      { id: "n1_a2", cat: "anamnesis", q: "¿Presentó algún derrame cerebral, traumatismo craneal o caída reciente?", a: "«Nunca ha tenido infartos cerebrales ni golpes en la cabeza».", key: "Sin evento vascular ni traumático agudo", isKey: false, cost: 5 },
      { id: "n1_a3", cat: "anamnesis", q: "¿Qué asignatura enseñaba cuando ejercía la docencia hace quince años?", a: "«Enseñaba historia y geografía en secundaria».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n1_s1", cat: "sintomas", q: "Evaluar memoria episódica reciente frente a recuerdos remotos.", a: "Recuerda con detalle su boda hace 50 años, pero es incapaz de evocar 3 palabras tras 5 minutos incluso con claves semánticas (MMSE 19/30).", key: "Amnesia anterógrada que no mejora con claves", isKey: true, cost: 5 },
      { id: "n1_s2", cat: "sintomas", q: "Indagar orientación espacial y lenguaje espontáneo.", a: "Desorientada en fecha exacta y en calles antes familiares; presenta anomia leve al nombrar objetos poco frecuentes.", key: "Desorientación espacial + anomia progresiva", isKey: true, cost: 5 },
      { id: "n1_s3", cat: "sintomas", q: "¿Ve personas o animales inexistentes en la sala o tiene rigidez muscular?", a: "«No, jamás ha tenido alucinaciones visuales ni temblor o rigidez al caminar».", key: "Descarta Cuerpos de Lewy y Parkinson", isKey: false, cost: 5 },

      { id: "n1_m1", cat: "mental", q: "¿Cómo ha afectado este cuadro su autonomía en actividades cotidianas?", a: "«Ya no puede manejar su pensión, confunde los billetes, olvida apagar la cocina y necesita supervisión diaria».", key: "Pérdida de independencia funcional (TNC Mayor)", isKey: true, cost: 5 },
      { id: "n1_m2", cat: "mental", q: "Observar actitud de la paciente ante sus errores cognitivos.", a: "Sonríe amablemente, minimiza los olvidos ('son cosas de la edad') y se esfuerza por responder.", key: "Anosognosia parcial (descarta pseudodemencia)", isKey: false, cost: 5 },
      { id: "n1_m3", cat: "mental", q: "¿Cuál es su color de flores favorito para el jardín?", a: "«Le gustan mucho las hortensias azules».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n1_d1", cat: "medico", q: "Revisar resonancia magnética cerebral y analítica metabólica.", a: "RMN muestra atrofia hipocampal y temporoparietal bilateral; vitamina B12, TSH y electrolitos normales.", key: "Atrofia hipocampal + descarte metabólico limpio", isKey: true, cost: 5 },
      { id: "n1_d2", cat: "medico", q: "Evaluar estado de ánimo y descartar episodio depresivo mayor.", a: "No presenta tristeza profunda, culpa ni pérdida de interés; disfruta ver fotos familiares.", key: "Descarta Depresión Mayor", isKey: false, cost: 5 },
      { id: "n1_d3", cat: "medico", q: "Verificar nivel de alerta y vigilia durante el día.", a: "Nivel de conciencia estable y alerta normal durante toda la jornada.", key: "Descarta Delirium", isKey: false, cost: 5 }
    ]
  },
  {
    id: "N02",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Desorientación súbita y agitación nocturna en hospital",
    demographics: "Varón · 79 años · Hospitalizado en medicina interna (Interconsulta)",
    chiefComplaint: "Interconsulta urgente porque desde anoche «no reconoce la habitación, intenta arrancarse la vía intravenosa y habla incoherentemente».",
    observation: "Mirada perpleja, pierde el hilo de la conversación a los pocos segundos y se distrae con cualquier estímulo del pasillo.",
    answer: "Delirium",
    category: "Trastornos neurocognitivos",
    explanation: "Alteración aguda (horas/días) y fluctuante de la atención y la conciencia (empeoramiento vespertino o 'sundowning'), acompañada de desorientación y alteración del ciclo sueño-vigilia, desencadenada por una afección médica aguda (infección urinaria) (DSM-5-TR).",
    differentials: {
      "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer": "El paciente era completamente lúcido y autónomo hasta hace 48 horas; un declive de horas con fluctuación de conciencia es Delirium.",
      "Trastorno neurocognitivo mayor con cuerpos de Lewy": "Aunque hay fluctuación, en Cuerpos de Lewy el curso es crónico de meses o años, no desencadenado agudamente por una infección.",
      "Esquizofrenia": "No existe historia psicótica previa; la desorganización responde a una encefalopatía metabólico-infecciosa reversible."
    },
    questions: [
      { id: "n2_a1", cat: "anamnesis", q: "¿Cómo era su estado mental antes de ingresar al hospital hace 2 días?", a: "«Hace 48 horas leía el periódico, manejaba sus cuentas y conversaba con total lucidez; este cambio empezó anoche de golpe».", key: "Inicio agudo (horas) desde línea base lúcida", isKey: true, cost: 5 },
      { id: "n2_a2", cat: "anamnesis", q: "¿Varía su estado de lucidez a lo largo de las 24 horas del día?", a: "«Por la mañana parece algo más conectado y somnoliento, pero al caer la tarde se agita y se desorienta por completo».", key: "Curso fluctuante con empeoramiento nocturno", isKey: true, cost: 5 },
      { id: "n2_a3", cat: "anamnesis", q: "¿En qué distrito residió durante su juventud?", a: "«Vivió en el centro histórico de la ciudad».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n2_s1", cat: "sintomas", q: "Evaluar capacidad para focalizar, mantener y dirigir la atención.", a: "Incapaz de recitar los meses del año hacia atrás; pierde el foco tras dos palabras y se queda mirando el techo perplejo.", key: "Déficit nuclear de atención y conciencia", isKey: true, cost: 5 },
      { id: "n2_s2", cat: "sintomas", q: "¿Presenta alteraciones en el ciclo sueño-vigilia o ilusiones visuales?", a: "«Duerme a ratos de día y pasa la noche despierto confundiendo los cables del suero con serpientes».", key: "Inversión sueño-vigilia + ilusiones perceptivas", isKey: false, cost: 5 },
      { id: "n2_s3", cat: "sintomas", q: "¿Qué marca de reloj de pulsera solía usar en casa?", a: "«Tenía un reloj clásico de correa de cuero».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n2_m1", cat: "mental", q: "Evaluar orientación en tiempo, espacio y persona.", a: "Cree estar en una estación de tren en el año 1985, aunque reconoce su propio nombre.", key: "Desorientación temporoespacial aguda", isKey: true, cost: 5 },
      { id: "n2_m2", cat: "mental", q: "Observar velocidad psicomotora durante la evaluación.", a: "Alterna fases de somnolencia hipoactiva con episodios de inquietud y agitación.", key: "Fluctuación psicomotora (mixta)", isKey: false, cost: 5 },
      { id: "n2_m3", cat: "mental", q: "Verificar antecedentes psiquiátricos previos a lo largo de su vida.", a: "Sin historia de trastornos psicóticos, bipolares ni demencia previa.", key: "Sin psicopatología previa", isKey: false, cost: 5 },

      { id: "n2_d1", cat: "medico", q: "Revisar analítica de laboratorio, urocultivo y medicación reciente.", a: "Urocultivo positivo a E. coli con leucocitosis y deshidratación leve; recibió además un anticolinérgico anoche.", key: "Etiología médica/farmacológica aguda confirmada", isKey: true, cost: 5 },
      { id: "n2_d2", cat: "medico", q: "Revisar tomografía cerebral de urgencias.", a: "TC cerebral sin hemorragias ni infartos agudos.", key: "Descarta ACV agudo", isKey: false, cost: 5 },
      { id: "n2_d3", cat: "medico", q: "Contrastar criterio temporal frente a demencia degenerativa.", a: "El inicio en horas y la alteración del nivel de alerta descartan un proceso degenerativo crónico.", key: "Descarta Alzheimer", isKey: false, cost: 5 }
    ]
  },
  {
    id: "N03",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Deterioro cognitivo escalonado tras evento cerebrovascular",
    demographics: "Varón · 68 años · Exconductor (Acude con su esposa)",
    chiefComplaint: "«Desde que sufrió un derrame cerebral hace 5 meses quedó lento para pensar, no logra planificar sus tareas y llora o se irrita con facilidad».",
    observation: "Discreta hemiparesia derecha al caminar, pensamiento enlentecido (bradipsiquia) y labilidad emocional al frustrarse.",
    answer: "Trastorno neurocognitivo mayor vascular",
    category: "Trastornos neurocognitivos",
    explanation: "Relación temporal clara entre eventos cerebrovasculares (infartos lacunares documentados) y el inicio del deterioro cognitivo, con evolución escalonada, predominio de déficit ejecutivo y velocidad de procesamiento, más signos neurológicos focales (DSM-5-TR).",
    differentials: {
      "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer": "En Alzheimer el inicio es lento e insidioso sin signos motores focales ni relación temporal directa con un ACV.",
      "Trastorno depresivo mayor": "Aunque presenta labilidad emocional post-ACV, existe daño parenquimatoso vascular confirmado y deterioro ejecutivo severo.",
      "Delirium": "Han pasado 5 meses con nivel de conciencia estable y alerta preservada."
    },
    questions: [
      { id: "n3_a1", cat: "anamnesis", q: "¿Cómo se relacionó en el tiempo el inicio de las fallas cognitivas con su salud vascular?", a: "«Estaba perfecto hasta su infarto cerebral hace 5 meses; desde entonces ha tenido dos empeoramientos bruscos seguidos de periodos estables».", key: "Inicio tras ACV + evolución escalonada", isKey: true, cost: 5 },
      { id: "n3_a2", cat: "anamnesis", q: "¿Qué antecedentes médicos cardiovasculares presenta el paciente?", a: "«Hipertensión arterial de 15 años mal controlada, diabetes tipo 2 y dislipidemia».", key: "Factores de riesgo cerebrovascular marcados", isKey: false, cost: 5 },
      { id: "n3_a3", cat: "anamnesis", q: "¿Qué rutas de autobús cubría cuando trabajaba hace diez años?", a: "«Cubría la ruta norte hacia la zona industrial».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n3_s1", cat: "sintomas", q: "¿Qué funciones cognitivas se encuentran más afectadas en las pruebas?", a: "«Presenta marcado enlentecimiento del procesamiento y falla en funciones ejecutivas (planificación y flexibilidad mental), mientras el reconocimiento con pistas está mejor preservado».", key: "Déficit ejecutivo y velocidad de procesamiento", isKey: true, cost: 5 },
      { id: "n3_s2", cat: "sintomas", q: "¿Presenta signos neurológicos motores o sensitivos asociados?", a: "«Debilidad leve en el brazo y pierna derecha, además de marcha a pasos cortos».", key: "Signos neurológicos focales congruentes", isKey: true, cost: 5 },
      { id: "n3_s3", cat: "sintomas", q: "¿Presenta alucinaciones visuales detalladas o fluctuación marcada del nivel de alerta?", a: "«No, nunca ve figuras inexistentes y su nivel de vigilia es constante».", key: "Descarta Cuerpos de Lewy y Delirium", isKey: false, cost: 5 },

      { id: "n3_m1", cat: "mental", q: "¿Cómo afecta este cuadro su autonomía en la vida diaria?", a: "«Requiere ayuda para administrar su medicación, manejar dinero y organizar actividades complejas».", key: "Compromiso funcional instrumental (TNC Mayor)", isKey: true, cost: 5 },
      { id: "n3_m2", cat: "mental", q: "Observar regulación afectiva durante la entrevista.", a: "Presenta incontinencia/labilidad emocional breve (llanto súbito al hablar de su incapacidad que cede rápido).", key: "Labilidad emocional vascular", isKey: false, cost: 5 },
      { id: "n3_m3", cat: "mental", q: "¿Qué programa de televisión prefiere ver por las tardes?", a: "«Ve noticieros deportivos».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n3_d1", cat: "medico", q: "Revisar neuroimagen (RMN cerebral) y evaluación neurológica.", a: "RMN evidencia múltiples infartos lacunares en ganglios basales y sustancia blanca periventricular (enfermedad de pequeño vaso).", key: "Neuroimagen confirma lesiones vasculares", isKey: true, cost: 5 },
      { id: "n3_d2", cat: "medico", q: "Contrastar perfil cognitivo frente a Enfermedad de Alzheimer.", a: "La evolución escalonada, hemiparesia e infartos lacunares apuntan a etiología vascular y no amnésica pura.", key: "Diferencia de Alzheimer", isKey: false, cost: 5 },
      { id: "n3_d3", cat: "medico", q: "Descartar episodio depresivo mayor como causa única.", a: "No cumple criterios de depresión mayor; conserva interés afectivo por su familia.", key: "Descarta Depresión Mayor", isKey: false, cost: 5 }
    ]
  },

  // --- 3 INTERMEDIOS ---
  {
    id: "N04",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Fluctuación atencional, visiones nítidas y rigidez",
    demographics: "Varón · 71 años · Ingeniero retirado (Acude con su hijo)",
    chiefComplaint: "«Hay horas en que conversa lúcido y a la hora siguiente se queda mirando fijo desconectado; además dice ver niños silenciosos sentados en el sofá».",
    observation: "Expresión facial poco expresiva (hipomimia), leve rigidez en brazo izquierdo y postura ligeramente inclinada.",
    answer: "Trastorno neurocognitivo mayor con cuerpos de Lewy",
    category: "Trastornos neurocognitivos",
    explanation: "Deterioro cognitivo progresivo con características nucleares: fluctuación pronunciada de la atención/alerta, alucinaciones visuales recurrentes bien formadas, trastorno de conducta del sueño REM y parkinsonismo espontáneo iniciado después o junto al declive cognitivo (DSM-5-TR).",
    differentials: {
      "Trastorno neurocognitivo mayor debido a enfermedad de Parkinson": "Se descarta por la 'regla de 1 año': aquí el deterioro cognitivo precedió por 8 meses a la rigidez motora (en Parkinson los síntomas motores preceden por años).",
      "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer": "En Alzheimer temprano no aparecen alucinaciones visuales nítidas, fluctuaciones diarias tan marcadas ni parkinsonismo.",
      "Delirium": "El cuadro lleva 14 meses de evolución crónica con analítica metabólica e infecciosa normal."
    },
    questions: [
      { id: "n4_a1", cat: "anamnesis", q: "¿Qué apareció primero: las fallas cognitivas o la rigidez física al caminar?", a: "«Primero empezaron los fallos de atención y las visiones hace 14 meses; recién hace 6 meses notamos que arrastraba un poco el pie y tenía rigidez».", key: "Declive cognitivo precedió al parkinsonismo", isKey: true, cost: 5 },
      { id: "n4_a2", cat: "anamnesis", q: "¿Cómo son sus noches mientras duerme?", a: "«Desde hace dos años grita y lanza golpes dormido como si estuviera peleando dentro de sus sueños (trastorno de conducta del sueño REM)».", key: "Trastorno de conducta del sueño REM", isKey: true, cost: 5 },
      { id: "n4_a3", cat: "anamnesis", q: "¿En qué especialidad de la ingeniería trabajó antes de jubilarse?", a: "«Trabajó en ingeniería industrial».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n4_s1", cat: "sintomas", q: "Describa las experiencias visuales que reporta el paciente en casa.", a: "«Ve con total nitidez a niños pequeños o gatos silenciosos en la sala; los describe con detalle y no siempre le generan miedo».", key: "Alucinaciones visuales recurrentes y bien formadas", isKey: true, cost: 5 },
      { id: "n4_s2", cat: "sintomas", q: "¿Cómo varía su rendimiento cognitivo a lo largo de un mismo día?", a: "«Tiene fluctuaciones impredecibles: pasa de estar conectado a episodios de sopor y desconexión atencional durante horas».", key: "Fluctuación marcada de atención y alerta", isKey: true, cost: 5 },
      { id: "n4_s3", cat: "sintomas", q: "¿Qué perfil muestran las pruebas neuropsicológicas?", a: "Déficit severo visoespacial (no logra copiar pentágonos) y ejecutivo, con memoria de reconocimiento relativamente conservada.", key: "Déficit visoespacial y ejecutivo marcado", isKey: false, cost: 5 },

      { id: "n4_m1", cat: "mental", q: "Evaluar signos motores extrapiramidales en consulta.", a: "Bradicinesia leve, hipomimia facial y rigidez en rueda dentada en miembro superior izquierdo.", key: "Parkinsonismo espontáneo confirmado", isKey: true, cost: 5 },
      { id: "n4_m2", cat: "mental", q: "¿Ha presentado caídas inexplicables o sensibilidad grave a sedantes?", a: "«Tuvo dos caídas sin motivo aparente y empeoró drásticamente cuando en urgencias le dieron haloperidol».", key: "Hipersensibilidad severa a neurolépticos", isKey: false, cost: 5 },
      { id: "n4_m3", cat: "mental", q: "¿De qué color es el sillón donde dice ver las figuras?", a: "«Es un sillón de tela beige».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n4_d1", cat: "medico", q: "Revisar analítica infecciosa/metabólica y neuroimagen.", a: "Analítica infecciosa y metabólica completamente normal (descarta Delirium); RMN sin infartos agudos.", key: "Descarte de Delirium y ACV limpio", isKey: true, cost: 5 },
      { id: "n4_d2", cat: "medico", q: "Aplicar cronología diferencial frente a Demencia por Parkinson.", a: "Al aparecer los síntomas cognitivos antes que los motores, cumple criterios de Cuerpos de Lewy.", key: "Diferencia cronológica de Enfermedad de Parkinson", isKey: false, cost: 5 },
      { id: "n4_d3", cat: "medico", q: "Descartar trastorno psicótico primario.", a: "Sin delirios sistematizados ni voces comentadoras; predomina el síndrome neurocognitivo.", key: "Descarta Esquizofrenia", isKey: false, cost: 5 }
    ]
  },
  {
    id: "N05",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Desinhibición social y apatía con memoria intacta",
    demographics: "Varón · 56 años · Gerente comercial (Traído por su esposa)",
    chiefComplaint: "«Era un hombre reservado y respetuoso, pero en el último año hace comentarios obscenos a desconocidas, roba dulces en tiendas y no muestra ningún afecto por sus hijos».",
    observation: "Indiferente ante la angustia de su esposa, interrumpe con chistes fuera de lugar y come galletas de su bolsillo sin parar.",
    answer: "Trastorno neurocognitivo mayor frontotemporal",
    category: "Trastornos neurocognitivos",
    explanation: "Variante conductual de degeneración lobular frontotemporal: inicio insidioso antes de los 65 años con desinhibición conductual temprana, apatía, pérdida de empatía, conductas perseverativas e hiperfagia, con relativa preservación inicial de la memoria episódica y habilidades visoespaciales (DSM-5-TR).",
    differentials: {
      "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer": "En Alzheimer se afecta tempranamente la memoria episódica y orientación espacial; aquí recuerda perfectamente fechas y rutas, predominando la disfunción frontal.",
      "Trastorno bipolar I": "No tiene disminución de necesidad de sueño, euforia expansiva ni curso episódico; es un deterioro degenerativo progresivo de 18 meses.",
      "Trastorno de la personalidad antisocial": "El trastorno antisocial requiere inicio antes de los 15 años; este paciente tuvo una personalidad prosocial íntegra hasta los 54 años."
    },
    questions: [
      { id: "n5_a1", cat: "anamnesis", q: "¿Cómo era su personalidad antes de los 54 años y cómo evolucionó el cambio?", a: "«Durante 30 años fue un esposo ejemplar, ético y empático. Hace 18 meses empezó a perder el filtro social de forma progresiva».", key: "Ruptura radical de personalidad tras los 50 años", isKey: true, cost: 5 },
      { id: "n5_a2", cat: "anamnesis", q: "¿Existen antecedentes familiares de demencia temprana o enfermedades motoras?", a: "«Su padre falleció a los 60 años tras un cuadro similar de cambios de conducta».", key: "Carga genética familiar compatible", isKey: false, cost: 5 },
      { id: "n5_a3", cat: "anamnesis", q: "¿En qué rubro comercial operaba la empresa donde gerenciaba?", a: "«Trabajaba en distribución de productos textiles».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n5_s1", cat: "sintomas", q: "¿Cómo se encuentran su memoria reciente y orientación espacial?", a: "«Recuerda perfectamente todas sus citas, nombres y maneja por toda la ciudad sin perderse jamás».", key: "Memoria y orientación espacial preservadas", isKey: true, cost: 5 },
      { id: "n5_s2", cat: "sintomas", q: "¿Qué conductas impulsivas, alimentarias o repetitivas presenta en casa?", a: "«Come dulces compulsivamente (subió 12 kilos), acumula boletos viejos y pasa horas sentado sin iniciar actividades».", key: "Hiperfagia + conductas estereotipadas + apatía", isKey: true, cost: 5 },
      { id: "n5_s3", cat: "sintomas", q: "Evaluar rendimiento en pruebas ejecutivas frente a memoria visual.", a: "Falla severamente en planificación, inhibición (test de Stroop) y fluidez verbal, pero copia figuras complejas sin error.", key: "Disfunción ejecutiva pura con área visoespacial intacta", isKey: false, cost: 5 },

      { id: "n5_m1", cat: "mental", q: "Observar empatía e introspección (insight) frente al sufrimiento familiar.", a: "Frialdad afectiva total cuando su esposa llora; niega tener ningún problema (anosognosia completa).", key: "Pérdida temprana de empatía + anosognosia", isKey: true, cost: 5 },
      { id: "n5_m2", cat: "mental", q: "Evaluar patrón de sueño y energía para descartar episodio maníaco.", a: "Duerme 8 horas diarias con normalidad; no presenta taquipsiquia ni euforia expansiva.", key: "Descarta Manía (Bipolar I)", isKey: false, cost: 5 },
      { id: "n5_m3", cat: "mental", q: "¿Qué sabor de galletas suele llevar en el bolsillo?", a: "«Lleva galletas rellenas de chocolate».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n5_d1", cat: "medico", q: "Revisar resonancia magnética cerebral estructural.", a: "RMN muestra atrofia focal marcada en cortezas prefrontal orbitofrontal/ventromedial y polos temporales anteriores.", key: "Atrofia frontal y temporal anterior confirmada", isKey: true, cost: 5 },
      { id: "n5_d2", cat: "medico", q: "Descartar tumor frontal (meningioma), neurosífilis o tóxicos.", a: "Sin masas ocupantes, serología negativa y panel toxicológico limpio.", key: "Descarte tumoral y tóxico limpio", isKey: false, cost: 5 },
      { id: "n5_d3", cat: "medico", q: "Contrastar frente a Trastorno de Personalidad Antisocial.", a: "La ausencia de historia juvenil (<15 años) y la atrofia cerebral descartan trastorno de personalidad.", key: "Descarta Personalidad Antisocial", isKey: false, cost: 5 }
    ]
  },
  {
    id: "N06",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Fatiga mental y lentitud atencional tras accidente vial",
    demographics: "Mujer · 29 años · Arquitecta (Evaluada 4 meses post-accidente)",
    chiefComplaint: "«Tras el choque en auto hace 4 meses me cuesta sostener la concentración en planos complejos y me fatigo mentalmente rápido, aunque sigo viviendo sola y trabajando con agendas».",
    observation: "Lúcida, bien orientada, utiliza una libreta organizada con alarmas en su móvil para compensar sus olvidos leves.",
    answer: "Trastorno neurocognitivo leve debido a traumatismo cerebral",
    category: "Trastornos neurocognitivos",
    explanation: "Antecedente de traumatismo craneoencefálico moderado con declive cognitivo modesto en atención compleja y velocidad de procesamiento que NO interfiere con la capacidad de independencia en las actividades cotidianas (mantiene autonomía usando estrategias compensatorias), diferenciándolo del TNC Mayor (DSM-5-TR).",
    differentials: {
      "Trastorno neurocognitivo mayor debido a traumatismo cerebral": "Se descarta porque conserva plena independencia funcional en su hogar y trabajo (no requiere asistencia de terceros).",
      "Trastorno de estrés postraumático": "No presenta flashbacks, pesadillas recurrentes ni evitación fóbica; conduce nuevamente sin pánico.",
      "Trastorno por déficit de atención/hiperactividad": "El TDAH exige inicio antes de los 12 años; aquí hubo rendimiento brillante hasta el trauma craneal a los 29 años."
    },
    questions: [
      { id: "n6_a1", cat: "anamnesis", q: "Indagar gravedad inmediata del traumatismo craneoencefálico hace 4 meses.", a: "«Sufrió pérdida de conciencia de 35 minutos y amnesia postraumática de 16 horas tras impacto frontal».", key: "TCE documentado con pérdida de conciencia y amnesia", isKey: true, cost: 5 },
      { id: "n6_a2", cat: "anamnesis", q: "¿Cómo era su rendimiento cognitivo y académico antes del accidente?", a: "«Se graduó con honores y dirigía proyectos arquitectónicos complejos sin dificultades atencionales».", key: "Línea base premórbida alta (descarta TDAH)", isKey: false, cost: 5 },
      { id: "n6_a3", cat: "anamnesis", q: "¿Qué modelo de automóvil conducía el día del accidente?", a: "«Conducía un vehículo compacto azul».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n6_s1", cat: "sintomas", q: "¿Qué alteraciones objetivan las pruebas neuropsicológicas actuales?", a: "«Rendimiento entre 1 y 1.5 desviaciones estándar por debajo de lo esperado en atención dividida, memoria de trabajo y velocidad de procesamiento».", key: "Declive cognitivo modesto (1-1.5 DE) tras TCE", isKey: true, cost: 5 },
      { id: "n6_s2", cat: "sintomas", q: "¿Experimenta reviviscencias traumáticas, pesadillas o fobia a subir a vehículos?", a: "«No, volvió a conducir al mes sin miedo ni pesadillas; su queja es puramente de fatiga cognitiva y lentitud».", key: "Descarta TEPT", isKey: false, cost: 5 },
      { id: "n6_s3", cat: "sintomas", q: "¿Presenta cefalea tensional leve al final de la jornada laboral?", a: "«Sí, nota cansancio mental vespertino tras leer documentos largos».", key: "Fatigabilidad cognitiva postraumática", isKey: false, cost: 5 },

      { id: "n6_m1", cat: "mental", q: "Evaluar nivel de independencia en actividades de la vida diaria y trabajo.", a: "Vive sola, administra sus finanzas, cocina y sigue trabajando en su estudio utilizando listas de verificación y alarmas.", key: "Independencia funcional conservada (TNC Leve)", isKey: true, cost: 5 },
      { id: "n6_m2", cat: "mental", q: "Observar conciencia de déficit y esfuerzo en las tareas.", a: "Plena conciencia de sus dificultades y alto esfuerzo compensatorio durante toda la evaluación.", key: "Insight y esfuerzo preservados (sin simulación)", isKey: true, cost: 5 },
      { id: "n6_m3", cat: "mental", q: "¿Qué aplicación de notas utiliza en su teléfono móvil?", a: "«Usa el calendario predeterminado del teléfono».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n6_d1", cat: "medico", q: "Revisar neuroimagen y descartar complicaciones tardías (hematoma subdural).", a: "RMN cerebral sin hematomas subdurales ni hidrocefalia; compatibles con lesión axonal difusa leve.", key: "Descarte de complicación quirúrgica limpio", isKey: true, cost: 5 },
      { id: "n6_d2", cat: "medico", q: "Diferenciar umbral entre Trastorno Neurocognitivo Leve y Mayor.", a: "Al mantener su autonomía cotidiana sin necesitar ayuda externa, corresponde a nivel Leve.", key: "Criterio diferencial Leve vs. Mayor", isKey: false, cost: 5 },
      { id: "n6_d3", cat: "medico", q: "Descartar consumo de analgésicos sedantes o depresión mayor.", a: "No toma opioides ni sedantes y conserva ánimo eutímico.", key: "Descarte farmacológico y afectivo limpio", isKey: false, cost: 5 }
    ]
  },

  // --- 3 AVANZADOS ---
  {
    id: "N07",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Disfunción ejecutiva tras 7 años de enfermedad motora",
    demographics: "Varón · 69 años · Relojero jubilado (Acude con su hija)",
    chiefComplaint: "«Hace 7 años le diagnosticaron Parkinson por su temblor en la mano, pero desde hace un año ya no puede organizar su medicación ni resolver problemas simples».",
    observation: "Temblor de reposo en mano derecha, postura encorvada, hipofonía y marcada lentitud para iniciar respuestas.",
    answer: "Trastorno neurocognitivo mayor debido a enfermedad de Parkinson",
    category: "Trastornos neurocognitivos",
    explanation: "Deterioro neurocognitivo mayor de inicio insidioso y progresión gradual que se desarrolla en el contexto de una Enfermedad de Parkinson establecida previamente durante años, con perfil fronto-subcortical (disfunción ejecutiva, bradifrenia y déficit de evocación que mejora con claves) (DSM-5-TR).",
    differentials: {
      "Trastorno neurocognitivo mayor con cuerpos de Lewy": "Se descarta por la cronología: los síntomas motores de Parkinson precedieron por 6 años al deterioro cognitivo (regla >1 año).",
      "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer": "Aquí la memoria mejora significativamente cuando se le dan pistas semánticas (fallo de evocación subcortical, no de almacenamiento hipocampal).",
      "Trastorno depresivo mayor": "Presenta hipomimia motora propia del Parkinson, pero conserva interés afectivo y la disfunción ejecutiva es orgánica."
    },
    questions: [
      { id: "n7_a1", cat: "anamnesis", q: "Establecer cronología exacta entre el inicio motor y el inicio cognitivo.", a: "«Fue diagnosticado de Parkinson idiopático hace 7 años con excelente respuesta inicial a levodopa; los problemas cognitivos aparecieron recién hace 12 meses».", key: "Parkinson motor precedió por 6 años al declive cognitivo", isKey: true, cost: 5 },
      { id: "n7_a2", cat: "anamnesis", q: "¿Cómo ha cambiado su autonomía en el último año respecto a años previos?", a: "«Hasta hace año y medio manejaba su taller de relojería; hoy se bloquea al planificar tareas y confunde los horarios de sus pastillas».", key: "Deterioro funcional progresivo reciente", isKey: false, cost: 5 },
      { id: "n7_a3", cat: "anamnesis", q: "¿Qué tipo de relojes mecánicos reparaba con mayor frecuencia?", a: "«Reparaba relojes de pared antiguos».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "n7_s1", cat: "sintomas", q: "Evaluar perfil de memoria (evocación libre vs. reconocimiento con claves).", a: "Falla en el recuerdo libre de palabras, pero reconoce casi todas cuando se le ofrecen claves semánticas (perfil fronto-subcortical).", key: "Fallo de evocación que mejora con claves semánticas", isKey: true, cost: 5 },
      { id: "n7_s2", cat: "sintomas", q: "Evaluar funciones ejecutivas y velocidad de procesamiento.", a: "Severa rigidez cognitiva, dificultad para alternar secuencias (Trail Making B) y marcada bradifrenia.", key: "Disfunción ejecutiva fronto-subcortical severa", isKey: true, cost: 5 },
      { id: "n7_s3", cat: "sintomas", q: "¿Presentó alucinaciones visuales espontáneas al inicio de su enfermedad hace 7 años?", a: "«No, nunca tuvo alucinaciones espontáneas; solo tuvo breves ilusiones visuales cuando le subieron la dosis dopaminérgica».", key: "Sin alucinaciones nucleares precoces", isKey: false, cost: 5 },

      { id: "n7_m1", cat: "mental", q: "Diferenciar hipomimia e hipofonía parkinsoniana de apatía depresiva.", a: "Aunque su rostro es inexpresivo y habla bajo por rigidez muscular, disfruta conversar sobre sus nietos y no expresa tristeza ni culpa.", key: "Hipomimia motora sin depresión mayor", isKey: true, cost: 5 },
      { id: "n7_m2", cat: "mental", q: "Observar nivel de alerta y atención durante la consulta.", a: "Alerta estable sin las fluctuaciones bruscas diarias propias de Cuerpos de Lewy.", key: "Alerta estable sin fluctuaciones marcadas", isKey: false, cost: 5 },
      { id: "n7_m3", cat: "mental", q: "¿Con qué mano escribía antes de desarrollar el temblor?", a: "«Es diestro natural».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n7_d1", cat: "medico", q: "Aplicar regla temporal de 1 año frente a Demencia con Cuerpos de Lewy.", a: "El intervalo de 6 años entre el diagnóstico motor de Parkinson y el inicio de la demencia confirma TNC por Enfermedad de Parkinson.", key: "Cumple regla temporal >1 año post-Parkinson", isKey: true, cost: 5 },
      { id: "n7_d2", cat: "medico", q: "Revisar ajuste farmacológico y descartar toxicidad anticolinérgica.", a: "Esquema antiparkinsoniano estable; analítica metabólica normal.", key: "Descarte tóxico/metabólico limpio", isKey: false, cost: 5 },
      { id: "n7_d3", cat: "medico", q: "Revisar neuroimagen para descartar infartos vasculares.", a: "RMN sin infartos lacunares ni hidrocefalia normotensiva.", key: "Descarta etiología vascular", isKey: false, cost: 5 }
    ]
  },
  {
    id: "N08",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Amnesia anterógrada severa con relatos inventados",
    demographics: "Varón · 53 años · Antecedente de consumo crónico de alcohol",
    chiefComplaint: "«No recuerda nada de lo que pasó hace dos minutos, pero cuando le preguntan qué hizo ayer inventa con total naturalidad que estuvo trabajando en una obra».",
    observation: "Marcha atáxica residual, discurso fluido y amable, responde con seguridad absoluta a preguntas sobre eventos recientes que nunca ocurrieron.",
    answer: "Trastorno amnésico persistente inducido por sustancias (Wernicke-Korsakoff)",
    category: "Trastornos neurocognitivos",
    explanation: "Amnesia anterógrada y retrógrada desproporcionada respecto a otras funciones cognitivas (lenguaje e inteligencia preservados), acompañada de confabulaciones espontáneas no intencionales, secundaria a deficiencia grave de tiamina (vitamina B1) por alcoholismo crónico tras una encefalopatía de Wernicke (DSM-5-TR).",
    differentials: {
      "Simulación (Malingering - Código Z76.5)": "La confabulación es un fenómeno neuropsicológico involuntario por daño diencefálico (cuerpos mamilares/tálamo); el paciente cree sinceramente sus relatos y no obtiene ningún beneficio externo.",
      "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer": "Aquí la afectación es selectivamente amnésica tras un cuadro agudo carencial (Wernicke), conservando cálculo, praxis y lenguaje.",
      "Delirium": "El cuadro agudo ocurrió hace 3 meses; hoy está despierto, atento y en abstinencia supervisada."
    },
    questions: [
      { id: "n8_a1", cat: "anamnesis", q: "Indagar antecedentes de consumo de alcohol y episodio agudo hace 3 meses.", a: "«Consumo severo de alcohol por 20 años con mala alimentación. Hace 3 meses ingresó a urgencias con confusión, parálisis ocular (oftalmoplejía) y ataxia, tratado tardíamente con tiamina».", key: "Alcoholismo crónico + encefalopatía de Wernicke previa", isKey: true, cost: 5 },
      { id: "n8_a2", cat: "anamnesis", q: "Confirmar abstinencia actual y evolución en los últimos 3 meses.", a: "«Lleva 3 meses en abstinencia absoluta en residencia supervisada, pero el déficit de memoria persiste sin cambios».", key: "Persistencia en abstinencia (trastorno persistente)", isKey: false, cost: 5 },
      { id: "n8_a3", cat: "anamnesis", q: "¿En qué oficio trabajaba hace diez años antes de perder su empleo?", a: "«Trabajaba como operario de construcción».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "n8_s1", cat: "sintomas", q: "Evaluar memoria inmediata (dígitos) frente a memoria diferida a 3 minutos.", a: "Repite 7 dígitos al instante sin problema, pero a los 3 minutos no recuerda haber visto al evaluador ni una sola palabra.", key: "Amnesia anterógrada profunda con memoria inmediata intacta", isKey: true, cost: 5 },
      { id: "n8_s2", cat: "sintomas", q: "Observar cómo responde cuando se le pregunta qué desayunó o qué hizo ayer.", a: "«Relata con total convicción y detalles vividos que ayer fue al puerto a descargar barcos, pese a llevar meses internado».", key: "Confabulación espontánea no intencional", isKey: true, cost: 5 },
      { id: "n8_s3", cat: "sintomas", q: "Evaluar lenguaje, cálculo aritmético y habilidades visoconstructivas.", a: "Vocabulario fluido, cálculo mental rápido y copia de cubos conservados.", key: "Resto de dominios cognitivos preservados", isKey: false, cost: 5 },

      { id: "n8_m1", cat: "mental", q: "Evaluar intencionalidad o ganancia secundaria detrás de sus relatos falsos.", a: "No busca evadir responsabilidades ni obtener dinero; al confrontarlo suavemente cambia de relato sin malicia ni defensividad.", key: "Ausencia de ganancia secundaria (descarta Simulación)", isKey: true, cost: 5 },
      { id: "n8_m2", cat: "mental", q: "Evaluar conciencia de su déficit de memoria.", a: "Anosognosia marcada; asegura que su memoria funciona perfectamente.", key: "Anosognosia diencefálica", isKey: false, cost: 5 },
      { id: "n8_m3", cat: "mental", q: "¿Qué marca de zapatos ortopédicos utiliza actualmente?", a: "«Usa zapatos negros con cierre de velcro».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n8_d1", cat: "medico", q: "Revisar resonancia magnética cerebral y signos neurológicos residuales.", a: "RMN muestra atrofia de cuerpos mamilares y núcleos dorsomediales del tálamo; persiste nistagmo horizontal leve y ataxia.", key: "Atrofia de cuerpos mamilares y tálamo confirmada", isKey: true, cost: 5 },
      { id: "n8_d2", cat: "medico", q: "Descartar intoxicación alcohólica activa o abstinencia aguda.", a: "Alcoholemia negativa y signos vitales estables desde hace 12 semanas.", key: "Descarta Delirium por abstinencia", isKey: false, cost: 5 },
      { id: "n8_d3", cat: "medico", q: "Contrastar frente a Enfermedad de Alzheimer.", a: "El antecedente carencial agudo (Wernicke) y la preservación del lenguaje/cálculo distinguen Korsakoff de Alzheimer.", key: "Diferencia de Alzheimer", isKey: false, cost: 5 }
    ]
  },
  {
    id: "N09",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Queja dramática de pérdida de memoria tras duelo",
    demographics: "Mujer · 67 años · Contadora jubilada (Acude sola preocupada)",
    chiefComplaint: "«Doctor, estoy segura de que tengo Alzheimer; ya no me acuerdo de nada, mi cerebro se apagó y no sirvo para nada».",
    observation: "Postura abatida, llanto fácil, responde «no sé» rápidamente antes de intentar las pruebas cognitivas, pero acierta cuando se le insiste con calma.",
    answer: "Trastorno depresivo mayor",
    category: "Trastornos depresivos",
    explanation: "Presentación clásica de 'pseudodemencia depresiva': inicio subagudo tras estresores (jubilación y duelo), quejas subjetivas dramatizadas de memoria con alta conciencia del déficit, respuestas evitativas de 'no sé' que mejoran sustancialmente al insistir o dar pistas, acompañado de anhedonia, despertar precoz y neuroimagen normal (DSM-5-TR).",
    differentials: {
      "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer": "En Alzheimer el paciente minimiza sus fallos (anosognosia), se esfuerza por responder y no mejora con pistas; aquí dramatiza sus fallos y rinde normal al motivarla.",
      "Trastorno neurocognitivo leve debido a traumatismo cerebral": "No existe antecedente de trauma craneal ni deterioro estructural; el déficit atencional es secundario al episodio depresivo.",
      "Trastorno de ansiedad generalizada": "Predominan la anhedonia, el enlentecimiento psicomotor, el despertar precoz y sentimientos de culpa/inutilidad."
    },
    questions: [
      { id: "n9_a1", cat: "anamnesis", q: "¿Cuándo comenzaron estas fallas de memoria y qué ocurría en su vida entonces?", a: "«Empezaron hace 2 meses de forma bastante rápida, justo después de mi jubilación forzosa y el fallecimiento de mi hermana».", key: "Inicio subagudo (2 meses) tras jubilación y duelo", isKey: true, cost: 5 },
      { id: "n9_a2", cat: "anamnesis", q: "¿Tiene antecedentes previos de episodios de tristeza profunda en su juventud?", a: "«Tuvo un episodio depresivo a los 38 años que remitió con tratamiento; nunca tuvo deterioro cognitivo previo».", key: "Antecedente personal de depresión", isKey: false, cost: 5 },
      { id: "n9_a3", cat: "anamnesis", q: "¿Cuántos años trabajó en su último estudio contable?", a: "«Trabajó veintidós años en la misma firma».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "n9_s1", cat: "sintomas", q: "Analizar patrón de respuestas en memoria y orientación durante la evaluación.", a: "Responde 'no sé' al instante ante preguntas simples, pero al darle tiempo e insistir recuerda correctamente las 3 palabras diferidas y se orienta bien en espacio.", key: "Respuestas 'no sé' que normalizan al insistir", isKey: true, cost: 5 },
      { id: "n9_s2", cat: "sintomas", q: "¿Cómo se encuentra su estado de ánimo, sueño, energía y capacidad de disfrute?", a: "«Despierto a las 4 de la mañana con angustia, bajé 4 kilos, dejé de ver a mis nietos porque nada me alegra y me siento una carga inútil».", key: "Anhedonia + despertar precoz + culpa/inutilidad", isKey: true, cost: 5 },
      { id: "n9_s3", cat: "sintomas", q: "¿Ha olvidado cómo usar electrodomésticos o se ha perdido en su barrio?", a: "«Nunca se ha perdido en la calle ni ha tenido accidentes domésticos; acudió sola puntual en autobús».", key: "Autonomía espacial y procedimental intacta", isKey: false, cost: 5 },

      { id: "n9_m1", cat: "mental", q: "Contrastar nivel de conciencia y dramatización frente a demencia orgánica.", a: "Expresa angustia intensa y exagerada por sus fallos cognitivos, a diferencia de la minimización típica del Alzheimer.", key: "Queja subjetiva dramatizada (opuesto a anosognosia)", isKey: true, cost: 5 },
      { id: "n9_m2", cat: "mental", q: "Evaluar presencia de afasia, apraxia o agnosia corticales.", a: "Ausencia total de signos corticales (lenguaje, praxias y reconocimiento visual intactos).", key: "Sin signos corticales de demencia", isKey: false, cost: 5 },
      { id: "n9_m3", cat: "mental", q: "¿Qué medio de transporte tomó hoy para venir a la consulta?", a: "«Tomó el autobús directo y bajó en la esquina exacta».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "n9_d1", cat: "medico", q: "Revisar resonancia magnética cerebral y perfil tiroideo/metabólico.", a: "RMN cerebral sin atrofia hipocampal patológica (volumen normal para su edad); TSH y vitamina B12 normales.", key: "Neuroimagen normal sin atrofia hipocampal", isKey: true, cost: 5 },
      { id: "n9_d2", cat: "medico", q: "Evaluar riesgo suicida actual ante la desesperanza expresada.", a: "Ideación pasiva de muerte sin plan estructurado; acepta iniciar tratamiento y seguimiento estrecho.", key: "Riesgo suicida evaluado", isKey: false, cost: 5 },
      { id: "n9_d3", cat: "medico", q: "Diferenciar frente a Enfermedad de Alzheimer inicial.", a: "La combinación de inicio subagudo, síndrome depresivo completo, rendimiento recuperable con estímulo y RMN normal confirma Depresión Mayor.", key: "Confirma pseudodemencia depresiva", isKey: false, cost: 5 }
    ]
  }
];