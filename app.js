// =========================================================
// NAVEGACIÓN ENTRE LAS 3 INTERFACES DE SEGMENTOS
// =========================================================
const navButtons = document.querySelectorAll(".nav-btn");
const screens = document.querySelectorAll(".screen");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => {
      b.classList.remove("active");
      b.removeAttribute("aria-current");
    });
    screens.forEach((s) => s.classList.remove("active"));

    btn.classList.add("active");
    btn.setAttribute("aria-current", "page");
    document.getElementById(btn.dataset.target).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// =========================================================
// CONTROLES DE ACCESIBILIDAD INCLUSIVA (WCAG)
// =========================================================
let currentFontSize = 16;
document.getElementById("btnFontInc").addEventListener("click", () => {
  if (currentFontSize < 22) {
    currentFontSize += 2;
    document.documentElement.style.setProperty("--base-font", `${currentFontSize}px`);
  }
});

document.getElementById("btnFontDec").addEventListener("click", () => {
  if (currentFontSize > 14) {
    currentFontSize -= 2;
    document.documentElement.style.setProperty("--base-font", `${currentFontSize}px`);
  }
});

const btnContrast = document.getElementById("btnContrast");
btnContrast.addEventListener("click", () => {
  const active = document.body.classList.toggle("high-contrast");
  btnContrast.setAttribute("aria-pressed", String(active));
});

// =========================================================
// SEGMENTO 1: FILTROS, GLOSARIO, AGENDA Y COACH IA
// =========================================================
const filterChips = document.querySelectorAll(".filter-bar .chip");
const offerCards = document.querySelectorAll(".offer-card");

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter;

    offerCards.forEach((card) => {
      const tags = card.dataset.tags || "";
      card.style.display = filter === "all" || tags.includes(filter) ? "block" : "none";
    });
  });
});

// Glosario contextual
const glossaryBox = document.getElementById("glossaryBox");
document.querySelectorAll(".glossary-term").forEach((term) => {
  term.addEventListener("click", () => {
    glossaryBox.innerHTML = `<strong>📖 Glosario Conecta Empleo:</strong> ${term.dataset.def}`;
    glossaryBox.classList.remove("hidden");
  });
});

// Guardar en agenda (evita olvidos de fechas límite)
let savedCounter = 1;
const savedCountEl = document.getElementById("savedCount");
const agendaList = document.getElementById("agendaList");

document.querySelectorAll(".btn-save").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = "✓ Guardado en agenda";
    savedCounter++;
    savedCountEl.textContent = savedCounter;

    const title = btn.closest(".card").querySelector("h3").textContent;
    const li = document.createElement("li");
    li.innerHTML = `<span>${title}</span><strong class="deadline-tag">Recordatorio activo</strong>`;
    agendaList.appendChild(li);
  });
});

// Prevención de errores al postular en Segmento 1
document.querySelectorAll(".btn-apply-s1").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.eligible === "false") {
      glossaryBox.innerHTML =
        "<strong>⚠ Prevención de error:</strong> Esta convocatoria exige SQL intermedio como requisito indispensable. Te sugerimos completar primero la ruta recomendada por tu Coach IA antes de postular.";
      glossaryBox.classList.remove("hidden");
    } else {
      btn.disabled = true;
      btn.textContent = "✓ Postulación confirmada (#CE-109)";
    }
  });
});

// Control del usuario sobre Coach IA (Segmento 1)
document.getElementById("toggleAiS1").addEventListener("change", (e) => {
  document.getElementById("aiS1Content").classList.toggle("hidden", !e.target.checked);
});

document.getElementById("selectMeta").addEventListener("change", (e) => {
  document.getElementById("metaActual").textContent = e.target.value;
});

document.querySelectorAll(".btn-why").forEach((btn) => {
  btn.addEventListener("click", () => {
    const whyBox = document.getElementById("aiWhyBox");
    whyBox.innerHTML = `<strong>Transparencia IA:</strong> ${btn.dataset.why}`;
    whyBox.classList.remove("hidden");
  });
});

document.querySelectorAll(".btn-dismiss").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest("li").remove());
});

// =========================================================
// SEGMENTO 2: IA EXPLICABLE (PESOS), PRIVACIDAD Y 1 CLIC
// =========================================================
const wSalary = document.getElementById("wSalary");
const wRemote = document.getElementById("wRemote");
const wGrowth = document.getElementById("wGrowth");

function recalcMatch() {
  const s = Number(wSalary.value);
  const r = Number(wRemote.value);
  const g = Number(wGrowth.value);
  const total = s + r + g || 1;

  document.getElementById("valSalary").textContent = `${Math.round((s / total) * 100)}%`;
  document.getElementById("valRemote").textContent = `${Math.round((r / total) * 100)}%`;
  document.getElementById("valGrowth").textContent = `${Math.round((g / total) * 100)}%`;

  // Oferta A destaca en salario (95), medio en remoto (70), alto en crecimiento (85)
  // Oferta B destaca en remoto (98) y crecimiento (92), medio en salario (78)
  const scoreA = Math.round((s * 95 + r * 70 + g * 85) / total);
  const scoreB = Math.round((s * 78 + r * 98 + g * 92) / total);

  document.getElementById("scoreA").textContent = `${scoreA}%`;
  document.getElementById("scoreB").textContent = `${scoreB}%`;
}

