(() => {
  const AREAS = ["clinica", "juridica", "infanto", "neuro"];
  const AREA_THEMES = {
    clinica: {
      svg: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M12 11v6M9 14h6"/></svg>',
      title: "Módulo: Psicología Clínica y Salud Mental",
      desc: "Objetivo: Evaluar síntomas afectivos, ansiosos, psicóticos y de personalidad en adultos. Prioriza cuándo empezaron, cuánto duran, cómo afectan su vida diaria y qué otros trastornos descartar según el DSM-5-TR.",
      text: "text-blue-400",
      bannerBorder: "border-l-blue-500",
      borderHover: "hover:border-blue-400/70",
      badgeBg: "bg-blue-500/15 text-blue-300 border-blue-500/35",
      tabBg: "bg-blue-600",
      iconBox: "w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/35 text-blue-400 flex items-center justify-center shrink-0 mt-0.5 shadow-inner transition-colors duration-300"
    },
    juridica: {
      svg: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 13-7.5 7.5c-.83.83-2.17.83-3 0a2.12 2.12 0 0 1 0-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/></svg>',
      title: "Módulo: Psicología Jurídica y Forense",
      desc: "Objetivo: Valorar daño psíquico, credibilidad del testimonio y detección de simulación (fingimiento de síntomas). Contrasta la coherencia del relato, pruebas de validez e incentivos legales o económicos.",
      text: "text-orange-400",
      bannerBorder: "border-l-orange-500",
      borderHover: "hover:border-orange-400/70",
      badgeBg: "bg-orange-500/15 text-orange-300 border-orange-500/35",
      tabBg: "bg-orange-600",
      iconBox: "w-11 h-11 rounded-xl bg-orange-500/15 border border-orange-500/35 text-orange-400 flex items-center justify-center shrink-0 mt-0.5 shadow-inner transition-colors duration-300"
    },
    infanto: {
      svg: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      title: "Módulo: Psicología Infanto-Juvenil y del Neurodesarrollo",
      desc: "Objetivo: Identificar trastornos del neurodesarrollo, conducta y estado de ánimo en niños y adolescentes. Revisa a qué edad aparecieron los signos, si ocurren en casa y en el colegio, y su etapa de desarrollo.",
      text: "text-emerald-400",
      bannerBorder: "border-l-emerald-500",
      borderHover: "hover:border-emerald-400/70",
      badgeBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/35",
      tabBg: "bg-emerald-600",
      iconBox: "w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 shadow-inner transition-colors duration-300"
    },
    neuro: {
      svg: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/></svg>',
      title: "Módulo: Neuropsicología Clínica",
      desc: "Objetivo: Diferenciar trastornos neurocognitivos mayores y leves (Alzheimer, frontotemporal, vascular, cuerpos de Lewy). Evalúa qué funciones mentales fallan, cómo avanzan en el tiempo y qué muestran los exámenes médicos.",
      text: "text-purple-400",
      bannerBorder: "border-l-purple-400",
      borderHover: "hover:border-purple-400/70",
      badgeBg: "bg-purple-500/15 text-purple-300 border-purple-500/35",
      tabBg: "bg-purple-600",
      iconBox: "w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-500/35 text-purple-400 flex items-center justify-center shrink-0 mt-0.5 shadow-inner transition-colors duration-300"
    }
  };

  const TUTORIAL_STEPS = [
    {
      icon: "🎯",
      title: "1. Elige tu Módulo y Nivel de Complejidad",
      body: "En la barra superior selecciona una de las 4 especialidades (Clínica, Jurídica, Infanto-Juvenil o Neuropsicología). Cada módulo te indica qué aspectos priorizar, y puedes filtrar los casos entre Básico, Intermedio o Difícil."
    },
    {
      icon: "⏱️",
      title: "2. Administra tus Minutos de Sesión",
      body: "El tiempo NO corre mientras lees o piensas: es tu presupuesto de consulta (45 min en Básico, 40 min en Intermedio y 35 min en Difícil). Cada pregunta que seleccionas en el expediente consume 5 minutos. Elige con criterio clínico."
    },
    {
      icon: "🤝",
      title: "3. Cuida la Alianza Terapéutica (Rapport)",
      body: "El retrato del paciente reacciona a tus preguntas: las preguntas clave fortalecen el vínculo (+10%), mientras que las preguntas secundarias o poco discriminantes lo reducen (-18%) y activan una orientación DSM-5-TR."
    },
    {
      icon: "🏆",
      title: "4. Formula el Diagnóstico (¡Puedes usar siglas!)",
      body: "Cuando tengas suficiente información, escribe el trastorno o su sigla (ej. TEA, TDAH, TOC, TEPT, TAG) en el buscador para orientarte y selecciona la opción correcta."
    }
  ];

  const USER_BADGES = [
    { id: "psi", icon: "Ψ", isSerif: true },
    { id: "neuro", icon: "🧠", isSerif: false },
    { id: "forense", icon: "⚖️", isSerif: false },
    { id: "infanto", icon: "🌱", isSerif: false },
    { id: "clinica", icon: "🩺", isSerif: false },
    { id: "etica", icon: "🛡️", isSerif: false }
  ];

  const BADGE_COLORS = {
    blue: { ring: "bg-blue-500/20 border-blue-400/60 text-blue-300", roleText: "text-blue-400", dot: "bg-blue-500" },
    emerald: { ring: "bg-emerald-500/20 border-emerald-400/60 text-emerald-300", roleText: "text-emerald-400", dot: "bg-emerald-500" },
    amber: { ring: "bg-amber-500/20 border-amber-400/60 text-amber-300", roleText: "text-amber-400", dot: "bg-amber-500" },
    violet: { ring: "bg-violet-500/20 border-violet-400/60 text-violet-300", roleText: "text-violet-400", dot: "bg-violet-500" },
    rose: { ring: "bg-rose-500/20 border-rose-400/60 text-rose-300", roleText: "text-rose-400", dot: "bg-rose-500" }
  };

  const FALLBACK_DSM_DISORDERS = [
    { name: "Trastorno depresivo mayor", aliases: ["tdm", "depresion mayor", "depresion"] },
    { name: "Trastorno depresivo persistente (distimia)", aliases: ["tdp", "distimia"] },
    { name: "Trastorno bipolar I", aliases: ["tb1", "bipolar i"] },
    { name: "Trastorno bipolar II", aliases: ["tb2", "bipolar ii"] },
    { name: "Trastorno de ansiedad generalizada", aliases: ["tag", "ansiedad generalizada"] },
    { name: "Trastorno de pánico", aliases: ["panico", "trastorno de panico"] },
    { name: "Trastorno de ansiedad social (fobia social)", aliases: ["tas", "fobia social"] },
    { name: "Trastorno obsesivo-compulsivo", aliases: ["toc"] },
    { name: "Trastorno de estrés postraumático", aliases: ["tept"] },
    { name: "Trastorno del espectro del autismo", aliases: ["tea", "autismo"] },
    { name: "Trastorno por déficit de atención con hiperactividad", aliases: ["tdah"] },
    { name: "Trastorno neurocognitivo mayor debido a enfermedad de Alzheimer", aliases: ["alzheimer", "tnc mayor alzheimer"] },
    { name: "Trastorno neurocognitivo mayor frontotemporal", aliases: ["dft", "frontotemporal"] },
    { name: "Trastorno neurocognitivo mayor vascular", aliases: ["demencia vascular", "tnc vascular"] },
    { name: "Simulación", aliases: ["simulacion", "fingimiento"] }
  ];

  let currentArea = "clinica";
  let currentDifficulty = "basico";
  let currentCase = null;
  let currentCat = "anamnesis";
  let askedIds = new Set();
  let discoveredKeys = [];
  let initialSessionTime = 45;
  let timeLeft = 45;
  let gameOver = false;
  let isTyping = false;
  let rapport = 75;
  let tutIndex = 0;

  const defaultProfile = { name: "Jorge Fernández", role: "Psicólogo/a Clínico/a", badgeId: "psi", color: "blue" };
  const state = JSON.parse(localStorage.getItem("clinidle_state_v7") || JSON.stringify({ solved: {}, streak: 0, seenTutorial: false, profile: defaultProfile, theme: "dark" }));
  state.profile = { ...defaultProfile, ...(state.profile || {}) };
  let draftProfile = { ...state.profile };

  function saveState() {
    localStorage.setItem("clinidle_state_v7", JSON.stringify(state));
  }

  // --- SELECTOR DE AMBIENTE (NOCTURNO / DIURNO) ---
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  function applyTheme(mode) {
    const isLight = mode === "light";
    document.body.classList.toggle("light-theme", isLight);
    if (themeToggleBtn) {
      themeToggleBtn.textContent = isLight ? "☀️" : "🌙";
      themeToggleBtn.title = isLight ? "Cambiar a Modo Nocturno" : "Cambiar a Modo Diurno";
    }
  }
  applyTheme(state.theme || "dark");

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      state.theme = document.body.classList.contains("light-theme") ? "dark" : "light";
      saveState();
      applyTheme(state.theme);
    });
  }

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function getTimeByDifficulty(diff) {
    if (diff === "intermedio") return 40;
    if (diff === "avanzado") return 35;
    return 45;
  }

  function getLevelCaseNumber(caseObj) {
    if (!caseObj) return "01";
    const allList = (window.CASES_BY_AREA && window.CASES_BY_AREA[currentArea]) || [];
    const sameDiffList = allList.filter(c => c.difficulty === caseObj.difficulty);
    const idx = sameDiffList.findIndex(c => c.id === caseObj.id);
    return String((idx >= 0 ? idx : 0) + 1).padStart(2, "0");
  }

  const caseSelector = document.getElementById("caseSelector");
  const timerDisplay = document.getElementById("timerDisplay");
  const timerBar = document.getElementById("timerBar");
  const timerBox = document.getElementById("timerBox");
  const timerTextWrap = document.getElementById("timerTextWrap");
  const streakCount = document.getElementById("streakCount");
  const questionsList = document.getElementById("questionsList");
  const logContainer = document.getElementById("logContainer");
  const diagnosisInput = document.getElementById("diagnosisInput");
  const autocompleteList = document.getElementById("autocompleteList");
  const resultPanel = document.getElementById("resultPanel");
  const evidenceTags = document.getElementById("evidenceTags");

  // --- INDICADORES FLOTANTES SOBRIOS ---
  function spawnFloatingBadge(containerEl, text, variant) {
    if (!containerEl) return;
    const badge = document.createElement("span");
    const styles = {
      time: "bg-slate-900/95 border border-amber-500/45 text-amber-300",
      positive: "bg-slate-900/95 border border-emerald-500/50 text-emerald-300",
      negative: "bg-slate-900/95 border border-rose-500/50 text-rose-300"
    };
    badge.className = `impact-badge absolute -top-3 right-2 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold shadow-md pointer-events-none z-50 ${styles[variant] || styles.time}`;
    badge.textContent = text;
    containerEl.appendChild(badge);
    setTimeout(() => badge.remove(), 1800);
  }

  function renderClosingRubric(won) {
    const slot = document.getElementById("closingRubricSlot");
    if (!slot || !currentCase) return;

    const keyQuestions = (currentCase.questions || []).filter(q => q.isKey && q.key);
    const foundKeys = keyQuestions.filter(q => askedIds.has(q.id)).map(q => q.key);
    const missedKeys = keyQuestions.filter(q => !askedIds.has(q.id)).map(q => q.key);
    const irrelevantAsked = (currentCase.questions || []).filter(q => q.isIrrelevant && askedIds.has(q.id)).length;
    const timeUsed = Math.max(0, initialSessionTime - timeLeft);
    const totalKeys = keyQuestions.length;
    const ratio = totalKeys > 0 ? foundKeys.length / totalKeys : 1;

    let clinicalGrade = "En desarrollo";
    let gradeBadgeClass = "bg-amber-500/15 text-amber-400 border-amber-500/35";
    let clinicalTakeaway = "Revisa los criterios clave omitidos para afinar el diferencial en futuras consultas.";

    if (won && ratio >= 0.75 && irrelevantAsked === 0 && rapport >= 60) {
      clinicalGrade = "Precisión clínica sobresaliente";
      gradeBadgeClass = "bg-emerald-500/15 text-emerald-400 border-emerald-500/35";
      clinicalTakeaway = "Recogiste la mayoría de hallazgos discriminantes con economía de tiempo y cuidando la alianza.";
    } else if (won && ratio >= 0.5) {
      clinicalGrade = "Formulación consistente";
      gradeBadgeClass = "bg-blue-500/15 text-blue-400 border-blue-500/35";
      clinicalTakeaway = "Llegaste al diagnóstico correcto; revisar los puntos pendientes fortalecerá tu seguridad diferencial.";
    } else if (!won && ratio < 0.5) {
      clinicalGrade = "Indagación incompleta";
      gradeBadgeClass = "bg-rose-500/15 text-rose-400 border-rose-500/35";
      clinicalTakeaway = "Faltaron criterios clave de evolución, síntomas nucleares o descarte antes de concluir.";
    }

    const foundHtml = foundKeys.length > 0
      ? foundKeys.map(k => `<span class="inline-block px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-medium">✓ ${k}</span>`).join(" ")
      : `<span class="text-[11px] theme-dim italic">Ninguno registrado.</span>`;

    const missedHtml = missedKeys.length > 0
      ? missedKeys.map(k => `<span class="inline-block px-2 py-0.5 rounded-md bg-slate-800/70 border border-slate-700/70 text-slate-300 text-[10px]">• ${k}</span>`).join(" ")
      : `<span class="text-[11px] text-emerald-400 font-medium">¡Cubriste todos los criterios clave del caso!</span>`;

    slot.innerHTML = `
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] font-extrabold uppercase tracking-wider theme-muted">📊 Resumen de cierre · Rúbrica clínica</span>
        <span class="px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${gradeBadgeClass}">${clinicalGrade}</span>
      </div>

      <div class="grid grid-cols-3 gap-2 text-center">
        <div class="p-2 rounded-lg bg-slate-900/80 border border-slate-800/80">
          <div class="text-xs font-mono font-bold text-emerald-400">${foundKeys.length}/${totalKeys}</div>
          <div class="text-[10px] text-slate-400">Criterios clave</div>
        </div>
        <div class="p-2 rounded-lg bg-slate-900/80 border border-slate-800/80">
          <div class="text-xs font-mono font-bold text-slate-200">${timeUsed}/${initialSessionTime}m</div>
          <div class="text-[10px] text-slate-400">Tiempo usado</div>
        </div>
        <div class="p-2 rounded-lg bg-slate-900/80 border border-slate-800/80">
          <div class="text-xs font-mono font-bold ${irrelevantAsked === 0 ? "text-emerald-400" : "text-amber-400"}">${irrelevantAsked}</div>
          <div class="text-[10px] text-slate-400">Preg. secundarias</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-0.5">
        <div class="space-y-1">
          <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Hallazgos incorporados</div>
          <div class="flex flex-wrap gap-1.5">${foundHtml}</div>
        </div>

        <div class="space-y-1">
          <div class="text-[10px] font-bold uppercase tracking-wider theme-dim">Criterios clave no indagados</div>
          <div class="flex flex-wrap gap-1.5">${missedHtml}</div>
        </div>
      </div>

      <p class="text-[11px] theme-muted leading-relaxed pt-2 border-t border-slate-700/40">
        <strong class="theme-strong">Síntesis formativa:</strong> ${clinicalTakeaway}
      </p>
    `;
  }

  // --- TUTORIAL ---
  const tutorialModal = document.getElementById("tutorialModal");
  function renderTutorialStep() {
    const step = TUTORIAL_STEPS[tutIndex];
    document.getElementById("tutorialStepContent").innerHTML = `
      <div class="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-400/35 flex items-center justify-center text-2xl">${step.icon}</div>
      <h4 class="text-base font-extrabold theme-strong">${step.title}</h4>
      <p class="text-xs theme-muted leading-relaxed">${step.body}</p>
    `;
    const dots = document.getElementById("tutorialDots");
    dots.innerHTML = "";
    TUTORIAL_STEPS.forEach((_, i) => {
      const d = document.createElement("span");
      d.className = i === tutIndex ? "w-5 h-1.5 rounded-full bg-blue-400 transition-all" : "w-1.5 h-1.5 rounded-full bg-slate-600";
      dots.appendChild(d);
    });
    document.getElementById("prevTutBtn").style.visibility = tutIndex === 0 ? "hidden" : "visible";
    document.getElementById("nextTutBtn").textContent = tutIndex === TUTORIAL_STEPS.length - 1 ? "¡Comenzar a evaluar!" : "Siguiente →";
  }

  function closeTutorial() {
    state.seenTutorial = true;
    saveState();
    tutorialModal.classList.add("hidden");
  }

  document.getElementById("openTutorialBtn").addEventListener("click", () => {
    tutIndex = 0;
    renderTutorialStep();
    tutorialModal.classList.remove("hidden");
  });
  document.getElementById("closeTutorialBtn").addEventListener("click", closeTutorial);
  document.getElementById("prevTutBtn").addEventListener("click", () => { if (tutIndex > 0) { tutIndex--; renderTutorialStep(); } });
  document.getElementById("nextTutBtn").addEventListener("click", () => {
    if (tutIndex < TUTORIAL_STEPS.length - 1) { tutIndex++; renderTutorialStep(); } else { closeTutorial(); }
  });

  // --- CREDENCIAL ---
  function updateUserCredentialUI() {
    const badgeObj = USER_BADGES.find(b => b.id === state.profile.badgeId) || USER_BADGES[0];
    const colorObj = BADGE_COLORS[state.profile.color] || BADGE_COLORS.blue;

    const headerBadge = document.getElementById("headerUserBadge");
    headerBadge.textContent = badgeObj.icon;
    headerBadge.className = `w-8 h-8 rounded-full border flex items-center justify-center text-sm font-bold shrink-0 ${badgeObj.isSerif ? "font-serif" : ""} ${colorObj.ring}`;

    document.getElementById("userDisplayName").textContent = state.profile.name || "Jorge Fernández";
    const roleEl = document.getElementById("userDisplayRole");
    roleEl.textContent = state.profile.role;
    roleEl.className = `block text-[10.5px] font-medium ${colorObj.roleText}`;
  }

  function renderProfileModalControls() {
    const badgeObj = USER_BADGES.find(b => b.id === draftProfile.badgeId) || USER_BADGES[0];
    const colorObj = BADGE_COLORS[draftProfile.color] || BADGE_COLORS.blue;

    const prevCircle = document.getElementById("previewBadgeCircle");
    prevCircle.textContent = badgeObj.icon;
    prevCircle.className = `w-11 h-11 rounded-xl border-2 flex items-center justify-center text-xl font-bold shrink-0 ${badgeObj.isSerif ? "font-serif" : ""} ${colorObj.ring}`;
    document.getElementById("previewNameText").textContent = draftProfile.name || "Jorge Fernández";
    const prevRole = document.getElementById("previewRoleText");
    prevRole.textContent = draftProfile.role;
    prevRole.className = `text-[11px] truncate mt-0.5 ${colorObj.roleText}`;

    const badgeGrid = document.getElementById("badgeGrid");
    badgeGrid.innerHTML = "";
    USER_BADGES.forEach(b => {
      const selected = b.id === draftProfile.badgeId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = selected
        ? `h-11 rounded-xl bg-slate-800 border-2 border-blue-400/80 flex items-center justify-center text-xl ${b.isSerif ? "font-serif font-bold text-blue-300" : ""} shadow-sm`
        : `h-11 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-slate-500 flex items-center justify-center text-xl ${b.isSerif ? "font-serif font-bold text-slate-300" : ""} transition`;
      btn.textContent = b.icon;
      btn.onclick = () => { draftProfile.badgeId = b.id; renderProfileModalControls(); };
      badgeGrid.appendChild(btn);
    });

    const colorGrid = document.getElementById("colorGrid");
    colorGrid.innerHTML = "";
    Object.entries(BADGE_COLORS).forEach(([key, cfg]) => {
      const selected = key === draftProfile.color;
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `w-7 h-7 rounded-full ${cfg.dot} transition ${selected ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110" : "opacity-75 hover:opacity-100"}`;
      dot.onclick = () => { draftProfile.color = key; renderProfileModalControls(); };
      colorGrid.appendChild(dot);
    });
  }

  const profileModal = document.getElementById("profileModal");
  const profileNameInput = document.getElementById("profileNameInput");
  const profileRoleSelect = document.getElementById("profileRoleSelect");

  document.getElementById("openProfileBtn").addEventListener("click", () => {
    draftProfile = { ...state.profile };
    profileNameInput.value = draftProfile.name || "Jorge Fernández";
    profileRoleSelect.value = draftProfile.role;
    renderProfileModalControls();
    profileModal.classList.remove("hidden");
  });
  profileNameInput.addEventListener("input", () => {
    draftProfile.name = profileNameInput.value.trim() || "Jorge Fernández";
    document.getElementById("previewNameText").textContent = draftProfile.name;
  });
  profileRoleSelect.addEventListener("change", () => {
    draftProfile.role = profileRoleSelect.value;
    document.getElementById("previewRoleText").textContent = draftProfile.role;
  });
  document.getElementById("closeProfileBtn").addEventListener("click", () => profileModal.classList.add("hidden"));
  document.getElementById("saveProfileBtn").addEventListener("click", () => {
    state.profile = { ...draftProfile };
    saveState();
    updateUserCredentialUI();
    profileModal.classList.add("hidden");
  });

  // --- TIEMPO Y MÓDULO ---
  function updateTimerUI() {
    timerDisplay.textContent = timeLeft;
    const pct = Math.max(0, Math.min(100, Math.round((timeLeft / initialSessionTime) * 100)));
    timerBar.style.width = `${pct}%`;

    if (timeLeft > 15) {
      timerBox.className = "relative px-4 py-2 rounded-xl bg-gradient-to-b from-emerald-950/35 to-slate-950/95 border border-emerald-500/35 flex items-center gap-3 min-w-[175px]";
      timerTextWrap.className = "text-sm font-mono font-black text-emerald-400 whitespace-nowrap";
      timerBar.className = "h-full bg-emerald-400 transition-all duration-300 rounded-full";
    } else if (timeLeft > 0) {
      timerBox.className = "relative px-4 py-2 rounded-xl bg-gradient-to-b from-amber-950/40 to-slate-950/95 border border-amber-500/50 flex items-center gap-3 min-w-[175px]";
      timerTextWrap.className = "text-sm font-mono font-black text-amber-400 whitespace-nowrap";
      timerBar.className = "h-full bg-amber-400 transition-all duration-300 rounded-full";
    } else {
      timerBox.className = "relative px-4 py-2 rounded-xl bg-gradient-to-b from-rose-950/50 to-slate-950/95 border border-rose-500/60 flex items-center gap-3 min-w-[175px]";
      timerTextWrap.className = "text-sm font-mono font-black text-rose-400 whitespace-nowrap";
      timerBar.className = "h-full bg-rose-500 transition-all duration-300 rounded-full";
    }
  }

  function updateModuleBanner() {
    const theme = AREA_THEMES[currentArea] || AREA_THEMES.clinica;
    const banner = document.getElementById("moduleBanner");
    banner.className = `relative z-10 glass-panel rounded-2xl px-4 py-3.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 border-l-4 ${theme.bannerBorder} transition-colors duration-300`;

    const iconBox = document.getElementById("moduleIconBox");
    iconBox.innerHTML = theme.svg;
    iconBox.className = theme.iconBox;

    const titleEl = document.getElementById("moduleTitle");
    titleEl.textContent = theme.title;
    titleEl.className = `text-base font-extrabold ${theme.text} tracking-tight`;
    document.getElementById("moduleDescription").textContent = theme.desc;
    document.getElementById("currentCatTitle").className = `text-sm font-extrabold uppercase tracking-wider ${theme.text}`;
  }

  // --- AVATAR Y RAPPORT ---
  function updateAvatarAndRapport() {
    const bar = document.getElementById("rapportBar");
    const pct = document.getElementById("rapportPercent");
    const fb = document.getElementById("rapportFeedback");
    const tag = document.getElementById("avatarMoodTag");
    const ring = document.getElementById("avatarRing");
    const hint = document.getElementById("nonVerbalHint");
    const bgStop = document.getElementById("avatarBgStop1");
    const browL = document.getElementById("avatarBrowLeft");
    const browR = document.getElementById("avatarBrowRight");
    const mouth = document.getElementById("avatarMouth");

    const isFemale = currentCase && /mujer|niña|adolescente · 14|bibliotecaria|cajera|diseñadora|abogada|visitadora/i.test(currentCase.demographics);
    const hairBack = document.getElementById("avatarHairBack");
    const hairFront = document.getElementById("avatarHairFront");
    if (isFemale && hairBack && hairFront) {
      hairBack.setAttribute("d", "M26,42 C26,19 74,19 74,42 L77,74 C65,77 35,77 23,74 Z");
      hairFront.setAttribute("d", "M31,38 C31,20 69,20 69,38 C63,28 55,27 50,29 C43,27 36,29 31,38 Z");
    } else if (hairBack && hairFront) {
      hairBack.setAttribute("d", "M31,38 C31,21 69,21 69,38 L68,48 L32,48 Z");
      hairFront.setAttribute("d", "M32,35 C32,21 68,21 68,35 C62,28 38,28 32,35 Z");
    }

    rapport = Math.max(0, Math.min(100, rapport));
    bar.style.width = `${rapport}%`;
    pct.textContent = `${rapport}%`;

    if (rapport >= 75) {
      bar.className = "h-full bg-emerald-500 transition-all duration-500 rounded-full";
      pct.className = "font-mono font-bold text-emerald-400";
      ring.className = "avatar-breath relative w-20 h-20 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 border-2 border-emerald-500/60 shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)] flex items-center justify-center overflow-hidden";
      if (bgStop) bgStop.setAttribute("stop-color", "#10b981");
      tag.textContent = "Abierto";
      tag.className = "absolute bottom-1 px-1.5 py-0.2 rounded bg-slate-950/85 text-[9px] font-bold uppercase tracking-wider text-emerald-300 border border-emerald-500/40";
      hint.textContent = "● Contacto visual directo y postura receptiva";
      hint.className = "text-[10px] text-emerald-400/90 mt-1 font-medium";
      fb.textContent = "Alianza sólida: el evaluado confía en el encuadre clínico y aporta datos precisos.";
      if (browL && browR && mouth) {
        browL.setAttribute("d", "M38,37 Q42,35 46,37");
        browR.setAttribute("d", "M54,37 Q58,35 62,37");
        mouth.setAttribute("d", "M44,54 Q50,57 56,54");
      }
    } else if (rapport >= 40) {
      bar.className = "h-full bg-amber-500 transition-all duration-500 rounded-full";
      pct.className = "font-mono font-bold text-amber-400";
      ring.className = "avatar-breath relative w-20 h-20 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 border-2 border-amber-500/60 shadow-[0_0_20px_-4px_rgba(245,158,11,0.45)] flex items-center justify-center overflow-hidden";
      if (bgStop) bgStop.setAttribute("stop-color", "#f59e0b");
      tag.textContent = "Cauteloso";
      tag.className = "absolute bottom-1 px-1.5 py-0.2 rounded bg-slate-950/85 text-[9px] font-bold uppercase tracking-wider text-amber-300 border border-amber-500/40";
      hint.textContent = "● Mirada desviada y respuestas medidas";
      hint.className = "text-[10px] text-amber-400/90 mt-1 font-medium";
      fb.textContent = "Alianza moderada: evita preguntas secundarias para no desgastar el vínculo.";
      if (browL && browR && mouth) {
        browL.setAttribute("d", "M38,36 Q42,37 46,38");
        browR.setAttribute("d", "M54,38 Q58,37 62,36");
        mouth.setAttribute("d", "M44,55 L56,55");
      }
    } else {
      bar.className = "h-full bg-rose-500 transition-all duration-500 rounded-full";
      pct.className = "font-mono font-bold text-rose-400";
      ring.className = "avatar-breath relative w-20 h-20 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 border-2 border-rose-500/70 shadow-[0_0_22px_-4px_rgba(244,63,94,0.55)] flex items-center justify-center overflow-hidden";
      if (bgStop) bgStop.setAttribute("stop-color", "#f43f5e");
      tag.textContent = "Reticente";
      tag.className = "absolute bottom-1 px-1.5 py-0.2 rounded bg-slate-950/85 text-[9px] font-bold uppercase tracking-wider text-rose-300 border border-rose-500/40";
      hint.textContent = "● Postura defensiva y resistencia marcada";
      hint.className = "text-[10px] text-rose-400 mt-1 font-medium";
      fb.textContent = "¡Alerta de rapport bajo! Demasiadas preguntas secundarias están cerrando la comunicación.";
      if (browL && browR && mouth) {
        browL.setAttribute("d", "M38,35 L46,39");
        browR.setAttribute("d", "M54,39 L62,35");
        mouth.setAttribute("d", "M44,57 Q50,53 56,57");
      }
    }
  }

  function buildIrrelevantFeedback(qObj) {
    if (qObj.tip) return qObj.tip;
    const mapByCat = {
      anamnesis: "Aunque es un dato de contexto cotidiano, no discrimina entre los criterios del DSM-5-TR para este cuadro. Prioriza inicio, duración y antecedentes clínicos.",
      sintomas: "Es un detalle periférico que no permite diferenciar entre trastornos. Enfócate en los síntomas principales y su impacto funcional.",
      mental: "Dato secundario sin peso semiológico para el diagnóstico diferencial. Prioriza contacto con la realidad, estado de ánimo, pensamiento o memoria.",
      medico: "Aspecto general que no descarta las causas orgánicas o toxicológicas relevantes para este motivo de consulta."
    };
    return mapByCat[qObj.cat] || "Este dato no aporta evidencia clave para el diagnóstico diferencial actual.";
  }

  function updateAreaCounts() {
    AREAS.forEach(area => {
      const list = (window.CASES_BY_AREA && window.CASES_BY_AREA[area]) || [];
      const solvedCount = list.filter(c => state.solved[c.id]).length;
      const el = document.getElementById(`count-${area}`);
      if (el) el.textContent = `${solvedCount}/${list.length}`;
    });
    streakCount.textContent = state.streak || 0;
    updateUserCredentialUI();
  }

  function updateDifficultyPillsUI() {
    document.querySelectorAll(".diff-btn").forEach(btn => {
      const d = btn.dataset.diff;
      if (d === currentDifficulty) {
        if (d === "basico") {
          btn.className = "diff-btn py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm transition";
        } else if (d === "intermedio") {
          btn.className = "diff-btn py-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-sm transition";
        } else {
          btn.className = "diff-btn py-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-sm transition";
        }
      } else {
        btn.className = "diff-btn py-1.5 rounded-lg theme-dim hover:text-slate-200 border border-transparent transition";
      }
    });
  }

  function populateSelector() {
    const allList = (window.CASES_BY_AREA && window.CASES_BY_AREA[currentArea]) || [];
    const filtered = allList.filter(c => c.difficulty === currentDifficulty);
    const listToUse = filtered.length > 0 ? filtered : allList;

    caseSelector.innerHTML = "";
    listToUse.forEach((c, index) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      const mark = state.solved[c.id] ? "✅ " : "";
      const numLabel = String(index + 1).padStart(2, "0");
      opt.textContent = `${mark}Caso ${numLabel} · ${c.selectorTitle}`;
      caseSelector.appendChild(opt);
    });
    if (listToUse.length > 0) loadCase(listToUse[0].id);
  }

  function loadCase(caseId) {
    const list = (window.CASES_BY_AREA && window.CASES_BY_AREA[currentArea]) || [];
    currentCase = list.find(c => c.id === caseId) || list[0];
    if (!currentCase) return;

    currentDifficulty = currentCase.difficulty;
    updateDifficultyPillsUI();

    askedIds = new Set();
    discoveredKeys = [];
    gameOver = false;
    isTyping = false;
    rapport = currentArea === "juridica" ? 65 : 75;
    initialSessionTime = getTimeByDifficulty(currentCase.difficulty);
    timeLeft = initialSessionTime;
    updateTimerUI();

    const levelNum = getLevelCaseNumber(currentCase);
    document.getElementById("caseIdBadge").textContent = `Caso ${levelNum}`;
    document.getElementById("caseDemographics").textContent = currentCase.demographics;
    document.getElementById("caseTitle").textContent = currentCase.selectorTitle;
    document.getElementById("chiefComplaint").textContent = `"${currentCase.chiefComplaint}"`;
    document.getElementById("observationText").textContent = currentCase.observation;
    document.getElementById("askedCounter").textContent = `0/${currentCase.questions.length} indagaciones`;

    const diffBadge = document.getElementById("difficultyBadge");
    diffBadge.textContent = currentCase.difficulty === "avanzado" ? "difícil" : currentCase.difficulty;
    diffBadge.className = currentCase.difficulty === "avanzado"
      ? "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30"
      : currentCase.difficulty === "intermedio"
      ? "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30"
      : "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30";

    logContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center px-4 theme-dim">
        <span class="text-3xl mb-2">📁</span>
        <p class="italic text-xs">Selecciona una pregunta en el expediente de la derecha para iniciar el diálogo clínico.</p>
      </div>`;
    evidenceTags.innerHTML = '<span class="text-[11px] theme-dim italic">Aún no has descubierto criterios clave...</span>';

    diagnosisInput.value = "";
    diagnosisInput.disabled = false;
    document.getElementById("submitBtn").disabled = false;
    resultPanel.classList.add("hidden");
    const slot = document.getElementById("closingRubricSlot");
    if (slot) slot.innerHTML = "";

    updateAvatarAndRapport();
    renderQuestions();
  }

  function renderQuestions() {
    if (!currentCase) return;
    const theme = AREA_THEMES[currentArea] || AREA_THEMES.clinica;
    const filtered = currentCase.questions.filter(q => q.cat === currentCat);
    questionsList.innerHTML = "";

    filtered.forEach(q => {
      const asked = askedIds.has(q.id);
      const outOfTime = timeLeft <= 0;
      const disabled = asked || gameOver || outOfTime || isTyping;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.disabled = disabled;

      if (asked) {
        btn.className = "w-full text-left px-4 py-3.5 rounded-xl bg-slate-950/45 border border-dashed border-slate-700/60 theme-dim text-[13px] flex items-center justify-between gap-3 cursor-default transition";
        btn.innerHTML = `
          <span class="flex-1 leading-relaxed line-through opacity-75">${q.q}</span>
          <span class="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-semibold shrink-0">✓ Hecha</span>
        `;
      } else if (outOfTime || gameOver) {
        btn.className = "w-full text-left px-3.5 py-3 rounded-xl bg-slate-950/30 border border-slate-800/50 theme-dim text-xs flex items-center justify-between gap-3 cursor-not-allowed opacity-60";
        btn.innerHTML = `
          <span class="flex-1 leading-relaxed">${q.q}</span>
          <span class="text-[10px] shrink-0">🔒</span>
        `;
      } else {
        btn.className = `w-full text-left px-4 py-3.5 rounded-xl bg-gradient-to-r from-slate-900/90 to-slate-900/75 hover:from-slate-800 hover:to-slate-800/90 border border-slate-700/75 ${theme.borderHover} text-slate-100 hover:text-white text-[13px] transition-all duration-200 hover:translate-x-1 shadow-sm hover:shadow-md flex items-center justify-between gap-3 group`;
        btn.innerHTML = `
          <span class="flex-1 leading-relaxed">${q.q}</span>
          <span class="px-2.5 py-1 rounded-md bg-slate-950/90 border border-slate-700/80 text-[11px] font-mono font-bold text-slate-300 group-hover:text-white group-hover:border-slate-500 shrink-0 flex items-center gap-1 transition">
            <span>-${q.cost || 5}m</span>
            <span class="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
          </span>
        `;
        btn.onclick = () => askQuestion(q);
      }

      questionsList.appendChild(btn);
    });
  }

  // --- HALLAZGOS CLAVE INTERACTIVOS (SOBRIOS, NO MUERTOS) ---
  function renderEvidenceTags() {
    if (discoveredKeys.length === 0) return;
    evidenceTags.innerHTML = "";
    discoveredKeys.forEach(item => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "msg-enter px-2.5 py-1 rounded-lg text-[10.5px] font-semibold transition-all duration-150 cursor-pointer flex items-center gap-1.5";

      if (item.status === "pinned") {
        btn.className += " bg-blue-500/15 border border-blue-400/55 text-blue-300 shadow-sm";
        btn.innerHTML = `<span>📌</span><span>${item.text}</span>`;
        btn.title = "Criterio priorizado (clic para descartar)";
      } else if (item.status === "dismissed") {
        btn.className += " bg-slate-900/60 border border-slate-700/60 text-slate-500 line-through opacity-75";
        btn.innerHTML = `<span>✕</span><span>${item.text}</span>`;
        btn.title = "Descartado del diferencial (clic para restaurar)";
      } else {
        btn.className += " bg-emerald-500/12 border border-emerald-500/35 text-emerald-300 hover:border-emerald-400/60";
        btn.innerHTML = `<span>✓</span><span>${item.text}</span>`;
        btn.title = "Hallazgo activo (clic para fijar como criterio clave)";
      }

      btn.addEventListener("click", () => {
        if (item.status === "active") item.status = "pinned";
        else if (item.status === "pinned") item.status = "dismissed";
        else item.status = "active";
        renderEvidenceTags();
      });

      evidenceTags.appendChild(btn);
    });
  }

  function askQuestion(q) {
    if (gameOver || isTyping || askedIds.has(q.id) || timeLeft <= 0) return;
    askedIds.add(q.id);
    if (askedIds.size === 1) logContainer.innerHTML = "";

    document.getElementById("askedCounter").textContent = `${askedIds.size}/${currentCase.questions.length} indagaciones`;

    const cost = q.cost || 5;
    timeLeft = Math.max(0, timeLeft - cost);
    updateTimerUI();
    spawnFloatingBadge(timerBox, `-${cost} min`, "time");

    const badgeObj = USER_BADGES.find(b => b.id === state.profile.badgeId) || USER_BADGES[0];
    const evaluatorLabel = `${badgeObj.icon} ${(state.profile.name || "Jorge Fernández").toUpperCase()}`;

    const userBubble = document.createElement("div");
    userBubble.className = "msg-enter ml-6 p-2.5 rounded-2xl rounded-tr-sm bg-blue-600/20 border border-blue-500/40 text-slate-100";
    userBubble.innerHTML = `<span class="block text-[9px] uppercase font-bold text-blue-400 mb-0.5">${evaluatorLabel}</span>${q.q}`;
    logContainer.appendChild(userBubble);

    // Burbuja animada: Paciente escribiendo...
    isTyping = true;
    renderQuestions();

    const typingBubble = document.createElement("div");
    typingBubble.className = "msg-enter mr-10 px-3 py-2 rounded-2xl rounded-tl-sm bg-slate-900/90 border border-slate-700/70 inline-flex items-center gap-2 text-[11px] text-slate-300";
    typingBubble.innerHTML = `
      <span>Paciente respondiendo</span>
      <span class="inline-flex items-center gap-1">
        <span class="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400 inline-block"></span>
        <span class="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400 inline-block"></span>
        <span class="typing-dot w-1.5 h-1.5 rounded-full bg-slate-400 inline-block"></span>
      </span>
    `;
    logContainer.appendChild(typingBubble);
    logContainer.scrollTop = logContainer.scrollHeight;

    setTimeout(() => {
      typingBubble.remove();
      isTyping = false;

      const replyBubble = document.createElement("div");
      if (q.isIrrelevant) {
        rapport -= 18;
        spawnFloatingBadge(document.getElementById("rapportSection"), "-18% Rapport", "negative");
        const feedbackText = buildIrrelevantFeedback(q);
        replyBubble.className = "msg-enter mr-3 p-3 rounded-2xl rounded-tl-sm bg-amber-950/40 border border-amber-500/45 space-y-1.5";
        replyBubble.innerHTML = `
          <span class="block text-[9px] uppercase font-bold text-slate-400">Paciente</span>
          <p class="text-slate-100">${q.a}</p>
          <div class="p-2 rounded-lg bg-amber-500/12 border border-amber-500/35 text-[11px] text-amber-200 leading-relaxed">
            <strong class="text-amber-400">⚠️ Orientación DSM-5-TR (-18% Rapport):</strong> ${feedbackText}
          </div>
        `;
      } else if (q.isKey) {
        rapport += 10;
        spawnFloatingBadge(document.getElementById("rapportSection"), "+10% Rapport", "positive");
        if (q.key) {
          discoveredKeys.push({ text: q.key, status: "active" });
        }
        renderEvidenceTags();
        replyBubble.className = "msg-enter mr-3 p-3 rounded-2xl rounded-tl-sm bg-emerald-950/35 border border-emerald-500/45 space-y-1";
        replyBubble.innerHTML = `
          <span class="block text-[9px] uppercase font-bold text-emerald-400">Paciente · Hallazgo Relevante (+10% Rapport)</span>
          <p class="text-slate-100">${q.a}</p>
          <p class="text-[11px] text-emerald-300 font-semibold pt-0.5">🔑 ${q.key}</p>
        `;
      } else {
        rapport += 3;
        replyBubble.className = "msg-enter mr-3 p-3 rounded-2xl rounded-tl-sm bg-slate-900/95 border border-slate-700/80 space-y-1";
        replyBubble.innerHTML = `
          <span class="block text-[9px] uppercase font-bold text-slate-400">Paciente</span>
          <p class="text-slate-100">${q.a}</p>
          ${q.key ? `<p class="text-[10px] text-slate-400 pt-0.5">📌 ${q.key}</p>` : ""}
        `;
      }
      logContainer.appendChild(replyBubble);

      if (timeLeft === 0 && rapport > 0) {
        const timeWarn = document.createElement("div");
        timeWarn.className = "msg-enter p-2.5 rounded-xl bg-rose-950/45 border border-rose-500/45 text-[11px] text-rose-300 font-semibold text-center";
        timeWarn.textContent = "⏱️ Minutos de sesión agotados. Emite tu formulación diagnóstica abajo.";
        logContainer.appendChild(timeWarn);
      }

      logContainer.scrollTop = logContainer.scrollHeight;
      updateAvatarAndRapport();
      renderQuestions();

      if (rapport <= 0) {
        finishCase(false, "La alianza terapéutica cayó a 0% por exceso de preguntas secundarias; el paciente cerró la entrevista.");
      }
    }, 520);
  }

  function finishCase(won, customReason) {
    gameOver = true;
    diagnosisInput.disabled = true;
    document.getElementById("submitBtn").disabled = true;
    autocompleteList.classList.add("hidden");

    const isNewCase = !state.solved[currentCase.id];
    const mouth = document.getElementById("avatarMouth");
    if (won) {
      if (isNewCase) {
        state.solved[currentCase.id] = true;
        state.streak = (state.streak || 0) + 1;
      }
      document.getElementById("avatarMoodTag").textContent = "Resuelto";
      if (mouth) mouth.setAttribute("d", "M43,53 Q50,59 57,53");
    } else {
      state.streak = 0;
      document.getElementById("avatarMoodTag").textContent = "Cerrado";
      if (mouth) mouth.setAttribute("d", "M44,57 Q50,53 56,57");
    }
    saveState();
    updateAreaCounts();
    populateSelectorKeepSelection();

    const banner = document.getElementById("resultBanner");
    const emoji = document.getElementById("resultEmoji");
    const title = document.getElementById("resultTitle");
    const sub = document.getElementById("resultSub");

    if (won) {
      resultPanel.className = "relative z-10 glass-panel rounded-2xl p-4 space-y-3 border-2 border-emerald-500/50";
      banner.className = "bg-emerald-500/12 border border-emerald-500/35 rounded-xl p-3 flex items-center justify-between gap-2";
      emoji.textContent = state.streak >= 3 ? "⚡" : "🔥";
      title.textContent = isNewCase ? `¡Diagnóstico Certero! Racha: ${state.streak}` : `Caso repasado · Racha: ${state.streak}`;
      sub.textContent = `Alianza final: ${rapport}% · Tiempo restante: ${timeLeft} min.`;
    } else {
      resultPanel.className = "relative z-10 glass-panel rounded-2xl p-4 space-y-3 border-2 border-rose-500/50";
      banner.className = "bg-rose-500/12 border border-rose-500/35 rounded-xl p-3 flex items-center justify-between gap-2";
      emoji.textContent = "📋";
      title.textContent = "Consulta no resuelta";
      sub.textContent = customReason || "El diagnóstico ingresado no coincide con el cuadro clínico.";
    }

    document.getElementById("correctAnswerText").textContent = `${currentCase.answer} (${currentCase.category})`;
    document.getElementById("explanationText").textContent = currentCase.explanation;

    const diffList = document.getElementById("differentialsList");
    diffList.innerHTML = "";
    Object.entries(currentCase.differentials || {}).forEach(([dx, reason]) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong class="theme-strong">• ${dx}:</strong> ${reason}`;
      diffList.appendChild(li);
    });

    renderClosingRubric(won);
    resultPanel.classList.remove("hidden");
    resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function populateSelectorKeepSelection() {
    const currentId = currentCase.id;
    const allList = (window.CASES_BY_AREA && window.CASES_BY_AREA[currentArea]) || [];
    const filtered = allList.filter(c => c.difficulty === currentDifficulty);
    const listToUse = filtered.length > 0 ? filtered : allList;

    caseSelector.innerHTML = "";
    listToUse.forEach((c, index) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      const numLabel = String(index + 1).padStart(2, "0");
      opt.textContent = `${state.solved[c.id] ? "✅ " : ""}Caso ${numLabel} · ${c.selectorTitle}`;
      if (c.id === currentId) opt.selected = true;
      caseSelector.appendChild(opt);
    });
  }

  function renderDiagnosisSuggestions() {
    const rawVal = diagnosisInput.value;
    const val = normalizeText(rawVal);
    autocompleteList.innerHTML = "";
    if (!val) {
      autocompleteList.classList.add("hidden");
      return;
    }

    const sourceList = (Array.isArray(window.DSM_DISORDERS) && window.DSM_DISORDERS.length > 0)
      ? window.DSM_DISORDERS
      : FALLBACK_DSM_DISORDERS;

    const matches = sourceList.filter(item => {
      if (typeof item === "string") return normalizeText(item).includes(val);
      const nameMatch = normalizeText(item.name).includes(val);
      const aliasMatch = (item.aliases || []).some(a => normalizeText(a).includes(val));
      return nameMatch || aliasMatch;
    }).slice(0, 8);

    if (matches.length === 0) {
      autocompleteList.classList.add("hidden");
      return;
    }

    matches.forEach(match => {
      const label = typeof match === "string" ? match : match.name;
      const mainAlias = typeof match === "object" && match.aliases && match.aliases[0]
        ? match.aliases[0].toUpperCase()
        : "";
      const div = document.createElement("div");
      div.className = "px-3.5 py-2.5 hover:bg-slate-800 cursor-pointer text-slate-100 flex items-center justify-between gap-2";
      div.innerHTML = `<span>${label}</span>${mainAlias ? `<span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-blue-400 border border-slate-700 shrink-0">${mainAlias}</span>` : ""}`;
      div.onmousedown = (e) => {
        e.preventDefault();
        diagnosisInput.value = label;
        autocompleteList.classList.add("hidden");
      };
      autocompleteList.appendChild(div);
    });

    autocompleteList.classList.remove("hidden");
  }

  diagnosisInput.addEventListener("input", renderDiagnosisSuggestions);
  diagnosisInput.addEventListener("focus", renderDiagnosisSuggestions);

  document.getElementById("submitBtn").addEventListener("click", () => {
    if (gameOver || !currentCase) return;
    const guess = normalizeText(diagnosisInput.value);
    if (!guess) return;

    const targetNorm = normalizeText(currentCase.answer);
    const dsmEntry = (window.DSM_DISORDERS || []).find(d => typeof d === "object" && normalizeText(d.name) === targetNorm);
    const validAliases = dsmEntry && dsmEntry.aliases ? dsmEntry.aliases.map(normalizeText) : [];

    const isCorrect = guess === targetNorm || validAliases.includes(guess);
    finishCase(isCorrect);
  });

  document.getElementById("nextCaseBtn").addEventListener("click", () => {
    const allList = (window.CASES_BY_AREA && window.CASES_BY_AREA[currentArea]) || [];
    const filtered = allList.filter(c => c.difficulty === currentDifficulty);
    const listToUse = filtered.length > 0 ? filtered : allList;
    const idx = listToUse.findIndex(c => c.id === currentCase.id);
    const next = listToUse[(idx + 1) % listToUse.length];
    if (next) {
      caseSelector.value = next.id;
      loadCase(next.id);
    }
  });

  document.querySelectorAll(".area-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".area-btn").forEach(b => b.classList.remove("area-pill-active"));
      btn.classList.add("area-pill-active");
      currentArea = btn.dataset.area;
      updateModuleBanner();
      populateSelector();
    });
  });

  document.querySelectorAll(".diff-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentDifficulty = btn.dataset.diff;
      updateDifficultyPillsUI();
      populateSelector();
    });
  });

  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const theme = AREA_THEMES[currentArea] || AREA_THEMES.clinica;
      document.querySelectorAll(".cat-btn").forEach(b => {
        b.className = "cat-btn folder-tab-side flex-1 min-h-[76px] flex items-center justify-center px-2.5 py-2 rounded-r-xl bg-slate-900/95 text-slate-200 hover:text-white text-xs font-bold tracking-wide border border-l-0 border-slate-700/80";
      });
      btn.className = `cat-btn folder-tab-side flex-1 min-h-[76px] flex items-center justify-center px-2.5 py-2 rounded-r-xl ${theme.tabBg} text-white text-xs font-bold tracking-wide border border-l-0 border-white/35 shadow-md`;
      currentCat = btn.dataset.cat;
      document.getElementById("currentCatTitle").textContent = btn.dataset.label;
      renderQuestions();
    });
  });

  caseSelector.addEventListener("change", (e) => loadCase(e.target.value));

  document.querySelector('.area-btn[data-area="clinica"]').classList.add("area-pill-active");
  updateModuleBanner();
  updateAreaCounts();
  updateDifficultyPillsUI();
  populateSelector();

  if (!state.seenTutorial) {
    renderTutorialStep();
    tutorialModal.classList.remove("hidden");
  }
})();