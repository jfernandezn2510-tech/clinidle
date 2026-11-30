window.CASES_BY_AREA = window.CASES_BY_AREA || {};
window.CASES_BY_AREA.clinica = [
  {
    id: "C01",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Agotamiento y apatía persistente",
    demographics: "Mujer · 27 años · Diseñadora gráfica",
    chiefComplaint: "“Siento que tengo la batería al 1 % desde hace meses; me cuesta hasta ducharme o responder mensajes de mis amigos.”",
    observation: "Expresión facial apagada y con pocos gestos, postura encorvada, habla despacio en tono bajo y evita mantener la mirada.",
    answer: "Trastorno depresivo mayor",
    category: "Trastornos depresivos",
    explanation: "Cumple los criterios de Trastorno depresivo mayor (ánimo deprimido, pérdida de interés o placer, fatiga, exceso de sueño, sentimientos de inutilidad y dificultad para concentrarse) durante más de 2 semanas seguidas con impacto laboral y social, descartando episodios previos de euforia o manía y causas médicas.",
    differentials: {
      "Trastorno bipolar II": "Se descarta porque la paciente niega haber tenido épocas de al menos 4 días con exceso de energía y poca necesidad de dormir.",
      "Trastorno depresivo persistente": "Aunque lleva 3 meses así, la intensidad reúne todos los síntomas completos de un episodio depresivo mayor.",
      "Trastorno de adaptación": "No hubo un evento estresante reciente que explique el inicio ni la gravedad física del cuadro."
    },
    questions: [
      { id: "c1_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Duración continua > 2 semanas (3 meses)", q: "¿Desde cuándo te sientes así y cómo ha afectado tu trabajo?", a: "Empezó hace unos tres meses, poco a poco, sin que pasara nada grave. En la agencia ya me llamaron la atención dos veces porque entrego los diseños tarde y me quedo mirando la pantalla sin avanzar." },
      { id: "c1_q2", cat: "anamnesis", cost: 5, isKey: true, key: "Sin antecedentes de manía o hipomanía", q: "¿Has tenido épocas en tu vida con exceso de energía o euforia?", a: "No, nunca. Al contrario, siempre fui bastante tranquila, pero jamás me había sentido así de apagada ni sin fuerzas para nada." },
      { id: "c1_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "Conocer su carga laboral contextualiza el estrés, pero la sobrecarga por sí sola no diferencia una depresión mayor de un agotamiento laboral o distimia.", q: "¿Sueles hacer horas extras o tener muchos proyectos acumulados en la agencia?", a: "En realidad la carga es la misma de siempre; mis compañeros terminan a las seis, pero yo me quedo hasta tarde porque no logro arrancar." },

      { id: "c1_q4", cat: "sintomas", cost: 5, isKey: true, key: "Pérdida marcada de interés y placer (anhedonia)", q: "¿Qué ocurre cuando intentas hacer actividades que antes disfrutabas?", a: "Nada me provoca ganas. Antes pintaba acuarelas los domingos o salía a caminar con mi hermana, pero ahora siento que todo es un esfuerzo enorme y vacío." },
      { id: "c1_q5", cat: "sintomas", cost: 5, isKey: true, key: "Exceso de sueño y pérdida de apetito o peso", q: "¿Cómo han estado tu sueño y tu apetito en las últimas semanas?", a: "Duermo diez u once horas y me despierto igual de agotada. Además se me cerró el estómago; bajé casi cuatro kilos porque ceno un té y ya." },
      { id: "c1_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "El consumo habitual de cafeína no explica un cuadro de tres meses con anhedonia y pérdida de peso.", q: "¿Tomas café o bebidas energéticas para intentar rendir durante el día?", a: "Una taza de café pasado en el desayuno, lo normal de siempre, pero ni eso me despeja." },

      { id: "c1_q7", cat: "mental", cost: 5, isKey: true, key: "Pensamientos pasivos de muerte sin plan", q: "¿Has llegado a pensar que preferirías no despertar o hacerte daño?", a: "A veces me acuesto pensando que ojalá pudiera quedarme dormida un mes entero para descansar de mí misma, pero no tengo planes ni intención de hacerme daño; no sería capaz." },
      { id: "c1_q8", cat: "mental", cost: 5, isKey: false, key: "Dificultad para concentrarse", q: "¿Notas cambios en tu memoria o capacidad para concentrarte?", a: "Me cuesta muchísimo leer un correo largo; tengo que releer el mismo párrafo tres veces porque se me va la cabeza." },
      { id: "c1_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "Evaluar preferencias creativas no aporta información sobre el juicio de realidad, el afecto ni el riesgo suicida.", q: "¿Sientes que todavía te gusta tu carrera de diseño o preferirías cambiar de rubro?", a: "No es la carrera, me encanta diseñar, simplemente siento que ahora no tengo cabeza para nada." },

      { id: "c1_q10", cat: "medico", cost: 5, isKey: true, key: "Análisis de sangre y tiroides normales", q: "¿Te has realizado análisis de sangre o perfil tiroideo recientemente?", a: "Sí, justo fui al médico general hace dos semanas pensando que era anemia o tiroides, pero la TSH, el hemograma y la vitamina B12 salieron completamente normales." },
      { id: "c1_q11", cat: "medico", cost: 5, isKey: false, key: "Sin consumo de alcohol ni fármacos", q: "¿Consumes alcohol, fármacos o alguna otra sustancia actualmente?", a: "No tomo alcohol ni consumo nada; tampoco estoy tomando ningún medicamento recetado." },
      { id: "c1_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "Las alergias estacionales leves no producen apatía profunda ni alteraciones neurovegetativas.", q: "¿Sufres de alergias respiratorias o cambios bruscos con el clima?", a: "Un poco de rinitis en invierno, nada fuera de lo común." }
    ]
  },
  {
    id: "C02",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Crisis súbitas de miedo intenso",
    demographics: "Hombre · 31 años · Contador",
    chiefComplaint: "“Siento que me va a dar un infarto de la nada; ya fui tres veces a emergencias este mes y me dicen que mi corazón está sano.”",
    observation: "Inquieto en la silla, manos sudorosas y revisa con frecuencia su reloj inteligente para medirse el pulso.",
    answer: "Trastorno de pánico",
    category: "Trastornos de ansiedad",
    explanation: "Presenta ataques de pánico inesperados y repetidos que alcanzan su punto máximo en pocos minutos (palpitaciones, falta de aire, hormigueo y miedo a morir), seguidos durante más de 1 mes de preocupación constante por sufrir otra crisis y evitación de lugares.",
    differentials: {
      "Trastorno de ansiedad generalizada": "En la ansiedad generalizada la preocupación es continua sobre problemas diarios, no en crisis repentinas con terror a morir en minutos.",
      "Trastorno de ansiedad por enfermedad": "El paciente no teme tener una enfermedad silenciosa a largo plazo; teme colapsar durante la crisis física aguda.",
      "Agorafobia": "Aunque evita el transporte público por miedo a sufrir un ataque sin poder salir, el origen son las crisis de pánico inesperadas."
    },
    questions: [
      { id: "c2_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Crisis inesperadas repetidas > 1 mes", q: "¿Cómo empiezan estos episodios y desde hace cuánto ocurren?", a: "Llevo casi dos meses así. La primera vez fue viendo televisión en mi sala, sin estar estresado; de pronto el corazón me empezó a latir como loco y sentí que me moría." },
      { id: "c2_q2", cat: "anamnesis", cost: 5, isKey: true, key: "Miedo anticipatorio y evitación", q: "¿Qué ha cambiado en tu rutina diaria por miedo a que se repitan?", a: "Vivo pendiente de mi pulso todo el día. Dejé de subir al Metropolitano en hora punta y ya no voy al gimnasio por miedo a que se me dispare el corazón." },
      { id: "c2_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "Las épocas de balance contable explican estrés laboral, pero aquí las crisis aparecieron en reposo y de forma imprevista.", q: "¿En qué meses del año suele haber más carga de trabajo en tu estudio contable?", a: "En marzo y abril por declaraciones anuales, pero ahora estamos en temporada tranquila." },

      { id: "c2_q4", cat: "sintomas", cost: 5, isKey: true, key: "Pico máximo en < 10 min con ≥ 4 síntomas", q: "¿Qué síntomas sientes exactamente en el momento más fuerte y cuánto dura?", a: "En menos de cinco minutos siento taquicardia brutal, falta de aire, hormigueo en los dedos, mareo y un terror real de caer muerto ahí mismo. A los quince minutos va bajando y me deja exhausto." },
      { id: "c2_q5", cat: "sintomas", cost: 5, isKey: false, key: "Sensación de irrealidad durante la crisis", q: "¿Sientes cambios en cómo percibes el entorno durante la crisis?", a: "Sí, como si el cuarto se alejara o todo sonara apagado mientras me falta el aire." },
      { id: "c2_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "El dispositivo con el que mide su pulso es solo una conducta de reaseguro, no un criterio diagnóstico.", q: "¿Desde cuándo utilizas reloj inteligente para monitorear tu actividad diaria?", a: "Me lo regalaron en Navidad para correr, aunque ahora solo lo miro por el pulso." },

      { id: "c2_q7", cat: "mental", cost: 5, isKey: true, key: "Miedo catastrófico a morir durante la crisis", q: "¿Qué pasa por tu mente justo cuando sientes que te falta el aire?", a: "Estoy convencido de que los médicos de emergencias se equivocaron y que esta vez sí es un paro cardíaco real." },
      { id: "c2_q8", cat: "mental", cost: 5, isKey: false, key: "Reconoce el origen ansioso fuera de la crisis", q: "Cuando ya pasó el episodio y estás tranquilo, ¿cómo lo interpretas?", a: "En frío entiendo que mi corazón está sano, pero apenas siento una punzada en el pecho vuelve el pánico." },
      { id: "c2_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "Su rendimiento numérico habitual no está en duda; conviene explorar creencias catastróficas o juicio de realidad.", q: "¿Notas alguna dificultad para cuadrar cifras o hacer cálculos mentales?", a: "Para nada, en los números sigo igual de rápido." },

      { id: "c2_q10", cat: "medico", cost: 5, isKey: true, key: "Exámenes cardíacos y tiroideos normales", q: "¿Qué exámenes médicos te realizaron en emergencias?", a: "Me hicieron tres electrocardiogramas, enzimas cardíacas, ecocardiograma y perfil tiroideo. El cardiólogo me dijo que mi corazón está impecable." },
      { id: "c2_q11", cat: "medico", cost: 5, isKey: true, key: "Sin consumo de estimulantes", q: "¿Consumes café en exceso, pre-entrenos, tabaco o alcohol?", a: "Dejé el café hace un mes por si acaso, no fumo y no tomo alcohol desde que empezó todo esto." },
      { id: "c2_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "La fatiga visual por pantallas no provoca crisis paroxísticas de disnea ni taquicardia.", q: "¿Pasas muchas horas frente a la pantalla sin descansos visuales?", a: "Sí, unas ocho horas diarias como cualquier contador; uso lentes con filtro." }
    ]
  },
  {
    id: "C03",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Preocupación incontrolable y tensión muscular",
    demographics: "Mujer · 42 años · Administradora escolar",
    chiefComplaint: "“Mi cabeza no se apaga nunca; vivo anticipando problemas con mis hijos, el colegio y el dinero desde hace más de un año.”",
    observation: "Hombros rígidos y elevados por tensión, se frota las manos con frecuencia, habla rápido y colabora con la entrevista.",
    answer: "Trastorno de ansiedad generalizada",
    category: "Trastornos de ansiedad",
    explanation: "Presenta ansiedad y preocupación excesivas difíciles de controlar sobre diversos temas cotidianos durante más de 6 meses, acompañadas de inquietud, fatiga, dificultad para concentrarse, irritabilidad, tensión muscular y problemas para dormir.",
    differentials: {
      "Trastorno de pánico": "No sufre crisis repentinas con terror a morir en minutos, sino preocupación constante durante todo el día.",
      "Trastorno obsesivo-compulsivo": "Sus preocupaciones son sobre problemas reales de la vida diaria (dinero, familia y trabajo), no ideas intrusivas con rituales.",
      "Trastorno depresivo mayor": "Predomina el nerviosismo y la anticipación de problemas más que la tristeza profunda o pérdida de placer."
    },
    questions: [
      { id: "c3_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Duración > 6 meses (14 meses continuos)", q: "¿Desde hace cuánto tiempo sientes esta preocupación constante?", a: "Llevo más de un año así, diría unos catorce meses sin un solo día de tregua real." },
      { id: "c3_q2", cat: "anamnesis", cost: 5, isKey: true, key: "Preocupación excesiva en múltiples áreas", q: "¿Qué temas ocupan tu mente la mayor parte del día?", a: "Todo: si alcanzará para la pensión de mis hijos, si mi esposo chocará en la carretera, si cometeré un error en las planillas del colegio. Resuelvo uno y salto al siguiente." },
      { id: "c3_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "El tamaño de la institución donde trabaja es un dato administrativo que no ayuda a determinar el diagnóstico clínico.", q: "¿Cuántos docentes y alumnos tienes a cargo en la administración del colegio?", a: "Unos cuarenta profesores y seiscientos alumnos, pero el personal es bastante ordenado." },

      { id: "c3_q4", cat: "sintomas", cost: 5, isKey: true, key: "Tensión muscular, irritabilidad y mal dormir", q: "¿Cómo repercute esta tensión en tu cuerpo y en tu descanso?", a: "Tengo el cuello y la mandíbula durísimos, me cuesta quedarme dormida dando vueltas a los problemas y al día siguiente estoy irritable por cualquier ruido." },
      { id: "c3_q5", cat: "sintomas", cost: 5, isKey: true, key: "Incapacidad para frenar la preocupación", q: "¿Logras frenar esos pensamientos cuando te dices a ti misma que todo está bien?", a: "No puedo, es como tener cinco pestañas abiertas en la cabeza haciendo ruido al mismo tiempo; me agota físicamente." },
      { id: "c3_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "Las medidas ergonómicas del dormitorio son secundarias frente a los síntomas cognitivos y somáticos nucleares.", q: "¿Has probado cambiar de colchón o almohada para aliviar el dolor de cuello?", a: "Compré una almohada cervical hace dos meses, pero igual amanezco contracturada." },

      { id: "c3_q7", cat: "mental", cost: 5, isKey: false, key: "Mente en blanco por sobrecarga", q: "¿Notas fallos de concentración en tu trabajo diario?", a: "Sí, a veces estoy frente a la computadora y se me queda la mente en blanco de tanto pensar en diez cosas a la vez." },
      { id: "c3_q8", cat: "mental", cost: 5, isKey: false, key: "Sin rituales rígidos", q: "¿Sientes impulsos de repetir acciones un número exacto de veces para evitar daños?", a: "No, reviso las planillas por miedo a equivocarme en el trabajo, no por superstición ni rituales." },
      { id: "c3_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "El rendimiento escolar de sus hijos es información familiar periférica si no se vincula con síntomas propios.", q: "¿Cómo les va a tus hijos en sus estudios este año?", a: "Muy bien, son buenos chicos, pero igual vivo pensando en qué pasará cuando entren a la universidad." },

      { id: "c3_q10", cat: "medico", cost: 5, isKey: true, key: "Tiroides y análisis generales normales", q: "¿Te has hecho chequeos médicos o hormonales este año?", a: "Sí, en mi chequeo anual me pidieron perfil tiroideo completo, glucosa y hemograma; todo salió dentro de rango." },
      { id: "c3_q11", cat: "medico", cost: 5, isKey: false, key: "Sin consumo de cafeína ni estimulantes", q: "¿Tomas café, té cargado o algún suplemento para rendir?", a: "Solo manzanilla o valeriana en las noches; dejé el café porque me ponía más nerviosa." },
      { id: "c3_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "La higiene dental rutinaria no aporta criterios médicos para descartar causas orgánicas de ansiedad.", q: "¿Acudes regularmente a controles odontológicos?", a: "Sí, cada seis meses, y el dentista me comentó que aprieto los dientes al dormir." }
    ]
  },
  {
    id: "C04",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Euforia, habla acelerada y gasto impulsivo",
    demographics: "Hombre · 25 años · Músico independiente",
    chiefComplaint: "Traído por su hermana: “Lleva 9 días durmiendo 2 horas, compró equipos de audio por 12 mil soles con tarjetas y dice que revolucionará la industria.”",
    observation: "Habla muy rápido sin parar, salta de una idea a otra con entusiasmo desbordado, viste ropa muy llamativa y se levanta de la silla con facilidad.",
    answer: "Trastorno bipolar I",
    category: "Trastorno bipolar y trastornos relacionados",
    explanation: "Cumple los criterios de Episodio maníaco: ánimo anormalmente elevado y aumento extremo de energía durante ≥ 7 días (9 días), con ideas de grandeza, poca necesidad de dormir, habla acelerada, fuga de ideas y gastos impulsivos graves.",
    differentials: {
      "Trastorno bipolar II": "En el Bipolar II solo hay hipomanía (mínimo 4 días, sin deterioro grave ni endeudamiento extremo). Aquí lleva 9 días de manía franca.",
      "Trastorno esquizoafectivo": "No ha tenido delirios ni alucinaciones durante 2 semanas sin síntomas del estado de ánimo.",
      "Trastorno por consumo de estimulantes": "Descartado mediante examen toxicológico negativo."
    },
    questions: [
      { id: "c4_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Duración ≥ 7 días (9 días) con impacto grave", q: "¿Desde cuándo te sientes con este nivel de actividad y qué has hecho estos días?", a: "¡Hace nueve días me desperté con la mente iluminada! He compuesto catorce canciones, contacté productores de Miami y saqué tres préstamos para montar mi sello discográfico hoy mismo." },
      { id: "c4_q2", cat: "anamnesis", cost: 5, isKey: true, key: "Antecedente de episodio depresivo previo", q: "¿Has tenido temporadas anteriores en las que te sintieras completamente opuesto?", a: "Sí, el año pasado estuve cuatro meses tirado en la cama sin tocar la guitarra ni hablar con nadie, pero eso ya quedó atrás para siempre." },
      { id: "c4_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "El estilo artístico no discrimina entre manía, hipomanía o efecto de sustancias; lo decisivo es la duración, el deterioro y el descarte orgánico.", q: "¿Qué estilo musical sueles grabar habitualmente en tu estudio?", a: "Fusión electrónica con ritmos latinos, algo que nadie ha llevado a este nivel." },

      { id: "c4_q4", cat: "sintomas", cost: 5, isKey: true, key: "Duerme solo 2 horas sin sentir cansancio", q: "¿Cuántas horas estás durmiendo y cómo sientes tu energía física?", a: "Duermo hora y media o dos horas y salto de la cama al 200 %. Dormir es una pérdida de tiempo cuando tienes tanto talento." },
      { id: "c4_q5", cat: "sintomas", cost: 5, isKey: true, key: "Gastos impulsivos y riesgo financiero", q: "¿Cómo financiaste la compra de esos equipos de sonido?", a: "Reventé todas mis tarjetas y pedí un crédito rápido; en dos semanas lo recupero con las regalías." },
      { id: "c4_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "Saltarse comidas por estar acelerado es frecuente en cuadros activados, pero no define el episodio maníaco ni su gravedad.", q: "¿Has mantenido horarios ordenados para almorzar estos días?", a: "A veces me olvido de comer hasta la noche porque estoy metido en la mezcla." },

      { id: "c4_q7", cat: "mental", cost: 5, isKey: true, key: "Pensamiento acelerado e ideas de grandeza", q: "¿Cómo sientes la velocidad de tus pensamientos en este momento?", a: "Me van a mil por hora, una idea se conecta con otra antes de terminar la frase; sinceramente creo que estoy destinado a cambiar la música mundial." },
      { id: "c4_q8", cat: "mental", cost: 5, isKey: false, key: "Sin conciencia de estar atravesando una crisis", q: "¿Consideras que necesitas ayuda médica o descanso en este momento?", a: "Para nada, vine para que mi hermana se quede tranquila, pero estoy en el mejor momento de mi vida." },
      { id: "c4_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "Hablar de gestiones o trámites generales no evalúa fuga de ideas, grandiosidad ni contacto con la realidad.", q: "¿Sueles seguir convocatorias o trámites administrativos para tus proyectos?", a: "No pierdo tiempo en trámites lentos, yo voy directo a los productores grandes." },

      { id: "c4_q10", cat: "medico", cost: 5, isKey: true, key: "Examen de drogas negativo", q: "¿Has consumido cocaína, anfetaminas o alguna sustancia recientemente?", a: "No consumo drogas; en la clínica hace un rato me hicieron prueba de orina y salió limpia." },
      { id: "c4_q11", cat: "medico", cost: 5, isKey: false, key: "Sin uso de medicamentos ni estimulantes", q: "¿Estás tomando algún medicamento o suplemento deportivo?", a: "Ninguno, ni siquiera tomo café estos días." },
      { id: "c4_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "La lateralidad manual es un rasgo neutro que no descarta causas médicas o farmacológicas de un episodio maníaco.", q: "¿Eres diestro o zurdo para tocar tus instrumentos?", a: "Diestro, toco guitarra y teclado." }
    ]
  },
  {
    id: "C05",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Rituales de verificación y pensamientos intrusivos",
    demographics: "Mujer · 29 años · Química farmacéutica",
    chiefComplaint: "“Tardo dos horas en salir de mi casa revisando la llave del gas y los enchufes; sé que es absurdo, pero si no lo hago siento que morirán mis padres.”",
    observation: "Manos enrojecidas y resecas por lavarse con frecuencia, gesto de angustia y puntualidad estricta en la cita.",
    answer: "Trastorno obsesivo-compulsivo",
    category: "Trastorno obsesivo-compulsivo y trastornos relacionados",
    explanation: "Presenta obsesiones intrusivas no deseadas (miedo a provocar un incendio por descuido) y compulsiones repetitivas (comprobar y lavarse más de 2 horas al día) para calmar la ansiedad, reconociendo que son exageradas.",
    differentials: {
      "Trastorno de la personalidad obsesivo-compulsiva": "En el trastorno de personalidad hay rigidez y perfeccionismo sin obsesiones intrusivas ni rituales repetitivos para evitar catástrofes.",
      "Trastorno de ansiedad generalizada": "Las preocupaciones son sobre problemas reales cotidianos y no generan actos repetitivos rígidos.",
      "Trastorno delirante": "La paciente reconoce perfectamente que sus miedos son ilógicos."
    },
    questions: [
      { id: "c5_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Consume > 1 hora diaria con impacto laboral", q: "¿Cuánto tiempo te quitan estas revisiones al día y desde cuándo ocurren?", a: "Hace ocho meses empezaron a empeorar; ahora pierdo entre dos y tres horas diarias revisando todo antes de salir y ya me amonestaron por llegar tarde al laboratorio." },
      { id: "c5_q2", cat: "anamnesis", cost: 5, isKey: false, key: "Aislamiento social por miedo", q: "¿Cómo ha afectado esto tu vida fuera del trabajo?", a: "Ya no invito amigos a mi departamento porque me da pánico que toquen algo o dejen un aparato enchufado." },
      { id: "c5_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "Saber si vive sola o acompañada es un dato de convivencia que no define la intrusión ni la compulsión.", q: "¿Vives sola en tu departamento o compartes gastos con alguien?", a: "Vivo sola en un cuarto piso desde hace dos años." },

      { id: "c5_q4", cat: "sintomas", cost: 5, isKey: true, key: "Obsesiones de daño y compulsiones de comprobación", q: "¿Qué pensamientos aparecen en tu mente y qué haces para calmarlos?", a: "Me viene la imagen de mi departamento ardiendo por mi culpa. Entonces toco la perilla del gas siete veces seguidas, tomo foto con mi celular y si dudo vuelvo a subir las escaleras." },
      { id: "c5_q5", cat: "sintomas", cost: 5, isKey: true, key: "Compulsiones de lavado por miedo a contaminarse", q: "Noto tus manos bastante irritadas, ¿a qué se debe?", a: "A que me lavo con jabón antibacterial cada vez que toco picaportes o billetes; siento que si no me lavo tres veces seguidas voy a contaminar a mi familia." },
      { id: "c5_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "El cuidado cosmético de la piel es secundario frente a la función ansiolítica y repetitiva del lavado.", q: "¿Qué producto utilizas para aliviar la resequedad de tus manos?", a: "Una crema neutra de farmacia, pero me la vuelvo a quitar al lavarme." },

      { id: "c5_q7", cat: "mental", cost: 5, isKey: true, key: "Reconoce que los pensamientos son excesivos", q: "Cuando miras las fotos que tomas de la cocina, ¿qué piensas de esos temores?", a: "Sé perfectamente que la llave está cerrada y que es ilógico revisarla siete veces, me da rabia conmigo misma pero la duda gana." },
      { id: "c5_q8", cat: "mental", cost: 5, isKey: false, key: "Reconoce que son pensamientos propios", q: "¿Sientes que esos pensamientos te los pone alguien externo en la cabeza?", a: "No, sé que son mis propios pensamientos, aunque los siento como un disco rayado." },
      { id: "c5_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "El rendimiento técnico en el laboratorio no evalúa obsesiones, compulsiones ni nivel de introspección.", q: "¿Te resulta sencillo recordar protocolos químicos en el laboratorio?", a: "Sí, en mi trabajo técnico rindo muy bien una vez que logro entrar." },

      { id: "c5_q10", cat: "medico", cost: 5, isKey: true, key: "Evaluación médica y análisis normales", q: "¿Has acudido a algún médico por la irritación de tus manos o por estos síntomas?", a: "Fui al dermatólogo por la dermatitis de contacto y me sugirió consultar con psicología; mis análisis generales están normales." },
      { id: "c5_q11", cat: "medico", cost: 5, isKey: false, key: "Sin movimientos involuntarios o tics", q: "¿Presentas movimientos involuntarios, parpadeos bruscos o sonidos vocales?", a: "No, todo lo que hago es voluntario para calmar la ansiedad." },
      { id: "c5_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "Los antecedentes de alergia medicamentosa no explican un cuadro obsesivo-compulsivo.", q: "¿Eres alérgica a algún fármaco o sustancia química?", a: "Solo a la penicilina desde niña." }
    ]
  },
  {
    id: "C06",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Pesadillas e hipervigilancia tras asalto armado",
    demographics: "Hombre · 36 años · Conductor de reparto",
    chiefComplaint: "“Desde que me encañonaron hace cuatro meses no puedo pasar por esa avenida; cualquier ruido fuerte me hace saltar y tengo pesadillas casi todas las noches.”",
    observation: "Mira hacia la puerta con desconfianza, sobresalto visible ante ruidos bruscos y ojeras marcadas.",
    answer: "Trastorno de estrés postraumático",
    category: "Trastornos relacionados con traumas y factores de estrés",
    explanation: "Presenta exposición directa a amenaza de muerte (asalto con arma de fuego) seguida durante más de 1 mes (4 meses) de recuerdos intrusivos y pesadillas, evitación de lugares asociados, desconexión emocional e hipervigilancia constante.",
    differentials: {
      "Trastorno de estrés agudo": "Solo se diagnostica durante el primer mes tras el trauma; aquí han pasado 4 meses.",
      "Trastorno de adaptación": "Los síntomas cumplen todos los grupos característicos del estrés postraumático tras un evento traumático grave.",
      "Fobia específica": "No es solo miedo a una calle; incluye pesadillas, flashbacks, embotamiento emocional e hiperalerta."
    },
    questions: [
      { id: "c6_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Amenaza vital directa hace 4 meses", q: "¿Qué ocurrió exactamente y hace cuánto tiempo sucedió?", a: "Hace cuatro meses dos sujetos me interceptaron con una pistola en la cabeza para robarme la camioneta. Pensé que me disparaban ahí mismo." },
      { id: "c6_q2", cat: "anamnesis", cost: 5, isKey: true, key: "Evitación de rutas y recuerdos del asalto", q: "¿Cómo ha cambiado tu rutina de trabajo y tu vida familiar desde ese día?", a: "Pedí cambio de ruta para no acercarme a diez cuadras de esa zona y apago el televisor si salen noticias de robos. No quiero hablar del tema con nadie." },
      { id: "c6_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "Los trámites administrativos del seguro vehicular no aportan criterios diagnósticos sobre la respuesta al trauma.", q: "¿La empresa de seguros cubrió rápido la reposición de la mercadería robada?", a: "Sí, el seguro de la empresa se encargó de todo el papeleo en dos semanas." },

      { id: "c6_q4", cat: "sintomas", cost: 5, isKey: true, key: "Pesadillas y reviviscencias (flashbacks)", q: "¿Qué ocurre cuando intentas dormir o escuchas un ruido brusco?", a: "Me despierto empapado en sudor soñando con el cañón del arma. De día, si suena el escape de una moto, siento por segundos que estoy otra vez encañonado." },
      { id: "c6_q5", cat: "sintomas", cost: 5, isKey: true, key: "Hipervigilancia, sobresalto e irritabilidad", q: "¿Cómo notas tu nivel de alerta durante el día?", a: "Vivo en guardia todo el tiempo, revisando los espejos cada dos segundos. Me irrito por tonterías con mi esposa y siento que ya no puedo confiar en nadie en la calle." },
      { id: "c6_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "Los hábitos recreativos al conducir son secundarios frente a la hipervigilancia y las reviviscencias.", q: "¿Qué emisoras o música solías escuchar mientras hacías reparto?", a: "Antes ponía salsa o noticias, ahora manejo en silencio para escuchar cualquier ruido afuera." },

      { id: "c6_q7", cat: "mental", cost: 5, isKey: false, key: "Creencias negativas de peligro constante", q: "¿Qué pensamientos recurrentes tienes sobre ti mismo y el mundo?", a: "Siento que el mundo es completamente peligroso y que fui un tonto por no verlos venir." },
      { id: "c6_q8", cat: "mental", cost: 5, isKey: false, key: "Sin alucinaciones fuera de los recuerdos", q: "¿Escuchas voces o ves personas cuando estás en casa tranquilo?", a: "No, solo son los recuerdos que se me meten de golpe cuando algo me recuerda el asalto." },
      { id: "c6_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "Su antigüedad laboral previa no discrimina el cuadro clínico actual.", q: "¿Cuántos años llevas trabajando como conductor de reparto?", a: "Más de doce años con brevete profesional." },

      { id: "c6_q10", cat: "medico", cost: 5, isKey: true, key: "Sin golpe en la cabeza ni pérdida de conciencia", q: "¿Te golpearon en la cabeza o perdiste el conocimiento durante el asalto?", a: "No me golpearon ni perdí el conocimiento; estuve despierto todo el tiempo." },
      { id: "c6_q11", cat: "medico", cost: 5, isKey: false, key: "Sin consumo de alcohol ni sedantes", q: "¿Has recurrido al alcohol o pastillas para poder dormir?", a: "No tomo alcohol porque tengo que manejar temprano." },
      { id: "c6_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "El cumplimiento de normas viales no guarda relación con el descarte neurológico o toxicológico.", q: "¿Cuentas con tu revisión técnica y brevete vigentes este año?", a: "Sí, todo en regla." }
    ]
  },
  {
    id: "C07",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Lagunas de memoria e identidad fragmentada",
    demographics: "Mujer · 24 años · Evaluada en consulta clínica",
    chiefComplaint: "“Encuentro dibujos firmados con otro nombre en mi cuaderno que no recuerdo haber hecho, y a veces me dicen que hablé con voz de niña.”",
    observation: "Cambia de postura y de tono de voz de forma repentina durante la charla, se queda mirando un punto fijo por segundos y tiene cicatrices antiguas en los antebrazos.",
    answer: "Trastorno de identidad disociativo",
    category: "Trastornos disociativos",
    explanation: "Presenta dos o más estados de personalidad diferenciados con cambios marcados en la conducta y la voz, acompañados de lagunas de memoria frecuentes en la vida diaria e historia de trauma infantil severo.",
    differentials: {
      "Trastorno de la personalidad límite": "Puede haber desconexión bajo estrés, pero no existen identidades separadas con amnesia entre ellas ni dibujos firmados con otro nombre.",
      "Esquizofrenia": "Las voces son internas entre partes de su mente, sin delirios extraños ni deterioro del pensamiento.",
      "Amnesia disociativa": "La amnesia disociativa no cursa con alternancia de distintos estados de identidad."
    },
    questions: [
      { id: "c7_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Lagunas de memoria frecuentes en la vida diaria", q: "¿Con qué frecuencia notas vacíos de tiempo o cosas que no recuerdas haber hecho?", a: "Casi todas las semanas. El martes aparecí en un café de Barranco con ropa que nunca uso y un boleto de bus de hace tres horas sin recordar cómo llegué ahí." },
      { id: "c7_q2", cat: "anamnesis", cost: 5, isKey: true, key: "Historia de trauma grave en la infancia", q: "¿Cómo fue tu infancia y tu entorno familiar mientras crecías?", a: "Prefiero no entrar en detalles gráficos, pero sufrí maltrato físico y abuso prolongado entre los cinco y los diez años en casa de un familiar." },
      { id: "c7_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "Cómo organiza su rutina ante los vacíos describe el impacto cotidiano, pero no define la discontinuidad identitaria ni el diagnóstico diferencial.", q: "¿Cómo ha sido tu organización en estas últimas semanas cuando notas esos vacíos?", a: "A veces llego tarde o pierdo el hilo de lo que estaba haciendo porque siento que se me borran ratos del día." },

      { id: "c7_q4", cat: "sintomas", cost: 5, isKey: true, key: "Estados de identidad diferenciados con amnesia", q: "Mencionaste dibujos firmados con otro nombre, ¿qué sabes de esos estados?", a: "En mi cuaderno aparecen trazos muy agresivos firmados como 'Valeria', y otras veces textos escritos con letra infantil pidiendo que no las lastimen. Yo no recuerdo escribirlos." },
      { id: "c7_q5", cat: "sintomas", cost: 5, isKey: false, key: "Sensación de verse desde afuera (despersonalización)", q: "¿Sientes en ocasiones que observas tu cuerpo desde afuera?", a: "Sí, a veces siento que me quedo atrás en mi cabeza viendo cómo mi cuerpo habla o camina solo sin que yo lo controle." },
      { id: "c7_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "Preferir un material gráfico u otro es un detalle secundario que no aclara la amnesia ni la alternancia de estados.", q: "¿Sueles dibujar más con lápiz o con marcador en tus cuadernos?", a: "A mí me gusta el lápiz, pero los otros trazos están hechos con marcador negro." },

      { id: "c7_q7", cat: "mental", cost: 5, isKey: true, key: "Voces internas entre estados sin delirio externo", q: "¿Escuchas voces o conversaciones dentro de tu mente?", a: "No vienen de afuera como si alguien hablara en el cuarto; es dentro de mi cabeza, como si otra parte mía discutiera o me dijera que ella se encarga cuando tengo miedo." },
      { id: "c7_q8", cat: "mental", cost: 5, isKey: false, key: "Breve desconexión observable en consulta", q: "¿Notaste que hace un momento hiciste una pausa y cambiaste tu tono de voz?", a: "Parpadea sorprendida: ¿En serio? Sentí como un segundo en blanco y de pronto ya te estaba mirando otra vez." },
      { id: "c7_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "Recordar datos escolares remotos no evalúa las lagunas amnésicas actuales ni la alternancia de estados.", q: "¿Recuerdas quién era tu profesor favorito en el colegio?", a: "Sí, el profesor de dibujo de secundaria." },

      { id: "c7_q10", cat: "medico", cost: 5, isKey: true, key: "Electroencefalograma y resonancia normales", q: "¿Te han evaluado neurológicamente o realizado un electroencefalograma?", a: "Sí, el neurólogo descartó epilepsia del lóbulo temporal con un electroencefalograma y una resonancia; todo salió normal." },
      { id: "c7_q11", cat: "medico", cost: 5, isKey: true, key: "Sin consumo de alcohol ni sustancias", q: "¿Has estado bajo efectos de alcohol o sustancias durante esas lagunas?", a: "No tomo ni una gota de alcohol y nunca he probado drogas." },
      { id: "c7_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "Las molestias digestivas leves ante la tensión no explican episodios disociativos ni alteraciones neurológicas.", q: "¿Has tenido molestias estomacales o acidez últimamente?", a: "A veces cuando estoy tensa, nada fuera de lo común." }
    ]
  },
  {
    id: "C08",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Suspicacia fija y aislamiento sin alucinaciones",
    demographics: "Hombre · 44 años · Archivador judicial",
    chiefComplaint: "“Mis vecinos de arriba instalaron sensores acústicos en el techo para vigilar mis horarios y sabotear mi ascenso laboral.”",
    observation: "Muy alerta, observa toda la habitación con desconfianza, habla de manera ordenada y lógica y viste de forma impecable.",
    answer: "Trastorno delirante",
    category: "Espectro de la esquizofrenia y otros trastornos psicóticos",
    explanation: "Presenta una idea delirante persecutoria fija durante ≥ 1 mes (9 meses) sin otros síntomas de esquizofrenia (no hay alucinaciones, discurso desorganizado ni apatía), conservando su desempeño laboral fuera del tema delirante.",
    differentials: {
      "Esquizofrenia": "Se descarta porque no tiene alucinaciones, su lenguaje es totalmente coherente y mantiene su trabajo sin deterioro.",
      "Trastorno de la personalidad paranoide": "En el trastorno de personalidad hay desconfianza general, pero no una creencia fija e irrebatible de espionaje con sensores.",
      "Trastorno neurocognitivo": "Conserva intactas su memoria y capacidad de razonamiento."
    },
    questions: [
      { id: "c8_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Creencia delirante fija > 1 mes (9 meses)", q: "¿Desde cuándo sospechas de tus vecinos y qué pruebas consideras tener?", a: "Llevo nueve meses documentándolo en una libreta. Cada vez que entro al baño o enciendo mi laptop, escucho un leve golpecito arriba; están sincronizados con un contacto de mi oficina." },
      { id: "c8_q2", cat: "anamnesis", cost: 5, isKey: true, key: "Desempeño laboral conservado fuera del delirio", q: "¿Cómo está tu desempeño en el archivo y tus actividades diarias?", a: "En mi trabajo soy el más puntual y ordenado, nunca me han llamado la atención. Fuera de este acoso en mi edificio, llevo mi vida con total normalidad." },
      { id: "c8_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "La antigüedad en el puesto es un dato laboral contextual que no evalúa la fijeza ni la estructura del delirio.", q: "¿Cuántos años llevas trabajando en el área de archivo?", a: "Once años como archivador titular." },

      { id: "c8_q4", cat: "sintomas", cost: 5, isKey: true, key: "Sin alucinaciones auditivas ni visuales", q: "¿Has escuchado voces que te hablen directamente o comenten tus actos?", a: "Voces no, no estoy loco. Son ruidos mecánicos de pisadas y muebles que ellos mueven en código para avisar que ya llegué." },
      { id: "c8_q5", cat: "sintomas", cost: 5, isKey: false, key: "Precauciones ligadas al delirio", q: "¿Qué medidas has tomado en tu departamento frente a esa situación?", a: "Desconecto el router por las noches y tapo la cámara de mi computadora con cinta aislante." },
      { id: "c8_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "Sus gustos de lectura muestran conservación de intereses, pero no ayudan a diferenciar trastornos psicóticos.", q: "¿Qué tipo de libros sueles leer los fines de semana?", a: "Historia republicana del Perú, sobre todo del siglo XIX." },

      { id: "c8_q7", cat: "mental", cost: 5, isKey: true, key: "Creencia irrebatible ante explicaciones lógicas", q: "¿Has considerado la posibilidad de que los ruidos sean simplemente la rutina normal de una familia?", a: "Lo analicé al principio, pero la estadística no miente: es imposible que coincidan siempre con el segundo exacto en que abro mi puerta." },
      { id: "c8_q8", cat: "mental", cost: 5, isKey: false, key: "Sin robo ni lectura del pensamiento", q: "¿Sientes que esos sensores puedan leer tus pensamientos?", a: "No, leen mis movimientos y mis horarios, mis pensamientos siguen siendo míos." },
      { id: "c8_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "El cálculo mental básico no discrimina entre trastorno delirante y esquizofrenia cuando el lenguaje es organizado.", q: "¿Notas alguna lentitud al hacer cálculos o restas mentales?", a: "Ninguna, mi mente funciona con total precisión." },

      { id: "c8_q10", cat: "medico", cost: 5, isKey: true, key: "Sin consumo de sustancias ni daño neurológico", q: "¿Consumes alcohol, fármacos o alguna sustancia estimulante?", a: "No consumo absolutamente nada; el médico ocupacional me hizo examen toxicológico y clínico hace un mes y salió perfecto." },
      { id: "c8_q11", cat: "medico", cost: 5, isKey: false, key: "Audición normal sin zumbidos", q: "¿Has tenido zumbidos en los oídos o problemas auditivos?", a: "No, mi audición es muy aguda." },
      { id: "c8_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "La presbicia leve corregida con gafas no explica interpretaciones delirantes de sonidos.", q: "¿Usas lentes para revisar expedientes con letra pequeña?", a: "Sí, lentes de lectura por presbicia leve." }
    ]
  },
  {
    id: "C09",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Aislamiento, voces y deterioro progresivo",
    demographics: "Hombre · 22 años · Exestudiante de ingeniería",
    chiefComplaint: "Traído por su madre: “Dejó la universidad hace 8 meses, se encierra en su cuarto hablando solo y dice que una antena en el techo le transmite órdenes.”",
    observation: "Expresión emocional plana, descuido en su higiene y ropa, murmura en voz baja como respondiendo a alguien y tarda varios segundos en contestar.",
    answer: "Esquizofrenia",
    category: "Espectro de la esquizofrenia y otros trastornos psicóticos",
    explanation: "Cumple los criterios de Esquizofrenia (ideas delirantes de control, alucinaciones auditivas que comentan y dan órdenes, y síntomas negativos como apatía y expresión plana) con deterioro académico y social durante ≥ 6 meses (8 meses).",
    differentials: {
      "Trastorno esquizofreniforme": "Se usa cuando los síntomas duran entre 1 y 6 meses; aquí ya lleva 8 meses de evolución.",
      "Trastorno esquizoafectivo": "No presenta episodios mayores de depresión o manía durante la mayor parte del cuadro.",
      "Trastorno psicótico inducido por sustancias": "Los exámenes de drogas son negativos."
    },
    questions: [
      { id: "c9_q1", cat: "anamnesis", cost: 5, isKey: true, key: "Evolución > 6 meses (8 meses) con abandono académico", q: "¿Cuándo empezaste a notar estos cambios y por qué dejaste la universidad?", a: "Hace como ocho meses... ya no podía ir a clases porque todos sabían lo que yo pensaba y me miraban raro en el patio. Me quedé en mi cuarto." },
      { id: "c9_q2", cat: "anamnesis", cost: 5, isKey: false, key: "Aislamiento gradual previo", q: "¿Cómo eras antes de empezar con estos problemas?", a: "Tenía mi grupo de estudio y jugaba fútbol los sábados, pero desde el año pasado me fui alejando porque me sentía cansado y extraño." },
      { id: "c9_q3", cat: "anamnesis", cost: 5, isIrrelevant: true, tip: "La especialidad o ciclo cursado es secundaria frente al tiempo de evolución y el deterioro funcional.", q: "¿Qué especialidad de ingeniería estabas cursando antes de dejar los estudios?", a: "Ingeniería de sistemas... llegué hasta cuarto ciclo." },

      { id: "c9_q4", cat: "sintomas", cost: 5, isKey: true, key: "Alucinaciones auditivas comentadoras y de mando", q: "¿Qué escuchas cuando estás solo en tu habitación?", a: "Son dos voces de hombres que vienen desde la antena del edificio de enfrente; comentan todo lo que hago y a veces me ordenan que no salga ni hable con mi mamá." },
      { id: "c9_q5", cat: "sintomas", cost: 5, isKey: true, key: "Síntomas negativos: apatía y falta de iniciativa", q: "¿Qué sueles hacer durante el día cuando estás en casa?", a: "Nada... me quedo sentado mirando la pared o escuchando las voces. No tengo ganas de bañarme ni de salir." },
      { id: "c9_q6", cat: "sintomas", cost: 5, isIrrelevant: true, tip: "Sus preferencias alimentarias aisladas no aportan criterios diagnósticos sobre psicosis.", q: "¿Tienes algún problema con el apetito o las comidas que prepara tu madre?", a: "Como normal cuando me deja el plato en la puerta, no me gusta comer en la mesa." },

      { id: "c9_q7", cat: "mental", cost: 5, isKey: true, key: "Delirio de control e inserción del pensamiento", q: "¿De qué manera sientes que esa antena interactúa contigo?", a: "Envía ondas que me meten pensamientos ajenos en la cabeza y bloquean mis ideas cuando intento hablar." },
      { id: "c9_q8", cat: "mental", cost: 5, isKey: false, key: "Convicción delirante total", q: "¿Crees que estas voces puedan ser producto de una condición médica?", a: "No, son reales, las escucho tan claro como tu voz ahora mismo." },
      { id: "c9_q9", cat: "mental", cost: 5, isIrrelevant: true, tip: "Recordar datos autobiográficos antiguos no evalúa delirios activos, alucinaciones ni juicio de realidad.", q: "¿Recuerdas en qué colegio terminaste la secundaria?", a: "Sí, en el San Agustín." },

      { id: "c9_q10", cat: "medico", cost: 5, isKey: true, key: "Toxicológico y tomografía cerebral normales", q: "¿Te han realizado análisis de sangre, drogas o escáner cerebral?", a: "Mi mamá me llevó al hospital la semana pasada; me sacaron sangre, orina para drogas y una tomografía cerebral, y todo salió sin lesiones ni drogas." },
      { id: "c9_q11", cat: "medico", cost: 5, isKey: false, key: "Sin consumo de cannabis ni drogas", q: "¿Fumaste marihuana o consumiste alguna sustancia en la universidad?", a: "Probé cerveza una vez hace dos años, nunca fumé marihuana ni nada." },
      { id: "c9_q12", cat: "medico", cost: 5, isIrrelevant: true, tip: "La estructura familiar (ser hijo único) es un dato sociodemográfico que no descarta causas médicas.", q: "¿Vives solo con tu madre o tienes hermanos en casa?", a: "Soy hijo único, vivo solo con ella." }
    ]
  }
];