[wSalary, wRemote, wGrowth].forEach((el) => el.addEventListener("input", recalcMatch));

document.getElementById("btnResetWeights").addEventListener("click", () => {
  wSalary.value = 40;
  wRemote.value = 35;
  wGrowth.value = 25;
  recalcMatch();
});

// Privacidad granular
const privCv = document.getElementById("privCv");
const privDocs = document.getElementById("privDocs");
const privacyBadge = document.getElementById("privacyBadge");

function updatePrivacyStatus() {
  if (privCv.checked && privDocs.checked) {
    privacyBadge.textContent = "🔒 Privacidad máxima: CV y documentos protegidos";
  } else if (privCv.checked) {
    privacyBadge.textContent = "🔒 Privacidad media: CV visible solo al postular";
  } else {
    privacyBadge.textContent = "🔓 Perfil visible en directorio de empresas";
  }
}
[privCv, privDocs].forEach((c) => c.addEventListener("change", updatePrivacyStatus));

// Postulación en 1 clic con confirmación anti-duplicado
const applyFeedback = document.getElementById("applyFeedback");
document.querySelectorAll(".btn-oneclick").forEach((btn) => {
  btn.addEventListener("click", () => {
    const code = "CE-" + Math.floor(1000 + Math.random() * 9000);
    btn.disabled = true;
    btn.textContent = `✓ Postulado (#${code})`;
    applyFeedback.textContent = `✓ Postulación confirmada a "${btn.dataset.job}" usando tu perfil precargado. Código de registro: #${code}. No necesitas reenviar tu CV.`;
    applyFeedback.classList.remove("hidden");
  });
});

// =========================================================
// SEGMENTO 3: ASISTENTE MULTIMODAL VOZ + HABILIDADES
// =========================================================
const expInput = document.getElementById("expInput");
const voiceStatus = document.getElementById("voiceStatus");
const skillsContainer = document.getElementById("skillsContainer");

// Simulación de entrada por voz (interfaz emergente)
document.getElementById("btnVoiceSim").addEventListener("click", () => {
  voiceStatus.textContent = "🎙️ Escuchando... (simulación activa)";
  setTimeout(() => {
    expInput.value =
      "Trabajé 5 años coordinando pedidos, resolviendo consultas de clientes y llevando reportes de ventas diarios.";
    voiceStatus.textContent = "✓ Dictado transcrito. Puedes editar el texto antes de analizar.";
  }, 900);
});

document.querySelectorAll(".example-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    expInput.value = btn.dataset.text;
  });
});

function attachRemoveHandlers() {
  document.querySelectorAll(".remove-skill").forEach((btn) => {
    btn.onclick = () => btn.closest(".skill-pill").remove();
  });
}
attachRemoveHandlers();

document.getElementById("btnAnalyzeSkills").addEventListener("click", () => {
  const text = expInput.value.toLowerCase();
  const detected = [];

  if (text.includes("cliente") || text.includes("reclamo") || text.includes("consulta")) {
    detected.push("Experiencia de Usuario / Soporte", "Comunicación asertiva");
  }
  if (text.includes("excel") || text.includes("inventario") || text.includes("reporte") || text.includes("pedido")) {
    detected.push("Análisis operativo", "Gestión de datos y control");
  }
  if (detected.length === 0) {
    detected.push("Resolución de problemas", "Trabajo colaborativo", "Adaptabilidad intersectorial");
  }

  skillsContainer.innerHTML = "";
  detected.forEach((skill) => {
    const span = document.createElement("span");
    span.className = "skill-pill";
    span.innerHTML = `${skill} <button class="remove-skill" aria-label="Quitar ${skill}">✕</button>`;
    skillsContainer.appendChild(span);
  });
  attachRemoveHandlers();
});

// Botón para desactivar IA y usar modo manual (Control del usuario)
let manualMode = false;
document.getElementById("btnManualMode").addEventListener("click", (e) => {
  manualMode = !manualMode;
  document.getElementById("aiVoicePanel").classList.toggle("hidden", manualMode);
  e.target.textContent = manualMode ? "Volver al asistente guiado con IA" : "Cambiar a búsqueda manual sin IA";
});

const s3Feedback = document.getElementById("s3Feedback");
document.querySelectorAll(".btn-interest").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.disabled = true;
    btn.textContent = "✓ Guardado en tus opciones";
    s3Feedback.textContent =
      "✓ Opción guardada. Te enviaremos un resumen en lenguaje sencillo con los pasos para postular.";
    s3Feedback.classList.remove("hidden");
  });
});