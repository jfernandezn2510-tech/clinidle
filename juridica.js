window.CASES_BY_AREA = window.CASES_BY_AREA || {};

window.CASES_BY_AREA.juridica = [
  // --- 3 SENCILLOS ---
  {
    id: "J01",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Reacción emocional tras despido laboral",
    demographics: "Mujer · 33 años · Analista contable (Demanda laboral)",
    chiefComplaint: "Evaluación pericial tras despido intempestivo hace 2 meses; refiere tristeza, insomnio leve y preocupación financiera, pero mantiene sus actividades cotidianas.",
    observation: "Colaboradora, discurso coherente, afecto congruente con su preocupación laboral, sin exageración de síntomas.",
    answer: "Trastornos de adaptación",
    category: "Trastornos relacionados con traumas y factores de estrés",
    explanation: "Desarrollo de síntomas emocionales y comportamentales en respuesta a un estresor identificable (despido laboral) dentro de los 3 meses siguientes, con malestar significativo pero SIN cumplir criterios para Depresión Mayor ni TEPT (DSM-5-TR).",
    differentials: {
      "Trastorno depresivo mayor": "Mantiene capacidad de disfrutar momentos con su hijo, no presenta anhedonia global ni ideación suicida.",
      "Trastorno de estrés postraumático": "Un despido administrativo sin violencia ni amenaza vital no cumple el Criterio A de exposición traumática.",
      "Simulación (Malingering - Código Z76.5)": "Su relato es moderado, congruente y las escalas de validez psicométrica descartaron exageración."
    },
    questions: [
      { id: "j1_a1", cat: "anamnesis", q: "¿Cuándo empezaron estas molestias y cuál fue el hecho desencadenante?", a: "«Comenzaron a las dos semanas de mi despido hace 2 meses; antes dormía bien y no tenía problemas emocionales».", key: "Inicio <3 meses tras estresor psicosocial claro", isKey: true, cost: 5 },
      { id: "j1_a2", cat: "anamnesis", q: "¿Cómo era tu estabilidad laboral y emocional antes del despido?", a: "«Trabajé 6 años en la empresa con evaluaciones sobresalientes y estabilidad familiar plena».", key: "Línea base premórbida conservada", isKey: false, cost: 5 },
      { id: "j1_a3", cat: "anamnesis", q: "¿Cuántos pisos tenía el edificio donde trabajabas anteriormente?", a: "«Trabajaba en el cuarto piso de una torre empresarial».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j1_s1", cat: "sintomas", q: "¿Has perdido por completo la capacidad de disfrutar con tu hijo o sentiste tu vida en peligro?", a: "«No, cuando juego con mi hijo logro distraerme y reírme; tampoco hubo violencia ni amenazas contra mi vida en el despido».", key: "Sin anhedonia global ni amenaza vital (descarta TDM y TEPT)", isKey: true, cost: 5 },
      { id: "j1_s2", cat: "sintomas", q: "¿Qué síntomas emocionales predominan actualmente en tu día a día?", a: "«Tristeza cuando reviso las cuentas de la hipoteca y demora de una hora para quedarme dormida».", key: "Malestar reactivo proporcional al estresor", isKey: true, cost: 5 },
      { id: "j1_s3", cat: "sintomas", q: "¿Has dejado de atender las responsabilidades de tu hogar o el cuidado de tu hijo?", a: "«No, sigo cumpliendo con todas mis responsabilidades familiares y buscando empleo».", key: "Sin deterioro funcional grave", isKey: false, cost: 5 },

      { id: "j1_m1", cat: "mental", q: "Analizar escalas de validez del inventario clínico (MMPI-2 / PAI).", a: "Índices de validez dentro de parámetros normativos; ausencia de perfiles de exageración o simulación.", key: "Validez psicométrica normal (sin simulación)", isKey: true, cost: 5 },
      { id: "j1_m2", cat: "mental", q: "Observar congruencia entre narrativa verbal y expresión afectiva.", a: "Plena congruencia; muestra tristeza moderada al hablar del despido y calidez al hablar de su hijo.", key: "Congruencia afectiva conservada", isKey: false, cost: 5 },
      { id: "j1_m3", cat: "mental", q: "¿Qué ruta de transporte tomabas para acudir a tu antiguo empleo?", a: "«Tomaba el corredor vial principal».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j1_d1", cat: "medico", q: "Verificar antecedentes psiquiátricos previos o consumo de sustancias.", a: "Sin atenciones previas en salud mental ni consumo de alcohol o sustancias.", key: "Sin psicopatología previa", isKey: true, cost: 5 },
      { id: "j1_d2", cat: "medico", q: "Contrastar gravedad sintomática frente a un Episodio Depresivo Mayor.", a: "Solo presenta 2 síntomas leves-moderados (ánimo triste e insomnio inicial), insuficiente para Depresión Mayor.", key: "No alcanza umbral de Depresión Mayor", isKey: false, cost: 5 },
      { id: "j1_d3", cat: "medico", q: "¿Ha fallecido algún familiar cercano en los últimos meses?", a: "«No, toda mi familia está bien; mi preocupación es estrictamente por el despido».", key: "Descarta reacción de duelo", isKey: false, cost: 5 }
    ]
  },
  {
    id: "J02",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Reacción traumática reciente tras robo armado",
    demographics: "Varón · 28 años · Repartidor (Víctima de robo agravado)",
    chiefComplaint: "Evaluación pericial urgente realizada a los 18 días de haber sido encañonado y golpeado durante un robo.",
    observation: "Hiperalerta, sobresalto ante sonidos repentinos, mirada vigilante y dificultad para concentrarse durante la entrevista.",
    answer: "Trastorno de estrés agudo",
    category: "Trastornos relacionados con traumas y factores de estrés",
    explanation: "Exposición a amenaza real de muerte/lesión grave con presencia de ≥9 síntomas de intrusión, ánimo negativo, disociación, evitación y alerta durante un periodo de 3 días a 1 mes (18 días) tras el trauma (DSM-5-TR).",
    differentials: {
      "Trastorno de estrés postraumático": "Los síntomas son idénticos en naturaleza, pero han transcurrido 18 días; el TEPT requiere persistencia superior a 1 mes.",
      "Trastornos de adaptación": "Existe exposición directa a amenaza de muerte con síntomas disociativos y de intrusión propios del espectro traumático.",
      "Trastorno de pánico": "La hiperactivación y recuerdos intrusivos están directamente vinculados al asalto armado reciente, no a crisis espontáneas."
    },
    questions: [
      { id: "j2_a1", cat: "anamnesis", q: "¿Cuántos días exactos han transcurrido desde el asalto hasta hoy?", a: "«Han pasado exactamente 18 días desde que me apuntaron con el arma».", key: "Duración entre 3 días y 1 mes (18 días)", isKey: true, cost: 5 },
      { id: "j2_a2", cat: "anamnesis", q: "¿Cómo era tu desempeño laboral y estado emocional antes del incidente?", a: "«Trabajaba 10 horas diarias en motocicleta sin ningún temor ni antecedente psicológico».", key: "Línea base asintomática previa al hecho", isKey: false, cost: 5 },
      { id: "j2_a3", cat: "anamnesis", q: "¿Qué marca de casco protector utilizabas el día del incidente?", a: "«Usaba un casco integral negro homologado».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j2_s1", cat: "sintomas", q: "¿Qué síntomas experimentas desde el día del asalto?", a: "«Veo el cañón del arma cada vez que cierro los ojos, tengo pesadillas, me siento como desconectado de la realidad y no logro dormir».", key: "≥9 síntomas de intrusión, disociación y alerta", isKey: true, cost: 5 },
      { id: "j2_s2", cat: "sintomas", q: "¿Qué actividades o lugares estás evitando desde entonces?", a: "«No he vuelto a subir a una moto ni puedo pasar por la avenida donde me interceptaron».", key: "Evitación activa de estímulos traumáticos", isKey: true, cost: 5 },
      { id: "j2_s3", cat: "sintomas", q: "¿Recuerdas todo lo ocurrido o tienes lagunas de momentos del robo?", a: "«Tengo lagunas en los minutos posteriores al golpe en la cabeza y siento embotamiento emocional».", key: "Amnesia disociativa parcial y embotamiento", isKey: false, cost: 5 },

      { id: "j2_m1", cat: "mental", q: "Contrastar relato con el parte policial y el certificado médico legal.", a: "Plena concordancia entre la narrativa, las lesiones contusas descritas en el certificado médico y el afecto ansioso.", key: "Consistencia inter-fuentes confirmada", isKey: true, cost: 5 },
      { id: "j2_m2", cat: "mental", q: "Observar activación neurovegetativa en consultorio.", a: "Temblor fino distal, mirada de escaneo hacia la puerta y respuesta de sobresalto ante ruidos.", key: "Hiperactivación autonómica objetivable", isKey: false, cost: 5 },
      { id: "j2_m3", cat: "mental", q: "¿De qué color era la motocicleta que conducías antes del robo?", a: "«Era una motocicleta roja de 150cc».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j2_d1", cat: "medico", q: "Revisar tomografía cerebral de urgencias y descartar consumo de tóxicos.", a: "Tomografía sin lesiones intracraneales, sin pérdida de conciencia y panel toxicológico negativo.", key: "Descarte neurológico y tóxico limpio", isKey: true, cost: 5 },
      { id: "j2_d2", cat: "medico", q: "Evaluar criterio temporal (18 días) frente a cuadros crónicos.", a: "Al ubicarse entre los 3 días y las 4 semanas posteriores al trauma, corresponde a fase aguda (<1 mes).", key: "Criterio temporal <1 mes", isKey: false, cost: 5 },
      { id: "j2_d3", cat: "medico", q: "Revisar indicadores de exageración en pruebas de validez forense.", a: "Escalas de validez normales; relato espontáneo sin dramatización artificial.", key: "Ausencia de simulación", isKey: false, cost: 5 }
    ]
  },
  {
    id: "J03",
    difficulty: "basico",
    initialTime: 45,
    selectorTitle: "Temor exclusivo a conducir tras colisión vial",
    demographics: "Mujer · 39 años · Visitadora médica (Litigio por accidente vial)",
    chiefComplaint: "Evaluación tras colisión vehicular hace 8 meses; refiere pánico intenso únicamente al intentar subir a un automóvil, manteniendo su vida normal en todo lo demás.",
    observation: "Tranquila y funcional en consultorio; refiere sudoración y taquicardia solo al acercarse a un vehículo.",
    answer: "Fobia específica",
    category: "Trastornos de ansiedad",
    explanation: "Miedo o ansiedad intensa y desproporcionada circunscrita exclusivamente a una situación específica (conducir/viajar en automóvil - tipo situacional) durante ≥6 meses con evitación activa, sin cumplir criterios completos de TEPT (DSM-5-TR).",
    differentials: {
      "Trastorno de estrés postraumático": "Carece de pesadillas recurrentes, flashbacks intrusivos diarios, hipervigilancia generalizada o embotamiento afectivo; el miedo está encapsulado en los autos.",
      "Trastorno de pánico": "No sufre ataques de pánico inesperados fuera del contacto con vehículos.",
      "Trastorno de ansiedad generalizada": "No existe preocupación crónica multisistémica; fuera del contexto vehicular su ánimo y tranquilidad son normales."
    },
    questions: [
      { id: "j3_a1", cat: "anamnesis", q: "¿Desde cuándo evitas los automóviles y cómo funciona el resto de tu vida?", a: "«Desde el choque hace 8 meses evito todo auto, pero en mi casa, reuniones y trabajo remoto estoy alegre y funciono con normalidad».", key: "Temor circunscrito ≥6 meses + resto de áreas intactas", isKey: true, cost: 5 },
      { id: "j3_a2", cat: "anamnesis", q: "¿Qué ocurrió exactamente durante la colisión hace 8 meses?", a: "«Fue un impacto lateral sin heridos graves, pero desde ese día mi cuerpo entra en pánico cada vez que veo el asiento de un auto».", key: "Condicionamiento fóbico situacional", isKey: false, cost: 5 },
      { id: "j3_a3", cat: "anamnesis", q: "¿Cuántos años de experiencia tenías con tu licencia de conducir?", a: "«Tenía licencia vigente desde hace doce años».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j3_s1", cat: "sintomas", q: "¿Tienes pesadillas recurrentes, recuerdos intrusivos diarios o sobresaltos en tu casa?", a: "«No, en casa duermo perfecto y no tengo pesadillas; el terror aparece únicamente cuando tengo que subir a un carro».", key: "Sin síndrome de TEPT (miedo situacional aislado)", isKey: true, cost: 5 },
      { id: "j3_s2", cat: "sintomas", q: "¿Qué sientes físicamente cuando intentas sentarte dentro de un automóvil?", a: "«Taquicardia inmediata, rigidez en las piernas, falta de aire y urgencia por abrir la puerta y salir».", key: "Respuesta fóbica inmediata e invariable", isKey: true, cost: 5 },
      { id: "j3_s3", cat: "sintomas", q: "¿Has sufrido crisis de ahogo estando tranquila en tu sala o durmiendo?", a: "«Nunca; lejos de los automóviles jamás he tenido una crisis de ansiedad».", key: "Descarta Trastorno de Pánico", isKey: false, cost: 5 },

      { id: "j3_m1", cat: "mental", q: "¿Consideras que tu reacción actual frente a los autos es desproporcionada?", a: "«Sí, sé que miles de personas viajan sin chocar, pero no logro controlar la reacción física de mi cuerpo».", key: "Juicio conservado sobre desproporción del temor", isKey: true, cost: 5 },
      { id: "j3_m2", cat: "mental", q: "Observar estado afectivo y reactividad emocional durante la entrevista.", a: "Eutímica, colaboradora, con humor conservado y sin embotamiento afectivo.", key: "Afecto conservado (descarta TEPT)", isKey: false, cost: 5 },
      { id: "j3_m3", cat: "mental", q: "¿Qué tipo de calzado prefieres usar para caminar largas distancias?", a: "«Usa zapatillas deportivas cómodas».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j3_d1", cat: "medico", q: "Revisar consistencia psicométrica y escalas de validez.", a: "Escalas de validez normales y consistencia clínica plena sin indicadores de simulación.", key: "Sin indicadores de exageración", isKey: true, cost: 5 },
      { id: "j3_d2", cat: "medico", q: "¿Temes que otros te critiquen al manejar o temes únicamente el choque?", a: "«Temo exclusivamente sufrir una colisión; no me preocupa lo que piensen los demás».", key: "Descarta Trastorno de Ansiedad Social", isKey: false, cost: 5 },
      { id: "j3_d3", cat: "medico", q: "¿Evitas otros espacios como plazas, cines, multitudes o trenes?", a: "«No, viajo en tren subterráneo, voy al cine y a centros comerciales sin ningún problema».", key: "Descarta Agorafobia", isKey: false, cost: 5 }
    ]
  },

  // --- 3 INTERMEDIOS ---
  {
    id: "J04",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Secuelas emocionales a 4 meses de asalto bancario",
    demographics: "Mujer · 38 años · Cajera bancaria",
    chiefComplaint: "Evaluación pericial solicitada por fiscalía a los 4 meses de haber sufrido un asalto con arma de fuego en su trabajo.",
    observation: "Sobresalto visible ante ruidos del pasillo, hipervigilancia y voz temblorosa al relatar el suceso.",
    answer: "Trastorno de estrés postraumático",
    category: "Trastornos relacionados con traumas y factores de estrés",
    explanation: "Exposición a amenaza de muerte (Criterio A), >1 mes de síntomas intrusivos (flashbacks/pesadillas), evitación persistente, alteración negativa del ánimo e hiperactivación fisiológica congruente, acreditando daño psíquico.",
    differentials: {
      "Trastorno de estrés agudo": "Se descarta por criterio temporal: han pasado 4 meses continuos, superando el límite de 1 mes.",
      "Trastornos de adaptación": "Existe exposición directa a amenaza de muerte con reviviscencias intrusivas, evitación fóbica e hipervigilancia que superan un ajuste simple.",
      "Fobia específica": "No es solo temor a entrar a un banco; presenta pesadillas, anestesia emocional, culpa e hiperactivación global."
    },
    questions: [
      { id: "j4_a1", cat: "anamnesis", q: "¿Cuánto tiempo ha pasado desde el asalto y cómo era su funcionamiento previo?", a: "«Han pasado 4 meses. Antes trabajaba sin ausencias, dormía bien y tenía vida social activa».", key: "Duración >1 mes + línea base sana", isKey: true, cost: 5 },
      { id: "j4_a2", cat: "anamnesis", q: "¿Qué ocurrió exactamente durante el hecho investigado?", a: "«Fue apuntada directamente en la cabeza con un revólver bajo amenaza explícita de muerte durante 6 minutos».", key: "Exposición directa a amenaza de muerte", isKey: true, cost: 5 },
      { id: "j4_a3", cat: "anamnesis", q: "¿Cuántos años trabajó en esa agencia bancaria?", a: "«Llevaba siete años laborando en la misma sucursal».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j4_s1", cat: "sintomas", q: "¿Qué experimenta por las noches o al pasar cerca de una entidad financiera?", a: "«Despierto sudando reviviendo el clic del revólver en mi sien; rodeo tres cuadras para no ver ningún banco y pedí traslado administrativo».", key: "Intrusión (flashbacks/pesadillas) + evitación", isKey: true, cost: 5 },
      { id: "j4_s2", cat: "sintomas", q: "¿Cómo ha cambiado su vínculo con su familia y su estado emocional diario?", a: "«Siento que estoy desconectada emocionalmente de mi esposo, vivo irritable y me culpo por no haber presionado el botón de alarma antes».", key: "Embotamiento afectivo + culpa postraumática", isKey: false, cost: 5 },
      { id: "j4_s3", cat: "sintomas", q: "¿Tenía temor a espacios cerrados antes de ingresar a trabajar en el banco?", a: "«No, nunca tuvo claustrofobia ni ataques de pánico antes del asalto».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j4_m1", cat: "mental", q: "Observar respuesta autonómica y afectiva durante la narración del hecho.", a: "Taquicardia visible, sudoración palmar, llanto congruente y sobresalto exagerado ante golpes en la puerta.", key: "Hiperactivación y congruencia afectiva", isKey: true, cost: 5 },
      { id: "j4_m2", cat: "mental", q: "Evaluar estructura narrativa y detalles sensoriales del testimonio.", a: "Relato estructurado, con detalles periféricos espontáneos y sin contradicciones cronológicas.", key: "Credibilidad clínica del relato", isKey: false, cost: 5 },
      { id: "j4_m3", cat: "mental", q: "¿Escucha voces fuera de los recuerdos del asalto o siente que la vigilan en casa?", a: "«No, solo son imágenes del robo que aparecen de golpe cuando escucho un ruido fuerte».", key: "Diferencia reviviscencias de psicosis", isKey: false, cost: 5 },

      { id: "j4_d1", cat: "medico", q: "Contrastar con informes de urgencias y escalas de validez psicométrica.", a: "Alta consistencia inter-fuentes y escalas de trauma válidas sin indicadores de sobresimulación.", key: "Consistencia forense acreditada", isKey: true, cost: 5 },
      { id: "j4_d2", cat: "medico", q: "Verificar criterio temporal (4 meses) frente a reacción aguda.", a: "La persistencia de síntomas durante 16 semanas descarta Trastorno de Estrés Agudo.", key: "Cronificación >1 mes confirmada", isKey: false, cost: 5 },
      { id: "j4_d3", cat: "medico", q: "Descartar consumo de sustancias o traumatismo craneal.", a: "Sin consumo de tóxicos ni lesiones neurológicas.", key: "Descarte orgánico/tóxico limpio", isKey: false, cost: 5 }
    ]
  },
  {
    id: "J05",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Perfilamiento en fraude financiero reiterado",
    demographics: "Varón · 29 años · Investigado por estafa agravada",
    chiefComplaint: "Evaluación de personalidad en proceso penal tras crear empresas fachada y defraudar los ahorros de 18 familias.",
    observation: "Encanto superficial, postura relajada, sonrisa socarrona al describir a los agraviados y ausencia total de culpa.",
    answer: "Trastorno de la personalidad antisocial",
    category: "Trastornos de la personalidad",
    explanation: "Patrón dominante de vulneración de los derechos de los demás desde los 15 años (engaño reiterado, estafas, impulsividad, irresponsabilidad y ausencia de remordimiento), con evidencia de Trastorno de la Conducta previo a los 15 años (DSM-5-TR).",
    differentials: {
      "Trastorno de la personalidad narcisista": "El narcisista busca admiración y estatus, pero no presenta necesariamente historial delictivo juvenil (<15 años), impulsividad física ni violación sistemática de la ley.",
      "Trastorno bipolar I": "Sus estafas fueron planificadas fríamente durante meses con pleno juicio de realidad, no durante un episodio maníaco.",
      "Simulación (Malingering - Código Z76.5)": "No está fingiendo síntomas psiquiátricos para evadir responsabilidad; muestra su patrón caracterológico habitual."
    },
    questions: [
      { id: "j5_a1", cat: "anamnesis", q: "Revisar historial escolar y conductual previo a los 15 años de edad.", a: "Expulsado de dos colegios a los 13 y 14 años por hurtos reiterados, falsificación de firmas, peleas y fugas nocturnas.", key: "Evidencia de Trastorno de Conducta <15 años", isKey: true, cost: 5 },
      { id: "j5_a2", cat: "anamnesis", q: "Confirmar edad cronológica actual del evaluado.", a: "Tiene 29 años cumplidos (cumple requisito de edad ≥18 años).", key: "Edad ≥18 años confirmada", isKey: false, cost: 5 },
      { id: "j5_a3", cat: "anamnesis", q: "¿Qué deporte practicaba en las vacaciones de verano?", a: "«Jugaba natación recreativa en el club municipal».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j5_s1", cat: "sintomas", q: "¿Cuál ha sido su trayectoria laboral y financiera en la adultez?", a: "«Nunca sostuvo un empleo formal; usa múltiples alias, incumple deudas y abandona parejas tras obtener dinero».", key: "Engaño reiterado e irresponsabilidad persistente", isKey: true, cost: 5 },
      { id: "j5_s2", cat: "sintomas", q: "Verificar antecedentes policiales o de agresiones físicas previas.", a: "Registra dos denuncias previas por lesiones en riñas callejeras y múltiples infracciones graves de tránsito sin pagar.", key: "Impulsividad y desprecio por normas/seguridad", isKey: false, cost: 5 },
      { id: "j5_s3", cat: "sintomas", q: "¿Sufre episodios de tristeza profunda o miedo al abandono en sus relaciones?", a: "«Para nada, las relaciones duran mientras son útiles y luego paso a otra cosa sin problema».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j5_m1", cat: "mental", q: "¿Qué piensa hoy sobre las 18 familias que perdieron sus ahorros?", a: "«Si fueron tan ingenuos para firmar sin leer la letra pequeña, se merecían perder su dinero; yo solo aproveché la oportunidad».", key: "Ausencia absoluta de remordimiento", isKey: true, cost: 5 },
      { id: "j5_m2", cat: "mental", q: "Observar estilo interpersonal hacia el perito durante la entrevista.", a: "Seductor, manipulador, intenta halagar al evaluador para obtener un informe favorable.", key: "Encanto superficial y manipulación", isKey: false, cost: 5 },
      { id: "j5_m3", cat: "mental", q: "Evaluar reactividad ansiosa ante el proceso penal.", a: "Frialdad afectiva marcada; únicamente expresa fastidio por haber sido denunciado.", key: "Baja reactividad ansiosa", isKey: false, cost: 5 },

      { id: "j5_d1", cat: "medico", q: "Evaluar juicio de realidad y descartar episodios psicóticos o maníacos.", a: "Conserva pleno juicio de realidad, planificación fría y ausencia de psicosis o manía.", key: "Juicio de realidad conservado (imputable)", isKey: true, cost: 5 },
      { id: "j5_d2", cat: "medico", q: "Contrastar con Trastorno Narcisista de la Personalidad.", a: "La presencia documentada de Trastorno de Conducta antes de los 15 años e impulsividad delictiva orienta a Personalidad Antisocial.", key: "Diferencia de Personalidad Narcisista", isKey: false, cost: 5 },
      { id: "j5_d3", cat: "medico", q: "Descartar dependencia química severa como causa única de los delitos.", a: "Toxicológico negativo; los fraudes fueron planificados durante más de un año.", key: "Descarta conducta solo por adicción", isKey: false, cost: 5 }
    ]
  },
  {
    id: "J06",
    difficulty: "intermedio",
    initialTime: 40,
    selectorTitle: "Litigio de custodia y exigencia de trato superior",
    demographics: "Varón · 42 años · Empresario (Evaluación en juzgado de familia)",
    chiefComplaint: "Evaluación pericial en disputa de tenencia; exige custodia exclusiva alegando que «solo alguien de su intelecto superior puede criar a su hijo».",
    observation: "Trato altivo y condescendiente hacia el perito, cuestiona las credenciales del equipo técnico y exige trato preferencial.",
    answer: "Trastorno de la personalidad narcisista",
    category: "Trastornos de la personalidad",
    explanation: "Patrón dominante de grandeza, necesidad de admiración y falta de empatía presente desde la adultez temprana: sentido exagerado de prepotencia, creencia de ser 'especial', explotación interpersonal en el litigio y actitud arrogante (DSM-5-TR).",
    differentials: {
      "Trastorno de la personalidad antisocial": "No tiene historial de Trastorno de Conducta antes de los 15 años ni trayectoria delictiva; su eje es la grandiosidad y búsqueda de admiración.",
      "Trastorno delirante": "Sus ideas de superioridad son sobrevaloradas y caracterológicas (egosintónicas), sin convicciones delirantes bizarras ni ruptura con la realidad.",
      "Trastorno bipolar I": "Es un rasgo estable de personalidad desde la juventud, no un episodio agudo de manía con disminución de necesidad de sueño."
    },
    questions: [
      { id: "j6_a1", cat: "anamnesis", q: "¿Cómo ha sido su patrón relacional y laboral a lo largo de su vida adulta?", a: "«Historial constante de conflictos por exigir privilegios especiales, devaluar subordinados y romper vínculos cuando no recibe admiración».", key: "Patrón persistente de grandiosidad y admiración", isKey: true, cost: 5 },
      { id: "j6_a2", cat: "anamnesis", q: "¿Cómo describe sus logros profesionales y su círculo social?", a: "«Afirma que su empresa revolucionará el continente y que los juzgados comunes no están a su nivel intelectual».", key: "Fantasías de éxito ilimitado + creencia de ser especial", isKey: false, cost: 5 },
      { id: "j6_a3", cat: "anamnesis", q: "¿En qué club social suele jugar tenis los sábados?", a: "«Es socio de un club privado en la zona residencial».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j6_s1", cat: "sintomas", q: "¿Cómo describe las necesidades emocionales de su hijo frente al conflicto parental?", a: "«Mi hijo necesita heredar mi prestigio; lo que sienta su madre o el niño por los cambios de colegio es secundario frente a mi proyecto».", key: "Falta de empatía + instrumentalización del vínculo", isKey: true, cost: 5 },
      { id: "j6_s2", cat: "sintomas", q: "¿Cómo se refiere a la madre del menor y a los abogados durante el proceso?", a: "«Descalifica sistemáticamente a todos considerándolos inferiores y envidiosos de su posición económica».", key: "Actitud arrogante y creencia de ser envidiado", isKey: false, cost: 5 },
      { id: "j6_s3", cat: "sintomas", q: "¿Ha presentado episodios de euforia extrema pasando días sin dormir?", a: "«No, mantiene una rutina de sueño regular de 7 horas y disciplina laboral constante».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j6_m1", cat: "mental", q: "Observar reacción cuando se le señalan inconsistencias en su plan de crianza.", a: "Reacciona con rabia fría y desdén, cuestionando la formación académica del perito.", key: "Hipersensibilidad a la crítica con arrogancia", isKey: true, cost: 5 },
      { id: "j6_m2", cat: "mental", q: "Evaluar juicio de realidad frente a sus ideas de superioridad.", a: "Ideas sobrevaloradas egosintónicas (asumidas como virtud propia), sin delirios psicóticos ni alucinaciones.", key: "Egosintonía caracterológica sin psicosis", isKey: false, cost: 5 },
      { id: "j6_m3", cat: "mental", q: "¿Qué marca de reloj mecánico lleva puesto en la entrevista?", a: "«Lleva un reloj suizo automático».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j6_d1", cat: "medico", q: "Verificar antecedentes conductuales juveniles (<15 años) y historial penal.", a: "Sin antecedentes de Trastorno de Conducta juvenil ni procesos penales por delincuencia.", key: "Descarta Personalidad Antisocial", isKey: true, cost: 5 },
      { id: "j6_d2", cat: "medico", q: "Analizar escalas de validez y deseabilidad social en pruebas de personalidad.", a: "Elevación marcada en escalas de deseabilidad social (proyecta perfección absoluta, opuesto a simulación).", key: "Disimulación / deseabilidad social alta", isKey: false, cost: 5 },
      { id: "j6_d3", cat: "medico", q: "Descartar consumo de estimulantes o alteraciones neurológicas.", a: "Sin consumo de sustancias ni deterioro neurocognitivo.", key: "Descarte orgánico limpio", isKey: false, cost: 5 }
    ]
  },

  // --- 3 AVANZADOS ---
  {
    id: "J07",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Amnesia selectiva y voces tras denuncia penal",
    demographics: "Varón · 34 años · Procesado por apropiación ilícita",
    chiefComplaint: "Solicita inimputabilidad alegando que «escucha voces que le ordenan transferir dinero y sufre amnesia total de los hechos».",
    observation: "Se muestra exageradamente teatral al entrar, mira de reojo las anotaciones del perito y responde con latencia calculada.",
    answer: "Simulación (Malingering - Código Z76.5)",
    category: "Otros problemas que pueden ser objeto de atención clínica (Forense)",
    explanation: "Incentivo externo claro (evadir condena penal de 6 años), discrepancia marcada entre síntomas inverosímiles (amnesia selectiva solo en horario laboral, visiones atípicas) y conducta normal en sala de espera, sumado a fallo en pruebas de validez (SIMS).",
    differentials: {
      "Esquizofrenia": "Ausencia de síntomas negativos (abulia, aplanamiento afectivo), inicio súbito tras la denuncia y síntomas psicóticos atípicos inverosímiles.",
      "Trastorno psicótico breve": "Las pruebas de validez (SIMS) y la conducta normal fuera de entrevista demuestran fabricación intencional.",
      "Trastorno facticio aplicado a uno mismo": "En el trastorno facticio no hay incentivo externo; aquí busca directamente evitar la cárcel."
    },
    questions: [
      { id: "j7_a1", cat: "anamnesis", q: "Verificar historial médico y psiquiátrico previo al proceso judicial.", a: "No registra ninguna atención en salud mental ni hospitalización en los 34 años previos a la denuncia.", key: "Sin historial previo al litigio", isKey: true, cost: 5 },
      { id: "j7_a2", cat: "anamnesis", q: "¿Cuándo reportó por primera vez las supuestas voces y la amnesia?", a: "Exactamente dos días después de que la auditoría interna descubriera el desfalco y lo denunciara.", key: "Aparición oportunista tras denuncia penal", isKey: false, cost: 5 },
      { id: "j7_a3", cat: "anamnesis", q: "¿Qué modelo de automóvil conducía hace cinco años?", a: "«Tenía un sedán gris de cuatro puertas».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "j7_s1", cat: "sintomas", q: "¿Cómo son exactamente esas visiones y en qué momentos pierde la memoria?", a: "«Veo un hombre de negro que borra mi memoria únicamente de lunes a viernes entre las 9 y las 5 en la oficina».", key: "Síntomas inverosímiles clínicamente", isKey: true, cost: 5 },
      { id: "j7_s2", cat: "sintomas", q: "Evaluar presencia de abulia, alogia o deterioro del autocuidado.", a: "Ninguno; mantiene su vida social, viste impecable y gestiona sus cuentas personales con normalidad.", key: "Ausencia de síntomas negativos reales", isKey: false, cost: 5 },
      { id: "j7_s3", cat: "sintomas", q: "¿Qué desayunó antes de acudir a la citación en el instituto forense?", a: "«Tomó café con tostadas en una cafetería cercana».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j7_m1", cat: "mental", q: "Contrastar conducta en sala de espera con resultados del test de validez (SIMS).", a: "En sala de espera chatea con normalidad; en el test SIMS puntúa muy por encima del punto de corte de exageración.", key: "Inconsistencia + fallo en pruebas de validez", isKey: true, cost: 5 },
      { id: "j7_m2", cat: "mental", q: "Observar coherencia del lenguaje cuando habla de temas ajenos al delito.", a: "Discurso fluido, lógico, bien organizado y sin signos de desorganización cognitiva.", key: "Disociación selectiva artificial", isKey: false, cost: 5 },
      { id: "j7_m3", cat: "mental", q: "Observar reacción al señalar contradicciones en su relato.", a: "Se pone a la defensiva y añade rápidamente nuevos síntomas aún más dramáticos.", key: "Escalada sintomática ante confrontación", isKey: false, cost: 5 },

      { id: "j7_d1", cat: "medico", q: "Confirmar situación procesal e incentivo externo del evaluado.", a: "Enfrenta una pena efectiva de 6 años de prisión si es hallado penalmente responsable.", key: "Incentivo externo objetivo (evadir cárcel)", isKey: true, cost: 5 },
      { id: "j7_d2", cat: "medico", q: "Diferenciar frente a Trastorno Facticio.", a: "La presencia de un beneficio legal externo claro descarta Trastorno Facticio.", key: "Diferencia Simulación vs. Facticio", isKey: false, cost: 5 },
      { id: "j7_d3", cat: "medico", q: "Revisar resonancia cerebral y trazabilidad de las operaciones bancarias.", a: "Neuroimagen normal; registros demuestran ingreso de claves dinámicas complejas sin error durante las transferencias.", key: "Capacidad ejecutiva intacta durante el hecho", isKey: false, cost: 5 }
    ]
  },
  {
    id: "J08",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Supuesta demencia incapacitante en litigio civil",
    demographics: "Mujer · 41 años · Exadministradora en litigio civil",
    chiefComplaint: "Demanda indemnización millonaria alegando que un memorándum de llamada de atención le causó «demencia y psicosis incapacitante».",
    observation: "Responde «no sé» a preguntas elementales (su edad o cuántos dedos tiene una mano), pero maneja con destreza los plazos de su demanda.",
    answer: "Simulación (Malingering - Código Z76.5)",
    category: "Otros problemas que pueden ser objeto de atención clínica (Forense)",
    explanation: "En peritaje civil/laboral, las respuestas aproximadas absurdas ('efectos Ganser'), la discrepancia entre supuesta incapacidad cognitiva severa y su manejo legal estratégico, el fallo por debajo del azar en test de esfuerzo (TOMM) y el incentivo económico confirman Simulación.",
    differentials: {
      "Trastorno de síntomas somáticos": "No existe preocupación genuina por síntomas físicos, sino fabricación deliberada de fallos cognitivos absurdos.",
      "Trastornos de adaptación": "Un memorándum puede causar malestar adaptativo, pero nunca demencia; el fallo por debajo del azar demuestra intencionalidad.",
      "Esquizofrenia": "Ausencia de historia psicótica real y presencia de manipulación consciente orientada a indemnización."
    },
    questions: [
      { id: "j8_a1", cat: "anamnesis", q: "Revisar pretensión económica de la demanda civil vigente.", a: "Solicita una indemnización millonaria por incapacidad permanente total tras ser desvinculada por bajo rendimiento.", key: "Incentivo económico directo en litigio civil", isKey: true, cost: 5 },
      { id: "j8_a2", cat: "anamnesis", q: "Verificar cómo acudió y se registró en la sede pericial.", a: "Llegó puntual sola en transporte público, presentó su DNI y firmó el registro sin asistencia.", key: "Autonomía incompatibe con demencia severa", isKey: false, cost: 5 },
      { id: "j8_a3", cat: "anamnesis", q: "¿De qué color era la carpeta donde archivaba las facturas en su oficina?", a: "«Usaba archivadores de palanca color negro».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "j8_s1", cat: "sintomas", q: "Analizar puntuación en prueba de esfuerzo cognitivo y memoria forzada (TOMM).", a: "Obtiene puntuaciones significativamente inferiores al azar (22%), indicador clásico de fallo deliberado.", key: "Fallo por debajo del azar en test de esfuerzo (TOMM)", isKey: true, cost: 5 },
      { id: "j8_s2", cat: "sintomas", q: "Evaluar verosimilitud clínica entre el estresor laboral y el cuadro alegado.", a: "Un memorándum administrativo carece de mecanismo neurobiológico para generar un síndrome demencial.", key: "Inverosimilitud etiológica del cuadro", isKey: false, cost: 5 },
      { id: "j8_s3", cat: "sintomas", q: "¿Qué calzado deportivo usa cuando sale a caminar por su barrio?", a: "«Usa zapatillas blancas».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j8_m1", cat: "mental", q: "Contrastar rendimiento en cálculo básico frente al manejo de su expediente.", a: "Afirma no saber cuánto es 2+2, pero corrige con precisión al perito sobre la fecha y folio de su audiencia.", key: "Discrepancia flagrante en rendimiento cognitivo", isKey: true, cost: 5 },
      { id: "j8_m2", cat: "mental", q: "Evaluar presencia de signos corticales reales (afasia, apraxia, agnosia).", a: "Ninguno; articula frases complejas con sintaxis perfecta cuando discute montos indemnizatorios.", key: "Ausencia de signos neurológicos reales", isKey: false, cost: 5 },
      { id: "j8_m3", cat: "mental", q: "Observar actitud emocional frente a sus supuestos fallos de memoria.", a: "Actitud teatral y mirada atenta a la reacción del examinador.", key: "Teatralidad clínica", isKey: false, cost: 5 },

      { id: "j8_d1", cat: "medico", q: "Revisar resonancia magnética cerebral y evaluación neurológica.", a: "Neuroimagen y examen neurológico completamente normales sin atrofia ni lesiones.", key: "Descarte neurológico limpio", isKey: true, cost: 5 },
      { id: "j8_d2", cat: "medico", q: "Diferenciar frente a Trastorno de Síntomas Neurológicos Funcionales.", a: "El rendimiento inferior al azar en elección forzada y el incentivo económico acreditan intención consciente.", key: "Descarta trastorno funcional inconsciente", isKey: false, cost: 5 },
      { id: "j8_d3", cat: "medico", q: "Verificar consumo de sedantes o psicofármacos.", a: "No toma medicación sedante ni psicotrópicos.", key: "Descarte farmacológico", isKey: false, cost: 5 }
    ]
  },
  {
    id: "J09",
    difficulty: "avanzado",
    initialTime: 35,
    selectorTitle: "Daños a propiedad por sospecha de espionaje vecinal",
    demographics: "Varón · 46 años · Ingeniero civil (Procesado por daños)",
    chiefComplaint: "Evaluación de imputabilidad tras destruir las cámaras de seguridad de su edificio alegando que «un consorcio internacional intercepta sus planos mediante microondas».",
    observation: "Discurso lógico, estructurado y verosímil en cualquier tema ajeno a la trama persecutoria; tono grave, suspicaz y sin teatralidad.",
    answer: "Trastorno delirante",
    category: "Espectro de la esquizofrenia y otros trastornos psicóticos",
    explanation: "Presencia de delirio sistematizado (tipo persecutorio) durante ≥1 mes con funcionamiento psicosocial preservado fuera del impacto del delirio, sin alucinaciones prominentes ni desorganización (lo que descarta Esquizofrenia y Simulación, pues rechaza estar enfermo).",
    differentials: {
      "Simulación (Malingering - Código Z76.5)": "Rechaza indignado la estrategia de inimputabilidad de su abogado, insiste en estar cuerdo y sus escalas de validez son normales.",
      "Esquizofrenia": "Mantiene lenguaje coherente, desempeño profesional intacto y ausencia de alucinaciones o síntomas negativos.",
      "Trastorno de la personalidad antisocial": "No actuó por lucro o desprecio delictivo, sino bajo el influjo directo de una convicción delirante persecutoria."
    },
    questions: [
      { id: "j9_a1", cat: "anamnesis", q: "¿Desde cuándo sostiene estas creencias y cómo ha sido su desempeño laboral?", a: "«Desde hace 14 meses lleva cuadernos detallados sobre el supuesto espionaje, aunque siguió ejerciendo como ingeniero sin desorganización».", key: "Delirio sistematizado ≥1 mes + funcionamiento conservado", isKey: true, cost: 5 },
      { id: "j9_a2", cat: "anamnesis", q: "Indagar sobre rasgos previos de personalidad antes del inicio de la trama.", a: "Siempre fue reservado y meticuloso, pero la convicción persecutoria estructurada inició hace poco más de un año.", key: "Evolución crónica encapsulada", isKey: false, cost: 5 },
      { id: "j9_a3", cat: "anamnesis", q: "¿En qué universidad obtuvo su colegiatura profesional hace veinte años?", a: "«Se graduó en una universidad estatal de la capital».", key: "", isKey: false, isIrrelevant: true, cost: 8 },

      { id: "j9_s1", cat: "sintomas", q: "Evaluar presencia de voces comentadoras, incoherencia verbal o afecto aplanado.", a: "Niega voces; su pensamiento es lógico fuera del tema persecutorio y su afectividad es congruente con su convicción.", key: "Sin síntomas activos de Esquizofrenia", isKey: true, cost: 5 },
      { id: "j9_s2", cat: "sintomas", q: "¿Por qué decidió destruir exactamente las cámaras de seguridad del edificio?", a: "«Porque eran transmisores camuflados que robaban mis cálculos estructurales; actué en legítima defensa de mi mente».", key: "Nexo causal directo entre delirio y hecho", isKey: true, cost: 5 },
      { id: "j9_s3", cat: "sintomas", q: "¿Qué marca de herramientas utilizó para retirar los dispositivos?", a: "«Usó un destornillador y una escalera doméstica».", key: "", isKey: false, isIrrelevant: true, cost: 5 },

      { id: "j9_m1", cat: "mental", q: "¿Qué opina usted de que su abogado solicite inimputabilidad por enfermedad mental?", a: "«Me parece una traición; estoy perfectamente cuerdo y exijo que el fiscal perite esas cámaras en lugar de evaluarme a mí».", key: "Rechaza rol de enfermo (descarta Simulación)", isKey: true, cost: 5 },
      { id: "j9_m2", cat: "mental", q: "Analizar escalas de validez de síntomas (SIMS / MMPI-2).", a: "Escalas de exageración normales; elevación genuina y consistente en ideación persecutoria.", key: "Perfil psicométrico genuino sin simulación", isKey: false, cost: 5 },
      { id: "j9_m3", cat: "mental", q: "Evaluar orientación, memoria y capacidad de abstracción.", a: "Funciones cognitivas superiores intactas.", key: "Cognición preservada", isKey: false, cost: 5 },

      { id: "j9_d1", cat: "medico", q: "Revisar toxicológico y neuroimagen cerebral.", a: "Toxicológico negativo y resonancia cerebral sin lesiones estructurales ni deterioro vascular.", key: "Descarte orgánico y tóxico limpio", isKey: true, cost: 5 },
      { id: "j9_d2", cat: "medico", q: "Contrastar frente a sospecha caracterológica no psicótica.", a: "No es mera desconfianza generalizada, sino una creencia falsa, fija e irreductible de conspiración tecnológica.", key: "Convicción delirante irreductible", isKey: false, cost: 5 },
      { id: "j9_d3", cat: "medico", q: "Descartar episodio maníaco con síntomas psicóticos.", a: "No presenta euforia, verborrea ni disminución de necesidad de sueño.", key: "Descarta Bipolaridad", isKey: false, cost: 5 }
    ]
  }
];