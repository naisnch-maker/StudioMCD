// Base de datos integrada para evitar bloqueos de seguridad del navegador (CORS / file://)
let evaluations = [
  { id: 1, user: "Carlos Mendoza", brand: "Inversiones C&J", category: "Moda", sentiment: "Positivo", score: 90, feedback: "Excelente calidad en los textiles y entregas súper puntuales en toda la zona." },
  { id: 2, user: "Mariana Gómez", brand: "Inversiones C&J", category: "Moda", sentiment: "Negativo", score: 35, feedback: "Me llegó el pedido cambiado y tardaron 4 días en solucionarme por soporte." },
  { id: 3, user: "Alejandro Silva", brand: "Andes Tech", category: "Tecnología", sentiment: "Positivo", score: 95, feedback: "Los servidores y componentes de red tienen un rendimiento brutal y garantía real." },
  { id: 4, user: "Valeria Rojas", brand: "Andes Tech", category: "Tecnología", sentiment: "Neutral", score: 65, feedback: "Buenos productos pero los precios subieron bastante este último trimestre." },
  { id: 5, user: "Andrea Benítez", brand: "Lumière Café", category: "Alimentos y bebidas", sentiment: "Positivo", score: 88, feedback: "El café especial y las tortas artesanales son increíbles. Muy buena atención." },
  { id: 6, user: "José Luis Hernández", brand: "Lumière Café", category: "Alimentos y bebidas", sentiment: "Negativo", score: 40, feedback: "Demoraron más de 30 minutos en traernos un americano y estaba tibio." },
  { id: 7, user: "Camila Delgado", brand: "Nova Fit", category: "Deportes", sentiment: "Neutral", score: 60, feedback: "Las máquinas están bien pero el gimnasio se llena demasiado después de las 5 PM." },
  { id: 8, user: "Gabriel Torres", brand: "Nova Fit", category: "Deportes", sentiment: "Negativo", score: 25, feedback: "Traté de congelar la membresía por salud y me cobraron recargos injustificados." },
  { id: 9, user: "Patricia Morales", brand: "Verde Market", category: "Retail", sentiment: "Negativo", score: 30, feedback: "Faltan bastantes productos frescos y las filas para pagar son interminables." },
  { id: 10, user: "Sofía Paredes", brand: "Aura Skin", category: "Belleza", sentiment: "Positivo", score: 92, feedback: "Sus cremas hidratantes me dejaron la piel super suave desde el primer uso." },
  { id: 11, user: "Ricardo Blanco", brand: "Pulse Mobile", category: "Tecnología", sentiment: "Neutral", score: 58, feedback: "Batería bastante aceptable pero el software a veces se traba en multitarea." },
  { id: 12, user: "Daniela Castillo", brand: "Servipallet", category: "Logística", sentiment: "Positivo", score: 94, feedback: "La reparación de pallets y la madera tratada cumplieron 100% con los estándares de carga." },
  { id: 13, user: "Fernando Castillo", brand: "Servipallet", category: "Logística", sentiment: "Neutral", score: 62, feedback: "Buen servicio de despacho aunque la cotización tardó un poco más de lo esperado." }
];

const supplementalSeedEvaluations = [
  { id: 14, user: "Laura Méndez", brand: "Inversiones C&J", category: "Moda", sentiment: "Positivo", score: 87, feedback: "La tela se siente resistente y el color se mantuvo después de varios lavados." },
  { id: 15, user: "Diego Pardo", brand: "Inversiones C&J", category: "Moda", sentiment: "Neutral", score: 64, feedback: "La variedad de estilos está bien, aunque algunas tallas se agotan rápido." },
  { id: 16, user: "Natalia Ruiz", brand: "Inversiones C&J", category: "Moda", sentiment: "Negativo", score: 38, feedback: "La guía de tallas no coincidió con la prenda y el cambio tomó varios días." },
  { id: 17, user: "Mateo Salas", brand: "Inversiones C&J", category: "Moda", sentiment: "Positivo", score: 84, feedback: "Encontré diseños actuales y el pedido llegó empacado con mucho cuidado." },
  { id: 18, user: "Paula Rincón", brand: "Inversiones C&J", category: "Moda", sentiment: "Negativo", score: 42, feedback: "Me hubiera gustado recibir una actualización más clara sobre el estado de mi envío." },
  { id: 19, user: "Tomás Herrera", brand: "Andes Tech", category: "Tecnología", sentiment: "Positivo", score: 91, feedback: "El equipo quedó funcionando correctamente y la garantía me dio tranquilidad." },
  { id: 20, user: "Lucía Vargas", brand: "Andes Tech", category: "Tecnología", sentiment: "Neutral", score: 68, feedback: "El producto cumple, pero la información técnica de la página podría ser más completa." },
  { id: 21, user: "Samuel Ortiz", brand: "Andes Tech", category: "Tecnología", sentiment: "Negativo", score: 39, feedback: "Tuve que contactar varias veces para recibir una respuesta sobre mi solicitud." },
  { id: 22, user: "Isabel Castro", brand: "Andes Tech", category: "Tecnología", sentiment: "Positivo", score: 89, feedback: "La asesoría me ayudó a elegir componentes compatibles con mi instalación." },
  { id: 23, user: "Nicolás Vega", brand: "Andes Tech", category: "Tecnología", sentiment: "Neutral", score: 63, feedback: "El despacho llegó bien, aunque el seguimiento del envío no se actualizó a tiempo." },
  { id: 24, user: "Elena Fuentes", brand: "Lumière Café", category: "Alimentos y bebidas", sentiment: "Positivo", score: 93, feedback: "El café estaba fresco y el personal explicó muy bien las opciones del menú." },
  { id: 25, user: "Martín León", brand: "Lumière Café", category: "Alimentos y bebidas", sentiment: "Neutral", score: 66, feedback: "El lugar es agradable; en horas tranquilas el servicio fue bastante rápido." },
  { id: 26, user: "Camila Acosta", brand: "Lumière Café", category: "Alimentos y bebidas", sentiment: "Negativo", score: 37, feedback: "Mi pedido llegó incompleto y tuve que esperar para que lo corrigieran." },
  { id: 27, user: "Emilio Parra", brand: "Lumière Café", category: "Alimentos y bebidas", sentiment: "Positivo", score: 86, feedback: "La repostería estaba recién hecha y el espacio es cómodo para conversar." },
  { id: 28, user: "Sara Molina", brand: "Lumière Café", category: "Alimentos y bebidas", sentiment: "Negativo", score: 41, feedback: "En la hora del almuerzo fue difícil encontrar una mesa limpia disponible." },
  { id: 29, user: "Juanita Gil", brand: "Nova Fit", category: "Deportes", sentiment: "Positivo", score: 85, feedback: "El equipo de entrenamiento está en buen estado y el personal orienta con paciencia." },
  { id: 30, user: "Felipe Núñez", brand: "Nova Fit", category: "Deportes", sentiment: "Neutral", score: 61, feedback: "Las clases son variadas, aunque los horarios de la tarde se llenan pronto." },
  { id: 31, user: "Mónica Arias", brand: "Nova Fit", category: "Deportes", sentiment: "Negativo", score: 34, feedback: "Me costó cancelar una clase y no encontré con facilidad cómo hacer el trámite." },
  { id: 32, user: "Esteban Lara", brand: "Nova Fit", category: "Deportes", sentiment: "Positivo", score: 82, feedback: "Las instalaciones están limpias y la rutina inicial estuvo bien adaptada a mi nivel." },
  { id: 33, user: "Rosa Cárdenas", brand: "Nova Fit", category: "Deportes", sentiment: "Neutral", score: 57, feedback: "La mensualidad es razonable, pero sería útil tener más espacio en horas pico." },
  { id: 34, user: "Julián Romero", brand: "Servipallet", category: "Logística", sentiment: "Positivo", score: 90, feedback: "Los pallets llegaron con medidas uniformes y listos para ingresar a bodega." },
  { id: 35, user: "María José Peña", brand: "Servipallet", category: "Logística", sentiment: "Neutral", score: 67, feedback: "El trabajo quedó bien; una confirmación más temprana de la fecha ayudaría a planificar." },
  { id: 36, user: "Óscar Beltrán", brand: "Servipallet", category: "Logística", sentiment: "Negativo", score: 43, feedback: "La hora de entrega cambió el mismo día y nos desajustó la recepción de mercancía." },
  { id: 37, user: "Adriana Soler", brand: "Servipallet", category: "Logística", sentiment: "Positivo", score: 96, feedback: "La reparación fue consistente y el material cumplió con las condiciones acordadas." },
  { id: 38, user: "Héctor Marín", brand: "Servipallet", category: "Logística", sentiment: "Neutral", score: 70, feedback: "La atención fue cordial; el proceso de cotización podría ser un poco más ágil." },
  { id: 39, user: "Claudia Torres", brand: "Verde Market", category: "Retail", sentiment: "Positivo", score: 88, feedback: "Encontré frutas frescas y buena variedad de productos locales en la tienda." },
  { id: 40, user: "Andrés Prieto", brand: "Verde Market", category: "Retail", sentiment: "Neutral", score: 59, feedback: "Los precios son competitivos, pero algunos productos no tenían etiqueta visible." },
  { id: 41, user: "Valentina Cruz", brand: "Verde Market", category: "Retail", sentiment: "Negativo", score: 32, feedback: "Había pocos productos frescos al final de la tarde y no encontré sustitutos." },
  { id: 42, user: "David Ocampo", brand: "Verde Market", category: "Retail", sentiment: "Positivo", score: 83, feedback: "La sección de productos orgánicos está bien organizada y fue fácil comprar." },
  { id: 43, user: "Julieta Ríos", brand: "Verde Market", category: "Retail", sentiment: "Neutral", score: 60, feedback: "El personal fue amable, aunque en caja se formó una fila más larga de lo esperado." },
  { id: 44, user: "Pablo Serrano", brand: "Verde Market", category: "Retail", sentiment: "Negativo", score: 36, feedback: "El cobro avanzó lento porque solo había una caja abierta durante la hora pico." },
  { id: 45, user: "Manuela Restrepo", brand: "Aura Skin", category: "Belleza", sentiment: "Positivo", score: 94, feedback: "La crema tiene una textura ligera y se absorbió rápido en mi piel." },
  { id: 46, user: "Sebastián Mora", brand: "Aura Skin", category: "Belleza", sentiment: "Neutral", score: 69, feedback: "Me gustó el empaque; agradecería encontrar instrucciones más detalladas de uso." },
  { id: 47, user: "Diana Belmonte", brand: "Aura Skin", category: "Belleza", sentiment: "Positivo", score: 90, feedback: "La rutina sugerida fue sencilla y los productos llegaron bien protegidos." },
  { id: 48, user: "Cristian Rojas", brand: "Aura Skin", category: "Belleza", sentiment: "Negativo", score: 40, feedback: "El aroma fue más intenso de lo que esperaba y no encontré una alternativa sin fragancia." },
  { id: 49, user: "Ana Lucía Suárez", brand: "Aura Skin", category: "Belleza", sentiment: "Positivo", score: 96, feedback: "La atención resolvió mis dudas sobre los ingredientes antes de realizar la compra." },
  { id: 50, user: "Ricardo Salcedo", brand: "Aura Skin", category: "Belleza", sentiment: "Positivo", score: 88, feedback: "La presentación es práctica y el producto rindió varias semanas." },
  { id: 51, user: "Gabriela Mejía", brand: "Pulse Mobile", category: "Tecnología", sentiment: "Positivo", score: 89, feedback: "La pantalla se ve nítida y la batería me alcanza durante toda la jornada." },
  { id: 52, user: "Santiago Dávila", brand: "Pulse Mobile", category: "Tecnología", sentiment: "Neutral", score: 62, feedback: "El teléfono responde bien, aunque algunas aplicaciones tardan en abrir." },
  { id: 53, user: "Laura Nieto", brand: "Pulse Mobile", category: "Tecnología", sentiment: "Negativo", score: 35, feedback: "Una actualización cambió algunos ajustes y no encontré una guía clara para volver a configurarlos." },
  { id: 54, user: "Manuel Esquivel", brand: "Pulse Mobile", category: "Tecnología", sentiment: "Positivo", score: 86, feedback: "La cámara es fácil de usar y las fotos salen claras con buena iluminación." },
  { id: 55, user: "Beatriz Patiño", brand: "Pulse Mobile", category: "Tecnología", sentiment: "Neutral", score: 65, feedback: "El diseño es cómodo; sería bueno incluir más opciones de almacenamiento." },
  { id: 56, user: "Iván Escobar", brand: "Pulse Mobile", category: "Tecnología", sentiment: "Negativo", score: 42, feedback: "El soporte tardó en indicarme cómo revisar el estado de mi garantía." }
];

let selectedRating = 5;
let currentUserId = '';
let currentFilter = 'Todos';
let currentBrandFilter = 'Todas';
let selectedCompany = '';
const initialEvaluations = [...evaluations, ...supplementalSeedEvaluations];
let supabaseClient = null;
let authUser = null;
let accountProfile = null;
let pendingAccountEmail = '';
let activeCompany = null;
let companies = [];
let surveys = [];
let surveyUserVotes = {};
const pendingSurveyVotes = new Set();
const SURVEY_EXPIRATION_MS = 7 * 24 * 60 * 60 * 1000;
let authMode = 'login';
let appInitialized = false;
let appHandlersInitialized = false;
let activatingUserId = '';
let activeUserId = '';
let currentLanguage = 'es';
let companyNotes = [];
let companyNotesStorageKey = '';
let companyNotesSearch = '';
let companyNoteDraft = null;
let companyNoteDraftIsExisting = false;
let companyNoteDraftIsDirty = false;
let companyNotesInitialized = false;
const SUPPORTED_LANGUAGES = Object.freeze(['es', 'en', 'zh-CN', 'fr', 'it']);
const accountDeletionConfirmationTokens = Object.freeze({
  es: 'ELIMINAR',
  en: 'DELETE',
  'zh-CN': '删除',
  fr: 'SUPPRIMER',
  it: 'ELIMINA'
});
let pendingLanguage = null;
let pendingLoginTransition = false;
let languageTransition = null;
let notificationChannel = null;
let notificationHistory = [];
let logoDialogDraftVariant = 0;
let logoDialogDraftIcon = '';
let logoDialogUseCategory = false;
let passwordRecoveryPending = false;
let passwordRecoveryMode = false;
let translationObserver = null;
let translationScheduled = false;
let notificationToastTimer = 0;
const originalTextByNode = new WeakMap();
const originalTextValuesByNode = new WeakMap();
const originalAttributesByElement = new WeakMap();
const uiEntryTimers = new WeakMap();
const uiEntryTokens = new WeakMap();
const touchTooltipContainers = new WeakSet();

const ambientBubbles = [];
let ambientBubbleStarted = false;
let ambientBubbleRunning = false;
let ambientBubbleStartTime = 0;
let ambientFieldWidth = 0;
let ambientFieldHeight = 0;
const animationFrameTasks = new Set();
let animationFrameHandle = 0;
let pageHiddenAt = 0;
let surveyCountdownTimer = 0;
let surveyCountdownActive = false;
let workspaceClockTimer = 0;
let workspaceClockActive = false;
let workspaceClockRefresh = null;
let benchmarkWaveSequence = 0;
let entryBubbleAnimation = null;
let appBubbleRevealAnimation = null;
let entryGateTimer = 0;
const ENTRY_BUBBLE_DURATION = 980;
const ENTRY_BUBBLE_COVER_END = 0.36;
const ENTRY_BUBBLE_SHRINK_START = 0.6;
const ENTRY_BUBBLE_REVEAL_START = 0.78;
const ENTRY_APP_REVEAL_DURATION = 180;

function prefersReducedMotion() {
  return Boolean(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function scheduleAnimationFrame() {
  if (animationFrameHandle || document.hidden || !animationFrameTasks.size) return;
  animationFrameHandle = window.requestAnimationFrame(runAnimationFrameTasks);
}

function runAnimationFrameTasks(timestamp) {
  animationFrameHandle = 0;
  if (document.hidden) return;

  animationFrameTasks.forEach(task => {
    if (animationFrameTasks.has(task) && task(timestamp) === false) {
      animationFrameTasks.delete(task);
    }
  });
  scheduleAnimationFrame();
}

function registerAnimationFrameTask(task) {
  animationFrameTasks.add(task);
  scheduleAnimationFrame();
}

function unregisterAnimationFrameTask(task) {
  animationFrameTasks.delete(task);
  if (!animationFrameTasks.size && animationFrameHandle) {
    window.cancelAnimationFrame(animationFrameHandle);
    animationFrameHandle = 0;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pageHiddenAt = performance.now();
    if (animationFrameHandle) window.cancelAnimationFrame(animationFrameHandle);
    animationFrameHandle = 0;
    if (surveyCountdownTimer) {
      window.clearInterval(surveyCountdownTimer);
      surveyCountdownTimer = 0;
    }
    if (workspaceClockTimer) {
      window.clearInterval(workspaceClockTimer);
      workspaceClockTimer = 0;
    }
    return;
  }

  if (pageHiddenAt && ambientBubbleRunning) {
    const now = performance.now();
    ambientBubbleStartTime += Math.max(0, now - Math.max(pageHiddenAt, ambientBubbleStartTime));
  }
  pageHiddenAt = 0;
  if (surveyCountdownActive) {
    updateSurveyCountdowns();
    if (!surveyCountdownTimer) {
      surveyCountdownTimer = window.setInterval(updateSurveyCountdowns, 1000);
    }
  }
  if (workspaceClockActive && workspaceClockRefresh && !workspaceClockTimer) {
    workspaceClockRefresh();
    workspaceClockTimer = window.setInterval(workspaceClockRefresh, 30000);
  }
  scheduleAnimationFrame();
});

function setSurveyCountdownsActive(active) {
  surveyCountdownActive = active;
  if (!active || document.hidden) {
    if (surveyCountdownTimer) window.clearInterval(surveyCountdownTimer);
    surveyCountdownTimer = 0;
    return;
  }
  if (!surveyCountdownTimer) {
    surveyCountdownTimer = window.setInterval(updateSurveyCountdowns, 1000);
  }
}

function setWorkspaceClockActive(active) {
  workspaceClockActive = active;
  if (!active || document.hidden || !workspaceClockRefresh) {
    if (workspaceClockTimer) window.clearInterval(workspaceClockTimer);
    workspaceClockTimer = 0;
    return;
  }
  if (!workspaceClockTimer) {
    workspaceClockRefresh();
    workspaceClockTimer = window.setInterval(workspaceClockRefresh, 30000);
  }
}

function setProgressScale(element, percentage) {
  const value = Number(percentage);
  const scale = Number.isFinite(value) ? Math.min(1, Math.max(0, value / 100)) : 0;
  element.style.width = '100%';
  element.style.setProperty('--progress-scale', String(scale));
}

function createAmbientBubbles() {
  const field = document.getElementById('ambientBubbleField');
  if (!field || ambientBubbleStarted) return;

  ambientBubbleStarted = true;
  const reducedMotion = prefersReducedMotion();
  const bubbleSpecs = [
    { x: 0.15, y: 0.25, size: 176, speed: 0.00018, drift: 56, phase: 0.6, neutral: false, origin: true, loginAccent: true },
    { x: 0.85, y: 0.75, size: 160, speed: 0.00016, drift: 52, phase: 2.7, neutral: true, loginAccent: true },
    { x: 0.1, y: 0.84, size: 64, speed: 0.00024, drift: 44, phase: 5.7, neutral: true, loginAccent: true },
    { x: 0.38, y: 0.43, size: 106, speed: 0.0002, drift: 48, phase: 0.2, neutral: false },
    { x: 0.87, y: 0.2, size: 76, speed: 0.00025, drift: 38, phase: 1.4, neutral: true, corner: true },
    { x: 0.63, y: 0.72, size: 122, speed: 0.00017, drift: 54, phase: 2.1, neutral: false },
    { x: 0.34, y: 0.76, size: 88, speed: 0.00022, drift: 42, phase: 3.2, neutral: true },
    { x: 0.88, y: 0.52, size: 62, speed: 0.00028, drift: 30, phase: 4.1, neutral: false },
    { x: 0.48, y: 0.16, size: 72, speed: 0.00024, drift: 36, phase: 5.2, neutral: true }
  ];

  bubbleSpecs.forEach(spec => {
    const bubble = document.createElement('span');
    bubble.className = `ambient-bubble${spec.neutral ? ' is-neutral' : ''}${spec.loginAccent ? ' is-login-accent' : ''}`;
    bubble.style.width = `${spec.size}px`;
    bubble.style.height = `${spec.size}px`;
    if (reducedMotion) {
      bubble.style.left = `${spec.x * 100}%`;
      bubble.style.top = `${spec.y * 100}%`;
      bubble.style.transform = 'translate(-50%, -50%)';
      bubble.style.opacity = spec.loginAccent ? '0.66' : '0.58';
    } else {
      bubble.style.opacity = '0';
    }
    field.appendChild(bubble);
    ambientBubbles.push({ element: bubble, ...spec });
  });
}

function measureAmbientField() {
  const field = document.getElementById('ambientBubbleField');
  if (!field) {
    ambientFieldWidth = 0;
    ambientFieldHeight = 0;
    return false;
  }
  const rect = field.getBoundingClientRect();
  ambientFieldWidth = rect.width;
  ambientFieldHeight = rect.height;
  return ambientFieldWidth > 0 && ambientFieldHeight > 0;
}

function placeAmbientBubbles(elapsed) {
  if (!ambientBubbleStarted) return false;
  const field = document.getElementById('ambientBubbleField');
  if (!field) return false;
  if (!ambientFieldWidth || !ambientFieldHeight) measureAmbientField();
  if (!ambientFieldWidth || !ambientFieldHeight) return false;
  const isBannerField = field.classList.contains('is-banner-field');

  ambientBubbles.forEach(item => {
    if (isBannerField && item.loginAccent) return;
    const maxLeft = Math.max(0, ambientFieldWidth - item.size);
    const maxTop = Math.max(0, ambientFieldHeight - item.size);
    const horizontalTravel = Math.min(item.drift, maxLeft * 0.16);
    const verticalTravel = Math.min(item.drift * 0.28, maxTop * 0.14);
    const baseLeft = Math.max(horizontalTravel, Math.min(
      maxLeft - horizontalTravel,
      item.x * ambientFieldWidth - item.size * 0.5
    ));
    const baseTop = Math.max(verticalTravel, Math.min(
      maxTop - verticalTravel,
      item.y * ambientFieldHeight - item.size * 0.5
    ));
    const floatX = Math.sin(elapsed * item.speed * 1.3 + item.phase) * horizontalTravel;
    const floatY = Math.cos(elapsed * item.speed * 0.9 + item.phase) * verticalTravel;
    const left = Math.max(0, Math.min(maxLeft, baseLeft + floatX));
    const top = Math.max(0, Math.min(maxTop, baseTop + floatY));
    item.element.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  });
  return true;
}

function animateAmbientBubbles(now) {
  if (!ambientBubbleRunning) return false;
  placeAmbientBubbles(now - ambientBubbleStartTime);
  return true;
}

function startAmbientBubbles() {
  if (!ambientBubbleStarted) createAmbientBubbles();
  if (prefersReducedMotion()) {
    ambientBubbles.forEach(item => {
      item.element.style.left = `${item.x * 100}%`;
      item.element.style.top = `${item.y * 100}%`;
      item.element.style.transform = 'translate(-50%, -50%)';
      item.element.style.opacity = item.loginAccent ? '0.66' : '0.58';
    });
    return;
  }
  if (document.body.classList.contains('brand-intro-active') ||
      document.querySelector('#brandIntro.is-welcome, #brandIntro.is-exiting, dialog[open]')) {
    return;
  }
  if (ambientBubbleRunning || !ambientBubbles.length) return;

  measureAmbientField();
  ambientBubbles.forEach(item => {
    item.element.style.left = '0';
    item.element.style.top = '0';
    item.element.style.opacity = item.loginAccent ? '0.78' : '0.68';
  });
  ambientBubbleRunning = true;
  ambientBubbleStartTime = performance.now();
  registerAnimationFrameTask(animateAmbientBubbles);
}

function stopAmbientBubbles() {
  ambientBubbleRunning = false;
  unregisterAnimationFrameTask(animateAmbientBubbles);
}

window.addEventListener('resize', () => {
  if (!ambientBubbleStarted) return;
  measureAmbientField();
  if (ambientBubbleRunning) {
    placeAmbientBubbles(performance.now() - ambientBubbleStartTime);
  }
}, { passive: true });

function finishAppBubbleReveal(animation) {
  if (appBubbleRevealAnimation !== animation) return;
  appBubbleRevealAnimation = null;
  const appShell = document.getElementById('appShell');
  if (!appShell) return;

  appShell.style.clipPath = '';
  appShell.style.willChange = '';
  appShell.classList.remove('is-bubble-revealing');
  animation.cancel();
  startAmbientBubbles();
}

function finishEntryBubbleCover() {
  entryGateTimer = 0;
  const authGate = document.getElementById('authGate');
  if (!authGate) return;
  authGate.hidden = true;
  authGate.inert = false;
  authGate.removeAttribute('aria-busy');
}

function enterAmbientAppView(shouldAnimateEntry = false) {
  stopAmbientBubbles();
  if (!shouldAnimateEntry) {
    const field = document.getElementById('ambientBubbleField');
    const hero = document.querySelector('.hero');
    if (field && hero) {
      hero.appendChild(field);
      field.classList.add('is-banner-field');
      measureAmbientField();
    }
    placeAmbientBubbles(0);
    const transitionBubble = document.getElementById('entryBubbleTransition');
    if (transitionBubble) transitionBubble.hidden = true;
    const appShell = document.getElementById('appShell');
    if (appShell) {
      appShell.classList.remove('is-bubble-revealing');
      appShell.style.clipPath = '';
      appShell.style.willChange = '';
      appShell.style.animation = '';
    }
    finishEntryBubbleCover();
    startAmbientBubbles();
    return;
  }

  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  const authPanel = document.querySelector('.auth-panel');
  const authPanelRect = authPanel && authPanel.getBoundingClientRect();
  const authPanelVisible = authPanel && authPanelRect.width && authPanelRect.height &&
    Number(getComputedStyle(authPanel).opacity) > 0.05;
  const isVisibleBubble = item => {
    const rect = item.element.getBoundingClientRect();
    return rect.width && rect.height && Number(getComputedStyle(item.element).opacity) > 0.05;
  };
  const isOutsideAuthPanel = item => {
    if (!authPanelVisible) return true;
    const rect = item.element.getBoundingClientRect();
    return rect.right <= authPanelRect.left || rect.left >= authPanelRect.right ||
      rect.bottom <= authPanelRect.top || rect.top >= authPanelRect.bottom;
  };
  const originItem = ambientBubbles.find(item =>
    item.loginAccent && isVisibleBubble(item) && isOutsideAuthPanel(item)
  ) || ambientBubbles.find(item =>
    item.loginAccent && isVisibleBubble(item)
  ) || ambientBubbles.find(item =>
    item.origin && isVisibleBubble(item) && isOutsideAuthPanel(item)
  ) || ambientBubbles.find(item =>
    isVisibleBubble(item) && isOutsideAuthPanel(item)
  ) || ambientBubbles.find(item =>
    item.origin && isVisibleBubble(item)
  ) || ambientBubbles.find(isVisibleBubble);
  const originRect = originItem && originItem.element.getBoundingClientRect();
  const originX = originRect && originRect.width
    ? originRect.left + originRect.width * 0.5
    : width * 0.22;
  const originY = originRect && originRect.height
    ? originRect.top + originRect.height * 0.5
    : height * 0.26;
  const originDiameter = originRect && originRect.width ? originRect.width : 106;

  const field = document.getElementById('ambientBubbleField');
  const hero = document.querySelector('.hero');
  if (field && hero) {
    hero.appendChild(field);
    field.classList.add('is-banner-field');
    measureAmbientField();
  }
  placeAmbientBubbles(0);

  const cornerBubble = ambientBubbles.find(item =>
    item.corner && item.element.offsetWidth
  ) || ambientBubbles.find(item => item.corner) || ambientBubbles[1];
  const cornerRect = cornerBubble && cornerBubble.element.getBoundingClientRect();
  const heroRect = hero && hero.getBoundingClientRect();
  const destinationRect = field && field.classList.contains('is-banner-field')
    ? cornerRect
    : null;
  const destinationX = destinationRect && destinationRect.width
    ? destinationRect.left + destinationRect.width * 0.5
    : heroRect && heroRect.width ? heroRect.right - 72 : width * 0.86;
  const destinationY = destinationRect && destinationRect.height
    ? destinationRect.top + destinationRect.height * 0.5
    : heroRect && heroRect.height ? heroRect.top + 72 : height * 0.18;
  const destinationDiameter = destinationRect && destinationRect.width
    ? destinationRect.width
    : 76;

  const transitionBubble = document.getElementById('entryBubbleTransition');
  const appShell = document.getElementById('appShell');
  const authGate = document.getElementById('authGate');
  const supportsClipPath = window.CSS &&
    window.CSS.supports('clip-path', 'circle(0px at 0px 0px)');
  if (!transitionBubble || !appShell || prefersReducedMotion() ||
      typeof transitionBubble.animate !== 'function' ||
      typeof appShell.animate !== 'function' || !supportsClipPath) {
    if (transitionBubble) transitionBubble.hidden = true;
    finishEntryBubbleCover();
    startAmbientBubbles();
    return;
  }

  if (entryBubbleAnimation) {
    const previousAnimation = entryBubbleAnimation;
    entryBubbleAnimation = null;
    previousAnimation.cancel();
  }
  if (appBubbleRevealAnimation) {
    const previousAnimation = appBubbleRevealAnimation;
    appBubbleRevealAnimation = null;
    previousAnimation.cancel();
  }
  appShell.classList.remove('is-bubble-revealing');
  appShell.style.clipPath = '';
  appShell.style.willChange = '';
  appShell.style.animation = '';

  const appRect = appShell.getBoundingClientRect();
  const shellWidth = Math.max(appRect.width, appShell.scrollWidth, width);
  const shellHeight = Math.max(appRect.height, appShell.scrollHeight, height);
  const localX = Math.max(0, Math.min(shellWidth, destinationX - appRect.left));
  const localY = Math.max(0, Math.min(shellHeight, destinationY - appRect.top));
  const revealRadius = Math.hypot(
    Math.max(localX, shellWidth - localX),
    Math.max(localY, shellHeight - localY)
  ) + 2;
  const heroLeft = heroRect ? heroRect.left - appRect.left : 0;
  const heroTop = heroRect ? heroRect.top - appRect.top : 0;
  const heroRight = heroRect ? heroRect.right - appRect.left : shellWidth;
  const heroBottom = heroRect ? heroRect.bottom - appRect.top : shellHeight;
  const heroRevealRadius = heroRect && heroRect.width && heroRect.height
    ? Math.max(
      Math.hypot(localX - heroLeft, localY - heroTop),
      Math.hypot(heroRight - localX, localY - heroTop),
      Math.hypot(localX - heroLeft, heroBottom - localY),
      Math.hypot(heroRight - localX, heroBottom - localY)
    ) + 2
    : revealRadius;
  const totalRevealDuration = ENTRY_BUBBLE_DURATION + ENTRY_APP_REVEAL_DURATION;
  const revealStart = `circle(0px at ${localX}px ${localY}px)`;
  const coverScaleAt = (x, y) => Math.max(
    Math.hypot(x, y),
    Math.hypot(width - x, y),
    Math.hypot(x, height - y),
    Math.hypot(width - x, height - y)
  ) + 2;
  const coverScale = coverScaleAt(originX, originY);
  const destinationCoverScale = coverScaleAt(destinationX, destinationY);
  const startX = originX - 1;
  const startY = originY - 1;
  const endX = destinationX - 1;
  const endY = destinationY - 1;
  transitionBubble.hidden = false;
  if (authGate && !authGate.hidden) {
    authGate.inert = true;
    authGate.setAttribute('aria-busy', 'true');
  }
  if (entryGateTimer) window.clearTimeout(entryGateTimer);
  appShell.classList.add('is-bubble-revealing');
  appShell.style.animation = 'none';
  appShell.style.clipPath = revealStart;
  appShell.style.willChange = 'clip-path';
  const revealAnimation = appShell.animate([
    {
      clipPath: revealStart,
      offset: 0
    },
    {
      clipPath: revealStart,
      offset: 0.68,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)'
    },
    {
      clipPath: `circle(${heroRevealRadius}px at ${localX}px ${localY}px)`,
      offset: 0.82,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)'
    },
    { clipPath: `circle(${revealRadius}px at ${localX}px ${localY}px)`, offset: 1 }
  ], {
    duration: totalRevealDuration,
    fill: 'both'
  });
  appBubbleRevealAnimation = revealAnimation;
  revealAnimation.finished.then(
    () => finishAppBubbleReveal(revealAnimation),
    () => finishAppBubbleReveal(revealAnimation)
  );

  const animation = transitionBubble.animate([
    {
      transform: `translate3d(${startX}px, ${startY}px, 0) scale(${originDiameter * 0.5})`,
      opacity: 0,
      offset: 0,
      easing: 'linear'
    },
    {
      transform: `translate3d(${startX}px, ${startY}px, 0) scale(${originDiameter * 0.72})`,
      opacity: 1,
      offset: 0.12,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)'
    },
    {
      transform: `translate3d(${startX}px, ${startY}px, 0) scale(${coverScale})`,
      opacity: 1,
      offset: 0.42,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)'
    },
    {
      transform: `translate3d(${endX}px, ${endY}px, 0) scale(${destinationCoverScale})`,
      opacity: 1,
      offset: 0.72,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)'
    },
    {
      transform: `translate3d(${endX}px, ${endY}px, 0) scale(${destinationDiameter})`,
      opacity: 1,
      offset: 0.88,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)'
    },
    {
      transform: `translate3d(${endX}px, ${endY}px, 0) scale(${destinationDiameter * 0.5})`,
      opacity: 0,
      offset: 1
    }
  ], {
    duration: ENTRY_BUBBLE_DURATION,
    fill: 'forwards'
  });
  entryBubbleAnimation = animation;
  animation.finished.then(() => {
    if (entryBubbleAnimation !== animation) return;
    transitionBubble.hidden = true;
    entryBubbleAnimation = null;
    finishEntryBubbleCover();
    animation.cancel();
  }, () => {
    if (entryBubbleAnimation !== animation) return;
    transitionBubble.hidden = true;
    entryBubbleAnimation = null;
    finishEntryBubbleCover();
    if (appBubbleRevealAnimation) finishAppBubbleReveal(appBubbleRevealAnimation);
    else startAmbientBubbles();
  });
}

function leaveAmbientAppView(shouldAnimateLogout = false, onComplete = null) {
  stopAmbientBubbles();
  if (entryGateTimer) window.clearTimeout(entryGateTimer);
  entryGateTimer = 0;

  const authGate = document.getElementById('authGate');
  if (authGate) {
    authGate.inert = false;
    authGate.removeAttribute('aria-busy');
  }
  const transitionBubble = document.getElementById('entryBubbleTransition');
  const appShell = document.getElementById('appShell');
  const field = document.getElementById('ambientBubbleField');
  const hero = document.querySelector('.hero');

  if (entryBubbleAnimation) {
    const animation = entryBubbleAnimation;
    entryBubbleAnimation = null;
    animation.cancel();
  }
  if (appBubbleRevealAnimation) {
    const animation = appBubbleRevealAnimation;
    appBubbleRevealAnimation = null;
    animation.cancel();
  }
  if (!shouldAnimateLogout) {
    if (appShell) {
      appShell.classList.remove('is-bubble-revealing');
      appShell.style.clipPath = '';
      appShell.style.willChange = '';
      appShell.style.animation = '';
    }
    if (transitionBubble) transitionBubble.hidden = true;
    if (field) {
      field.classList.remove('is-banner-field');
      document.body.insertBefore(field, transitionBubble || appShell || null);
    }
    placeAmbientBubbles(0);
    startAmbientBubbles();
    if (typeof onComplete === 'function') onComplete();
    return;
  }
  if (!appShell || !field || !transitionBubble) {
    if (appShell) {
      appShell.classList.remove('is-bubble-revealing');
      appShell.style.clipPath = '';
      appShell.style.willChange = '';
      appShell.style.animation = '';
    }
    if (transitionBubble) transitionBubble.hidden = true;
    if (field) {
      field.classList.remove('is-banner-field');
      document.body.insertBefore(field, transitionBubble || appShell || null);
    }
    placeAmbientBubbles(0);
    startAmbientBubbles();
    if (typeof onComplete === 'function') onComplete();
    return;
  }

  const bannerItem = ambientBubbles.find(item =>
    item.corner && item.element.closest('.hero') && item.element.offsetWidth
  ) || ambientBubbles.find(item =>
    item.corner && item.element.offsetWidth
  );
  let bannerRect = bannerItem && bannerItem.element.getBoundingClientRect();
  if (!bannerRect || !bannerRect.width) {
    const heroRect = hero && hero.getBoundingClientRect();
    bannerRect = heroRect
      ? new DOMRect(heroRect.right - 114, heroRect.top + 12, 76, 76)
      : new DOMRect(window.innerWidth * 0.87, window.innerHeight * 0.20, 76, 76);
  }
  const bannerX = bannerRect.left + bannerRect.width * 0.5;
  const bannerY = bannerRect.top + bannerRect.height * 0.5;
  const bannerDiameter = bannerRect.width || 76;

  field.classList.remove('is-banner-field');
  document.body.insertBefore(field, transitionBubble);
  placeAmbientBubbles(0);
  const destinationItem = ambientBubbles.find(item =>
    item.loginAccent && item.element.getBoundingClientRect().width
  ) || ambientBubbles.find(item => item.origin) || ambientBubbles[0];
  const destinationRect = destinationItem && destinationItem.element.getBoundingClientRect();
  const destinationX = destinationRect && destinationRect.width
    ? destinationRect.left + destinationRect.width * 0.5
    : window.innerWidth * 0.22;
  const destinationY = destinationRect && destinationRect.height
    ? destinationRect.top + destinationRect.height * 0.5
    : window.innerHeight * 0.26;
  const destinationDiameter = destinationRect && destinationRect.width
    ? destinationRect.width
    : 106;

  if (prefersReducedMotion() ||
      typeof transitionBubble.animate !== 'function' ||
      typeof appShell.animate !== 'function' ||
      !window.CSS || !window.CSS.supports('clip-path', 'circle(0px at 0px 0px)')) {
    appShell.classList.remove('is-bubble-revealing');
    appShell.style.clipPath = '';
    appShell.style.willChange = '';
    appShell.style.animation = '';
    transitionBubble.hidden = true;
    placeAmbientBubbles(0);
    startAmbientBubbles();
    if (typeof onComplete === 'function') onComplete();
    return;
  }

  appShell.classList.add('is-bubble-revealing');
  appShell.style.animation = 'none';
  appShell.style.willChange = 'clip-path';
  const appRect = appShell.getBoundingClientRect();
  const shellWidth = Math.max(appRect.width, appShell.scrollWidth, window.innerWidth);
  const shellHeight = Math.max(appRect.height, appShell.scrollHeight, window.innerHeight);
  const localX = Math.max(0, Math.min(shellWidth, bannerX - appRect.left));
  const localY = Math.max(0, Math.min(shellHeight, bannerY - appRect.top));
  const fullRadius = Math.hypot(
    Math.max(localX, shellWidth - localX),
    Math.max(localY, shellHeight - localY)
  ) + 2;
  appShell.style.clipPath = `circle(${fullRadius}px at ${localX}px ${localY}px)`;

  const closeAnimation = appShell.animate([
    { clipPath: `circle(${fullRadius}px at ${localX}px ${localY}px)`, offset: 0 },
    { clipPath: `circle(${bannerDiameter * 0.92}px at ${localX}px ${localY}px)`, offset: 0.68,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)' },
    { clipPath: `circle(0px at ${localX}px ${localY}px)`, offset: 1,
      easing: 'cubic-bezier(0.35, 0, 0.25, 1)' }
  ], {
    duration: ENTRY_BUBBLE_DURATION,
    fill: 'both'
  });
  appBubbleRevealAnimation = closeAnimation;

  transitionBubble.hidden = false;
  const startX = bannerX - 1;
  const startY = bannerY - 1;
  const endX = destinationX - 1;
  const endY = destinationY - 1;
  const coverScaleAt = (x, y) => Math.max(
    Math.hypot(x, y),
    Math.hypot(window.innerWidth - x, y),
    Math.hypot(x, window.innerHeight - y),
    Math.hypot(window.innerWidth - x, window.innerHeight - y)
  ) + 2;

  const reverseAnimation = transitionBubble.animate([
    {
      transform: `translate3d(${startX}px, ${startY}px, 0) scale(${bannerDiameter * 0.5})`,
      opacity: 0,
      offset: 0
    },
    {
      transform: `translate3d(${startX}px, ${startY}px, 0) scale(${bannerDiameter * 0.78})`,
      opacity: 1,
      offset: 0.18,
      easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)'
    },
    {
      transform: `translate3d(${endX}px, ${endY}px, 0) scale(${coverScaleAt(destinationX, destinationY)})`,
      opacity: 1,
      offset: 0.72,
      easing: 'cubic-bezier(0.35, 0, 0.25, 1)'
    },
    {
      transform: `translate3d(${endX}px, ${endY}px, 0) scale(${destinationDiameter * 0.72})`,
      opacity: 1,
      offset: 0.88,
      easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)'
    },
    {
      transform: `translate3d(${endX}px, ${endY}px, 0) scale(${destinationDiameter * 0.5})`,
      opacity: 0,
      offset: 1
    }
  ], {
    duration: ENTRY_BUBBLE_DURATION,
    fill: 'forwards'
  });
  entryBubbleAnimation = reverseAnimation;

  reverseAnimation.finished.then(() => {
    if (entryBubbleAnimation !== reverseAnimation) return;
    transitionBubble.hidden = true;
    entryBubbleAnimation = null;
    appBubbleRevealAnimation = null;
    appShell.classList.remove('is-bubble-revealing');
    appShell.style.clipPath = '';
    appShell.style.willChange = '';
    appShell.style.animation = '';
    closeAnimation.cancel();
    reverseAnimation.cancel();
    if (typeof onComplete === 'function') onComplete();
  }, () => {
    if (entryBubbleAnimation !== reverseAnimation) return;
    transitionBubble.hidden = true;
    entryBubbleAnimation = null;
    if (typeof onComplete === 'function') onComplete();
  });
}

function animateUiEntry(element) {
  if (!element || !element.classList) return;
  const previousTimer = uiEntryTimers.get(element);
  if (previousTimer) window.clearTimeout(previousTimer);

  const reducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    element.classList.remove('ui-entering');
    uiEntryTimers.delete(element);
    uiEntryTokens.delete(element);
    return;
  }

  const token = (uiEntryTokens.get(element) || 0) + 1;
  uiEntryTokens.set(element, token);
  element.classList.remove('ui-entering');
  window.requestAnimationFrame(() => {
    if (uiEntryTokens.get(element) !== token) return;
    element.classList.add('ui-entering');
    const timer = window.setTimeout(() => {
      if (uiEntryTokens.get(element) !== token) return;
      element.classList.remove('ui-entering');
      uiEntryTimers.delete(element);
      uiEntryTokens.delete(element);
    }, 500);
    uiEntryTimers.set(element, timer);
  });
}

const moduleMetricTokens = new WeakMap();
const metricValueTokens = new WeakMap();
const metricScaleAnimations = new WeakMap();
const metricBarTargets = new WeakMap();
const metricBarTokens = new WeakMap();

function animateModuleMetrics(module) {
  if (!module || !module.classList ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    return;
  }

  const moduleToken = (moduleMetricTokens.get(module) || 0) + 1;
  moduleMetricTokens.set(module, moduleToken);
  module.classList.add('module-metric-animating');

  const metricSelector = [
    '.metric-card h2:not([data-no-count])',
    '.metric-card strong',
    '.brand-subtext',
    '.company-summary-item strong',
    '.consumer-driver-value',
    '.benchmark-metric-values strong',
    '.survey-option-result'
  ].join(',');

  module.querySelectorAll(metricSelector).forEach(element => {
    const original = element.textContent || '';
    const matches = Array.from(original.matchAll(/-?\d+(?:[.,]\d+)?/g));
    const values = matches
      .filter((match, index) => {
        if (index === 0) return true;
        const previous = matches[index - 1];
        return !original.slice(previous.index + previous[0].length, match.index).includes('/');
      })
      .map(match => {
        const decimalMatch = match[0].match(/[.,](\d+)$/);
        return {
          start: match.index,
          end: match.index + match[0].length,
          original: match[0],
          value: Number(match[0].replace(',', '.')),
          precision: decimalMatch ? decimalMatch[1].length : 0,
          separator: match[0].includes(',') ? ',' : '.'
        };
      });
    if (!values.length || values.some(item => !Number.isFinite(item.value))) return;

    const token = (metricValueTokens.get(element) || 0) + 1;
    metricValueTokens.set(element, token);
    metricScaleAnimations.get(element)?.cancel();
    if (typeof element.animate === 'function') {
      metricScaleAnimations.set(element, element.animate([
        { opacity: 0.55, transform: 'scale(0.86)' },
        { opacity: 1, transform: 'scale(1)' }
      ], {
        duration: 360,
        easing: 'cubic-bezier(.22, 1, .36, 1)'
      }));
    }
    const format = (item, value) => {
      const formatted = item.precision ? value.toFixed(item.precision) : String(Math.round(value));
      return item.separator === ',' ? formatted.replace('.', ',') : formatted;
    };
    let startTime = null;
    const duration = 360;
    element.textContent = values.reduceRight(
      (text, item) => text.slice(0, item.start) + format(item, 0) + text.slice(item.end),
      original
    );

    const updateValue = timestamp => {
      if (metricValueTokens.get(element) !== token) return;
      if (module.hidden || document.hidden ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.textContent = original;
        metricScaleAnimations.get(element)?.cancel();
        return;
      }
      if (startTime === null) startTime = timestamp;
      const progress = Math.max(0, Math.min(1, (timestamp - startTime) / duration));
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      element.textContent = values.reduceRight((text, item) => {
        const value = progress === 1 ? item.original : format(item, item.value * easedProgress);
        return text.slice(0, item.start) + value + text.slice(item.end);
      }, original);
      if (progress < 1) window.requestAnimationFrame(updateValue);
    };
    window.requestAnimationFrame(updateValue);
  });

  module.querySelectorAll([
    '.progress-bar-fill',
    '.survey-option-progress > span',
    '.sentiment-bar',
    '.consumer-driver-fill',
    '.benchmark-value-fill',
    '.survey-chart-track > span'
  ].join(','))
    .forEach(bar => {
      const vertical = bar.classList.contains('sentiment-bar');
      const dimension = vertical ? 'height' : 'width';
      const scaledWidth = !vertical && bar.style.getPropertyValue('--progress-scale') !== '';
      const inlineTarget = bar.style[dimension];
      const target = inlineTarget && !/^0(?:%|px)?$/.test(inlineTarget)
        ? inlineTarget
        : metricBarTargets.get(bar) || window.getComputedStyle(bar)[dimension];
      const targetScale = scaledWidth
        ? Math.min(1, Math.max(0, Number(bar.style.getPropertyValue('--progress-scale')) || 0))
        : 1;
      metricBarTargets.set(bar, target);
      const token = (metricBarTokens.get(bar) || 0) + 1;
      metricBarTokens.set(bar, token);
      bar.style[dimension] = scaledWidth ? '100%' : target;
      bar.style.transformOrigin = vertical ? 'center bottom' : 'left center';
      bar.style.transition = 'none';
      const axis = vertical ? 'Y' : 'X';
      if ((scaledWidth && targetScale === 0) || /^0(?:%|px)?$/.test(target)) {
        bar.style.transform = '';
        bar.style.transition = '';
        return;
      }
      bar.style.transform = `scale${axis}(0)`;
      let startTime = null;
      const duration = 360;
      const updateBar = timestamp => {
        if (metricBarTokens.get(bar) !== token) return;
        if (module.hidden || document.hidden ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          bar.style.transition = '';
          bar.style.transform = '';
          metricBarTokens.delete(bar);
          return;
        }
        if (startTime === null) startTime = timestamp;
        const progress = Math.max(0, Math.min(1, (timestamp - startTime) / duration));
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        bar.style.transform = `scale${axis}(${easedProgress * targetScale})`;
        if (progress < 1) {
          window.requestAnimationFrame(updateBar);
        } else {
          bar.style.transform = '';
          bar.style.transition = '';
          metricBarTokens.delete(bar);
        }
      };
      window.requestAnimationFrame(updateBar);
    });

  window.setTimeout(() => {
    if (moduleMetricTokens.get(module) === moduleToken) {
      module.classList.remove('module-metric-animating');
    }
  }, 400);
}

function updateSlidingIndicator(container, selector) {
  if (!container) return;
  const activeItem = container.querySelector(selector);
  if (!activeItem || !activeItem.offsetWidth || !activeItem.offsetHeight) {
    container.style.setProperty('--sliding-indicator-opacity', '0');
    return;
  }

  container.style.setProperty(
    '--sliding-indicator-x',
    `${activeItem.offsetLeft - container.clientLeft}px`
  );
  container.style.setProperty(
    '--sliding-indicator-y',
    `${activeItem.offsetTop - container.clientTop}px`
  );
  container.style.setProperty('--sliding-indicator-width', `${activeItem.offsetWidth}px`);
  container.style.setProperty('--sliding-indicator-height', `${activeItem.offsetHeight}px`);
  container.style.setProperty('--sliding-indicator-opacity', '1');
}

function updateNavigationIndicators() {
  [
    ['.module-nav', '.module-tab.active:not([hidden])'],
    ['.settings-nav', '.settings-nav-item.active'],
    ['.auth-mode-switch', '.auth-mode-button.active'],
    ['.settings-language-pills', '.settings-language-pill[aria-checked="true"]'],
    ['.filter-tabs', '.filter-btn.active'],
    ['.brand-filters', '.brand-pill.active']
  ].forEach(([containerSelector, itemSelector]) => {
    updateSlidingIndicator(document.querySelector(containerSelector), itemSelector);
  });
}

function syncBrandIntroIDotToLetter(canvas) {
  const i = document.querySelector('.brand-intro-i');
  const iDot = document.querySelector('.brand-intro-i-dot');
  const iGlyph = document.querySelector('.brand-intro-i-glyph');
  if (!i || !iDot || !iGlyph) return null;

  const iRect = i.getBoundingClientRect();
  const glyphRect = iGlyph.getBoundingClientRect();
  const dotSize = Math.max(5, glyphRect.height * 0.13);
  iDot.style.width = `${dotSize}px`;
  iDot.style.height = `${dotSize}px`;
  iDot.style.margin = '0';

  const glyphCenterX = glyphRect.left + glyphRect.width / 2;
  const dotHalfWidth = dotSize / 2;
  const targetX = Math.max(
    glyphRect.left + dotHalfWidth,
    Math.min(glyphRect.right - dotHalfWidth, glyphCenterX)
  ) + 1.5;
  const targetY = glyphRect.top + glyphRect.height * 0.38;
  iDot.style.left = `${targetX - iRect.left - dotSize / 2}px`;
  iDot.style.top = `${targetY - iRect.top - dotSize / 2}px`;

  if (canvas) {
    const canvasRect = canvas.getBoundingClientRect();
    return { x: targetX - canvasRect.left, y: targetY - canvasRect.top, size: dotSize };
  }
  return { x: 0, y: 0 };
}

function cubicPoint(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y
  };
}

function runBrandIntroComets() {
  const canvas = document.getElementById('brandIntroComets');
  const stage = document.querySelector('.brand-intro-stage');
  if (!canvas || !stage) return;

  const reducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    canvas.hidden = true;
    syncBrandIntroIDotToLetter(canvas);
    const iDot = document.querySelector('.brand-intro-i-dot');
    if (iDot) iDot.classList.add('is-fused');
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const stageRect = stage.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(stageRect.width * ratio);
  canvas.height = Math.round(stageRect.height * ratio);
  canvas.style.width = `${stageRect.width}px`;
  canvas.style.height = `${stageRect.height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const target = syncBrandIntroIDotToLetter(canvas);
  if (!target) return;

  const styles = getComputedStyle(document.documentElement);
  const colors = [
    styles.getPropertyValue('--accent-primary').trim() || '#7952c7',
    '#ffffff',
    '#111111'
  ];
  const w = stageRect.width;
  const h = stageRect.height;
  const particles = [
    {
      delay: 0,
      color: colors[0],
      start: { x: -w * 0.16, y: h * 0.78 },
      segments: [
        [{ x: -w * 0.16, y: h * 0.78 }, { x: -w * 0.02, y: h * 0.42 }, { x: w * 0.08, y: h * 0.12 }, { x: w * 0.34, y: h * 0.26 }],
        [{ x: w * 0.34, y: h * 0.26 }, { x: w * 0.58, y: h * 0.05 }, { x: w * 0.82, y: h * 0.18 }, { x: w * 0.68, y: h * 0.48 }],
        [{ x: w * 0.68, y: h * 0.48 }, { x: w * 0.53, y: h * 0.72 }, { x: w * 0.20, y: h * 0.74 }, { x: target.x, y: target.y }]
      ],
      history: []
    },
    {
      delay: 110,
      color: colors[1],
      start: { x: w * 1.16, y: h * 0.12 },
      segments: [
        [{ x: w * 1.16, y: h * 0.12 }, { x: w * 0.92, y: h * 0.08 }, { x: w * 0.76, y: h * 0.28 }, { x: w * 0.58, y: h * 0.24 }],
        [{ x: w * 0.58, y: h * 0.24 }, { x: w * 0.34, y: h * 0.18 }, { x: w * 0.12, y: h * 0.42 }, { x: w * 0.28, y: h * 0.62 }],
        [{ x: w * 0.28, y: h * 0.62 }, { x: w * 0.42, y: h * 0.78 }, { x: w * 0.78, y: h * 0.58 }, { x: target.x, y: target.y }]
      ],
      history: []
    },
    {
      delay: 220,
      color: colors[2],
      start: { x: w * 0.46, y: h * 1.18 },
      segments: [
        [{ x: w * 0.46, y: h * 1.18 }, { x: w * 0.78, y: h * 0.92 }, { x: w * 0.96, y: h * 0.68 }, { x: w * 0.78, y: h * 0.44 }],
        [{ x: w * 0.78, y: h * 0.44 }, { x: w * 0.62, y: h * 0.18 }, { x: w * 0.38, y: h * 0.12 }, { x: w * 0.24, y: h * 0.34 }],
        [{ x: w * 0.24, y: h * 0.34 }, { x: w * 0.12, y: h * 0.54 }, { x: w * 0.54, y: h * 0.74 }, { x: target.x, y: target.y }]
      ],
      history: []
    }
  ];

  const duration = 1380;
  const fusionElapsed = 1400;
  let startTime = null;
  let fused = false;

  function segmentPoint(segment, t) {
    return cubicPoint(segment[0], segment[1], segment[2], segment[3], t);
  }

  function particlePoint(particle, progress) {
    if (progress <= 0) return particle.start;
    if (progress >= 0.86) return target;

    if (progress < 0.76) {
      const scaled = progress / 0.76;
      const segmentIndex = Math.min(2, Math.floor(scaled * 3));
      const segmentProgress = (scaled - segmentIndex / 3) * 3;
      return segmentPoint(particle.segments[segmentIndex], Math.max(0, Math.min(1, segmentProgress)));
    }

    const base = particle.segments[2][3];
    const spiral = (progress - 0.76) / 0.24;
    const angle = -2.4 + spiral * 4.8 + particle.delay * 0.003;
    const radius = (1 - spiral) * Math.min(w, h) * 0.09;
    return {
      x: target.x + Math.cos(angle) * radius + (base.x - target.x) * (1 - spiral),
      y: target.y + Math.sin(angle) * radius + (base.y - target.y) * (1 - spiral)
    };
  }

  function draw(timestamp) {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    ctx.clearRect(0, 0, w, h);

    if (elapsed >= fusionElapsed && !fused) {
      fused = true;
      const iDot = document.querySelector('.brand-intro-i-dot');
      if (iDot) iDot.classList.add('is-fused');
    }

    if (elapsed < fusionElapsed) particles.forEach(particle => {
      const localProgress = Math.max(0, Math.min(1, (elapsed - particle.delay) / duration));
      if (elapsed < particle.delay) return;

      const point = particlePoint(particle, localProgress);
      particle.history.push(point);
      if (particle.history.length > 18) particle.history.shift();

      if (particle.history.length > 1) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let index = 1; index < particle.history.length; index++) {
          const previous = particle.history[index - 1];
          const current = particle.history[index];
          const strength = index / particle.history.length;
          ctx.beginPath();
          ctx.moveTo(previous.x, previous.y);
          ctx.quadraticCurveTo(
            (previous.x + current.x) * 0.5,
            (previous.y + current.y) * 0.5,
            current.x,
            current.y
          );
          ctx.globalAlpha = Math.min(0.72, strength * (1 - localProgress * 0.18));
          ctx.strokeStyle = particle.color;
          ctx.lineWidth = 0.9 + strength * 1.8;
          ctx.shadowColor = particle.color;
          ctx.shadowBlur = 7 + strength * 7;
          ctx.stroke();
        }
        ctx.restore();
      }

      const mergeScale = localProgress > 0.76
        ? 1 + (1 - (localProgress - 0.76) / 0.24) * 0.22
        : 1;
      ctx.save();
      ctx.globalAlpha = localProgress > 0.92 ? Math.max(0, (1 - localProgress) / 0.08) : 1;
      ctx.fillStyle = particle.color;
      ctx.shadowColor = particle.color === '#ffffff'
        ? '#7952c7'
        : particle.color === '#111111'
          ? '#000000'
          : particle.color;
      ctx.shadowBlur = particle.color === '#ffffff' ? 10 : 12;
      ctx.beginPath();
      ctx.arc(point.x, point.y, (target.size || 5.2) * 0.5 * mergeScale, 0, Math.PI * 2);
      ctx.fill();
      if (particle.color === '#ffffff') {
        ctx.globalAlpha *= 0.72;
        ctx.strokeStyle = 'rgba(121, 82, 199, 0.48)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    });

    if (elapsed < duration + 260) {
      window.requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, w, h);
      canvas.hidden = true;
    }
  }

  window.requestAnimationFrame(draw);
}

function startBrandIntro() {
  const intro = document.getElementById('brandIntro');
  const authGate = document.getElementById('authGate');
  const welcomeCard = document.getElementById('brandWelcomeCard');
  const continueButton = document.getElementById('brandWelcomeContinue');
  if (!intro || !authGate || !welcomeCard || !continueButton) return;

  const initializeDotAndAnimation = () => {
    if (intro.classList.contains('is-welcome') || intro.classList.contains('is-exiting')) return;
    syncBrandIntroIDotToLetter(document.getElementById('brandIntroComets'));
    runBrandIntroComets();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initializeDotAndAnimation);
  } else {
    initializeDotAndAnimation();
  }

  let resizeCalibrationTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeCalibrationTimer);
    resizeCalibrationTimer = window.setTimeout(() => {
      if (!intro.classList.contains('is-welcome') && !intro.classList.contains('is-exiting')) {
        syncBrandIntroIDotToLetter(document.getElementById('brandIntroComets'));
      }
    }, 100);
  }, { passive: true });

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const logoDuration = prefersReducedMotion ? 100 : 2150;
  const exitDuration = prefersReducedMotion ? 160 : 480;
  document.body.classList.add('brand-intro-active');
  authGate.inert = true;
  authGate.setAttribute('aria-busy', 'true');

  const continueToSignIn = () => {
    if (intro.classList.contains('is-exiting')) return;
    intro.classList.add('is-exiting');
    intro.setAttribute('aria-hidden', 'true');
    welcomeCard.inert = true;
    welcomeCard.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('brand-intro-active');
    document.body.classList.add('brand-intro-ready');
    authGate.inert = false;
    authGate.removeAttribute('aria-busy');
    window.setTimeout(() => {
      intro.remove();
      startAmbientBubbles();
      const emailInput = document.getElementById('authEmail');
      if (emailInput) emailInput.focus({ preventScroll: true });
    }, exitDuration);
  };

  continueButton.addEventListener('click', continueToSignIn);
  window.setTimeout(() => {
    intro.classList.add('is-welcome');
    intro.setAttribute('aria-hidden', 'false');
    welcomeCard.inert = false;
    welcomeCard.setAttribute('aria-hidden', 'false');
    window.setTimeout(
      () => continueButton.focus({ preventScroll: true }),
      prefersReducedMotion ? 0 : 480
    );
  }, logoDuration);
}

startBrandIntro();

createAmbientBubbles();
startAmbientBubbles();

const companyLogoBucket = 'company-logos';
const securityChallengeQuestions = {
  first_pet: '¿Cuál fue el nombre de tu primera mascota?',
  birth_city: '¿En qué ciudad naciste?',
  childhood_nickname: '¿Cuál era tu apodo de infancia?',
  first_school: '¿Cómo se llamaba tu primera escuela?'
};
const securityChallengeIterations = 310000;

function normalizeSecurityAnswer(answer) {
  return answer.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
}

function bytesToHex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

async function hashSecurityAnswer(answer, saltHex = '') {
  const salt = saltHex
    ? Uint8Array.from(saltHex.match(/.{2}/g), byte => parseInt(byte, 16))
    : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(normalizeSecurityAnswer(answer)),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const digest = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt,
    iterations: securityChallengeIterations,
    hash: 'SHA-256'
  }, key, 256);
  return {
    salt: bytesToHex(salt),
    hash: bytesToHex(new Uint8Array(digest))
  };
}

function isCompanyAccount() {
  return Boolean(accountProfile && accountProfile.account_type === 'company');
}

function isCommunityAccount() {
  return Boolean(accountProfile && accountProfile.account_type === 'community');
}

function isUserAccount() {
  return Boolean(accountProfile && accountProfile.account_type === 'user');
}

function canCreateSurveys() {
  return Boolean(authUser && (
    isCommunityAccount() ||
    (isCompanyAccount() && activeCompany)
  ));
}

function isDuplicateEmailError(error) {
  const message = typeof error?.message === 'string' ? error.message.toLowerCase() : '';
  return ['email_exists', 'user_already_exists', 'email_already_registered'].includes(error?.code) ||
    /already (registered|exists|in use)|email.+already/.test(message);
}

const uiTranslations = {
  en: {
    'Configuración': 'Settings', 'PREFERENCIAS': 'PREFERENCES', 'Cuenta': 'Account',
    'Idioma': 'Language', 'Notificaciones': 'Notifications', 'Ajustes': 'Preferences',
    'Cerrar sesión': 'Sign out', 'Cerrar configuración': 'Close settings',
    'Selecciona el idioma de la interfaz.': 'Choose the interface language.',
    'Idioma de la aplicación': 'Application language', 'Español': 'Spanish',
    'Bienvenido': 'Welcome',
    'Bienvenido a StudioMCD': 'Welcome to StudioMCD',
    'Fecha y hora actual': 'Current date and time',
    'Ir al inicio': 'Go to home',
    'Qué es StudioMCD': 'What is StudioMCD',
    'Plataforma de análisis de mercado, pulso de marcas y diagnóstico estratégico.':
      'A platform for market analysis, brand pulse tracking, and strategic diagnosis.',
    'Cómo funciona': 'How it works',
    'De dónde surgió': 'Where it came from',
    'Evalúa empresas y drivers, registra y analiza comentarios (voz del cliente), compara marcas, gestiona encuestas y estructura planes de acción.':
      'Evaluate companies and drivers, collect and analyze feedback (voice of the customer), compare brands, manage surveys, and structure action plans.',
    'En qué puede ayudarte': 'How it can help',
    'Detecta brechas y patrones críticos, identifica palancas de mejora, prioriza decisiones con base en datos y da seguimiento claro a cada marca.':
      'Detect gaps and critical patterns, identify improvement levers, prioritize data-based decisions, and track each brand clearly.',
    'Continuar': 'Continue',
    'Tu perfil, tu perspectiva': 'Your profile, your perspective',
    'Crea un perfil para compartir opiniones o administrar la presencia de tu empresa.':
      'Create a profile to share feedback or manage your company presence.',
    'Iniciar sesión': 'Sign in', 'Crear perfil': 'Create account',
    'Correo electrónico': 'Email address', 'Contraseña': 'Password',
    'Confirmar contraseña': 'Confirm password', 'Tipo de perfil': 'Account type',
    'Nombre completo': 'Full name', 'Usa al menos 8 caracteres.': 'Use at least 8 characters.',
    'Tipo de perfil:': 'Account type:', 'Teléfono (opcional)': 'Phone (optional)',
    'Ciudad (opcional)': 'City (optional)', 'Guardar perfil': 'Save profile',
    'Nueva contraseña (opcional)': 'New password (optional)',
    'Confirmar nueva contraseña': 'Confirm new password',
    'Deja la contraseña vacía si no deseas cambiarla.': 'Leave the password empty to keep your current one.',
    'Actualizar acceso': 'Update sign-in details', 'Identificador (@usuario)': 'Username (@handle)',
    'Guardar @usuario': 'Save username',
    'El @usuario solo se puede cambiar cada 30 días.': 'Your username can only be changed every 30 days.',
    'Puedes cambiarlo ahora.': 'You can change it now.',
    'Podrás cambiarlo de nuevo a partir del {date}.': 'You can change it again starting {date}.',
    'El @usuario solo se puede cambiar cada 30 días. Podrás cambiarlo de nuevo a partir del {date}.':
      'Your username can only be changed every 30 days. You can change it again starting {date}.',
    'El @usuario se actualizó correctamente. Podrás cambiarlo de nuevo a partir del {date}.':
      'Username updated successfully. You can change it again starting {date}.',
    'La disponibilidad para cambiar el @usuario no está configurada. Ejecuta supabase/schema.sql.':
      'Username change availability is not configured. Run supabase/schema.sql.',
    'El @usuario se actualizó correctamente.': 'Username updated successfully.',
    'El perfil se guardó correctamente.': 'Profile saved successfully.',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión.':
      'Email update requested. Confirm the new address before using it to sign in.',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión. La contraseña se actualizó correctamente.':
      'Email update requested. Confirm the new address before using it to sign in. The password was updated.',
    'La contraseña se actualizó correctamente.': 'Password updated successfully.',
    'Confirma la nueva contraseña para cambiarla.': 'Confirm the new password to change it.',
    'Las contraseñas no coinciden.': 'The passwords do not match.',
    'La contraseña debe tener al menos 8 caracteres.': 'The password must be at least 8 characters.',
    'Brillo de la pantalla': 'Screen brightness', 'Más oscuro': 'Darker', 'Más claro': 'Brighter',
    'No hay cambios de acceso para guardar.': 'There are no sign-in changes to save.',
    'El nombre debe tener al menos 2 caracteres.': 'The name must contain at least 2 characters.',
    'Ese ya es tu @usuario actual.': 'That is already your current username.',
    'Comprobando disponibilidad…': 'Checking availability…',
    'El @usuario ya está en uso. Elige otro.': 'That username is already taken. Choose another.',
    'El @usuario debe tener entre 3 y 30 caracteres: letras a-z, números, punto, guion o guion bajo.':
      'Username must be 3–30 characters: a-z, numbers, periods, hyphens, or underscores.',
    'Usa tu correo y contraseña para iniciar sesión. La cuenta se activa sin confirmación por correo.':
      'Sign in with your email and password. Accounts activate without email confirmation.',
    'Perfil': 'Profile', 'Nombre': 'Name', 'Correo': 'Email', 'Identificador': 'Username',
    'Activar notificaciones': 'Enable notifications',
    'Desactivar notificaciones': 'Disable notifications',
    'Recibe avisos del navegador sobre encuestas y reseñas nuevas mientras StudioMCD esté abierto.':
      'Get browser alerts about new surveys and reviews while StudioMCD is open.',
    'Modo oscuro': 'Dark mode', 'Modo claro': 'Light mode',
    'StudioMCD - Análisis de Mercado': 'StudioMCD - Market Insights',
    'Inteligencia competitiva': 'Competitive intelligence',
    'El pulso de tus marcas, en un solo lugar': 'Your brands’ pulse, all in one place',
    'Consulta métricas, registra opiniones y explora lo que dicen tus clientes.':
      'View metrics, share feedback, and explore what your customers are saying.',
    'Registrar opinión': 'Submit feedback', 'Ver pulso': 'View brand pulse',
    'Pulso de marcas': 'Brand pulse',
    'Empresas': 'Companies', 'Encuestas': 'Surveys', 'Mi empresa': 'My company',
    'Comparador': 'Benchmarking', 'MÓDULO 05 · BENCHMARKING': 'MODULE 05 · BENCHMARKING',
    'Compara el desempeño y los drivers de compra de dos empresas.':
      'Compare the performance and purchase drivers of two companies.',
    'Empresa A': 'Company A', 'Empresa B': 'Company B', 'Selecciona una empresa': 'Select a company',
    'Puntuación general': 'Overall score', 'Volumen de reseñas': 'Review volume',
    'Ventaja de {company} · +{difference} {unit}': 'Advantage for {company} · +{difference} {unit}',
    'Empate': 'Tie', 'punto': 'point', 'puntos': 'points', 'reseña': 'review', 'reseñas': 'reviews',
    'Ventaja competitiva principal': 'Main competitive advantage',
    '{company} destaca en {metric}, con {difference} puntos más que {opponent}.':
      '{company} leads in {metric}, by {difference} points over {opponent}.',
    'No hay una ventaja clara en puntuación o drivers.': 'There is no clear advantage in scores or purchase drivers.',
    'No hay empresas suficientes para compararlas.': 'There are not enough companies to compare.',
    'Empresas para comparar': 'Companies to compare',
    'SIMULADOR DE CAMPAÑA': 'CAMPAIGN SIMULATOR',
    'Simulador de Campaña / Diagnóstico Rápido': 'Campaign Simulator / Quick Diagnosis',
    'Elige un objetivo para generar un diagnóstico y un plan de acción para esta marca.':
      'Choose a goal to generate a diagnosis and action plan for this brand.',
    'Objetivo de campaña': 'Campaign objective', 'Captación': 'Acquisition',
    'Conversión': 'Conversion', 'Fidelización': 'Retention', 'Lanzamiento': 'Launch',
    'Diagnóstico estratégico': 'Strategic diagnosis',
    'Cuello de botella principal': 'Main bottleneck', 'Mayor fortaleza': 'Greatest strength',
    'Plan de acción · 3 recomendaciones': 'Action plan · 3 recommendations',
    'Prioridad para {objective}': 'Priority for {objective}',
    'Aprovecha la fortaleza': 'Build on the strength', 'Activa el objetivo': 'Activate the objective',
    'Valida una hipótesis': 'Validate a hypothesis', 'Sin datos': 'No data',
    'El principal cuello de botella de {company} es {bottleneck} ({bottleneckScore}/100); su mayor fortaleza es {strength} ({strengthScore}/100). Prioriza {objective} resolviendo ese freno y escalando lo que ya funciona.':
      '{company}’s main bottleneck is {bottleneck} ({bottleneckScore}/100), while its greatest strength is {strength} ({strengthScore}/100). Prioritize {objective} by addressing the friction and scaling what already works.',
    'Sin reseñas o drivers registrados, todavía no hay base suficiente para detectar una fortaleza o un cuello de botella de {company}. Usa el plan como una prueba inicial y actualiza el diagnóstico con nuevas opiniones.':
      'Without reviews or recorded purchase drivers, there is not enough data to identify a strength or bottleneck for {company}. Use this plan as an initial test and update the diagnosis as feedback comes in.',
    'La puntuación general no está disponible sin reseñas; los drivers registrados muestran como prioridad {bottleneck} ({bottleneckScore}/100) y como fortaleza {strength} ({strengthScore}/100).':
      'The overall score is unavailable without reviews; recorded purchase drivers identify {bottleneck} ({bottleneckScore}/100) as the priority and {strength} ({strengthScore}/100) as the strength.',
    'Antes de escalar, recopila reseñas verificadas de {company} y confirma qué atributo de {category} valoran más sus clientes.':
      'Before scaling, collect verified reviews for {company} and confirm which {category} attribute customers value most.',
    'Valida las necesidades de clientes potenciales de {category} con una prueba piloto de {company} antes de ampliar la inversión.':
      'Validate prospective {category} customer needs with a small {company} pilot before increasing investment.',
    'Revisa las reseñas recientes de {company}, corrige el problema más repetido y comunica el cambio en el canal de compra de {category}.':
      'Review recent feedback for {company}, fix the most repeated issue, and communicate the change in its {category} purchase channel.',
    'Publica tres testimonios verificables de {company} junto a una garantía y condiciones de compra visibles para {category}.':
      'Publish three verifiable testimonials for {company} beside a visible guarantee and purchase terms for {category}.',
    'Solicita una reseña honesta después de cada compra o servicio de {company} y reutiliza solo testimonios autorizados.':
      'Ask for an honest review after each {company} purchase or service and reuse only authorized testimonials.',
    'Añade a la ficha de {company} una comparativa de precio y beneficios, más una FAQ con las dudas de {category}.':
      'Add a price-and-benefit comparison to {company}’s page, plus an FAQ addressing common {category} questions.',
    'Segmenta clientes actuales de {company} y prueba un beneficio de recompra con invitación personal a su programa de referidos.':
      'Segment existing {company} customers and test a repeat-purchase benefit with a personal referral-program invitation.',
    'Crea dos anuncios para {category} que comuniquen la señal más fuerte de {company} ({strength}); compara clics y costo por lead tras siete días.':
      'Create two {category} ads featuring {company}’s strongest signal ({strength}); compare clicks and cost per lead after seven days.',
    'Muestra la señal más fuerte de {company} ({strength}) junto al botón de compra en una página de {category} y mide la conversión semanal.':
      'Place {company}’s strongest signal ({strength}) next to the purchase button on a {category} landing page and track weekly conversion.',
    'Usa la señal más fuerte de {company} ({strength}) para diseñar un beneficio recurrente para clientes actuales y mide la recompra a 30 días.':
      'Use {company}’s strongest signal ({strength}) to shape a recurring customer benefit and measure 30-day repeat purchases.',
    'Construye el mensaje de lanzamiento de {company} alrededor de su señal más fuerte ({strength}) y valida la promesa con una lista de espera.':
      'Build {company}’s launch message around its strongest signal ({strength}) and validate the promise with a waitlist.',
    'Lanza una campaña de captación para dos audiencias de {category} con una oferta inicial y formulario breve; mide el costo por lead.':
      'Launch an acquisition campaign for two {category} audiences with an introductory offer and short form; track cost per lead.',
    'Configura retargeting para visitantes de {company} con una oferta y CTA específicos de {category}; mide compras completadas.':
      'Retarget {company} visitors with a {category}-specific offer and CTA; measure completed purchases.',
    'Programa un contacto poscompra a los siete días y un código de referido para {company}; mide recompra y recomendaciones.':
      'Schedule a seven-day post-purchase follow-up and a referral code for {company}; track repeat purchases and referrals.',
    'Abre una lista de espera para {company} con acceso anticipado y publica demostraciones con creadores de {category}; mide registros.':
      'Open a {company} waitlist with early access and publish demos with {category} creators; track sign-ups.',
    'Métricas generales y desempeño de cada empresa.': 'Overall metrics and company performance.',
    'TERMÓMETRO DE COMPRA': 'PURCHASE DRIVERS',
    'Termómetro de Psicología del Consumidor': 'Consumer Psychology Thermometer',
    'Valores registrados o estimados a partir de reseñas y calificaciones.':
      'Values recorded or estimated from reviews and ratings.',
    'Confianza Percibida': 'Perceived Trust', 'Prueba Social': 'Social Proof',
    'Decisión Racional vs. Impulsiva': 'Rational vs. Impulsive Decision',
    'Lealtad Emocional': 'Emotional Loyalty', 'Confianza': 'Trust',
    'Prueba social': 'Social proof', 'Decisión racional': 'Rational decision',
    'Lealtad': 'Loyalty', 'Driver más fuerte': 'Strongest driver',
    'Principal freno de compra': 'Main purchase barrier',
    'Sin reseñas para detectar drivers': 'No reviews to identify purchase drivers',
    'Gráfico de radar de los cuatro drivers de compra': 'Radar chart of the four purchase drivers',
    'El puntaje se actualiza con las reseñas y calificaciones disponibles.':
      'Scores update with available reviews and ratings.',
    'Desempeño por empresa': 'Performance by company',
    'Explora el sentimiento de cada marca y abre su ficha.':
      'Explore sentiment for each brand and open its profile.',
    'Registro y comentarios': 'Reviews & comments',
    'Comentarios': 'Comments', 'Reseñas registradas': 'Reviews submitted',
    'Sentimiento promedio': 'Average sentiment', 'Promedio general': 'Overall average',
    'Opiniones positivas': 'Positive feedback', 'Del total de reseñas': 'Of all reviews',
    'Marca líder': 'Top brand', 'Reseñas': 'Reviews',
    'Puntuación promedio': 'Average rating', 'De 5 estrellas': 'Out of 5 stars',
    'Respuestas': 'Responses', 'Encuestas activas': 'Active surveys',
    'Opiniones recibidas': 'Feedback received', 'Publicadas por tu empresa': 'Published by your company',
    'En tus encuestas': 'On your surveys', 'Opiniones sobre tu empresa': 'Reviews about your company',
    'Encuestas de tu empresa': 'Your company surveys', 'MÓDULO 04': 'MODULE 04',
    'Escucha a tus clientes y descubre qué necesita mejorar cada empresa.':
      'Listen to customers and discover what each company can improve.',
    'NUEVA ENCUESTA': 'NEW SURVEY', '¿Qué podemos mejorar?': 'What can we improve?',
    'Crea una pregunta y agrega opciones separadas por comas.':
      'Create a question and add comma-separated options.',
    'Publicar encuesta para': 'Publish survey for',
    'La comunidad': 'The community', 'Categoría': 'Category', 'Pregunta': 'Question',
    'Opciones de respuesta': 'Answer options', 'Publicar encuesta': 'Publish survey',
    'PANORAMA DE PARTICIPACIÓN': 'PARTICIPATION OVERVIEW',
    'Las ideas que impulsan mejoras': 'Ideas that drive improvement',
    'Actividad de las encuestas y respuestas por categoría.':
      'Survey activity and responses by category.',
    'PARTICIPA': 'TAKE PART',
    'Todas las categorías': 'All categories', 'Encuestas de la comunidad': 'Community surveys',
    'Opiniones abiertas para todos.': 'Open feedback for everyone.',
    'Encuestas de empresas': 'Company surveys',
    'Preguntas publicadas por una empresa.': 'Questions published by a company.',
    'Tecnología': 'Technology', 'Belleza': 'Beauty', 'Moda': 'Fashion',
    'Alimentos y bebidas': 'Food and beverage', 'Deportes': 'Sports',
    'Retail': 'Retail', 'Logística': 'Logistics', 'Otra': 'Other',
    'MÓDULO 06 · PANEL PRIVADO': 'MODULE 06 · PRIVATE DASHBOARD',
    'Consulta el pulso, las opiniones y la participación en tus encuestas.':
      'View your company’s activity, customer feedback, and survey participation.',
    'COMENTARIOS DE CLIENTES': 'CUSTOMER COMMENTS', 'OPINIONES DE CLIENTES': 'CUSTOMER REVIEWS',
    'MÓDULO 01': 'MODULE 01', 'MÓDULO 02': 'MODULE 02', 'MÓDULO 03': 'MODULE 03',
    'Consulta reseñas y comparte tus opiniones sobre las empresas.':
      'Browse reviews and share your feedback about companies.',
    'Comparte tu opinión': 'Share your feedback',
    'Una reseña breve y una puntuación ayudan a otras personas.':
      'A short review and a rating help other people.',
    'Nombre de la empresa': 'Company name', 'Selecciona una categoría': 'Select a category',
    'Opinión corta': 'Short review', 'Puntuación por estrellas': 'Star rating',
    'Publicar opinión': 'Submit review', 'RESUMEN DE RESEÑAS': 'REVIEW SUMMARY',
    'La voz de la comunidad': 'The community voice', 'COMENTARIOS': 'COMMENTS',
    'Todas las empresas': 'All companies',
    'Busca una experiencia o filtra por empresa y puntuación.':
      'Search for an experience or filter by company and rating.',
    'Buscar comentario...': 'Search comments...', 'Todas': 'All',
    'Positivo': 'Positive', 'Neutral': 'Neutral', 'Negativo': 'Negative',
    '4–5 estrellas': '4–5 stars', '3 estrellas': '3 stars', '1–2 estrellas': '1–2 stars',
    'De empresas': 'From companies',
    'Respuestas por categoría': 'Responses by category', 'Comunidad': 'Community',
    'Eliminar': 'Delete',
    'ANÁLISIS DE MERCADO': 'MARKET INSIGHTS',
    'Positivas': 'Positive', 'Neutrales': 'Neutral', 'Negativas': 'Negative',
    '0/100 promedio': '0/100 average',
    'Consulta el desempeño, la reputación y las opiniones de cada empresa.':
      'Explore company performance, reputation, and customer reviews.',
    'Reseñas de la empresa': 'Company reviews', 'Buscar en esta empresa...': 'Search this company...',
    '¿Cómo fue tu experiencia? (máximo 500 caracteres)': 'How was your experience? (up to 500 characters)',
    'Máximo 500 caracteres.': 'Up to 500 characters.',
    'Las encuestas de usuarios normales se publican para la comunidad.':
      'Surveys from personal accounts are published to the community.',
    'Escribe entre 2 y 5 opciones, separadas por comas.': 'Enter 2 to 5 options, separated by commas.',
    '¿Qué te gustaría que mejoráramos?': 'What would you like us to improve?',
    'Más variedad, Mejor atención, Precios': 'More variety, Better service, Pricing',
    'Filtrar encuestas por categoría': 'Filter surveys by category',
    'Resumen visual de encuestas y respuestas': 'Visual overview of surveys and responses',
    'Aún no hay encuestas de la comunidad en esta categoría.':
      'There are no community surveys in this category yet.',
    'Aún no hay encuestas de empresas en esta categoría.':
      'There are no company surveys in this category yet.',
    'Tu empresa aún no ha publicado encuestas.': 'Your company has not published any surveys yet.',
    'Información de la empresa': 'Company information', '¿A qué se dedica la empresa?': 'What does the company do?',
    'Sitio web (opcional)': 'Website (optional)', 'Teléfono de la empresa (opcional)': 'Company phone (optional)',
    'Ciudad de la empresa (opcional)': 'Company city (optional)',
    'Correo de contacto (opcional)': 'Contact email (optional)',
    '© 2026 StudioMCD. Inteligencia de mercado accesible.': '© 2026 StudioMCD. Accessible market insights.',
    'PERSONALIZA TU EMPRESA': 'CUSTOMIZE YOUR COMPANY',
    '¿Permites elegir una foto para el logo?': 'Allow choosing a photo for your logo?',
    'StudioMCD solo accederá a la imagen que selecciones. El logo elegido será público en el perfil de tu empresa.':
      'StudioMCD will only access the image you select. Your chosen logo will be public on your company profile.',
    'Ahora no': 'Not now', 'Sí, abrir galería': 'Yes, open gallery',
    'Elige tu logo': 'Choose your logo',
    'O usa una foto de tu dispositivo': 'Or use a photo from your device',
    'Elegir otra foto': 'Choose another photo', 'Cerrar': 'Close',
    'La foto debe ser JPG, PNG o WebP y no superar 5 MB.':
      'The photo must be JPG, PNG, or WebP and no larger than 5 MB.',
    'Logo predeterminado': 'Default logo',
    'El logo predeterminado se ilustra automáticamente según la categoría de tu empresa.':
      'The default logo illustration is automatically selected for your company category.',
    'Logo predeterminado para la categoría:': 'Default logo for category:',
    'Usar logo de categoría': 'Use category logo', 'Guardando el logo de categoría…': 'Saving category logo…',
    'Logo de categoría guardado.': 'Category logo saved.',
    'Cambiar logo': 'Change logo', 'Empresa': 'Company', 'Usuario': 'User',
    'Guardando el diseño…': 'Saving design…', 'Logo predeterminado guardado.': 'Default logo saved.',
    'Subiendo y guardando el logo…': 'Uploading and saving logo…',
    'Logo actualizado y visible en el perfil público de la empresa.':
      'Logo updated and visible on the public company profile.',
    'Este navegador no admite notificaciones.': 'This browser does not support notifications.',
    'Opciones predeterminadas para': 'Default options for',
    'Notificaciones activas mientras la aplicación esté abierta.': 'Notifications are active while the app is open.',
    'Se solicitará permiso del navegador al activar esta opción.': 'Browser permission will be requested when enabled.',
    'Permiso concedido. Conectando avisos en tiempo real…': 'Permission granted. Connecting to live updates…',
    'No se pudo conectar a las actualizaciones. Revisa la publicación Realtime de Supabase.':
      'Could not connect to live updates. Check the Supabase Realtime publication.',
    'Nueva encuesta en StudioMCD': 'New survey on StudioMCD',
    'Hay una nueva encuesta disponible.': 'A new survey is available.',
    'Nueva opinión sobre tu empresa': 'A new review about your company',
    'Tu empresa recibió una nueva opinión.': 'Your company received a new review.'
  },
  'zh-CN': {
    'Configuración': '设置', 'PREFERENCIAS': '偏好设置', 'Cuenta': '账户',
    'Idioma': '语言', 'Notificaciones': '通知', 'Ajustes': '外观设置',
    'Cerrar sesión': '退出登录', 'Cerrar configuración': '关闭设置',
    'Selecciona el idioma de la interfaz.': '选择界面语言。',
    'Idioma de la aplicación': '应用语言', 'Español': '西班牙语',
    'Bienvenido': '欢迎',
    'Bienvenido a StudioMCD': '欢迎来到 StudioMCD',
    'Fecha y hora actual': '当前日期和时间',
    'Ir al inicio': '返回首页',
    'Qué es StudioMCD': 'StudioMCD 是什么',
    'Plataforma de análisis de mercado, pulso de marcas y diagnóstico estratégico.':
      '一个用于市场分析、品牌动态洞察和战略诊断的平台。',
    'Cómo funciona': '运作方式',
    'De dónde surgió': '起源',
    'Evalúa empresas y drivers, registra y analiza comentarios (voz del cliente), compara marcas, gestiona encuestas y estructura planes de acción.':
      '评估企业与驱动因素，记录并分析客户反馈，比较品牌、管理调查并制定行动计划。',
    'En qué puede ayudarte': '它能如何帮助你',
    'Detecta brechas y patrones críticos, identifica palancas de mejora, prioriza decisiones con base en datos y da seguimiento claro a cada marca.':
      '发现差距和关键模式，识别改进杠杆，基于数据确定决策优先级，并清晰跟踪每个品牌。',
    'Continuar': '继续',
    'Tu perfil, tu perspectiva': '你的账户，你的视角',
    'Crea un perfil para compartir opiniones o administrar la presencia de tu empresa.': '创建账户以分享评价或管理企业资料。',
    'Iniciar sesión': '登录', 'Crear perfil': '创建账户',
    'Correo electrónico': '电子邮件地址', 'Contraseña': '密码',
    'Confirmar contraseña': '确认密码', 'Tipo de perfil': '账户类型',
    'Nombre completo': '姓名', 'Usa al menos 8 caracteres.': '至少使用 8 个字符。',
    'Tipo de perfil:': '账户类型：', 'Teléfono (opcional)': '电话（可选）',
    'Ciudad (opcional)': '城市（可选）', 'Guardar perfil': '保存资料',
    'Nueva contraseña (opcional)': '新密码（可选）', 'Confirmar nueva contraseña': '确认新密码',
    'Deja la contraseña vacía si no deseas cambiarla.': '如不想更改密码，请留空。',
    'Actualizar acceso': '更新登录信息', 'Identificador (@usuario)': '用户名（@handle）',
    'Guardar @usuario': '保存用户名',
    'El @usuario solo se puede cambiar cada 30 días.': '用户名每 30 天只能更改一次。',
    'Puedes cambiarlo ahora.': '现在可以更改。',
    'Podrás cambiarlo de nuevo a partir del {date}.': '你可以从 {date} 起再次更改。',
    'El @usuario solo se puede cambiar cada 30 días. Podrás cambiarlo de nuevo a partir del {date}.':
      '用户名每 30 天只能更改一次。你可以从 {date} 起再次更改。',
    'El @usuario se actualizó correctamente. Podrás cambiarlo de nuevo a partir del {date}.':
      '用户名已更新。你可以从 {date} 起再次更改。',
    'La disponibilidad para cambiar el @usuario no está configurada. Ejecuta supabase/schema.sql.':
      '尚未配置用户名更改权限。请运行 supabase/schema.sql。',
    'El @usuario se actualizó correctamente.': '用户名已成功更新。',
    'El perfil se guardó correctamente.': '资料已成功保存。',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión.':
      '邮箱更新请求已提交。请先确认新邮箱，再使用它登录。',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión. La contraseña se actualizó correctamente.':
      '邮箱更新请求已提交。请先确认新邮箱，再使用它登录。密码已更新。',
    'La contraseña se actualizó correctamente.': '密码已成功更新。',
    'Confirma la nueva contraseña para cambiarla.': '请确认新密码以完成更改。',
    'Las contraseñas no coinciden.': '两次输入的密码不一致。',
    'La contraseña debe tener al menos 8 caracteres.': '密码至少需要 8 个字符。',
    'Brillo de la pantalla': '屏幕亮度', 'Más oscuro': '更暗', 'Más claro': '更亮',
    'No hay cambios de acceso para guardar.': '没有需要保存的登录信息更改。',
    'El nombre debe tener al menos 2 caracteres.': '姓名至少需要 2 个字符。',
    'Ese ya es tu @usuario actual.': '这已经是你当前的用户名。',
    'Comprobando disponibilidad…': '正在检查可用性…',
    'El @usuario ya está en uso. Elige otro.': '该用户名已被使用，请选择其他用户名。',
    'El @usuario debe tener entre 3 y 30 caracteres: letras a-z, números, punto, guion o guion bajo.':
      '用户名须为 3 至 30 个字符，可使用 a-z、数字、点、连字符或下划线。',
    'Usa tu correo y contraseña para iniciar sesión. La cuenta se activa sin confirmación por correo.':
      '使用电子邮件和密码登录。账户无需邮件确认即可激活。',
    'Perfil': '账户类型', 'Nombre': '姓名', 'Correo': '电子邮件', 'Identificador': '用户名',
    'Activar notificaciones': '开启通知', 'Desactivar notificaciones': '关闭通知',
    'Recibe avisos del navegador sobre encuestas y reseñas nuevas mientras StudioMCD esté abierto.':
      '在 StudioMCD 打开时接收新调查和评论的浏览器通知。',
    'Modo oscuro': '深色模式', 'Modo claro': '浅色模式',
    'StudioMCD - Análisis de Mercado': 'StudioMCD - 市场分析',
    'Inteligencia competitiva': '竞争情报',
    'El pulso de tus marcas, en un solo lugar': '一站了解品牌动态',
    'Consulta métricas, registra opiniones y explora lo que dicen tus clientes.':
      '查看指标、提交反馈并了解客户评价。',
    'Registrar opinión': '提交评价', 'Ver pulso': '查看品牌动态',
    'Pulso de marcas': '品牌动态',
    'Empresas': '企业', 'Encuestas': '调查', 'Mi empresa': '我的企业',
    'Comparador': '对比分析', 'MÓDULO 05 · BENCHMARKING': '模块 05 · 基准比较',
    'Compara el desempeño y los drivers de compra de dos empresas.': '比较两家企业的表现和购买驱动因素。',
    'Empresa A': '企业 A', 'Empresa B': '企业 B', 'Selecciona una empresa': '选择企业',
    'Puntuación general': '总体评分', 'Volumen de reseñas': '评价数量',
    'Ventaja de {company} · +{difference} {unit}': '{company}领先 · +{difference}{unit}',
    'Empate': '平局', 'punto': '分', 'puntos': '分', 'reseña': '条评价', 'reseñas': '条评价',
    'Ventaja competitiva principal': '主要竞争优势',
    '{company} destaca en {metric}, con {difference} puntos más que {opponent}.':
      '{company}在{metric}方面领先{opponent}{difference}分。',
    'No hay una ventaja clara en puntuación o drivers.': '评分或购买驱动因素方面没有明显优势。',
    'No hay empresas suficientes para compararlas.': '可供比较的企业数量不足。',
    'Empresas para comparar': '待比较企业',
    'SIMULADOR DE CAMPAÑA': '营销活动模拟器',
    'Simulador de Campaña / Diagnóstico Rápido': '营销活动模拟器 / 快速诊断',
    'Elige un objetivo para generar un diagnóstico y un plan de acción para esta marca.': '选择目标，为此品牌生成诊断和行动计划。',
    'Objetivo de campaña': '营销活动目标', 'Captación': '获客',
    'Conversión': '转化', 'Fidelización': '客户留存', 'Lanzamiento': '新品发布',
    'Diagnóstico estratégico': '策略诊断',
    'Cuello de botella principal': '主要瓶颈', 'Mayor fortaleza': '最大优势',
    'Plan de acción · 3 recomendaciones': '行动计划 · 3 条建议',
    'Prioridad para {objective}': '{objective}优先事项',
    'Aprovecha la fortaleza': '发挥优势', 'Activa el objetivo': '启动目标',
    'Valida una hipótesis': '验证一个假设', 'Sin datos': '暂无数据',
    'El principal cuello de botella de {company} es {bottleneck} ({bottleneckScore}/100); su mayor fortaleza es {strength} ({strengthScore}/100). Prioriza {objective} resolviendo ese freno y escalando lo que ya funciona.':
      '{company}的主要瓶颈是{bottleneck}（{bottleneckScore}/100），最大优势是{strength}（{strengthScore}/100）。优先解决障碍并扩大有效策略，以实现{objective}。',
    'Sin reseñas o drivers registrados, todavía no hay base suficiente para detectar una fortaleza o un cuello de botella de {company}. Usa el plan como una prueba inicial y actualiza el diagnóstico con nuevas opiniones.':
      '{company}尚无足够评价或购买驱动因素数据来识别优势或瓶颈。请将此计划作为初步测试，并根据新反馈更新诊断。',
    'La puntuación general no está disponible sin reseñas; los drivers registrados muestran como prioridad {bottleneck} ({bottleneckScore}/100) y como fortaleza {strength} ({strengthScore}/100).':
      '暂无评价，因此无法计算总体评分；已记录的购买驱动因素显示，优先事项是{bottleneck}（{bottleneckScore}/100），优势是{strength}（{strengthScore}/100）。',
    'Antes de escalar, recopila reseñas verificadas de {company} y confirma qué atributo de {category} valoran más sus clientes.':
      '扩大投放前，收集{company}的已验证评价，并确认客户最看重{category}的哪些特性。',
    'Valida las necesidades de clientes potenciales de {category} con una prueba piloto de {company} antes de ampliar la inversión.':
      '扩大投入前，通过{company}的小规模试点验证潜在{category}客户的需求。',
    'Revisa las reseñas recientes de {company}, corrige el problema más repetido y comunica el cambio en el canal de compra de {category}.':
      '查看{company}近期评价，解决最常见的问题，并在{category}购买渠道中说明改进。',
    'Publica tres testimonios verificables de {company} junto a una garantía y condiciones de compra visibles para {category}.':
      '展示三条可验证的{company}客户评价，并清楚列出{category}的保障和购买条件。',
    'Solicita una reseña honesta después de cada compra o servicio de {company} y reutiliza solo testimonios autorizados.':
      '在每次购买或服务后邀请客户诚实评价{company}，并仅使用获得授权的评价内容。',
    'Añade a la ficha de {company} una comparativa de precio y beneficios, más una FAQ con las dudas de {category}.':
      '在{company}资料页添加价格与优势对比，并加入解答{category}常见疑问的 FAQ。',
    'Segmenta clientes actuales de {company} y prueba un beneficio de recompra con invitación personal a su programa de referidos.':
      '细分{company}现有客户，测试复购优惠，并个性化邀请他们参与推荐计划。',
    'Crea dos anuncios para {category} que comuniquen la señal más fuerte de {company} ({strength}); compara clics y costo por lead tras siete días.':
      '制作两则面向{category}的广告，突出{company}的优势信号（{strength}）；七天后比较点击和潜在客户成本。',
    'Muestra la señal más fuerte de {company} ({strength}) junto al botón de compra en una página de {category} y mide la conversión semanal.':
      '在{category}落地页购买按钮旁展示{company}的优势信号（{strength}），并每周衡量转化率。',
    'Usa la señal más fuerte de {company} ({strength}) para diseñar un beneficio recurrente para clientes actuales y mide la recompra a 30 días.':
      '以{company}的优势信号（{strength}）设计现有客户的持续权益，并衡量 30 天复购。',
    'Construye el mensaje de lanzamiento de {company} alrededor de su señal más fuerte ({strength}) y valida la promesa con una lista de espera.':
      '围绕{company}的优势信号（{strength}）构建发布信息，并通过候补名单验证承诺。',
    'Lanza una campaña de captación para dos audiencias de {category} con una oferta inicial y formulario breve; mide el costo por lead.':
      '针对两个{category}受众投放获客活动，提供首购优惠并使用简短表单；衡量潜在客户成本。',
    'Configura retargeting para visitantes de {company} con una oferta y CTA específicos de {category}; mide compras completadas.':
      '向访问过{company}的用户投放再营销，提供{category}专属优惠和 CTA；衡量完成购买。',
    'Programa un contacto poscompra a los siete días y un código de referido para {company}; mide recompra y recomendaciones.':
      '安排购买后第七天的跟进，并为{company}提供推荐码；衡量复购和推荐。',
    'Abre una lista de espera para {company} con acceso anticipado y publica demostraciones con creadores de {category}; mide registros.':
      '为{company}开放提前体验候补名单，并与{category}创作者发布演示；衡量注册数。',
    'Métricas generales y desempeño de cada empresa.': '查看总体指标和企业表现。',
    'TERMÓMETRO DE COMPRA': '购买驱动因素',
    'Termómetro de Psicología del Consumidor': '消费者心理温度计',
    'Valores registrados o estimados a partir de reseñas y calificaciones.': '根据评价和评分记录或估算的数值。',
    'Confianza Percibida': '感知信任', 'Prueba Social': '社会认同',
    'Decisión Racional vs. Impulsiva': '理性与冲动决策',
    'Lealtad Emocional': '情感忠诚', 'Confianza': '信任',
    'Prueba social': '社会认同', 'Decisión racional': '理性决策',
    'Lealtad': '忠诚', 'Driver más fuerte': '最强驱动因素',
    'Principal freno de compra': '主要购买阻力',
    'Sin reseñas para detectar drivers': '暂无评价可用于识别购买驱动因素',
    'Gráfico de radar de los cuatro drivers de compra': '四项购买驱动因素雷达图',
    'El puntaje se actualiza con las reseñas y calificaciones disponibles.': '分数会根据现有评价和评分更新。',
    'Desempeño por empresa': '企业表现',
    'Explora el sentimiento de cada marca y abre su ficha.': '查看品牌评价并打开详情。',
    'Registro y comentarios': '记录与评论',
    'Comentarios': '评论', 'Reseñas registradas': '已提交评价',
    'Sentimiento promedio': '平均情绪', 'Promedio general': '总体平均',
    'Opiniones positivas': '正面评价', 'Del total de reseñas': '占全部评价',
    'Marca líder': '领先品牌', 'Reseñas': '评价',
    'Puntuación promedio': '平均评分', 'De 5 estrellas': '满分 5 星',
    'Respuestas': '回复', 'Encuestas activas': '进行中的调查',
    'Opiniones recibidas': '收到的评价', 'Publicadas por tu empresa': '由企业发布',
    'En tus encuestas': '你的调查回复', 'Opiniones sobre tu empresa': '关于企业的评价',
    'Encuestas de tu empresa': '企业调查', 'MÓDULO 04': '模块 04',
    'Escucha a tus clientes y descubre qué necesita mejorar cada empresa.':
      '倾听客户意见，了解企业需要改进之处。',
    'NUEVA ENCUESTA': '新建调查', '¿Qué podemos mejorar?': '我们可以改进什么？',
    'Crea una pregunta y agrega opciones separadas por comas.':
      '创建问题，并用逗号分隔选项。',
    'Publicar encuesta para': '调查发布对象',
    'La comunidad': '社区', 'Categoría': '类别', 'Pregunta': '问题',
    'Opciones de respuesta': '回答选项', 'Publicar encuesta': '发布调查',
    'PANORAMA DE PARTICIPACIÓN': '参与概览',
    'Las ideas que impulsan mejoras': '推动改进的想法',
    'Actividad de las encuestas y respuestas por categoría.': '调查活动与类别回复。',
    'PARTICIPA': '参与', 'Todas las categorías': '所有类别',
    'Encuestas de la comunidad': '社区调查',     'Opiniones abiertas para todos.': '面向所有人的开放反馈。',
    'Encuestas de empresas': '企业调查', 'Preguntas publicadas por una empresa.': '企业发布的问题。',
    'Tecnología': '科技', 'Belleza': '美容', 'Moda': '时尚',
    'Alimentos y bebidas': '食品与饮料', 'Deportes': '运动',
    'Retail': '零售', 'Logística': '物流', 'Otra': '其他',
    'MÓDULO 06 · PANEL PRIVADO': '模块 06 · 企业专属面板',
    'Consulta el pulso, las opiniones y la participación en tus encuestas.': '查看企业动态、客户评价和调查参与情况。',
    'COMENTARIOS DE CLIENTES': '客户评论', 'OPINIONES DE CLIENTES': '客户评价',
    'MÓDULO 01': '模块 01', 'MÓDULO 02': '模块 02', 'MÓDULO 03': '模块 03',
    'Consulta reseñas y comparte tus opiniones sobre las empresas.': '查看评价并分享你对企业的看法。',
    'Comparte tu opinión': '分享你的评价',
    'Una reseña breve y una puntuación ayudan a otras personas.': '简短评价和评分可以帮助其他人。',
    'Nombre de la empresa': '企业名称', 'Selecciona una categoría': '选择类别',
    'Opinión corta': '简短评价', 'Puntuación por estrellas': '星级评分',
    'Publicar opinión': '发布评价', 'RESUMEN DE RESEÑAS': '评价概览',
    'La voz de la comunidad': '社区声音', 'COMENTARIOS': '评论',
    'Todas las empresas': '所有企业',
    'Busca una experiencia o filtra por empresa y puntuación.': '搜索体验，或按企业和评分筛选。',
    'Buscar comentario...': '搜索评论...', 'Todas': '全部',
    'Positivo': '正面', 'Neutral': '中性', 'Negativo': '负面',
    '4–5 estrellas': '4–5 星', '3 estrellas': '3 星', '1–2 estrellas': '1–2 星',
    'De empresas': '来自企业', 'Respuestas por categoría': '按类别查看回复',
    'Comunidad': '社区', 'Eliminar': '删除',
    'ANÁLISIS DE MERCADO': '市场分析',
    'STUDIOMCD · ANÁLISIS DE MERCADO': 'STUDIOMCD · 市场分析',
    'Positivas': '正面', 'Neutrales': '中性', 'Negativas': '负面',
    '0/100 promedio': '平均 0/100',
    'Consulta el desempeño, la reputación y las opiniones de cada empresa.': '查看企业表现、声誉和客户评价。',
    'Reseñas de la empresa': '企业评价', 'Buscar en esta empresa...': '搜索此企业...',
    '¿Cómo fue tu experiencia? (máximo 500 caracteres)': '体验如何？（最多 500 个字符）',
    'Máximo 500 caracteres.': '最多 500 个字符。',
    'Las encuestas de usuarios normales se publican para la comunidad.': '个人账户发布的调查将面向社区。',
    'Escribe entre 2 y 5 opciones, separadas por comas.': '输入 2 至 5 个选项，并用逗号分隔。',
    '¿Qué te gustaría que mejoráramos?': '你希望我们改进什么？',
    'Más variedad, Mejor atención, Precios': '更多选择，更好服务，价格',
    'Filtrar encuestas por categoría': '按类别筛选调查',
    'Resumen visual de encuestas y respuestas': '调查和回复概览',
    'Aún no hay encuestas de la comunidad en esta categoría.': '此类别暂无社区调查。',
    'Aún no hay encuestas de empresas en esta categoría.': '此类别暂无企业调查。',
    'Tu empresa aún no ha publicado encuestas.': '你的企业尚未发布调查。',
    'Información de la empresa': '企业信息', '¿A qué se dedica la empresa?': '企业经营什么业务？',
    'Sitio web (opcional)': '网站（可选）', 'Teléfono de la empresa (opcional)': '企业电话（可选）',
    'Ciudad de la empresa (opcional)': '企业城市（可选）',
    'Correo de contacto (opcional)': '联系邮箱（可选）',
    '© 2026 StudioMCD. Inteligencia de mercado accesible.': '© 2026 StudioMCD。让市场分析触手可及。',
    'PERSONALIZA TU EMPRESA': '自定义企业资料',
    '¿Permites elegir una foto para el logo?': '是否允许为徽标选择照片？',
    'StudioMCD solo accederá a la imagen que selecciones. El logo elegido será público en el perfil de tu empresa.':
      'StudioMCD 仅访问你选择的图片。所选徽标将公开显示在企业资料中。',
    'Ahora no': '暂不', 'Sí, abrir galería': '是，打开图库',
    'Elige tu logo': '选择徽标', 'O usa una foto de tu dispositivo': '或使用设备中的照片',
    'Elegir otra foto': '选择其他照片', 'Cerrar': '关闭',
    'La foto debe ser JPG, PNG o WebP y no superar 5 MB.': '照片必须为 JPG、PNG 或 WebP，且不超过 5 MB。',
    'Logo predeterminado': '默认徽标',
    'El logo predeterminado se ilustra automáticamente según la categoría de tu empresa.':
      '默认徽标会根据企业类别自动选择对应插图。',
    'Logo predeterminado para la categoría:': '类别默认徽标：',
    'Usar logo de categoría': '使用类别徽标', 'Guardando el logo de categoría…': '正在保存类别徽标…',
    'Logo de categoría guardado.': '类别徽标已保存。',
    'Cambiar logo': '更换徽标', 'Empresa': '企业', 'Usuario': '用户',
    'Guardando el diseño…': '正在保存设计…', 'Logo predeterminado guardado.': '默认徽标已保存。',
    'Subiendo y guardando el logo…': '正在上传并保存徽标…',
    'Logo actualizado y visible en el perfil público de la empresa.': '徽标已更新并显示在企业公开资料中。',
    'Este navegador no admite notificaciones.': '此浏览器不支持通知。',
    'Opciones predeterminadas para': '默认选项',
    'Notificaciones activas mientras la aplicación esté abierta.': '应用打开时通知已启用。',
    'Se solicitará permiso del navegador al activar esta opción.': '开启此选项时将请求浏览器权限。',
    'Permiso concedido. Conectando avisos en tiempo real…': '已获授权，正在连接实时更新…',
    'No se pudo conectar a las actualizaciones. Revisa la publicación Realtime de Supabase.': '无法连接实时更新，请检查 Supabase Realtime 发布设置。',
    'Nueva encuesta en StudioMCD': 'StudioMCD 有新调查',
    'Hay una nueva encuesta disponible.': '有新的调查可参与。',
    'Nueva opinión sobre tu empresa': '企业收到新评价',
    'Tu empresa recibió una nueva opinión.': '你的企业收到了一条新评价。',
    'Análisis de mercado': '市场分析',
    'Perspectiva clara para marcas que quieren crecer': '助力品牌成长的清晰洞察',
    '¿Cómo funciona?': '如何运作？',
    '¿De dónde surgió?': '它从何而来？',
    'Consulta métricas clave, registra opiniones reales, compara el desempeño entre marcas y explora lo que dicen tus clientes para tomar mejores decisiones.':
      '查看关键指标、记录真实评价、比较品牌表现并了解客户反馈，助你做出更明智的决策。',
    'Metricas generales y desempeño de cada empresa': '企业总体指标与表现',
    'Consulta el desempeño, la reputacion y las opiniones de cada empresa':
      '查看各企业的表现、声誉和评价',
    'Escucha a tus clientes y descubre que necesita mejorar cada empresa':
      '倾听客户意见，了解各企业需要改进之处',
    'Consulta reseñas y comparte tus opiniones sobre las empresas':
      '查看评价并分享你对企业的看法',
    'Compara el desempeño y los drivers de compra de dos empresas':
      '比较两家企业的表现和购买驱动因素',
    '¿Cómo funciona StudioMCD?': 'StudioMCD 如何运作？',
    'Propósito y visión': '宗旨与愿景',
    'StudioMCD es una plataforma web enfocada en el análisis de mercado, la medición del pulso de marca y la gestión de la percepción de los clientes en un solo lugar. Su objetivo principal es ayudar a emprendedores, empresas y analistas a consultar métricas clave, registrar opiniones reales y entender qué dicen los consumidores sobre distintas marcas para tomar decisiones basadas en datos claros, ágiles y respaldados por evidencia real.':
      'StudioMCD 是一个集市场分析、品牌动态衡量和客户认知管理于一体的网络平台。平台旨在帮助创业者、企业和分析师查看关键指标、记录真实评价并了解消费者对不同品牌的看法，以清晰、敏捷且有真实证据支持的数据辅助决策。',
    'Exploración, métricas y lectura de marcas': '品牌探索、指标与洞察',
    'Al ingresar, el usuario cuenta con un acceso rápido mediante el buscador superior para localizar marcas o comentarios específicos de forma inmediata, así como una navegación centralizada desde la tarjeta interactiva principal que despliega los distintos módulos de trabajo. A través de sus secciones, cualquier usuario puede explorar el desempeño general de cada empresa, visualizar el total de reseñas registradas, revisar el promedio de calificación y analizar la distribución entre opiniones positivas, neutrales y negativas para entender qué mueve realmente la percepción del público.':
      '进入平台后，用户可通过顶部搜索快速查找品牌或评论，也可从主交互卡片集中访问各个工作模块。用户可以查看企业整体表现、评价总数和平均评分，并分析正面、中立和负面评价的分布，从而了解影响公众认知的因素。',
    'Participación, comparación y gestión estratégica': '参与、比较与战略管理',
    'Además, la plataforma permite registrar nuevos comentarios y valoraciones, participar o crear encuestas para recopilar información directa del público, comparar el rendimiento entre varias marcas lado a lado, gestionar la información propia desde el apartado de Mi empresa y ajustar las preferencias de uso en Configuración. De esta manera, el usuario puede sacarle provecho tanto para evaluar la reputación de su propio negocio como para estudiar a la competencia, detectar oportunidades de mejora y monitorear la evolución del mercado de forma organizada y sencilla.':
      '平台还支持提交评价、参与或创建调查以直接收集公众意见、并排比较多个品牌的表现、在“我的企业”中管理企业信息，以及在“设置”中调整使用偏好。用户可借此评估自身业务声誉、研究竞争对手、发现改进机会，并有条理地跟踪市场变化。',
    'Esta plataforma nació con el propósito de modernizar y facilitar el estudio de mercado, dejando atrás los análisis lentos y manuales de la forma tradicional. StudioMCD centraliza los datos clave, interpreta el pulso de las marcas y recomienda estrategias accionables para hacer el trabajo más ágil, claro y fundamentado.':
      '该平台旨在推动市场研究现代化，让研究更简单，摆脱传统缓慢且依赖手工的分析方式。StudioMCD 集中关键数据、解读品牌动态，并提供可执行的策略建议，让工作更敏捷、清晰且有据可依。',
    'El significado detrás de su diseño:': '设计背后的含义：',
    'Cada elemento visual de la interfaz tiene una razón estratégica dentro del mercadeo:':
      '界面中的每个视觉元素都体现了营销策略的考量：',
    'Las etiquetas (Tags):': '标签（Tags）：',
    'En el mercadeo estratégico, la etiqueta funciona como un ancla de posicionamiento y una palanca de diferenciación. Es el punto de contacto que identifica, describe y materializa la promesa de una marca frente a la competencia. En la web, las etiquetas organizan la identidad y el estado de cada análisis de forma inmediata.':
      '在战略营销中，标签是定位的锚点，也是差异化的杠杆。它能够识别和描述品牌，并将品牌承诺呈现给竞争者。在平台中，标签可即时整理品牌身份和分析状态。',
    'Las burbujas:': '气泡：',
    'Representan el concepto de las burbujas de mercado —esos fenómenos donde el interés, la euforia o la especulación inflan el valor o la atención sobre un producto por encima de lo habitual. Visualmente, las burbujas en la plataforma encapsulan cada módulo y métrica para ayudarte a detectar rápidamente dónde se concentra el movimiento y evitar que las decisiones se basen en ruido pasajero.':
      '气泡象征市场泡沫现象：兴趣、狂热或投机会使产品价值或关注度异常膨胀。平台以气泡呈现模块和指标，帮助你快速发现关注焦点，避免根据短暂噪声做决定。',
    '1. Objetivo de campaña': '1. 营销目标',
    '2. Canal / enfoque': '2. 渠道 / 方向',
    'Construye una estrategia guiada a partir del objetivo, los drivers y las reseñas de esta marca.':
      '根据该品牌的目标、驱动因素和评价制定引导式策略。',
    'Anuncios y captación': '广告与获客',
    'Atención y experiencia': '服务与体验',
    'Email, fidelización y referidos': '电子邮件、客户留存与推荐',
    'Página de venta y educación': '销售页面与产品介绍',
    'Recomendación automática': '自动推荐',
    'Redes sociales y testimonios': '社交媒体与客户评价',
    'Resumen Ejecutivo': '执行摘要',
    'Indicadores clave y diagnóstico listo para compartir con tu equipo.':
      '关键指标和诊断结果，可与团队分享。',
    'Copiar diagnóstico': '复制诊断',
    'Color de fondo del logo': '徽标背景颜色',
    'Guardar logo y color': '保存徽标和颜色',
    'Eliminar cuenta': '删除账户',
    'Esta acción es permanente. Se eliminarán tu perfil, tus reseñas y tus encuestas.':
      '此操作无法撤销。你的资料、评价和调查都将被删除。',
    'Escribe ELIMINAR para confirmar': '输入 ELIMINAR 以确认',
    'Motivo de abandono': '离开原因',
    'Selecciona un motivo': '选择原因',
    'Ya no necesito la plataforma': '我不再需要此平台',
    'Problemas técnicos': '技术问题',
    'No encuentro lo que necesito': '我找不到所需内容',
    'Preocupaciones de privacidad': '隐私顾虑',
    'Cierre o cambio de negocio': '业务关闭或变更',
    'Otro motivo': '其他原因',
    '¿Qué podríamos mejorar?': '你认为我们可以改进什么？',
    'Eliminar mi cuenta permanentemente': '永久删除我的账户',
    'Historial de alertas': '通知历史',
    'Limpiar historial': '清除历史记录',
    'Las alertas se conservan aquí aunque el navegador no tenga permiso.':
      '即使浏览器未授予通知权限，提醒仍会保存在此处。',
    'Personaliza la apariencia de la aplicación.': '自定义应用外观。',
    'Guardar pregunta de desafío': '保存安全问题',
    'Pregunta de desafío': '安全问题',
    'Configura tu pregunta de desafío': '设置安全问题',
    'Necesitarás la respuesta para cambiar o recuperar tu contraseña, y para confirmar la eliminación de la cuenta.':
      '更改或找回密码以及确认删除账户时，都需要回答此问题。',
    'Elige una pregunta': '选择一个问题',
    '¿Cuál fue el nombre de tu primera mascota?': '你的第一只宠物叫什么名字？',
    '¿En qué ciudad naciste?': '你出生在哪个城市？',
    '¿Cuál era tu apodo de infancia?': '你童年时的昵称是什么？',
    '¿Cómo se llamaba tu primera escuela?': '你的第一所学校叫什么名字？',
    'Respuesta de desafío': '安全问题答案',
    'Respuesta': '答案',
    'Olvidé mi contraseña': '忘记密码',
    'Nombre comercial': '企业名称',
    'Usuario (@usuario)': '用户名（@用户名）',
    'Debe ser único. Se guarda en minúsculas y sin espacios; puedes escribirlo con o sin @.':
      '用户名必须唯一。保存时会转换为小写且不含空格；输入时可以带或不带 @。',
    'Café': '咖啡',
    'Joyería': '珠宝',
    'Gráfica y diseño': '平面设计',
    'Alimentos': '食品',
    'English': '英语',
    'Italiano': '意大利语',
    'Français': '法语',
    'Buscar marcas o comentarios': '搜索品牌或评论',
    'Buscar comentarios': '搜索评论',
    'Buscar en las reseñas de esta empresa': '搜索该企业的评价',
    'Cerrar panel informativo': '关闭信息面板',
    'Colores de fondo predefinidos': '预设背景颜色',
    'Filtrar por empresa': '按企业筛选',
    'Filtrar por puntuación': '按评分筛选',
    'Información sobre StudioMCD': '关于 StudioMCD',
    'Lista de comentarios': '评论列表',
    'Módulos principales': '主要模块',
    'Navegación del espacio de trabajo': '工作区导航',
    'Opciones de configuración': '设置选项',
    'Panel de configuración': '设置面板',
    'Puntuación del 1 al 5': '1 至 5 分评分',
    '1 estrella': '1 星',
    '2 estrellas': '2 星',
    '4 estrellas': '4 星',
    '5 estrellas': '5 星',
    'Positive': '正面',
    'Neutral': '中性',
    'Negative': '负面',
    'Escribe ELIMINAR para confirmar': '输入“删除”以确认',
    'Escribe ELIMINAR exactamente para continuar.': '请准确输入“删除”以继续。',
    'https://ejemplo.com': 'https://example.com',
    'Consulta alertas dentro de StudioMCD y recibe avisos del navegador si autorizas las notificaciones.':
      '在 StudioMCD 中查看提醒；授权后也可接收浏览器通知。',
    'Elige una ilustración individual por categoría o personaliza su color de fondo.':
      '按类别选择单独插图，或自定义背景颜色。',
    'Color de fondo del logo': '徽标背景颜色',
    'Guardando el logo y su color…': '正在保存徽标和颜色…',
    'Logo y color guardados.': '徽标和颜色已保存。',
    'ENCUESTAS': '调查',
    'Acceso a la cuenta': '账户访问',
    'Accesos principales': '主要入口',
    '@usuario': '@用户名',
    '{answers} respuestas en {surveys} encuestas': '{surveys} 项调查中共有 {answers} 条回复',
    '{driver}: {score}/100': '{driver}：{score}/100',
    '{rating} de 5 estrellas': '满分 5 星中的 {rating} 星',
    '{sentiment}: {count}': '{sentiment}：{count}',
    'Abrir empresa {brand}, calificación {score} de 100': '打开企业 {brand}，评分 {score}/100',
    'Acceso correcto. Cargando tu perfil…': '登录成功。正在加载你的资料…',
    'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.':
      '请添加 2 至 5 个不重复选项，并以逗号分隔；选项不能为空。',
    'Completa el motivo y la sugerencia de mejora para continuar.': '请填写原因和改进建议后继续。',
    'Comprobando @{username}…': '正在检查 @{username}…',
    'Configura primero una pregunta de desafío en la sección Cuenta.': '请先在“账户”部分设置安全问题。',
    'Cuenta creada. Iniciando sesión…': '账户已创建。正在登录…',
    'Diagnóstico copiado al portapapeles.': '诊断已复制到剪贴板。',
    'El @{username} ya está en uso. Elige otro.': '@{username} 已被使用，请选择其他用户名。',
    'Elige y responde una pregunta de desafío.': '请选择并回答一个安全问题。',
    'Eliminar encuesta: {question}': '删除调查：{question}',
    'Eliminar tu opinión de {brand}': '删除你对 {brand} 的评价',
    'Escribe ELIMINAR exactamente para continuar.': '请准确输入 ELIMINAR 以继续。',
    'Escribe una pregunta de hasta 160 caracteres.': '请输入不超过 160 个字符的问题。',
    'Este correo ya está registrado. Inicia sesión o usa otro correo.':
      '此邮箱已注册。请登录或使用其他邮箱。',
    'Gráfico radar comparativo de {companyA} y {companyB}': '{companyA} 与 {companyB} 的对比雷达图',
    'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.':
      '账户已创建，但 Supabase 未能登录。请在 Auth 中关闭邮箱确认，以启用即时访问。',
    'La pregunta de desafío se guardó correctamente.': '安全问题已成功保存。',
    'Logo de {company}': '{company} 的徽标',
    'Logo de la empresa': '企业徽标',
    'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.':
      '未找到你的企业资料。请重新登录或联系支持团队。',
    'No se pudo conectar a las actualizaciones en tiempo real. Revisa la publicación Realtime de Supabase.':
      '无法连接实时更新。请检查 Supabase 的 Realtime 发布设置。',
    'No se pudo guardar el historial de alertas en este navegador.':
      '无法在此浏览器中保存通知历史记录。',
    'Para restablecer la contraseña, ingresa una nueva y responde la pregunta de desafío.':
      '要重置密码，请输入新密码并回答安全问题。',
    'Preparando pregunta de desafío…': '正在准备安全问题…',
    'Responde la pregunta de desafío para cambiar tu contraseña.': '请回答安全问题以更改密码。',
    'Selecciona una categoría para publicar la encuesta.': '请选择调查类别后再发布。',
    'Si el correo está asociado a una cuenta, recibirás un enlace para restablecer la contraseña.':
      '如果该邮箱关联了账户，你将收到密码重置链接。',
    'Solo las cuentas con perfil de Usuario, Comunidad o Empresa pueden crear encuestas.':
      '只有用户、社区或企业账户可以创建调查。'
  },
  fr: {
    'Configuración': 'Paramètres', 'PREFERENCIAS': 'PRÉFÉRENCES', 'Cuenta': 'Compte',
    'Idioma': 'Langue', 'Notificaciones': 'Notifications', 'Ajustes': 'Apparence',
    'Cerrar sesión': 'Se déconnecter', 'Cerrar configuración': 'Fermer les paramètres',
    'Selecciona el idioma de la interfaz.': 'Choisissez la langue de l’interface.',
    'Idioma de la aplicación': 'Langue de l’application', 'Español': 'Espagnol',
    'Bienvenido': 'Bienvenue',
    'Bienvenido a StudioMCD': 'Bienvenue sur StudioMCD',
    'Fecha y hora actual': 'Date et heure actuelles',
    'Ir al inicio': 'Retour à l’accueil',
    'Qué es StudioMCD': 'Qu’est-ce que StudioMCD ?',
    'Plataforma de análisis de mercado, pulso de marcas y diagnóstico estratégico.':
      'Une plateforme d’analyse de marché, de suivi des marques et de diagnostic stratégique.',
    'Cómo funciona': 'Comment ça fonctionne',
    'De dónde surgió': 'D’où ça vient',
    'Evalúa empresas y drivers, registra y analiza comentarios (voz del cliente), compara marcas, gestiona encuestas y estructura planes de acción.':
      'Évaluez les entreprises et leurs leviers, recueillez et analysez les avis clients, comparez les marques, gérez les sondages et structurez des plans d’action.',
    'En qué puede ayudarte': 'Comment la plateforme peut vous aider',
    'Detecta brechas y patrones críticos, identifica palancas de mejora, prioriza decisiones con base en datos y da seguimiento claro a cada marca.':
      'Repérez les écarts et les tendances critiques, identifiez les leviers d’amélioration, priorisez les décisions à partir des données et suivez chaque marque clairement.',
    'Continuar': 'Continuer',
    'Tu perfil, tu perspectiva': 'Votre profil, votre point de vue',
    'Crea un perfil para compartir opiniones o administrar la presencia de tu empresa.':
      'Créez un profil pour partager des avis ou gérer la présence de votre entreprise.',
    'Iniciar sesión': 'Se connecter', 'Crear perfil': 'Créer un profil',
    'Correo electrónico': 'Adresse e-mail', 'Contraseña': 'Mot de passe',
    'Confirmar contraseña': 'Confirmer le mot de passe', 'Tipo de perfil': 'Type de profil',
    'Nombre completo': 'Nom complet', 'Usa al menos 8 caracteres.': 'Utilisez au moins 8 caractères.',
    'Tipo de perfil:': 'Type de profil :', 'Teléfono (opcional)': 'Téléphone (facultatif)',
    'Ciudad (opcional)': 'Ville (facultatif)', 'Guardar perfil': 'Enregistrer le profil',
    'Nueva contraseña (opcional)': 'Nouveau mot de passe (facultatif)',
    'Confirmar nueva contraseña': 'Confirmer le nouveau mot de passe',
    'Deja la contraseña vacía si no deseas cambiarla.': 'Laissez le mot de passe vide pour le conserver.',
    'Actualizar acceso': 'Mettre à jour les identifiants', 'Identificador (@usuario)': 'Nom d’utilisateur (@pseudo)',
    'Guardar @usuario': 'Enregistrer le pseudo',
    'El @usuario solo se puede cambiar cada 30 días.': 'Le nom d’utilisateur ne peut être modifié que tous les 30 jours.',
    'Puedes cambiarlo ahora.': 'Vous pouvez le modifier maintenant.',
    'Podrás cambiarlo de nuevo a partir del {date}.': 'Vous pourrez le modifier à nouveau à partir du {date}.',
    'El @usuario solo se puede cambiar cada 30 días. Podrás cambiarlo de nuevo a partir del {date}.':
      'Le nom d’utilisateur ne peut être modifié que tous les 30 jours. Vous pourrez le modifier à nouveau à partir du {date}.',
    'El @usuario se actualizó correctamente. Podrás cambiarlo de nuevo a partir del {date}.':
      'Nom d’utilisateur mis à jour. Vous pourrez le modifier à nouveau à partir du {date}.',
    'La disponibilidad para cambiar el @usuario no está configurada. Ejecuta supabase/schema.sql.':
      'La modification du nom d’utilisateur n’est pas configurée. Exécutez supabase/schema.sql.',
    'El @usuario se actualizó correctamente.': 'Nom d’utilisateur mis à jour.',
    'El perfil se guardó correctamente.': 'Profil enregistré.',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión.':
      'La demande de changement d’e-mail est envoyée. Confirmez la nouvelle adresse avant de vous connecter.',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión. La contraseña se actualizó correctamente.':
      'La demande de changement d’e-mail est envoyée. Confirmez la nouvelle adresse avant de vous connecter. Le mot de passe a été mis à jour.',
    'La contraseña se actualizó correctamente.': 'Mot de passe mis à jour.',
    'Confirma la nueva contraseña para cambiarla.': 'Confirmez le nouveau mot de passe pour le modifier.',
    'Las contraseñas no coinciden.': 'Les mots de passe ne correspondent pas.',
    'La contraseña debe tener al menos 8 caracteres.': 'Le mot de passe doit comporter au moins 8 caractères.',
    'Brillo de la pantalla': 'Luminosité de l’écran', 'Más oscuro': 'Plus sombre', 'Más claro': 'Plus clair',
    'No hay cambios de acceso para guardar.': 'Aucune modification des identifiants à enregistrer.',
    'El nombre debe tener al menos 2 caracteres.': 'Le nom doit comporter au moins 2 caractères.',
    'Ese ya es tu @usuario actual.': 'C’est déjà votre nom d’utilisateur.',
    'Comprobando disponibilidad…': 'Vérification de la disponibilité…',
    'El @usuario ya está en uso. Elige otro.': 'Ce nom d’utilisateur est déjà pris. Choisissez-en un autre.',
    'El @usuario debe tener entre 3 y 30 caracteres: letras a-z, números, punto, guion o guion bajo.':
      'Le nom doit comporter 3 à 30 caractères : a-z, chiffres, points, tirets ou soulignements.',
    'Usa tu correo y contraseña para iniciar sesión. La cuenta se activa sin confirmación por correo.':
      'Connectez-vous avec votre e-mail et votre mot de passe. Le compte est activé sans confirmation par e-mail.',
    'Perfil': 'Profil', 'Nombre': 'Nom', 'Correo': 'E-mail', 'Identificador': 'Nom d’utilisateur',
    'Activar notificaciones': 'Activer les notifications',
    'Desactivar notificaciones': 'Désactiver les notifications',
    'Recibe avisos del navegador sobre encuestas y reseñas nuevas mientras StudioMCD esté abierto.':
      'Recevez des alertes du navigateur sur les nouveaux sondages et avis lorsque StudioMCD est ouvert.',
    'Modo oscuro': 'Mode sombre', 'Modo claro': 'Mode clair',
    'StudioMCD - Análisis de Mercado': 'StudioMCD - Analyse de marché',
    'Inteligencia competitiva': 'Veille concurrentielle',
    'El pulso de tus marcas, en un solo lugar': 'Le pouls de vos marques, au même endroit',
    'Consulta métricas, registra opiniones y explora lo que dicen tus clientes.':
      'Consultez les indicateurs, partagez des avis et découvrez ce que disent vos clients.',
    'Registrar opinión': 'Donner un avis', 'Ver pulso': 'Voir le pouls',
    'Pulso de marcas': 'Pouls des marques',
    'Empresas': 'Entreprises', 'Encuestas': 'Sondages', 'Mi empresa': 'Mon entreprise',
    'Comparador': 'Comparateur', 'MÓDULO 05 · BENCHMARKING': 'MODULE 05 · COMPARAISON',
    'Compara el desempeño y los drivers de compra de dos empresas.':
      'Comparez les performances et les facteurs d’achat de deux entreprises.',
    'Empresa A': 'Entreprise A', 'Empresa B': 'Entreprise B', 'Selecciona una empresa': 'Choisissez une entreprise',
    'Puntuación general': 'Score général', 'Volumen de reseñas': 'Nombre d’avis',
    'Ventaja de {company} · +{difference} {unit}': 'Avantage de {company} · +{difference} {unit}',
    'Empate': 'Égalité', 'punto': 'point', 'puntos': 'points', 'reseña': 'avis', 'reseñas': 'avis',
    'Ventaja competitiva principal': 'Avantage concurrentiel principal',
    '{company} destaca en {metric}, con {difference} puntos más que {opponent}.':
      '{company} se distingue sur {metric}, avec {difference} points de plus que {opponent}.',
    'No hay una ventaja clara en puntuación o drivers.': 'Aucun avantage net sur les scores ou les facteurs d’achat.',
    'No hay empresas suficientes para compararlas.': 'Il n’y a pas assez d’entreprises à comparer.',
    'Empresas para comparar': 'Entreprises à comparer',
    'SIMULADOR DE CAMPAÑA': 'SIMULATEUR DE CAMPAGNE',
    'Simulador de Campaña / Diagnóstico Rápido': 'Simulateur de campagne / Diagnostic rapide',
    'Elige un objetivo para generar un diagnóstico y un plan de acción para esta marca.':
      'Choisissez un objectif pour générer un diagnostic et un plan d’action pour cette marque.',
    'Objetivo de campaña': 'Objectif de campagne', 'Captación': 'Acquisition',
    'Conversión': 'Conversion', 'Fidelización': 'Fidélisation', 'Lanzamiento': 'Lancement',
    'Diagnóstico estratégico': 'Diagnostic stratégique',
    'Cuello de botella principal': 'Principal obstacle', 'Mayor fortaleza': 'Plus grande force',
    'Plan de acción · 3 recomendaciones': 'Plan d’action · 3 recommandations',
    'Prioridad para {objective}': 'Priorité pour {objective}',
    'Aprovecha la fortaleza': 'Capitaliser sur la force', 'Activa el objetivo': 'Activer l’objectif',
    'Valida una hipótesis': 'Valider une hypothèse', 'Sin datos': 'Aucune donnée',
    'El principal cuello de botella de {company} es {bottleneck} ({bottleneckScore}/100); su mayor fortaleza es {strength} ({strengthScore}/100). Prioriza {objective} resolviendo ese freno y escalando lo que ya funciona.':
      'Le principal obstacle de {company} est {bottleneck} ({bottleneckScore}/100), tandis que sa plus grande force est {strength} ({strengthScore}/100). Priorisez {objective} en levant cet obstacle et en développant ce qui fonctionne déjà.',
    'Sin reseñas o drivers registrados, todavía no hay base suficiente para detectar una fortaleza o un cuello de botella de {company}. Usa el plan como una prueba inicial y actualiza el diagnóstico con nuevas opiniones.':
      'Sans avis ni facteurs d’achat enregistrés, les données ne suffisent pas à identifier un point fort ou un obstacle pour {company}. Utilisez ce plan comme test initial et actualisez le diagnostic avec de nouveaux avis.',
    'La puntuación general no está disponible sin reseñas; los drivers registrados muestran como prioridad {bottleneck} ({bottleneckScore}/100) y como fortaleza {strength} ({strengthScore}/100).':
      'Le score général n’est pas disponible sans avis ; les facteurs enregistrés indiquent {bottleneck} ({bottleneckScore}/100) comme priorité et {strength} ({strengthScore}/100) comme point fort.',
    'Antes de escalar, recopila reseñas verificadas de {company} y confirma qué atributo de {category} valoran más sus clientes.':
      'Avant de développer la campagne, recueillez des avis vérifiés sur {company} et confirmez l’attribut de {category} le plus apprécié.',
    'Valida las necesidades de clientes potenciales de {category} con una prueba piloto de {company} antes de ampliar la inversión.':
      'Validez les besoins des clients potentiels {category} avec un test pilote de {company} avant d’augmenter l’investissement.',
    'Revisa las reseñas recientes de {company}, corrige el problema más repetido y comunica el cambio en el canal de compra de {category}.':
      'Examinez les avis récents sur {company}, corrigez le problème le plus fréquent et communiquez le changement sur le canal d’achat {category}.',
    'Publica tres testimonios verificables de {company} junto a una garantía y condiciones de compra visibles para {category}.':
      'Publiez trois témoignages vérifiables sur {company}, avec une garantie et des conditions d’achat {category} bien visibles.',
    'Solicita una reseña honesta después de cada compra o servicio de {company} y reutiliza solo testimonios autorizados.':
      'Après chaque achat ou service {company}, sollicitez un avis honnête et ne réutilisez que des témoignages autorisés.',
    'Añade a la ficha de {company} una comparativa de precio y beneficios, más una FAQ con las dudas de {category}.':
      'Ajoutez à la fiche {company} une comparaison des prix et avantages, ainsi qu’une FAQ sur les questions {category}.',
    'Segmenta clientes actuales de {company} y prueba un beneficio de recompra con invitación personal a su programa de referidos.':
      'Segmentez les clients actuels de {company} et testez un avantage de réachat avec une invitation personnalisée au parrainage.',
    'Crea dos anuncios para {category} que comuniquen la señal más fuerte de {company} ({strength}); compara clics y costo por lead tras siete días.':
      'Créez deux annonces {category} mettant en avant le signal le plus fort de {company} ({strength}) ; comparez les clics et le coût par prospect après sept jours.',
    'Muestra la señal más fuerte de {company} ({strength}) junto al botón de compra en una página de {category} y mide la conversión semanal.':
      'Placez le signal le plus fort de {company} ({strength}) près du bouton d’achat sur une page {category} et mesurez les conversions chaque semaine.',
    'Usa la señal más fuerte de {company} ({strength}) para diseñar un beneficio recurrente para clientes actuales y mide la recompra a 30 días.':
      'Utilisez le signal le plus fort de {company} ({strength}) pour créer un avantage récurrent et mesurer les réachats à 30 jours.',
    'Construye el mensaje de lanzamiento de {company} alrededor de su señal más fuerte ({strength}) y valida la promesa con una lista de espera.':
      'Construisez le message de lancement de {company} autour de son signal le plus fort ({strength}) et validez la promesse avec une liste d’attente.',
    'Lanza una campaña de captación para dos audiencias de {category} con una oferta inicial y formulario breve; mide el costo por lead.':
      'Lancez une campagne d’acquisition auprès de deux audiences {category}, avec une offre de bienvenue et un formulaire court ; mesurez le coût par prospect.',
    'Configura retargeting para visitantes de {company} con una oferta y CTA específicos de {category}; mide compras completadas.':
      'Ciblez à nouveau les visiteurs de {company} avec une offre et un CTA {category} ; mesurez les achats finalisés.',
    'Programa un contacto poscompra a los siete días y un código de referido para {company}; mide recompra y recomendaciones.':
      'Programmez un suivi sept jours après l’achat et un code de parrainage {company} ; mesurez les réachats et recommandations.',
    'Abre una lista de espera para {company} con acceso anticipado y publica demostraciones con creadores de {category}; mide registros.':
      'Ouvrez une liste d’attente {company} avec accès anticipé et publiez des démonstrations avec des créateurs {category} ; mesurez les inscriptions.',
    'Métricas generales y desempeño de cada empresa.': 'Indicateurs généraux et performance des entreprises.',
    'TERMÓMETRO DE COMPRA': 'FACTEURS D’ACHAT',
    'Termómetro de Psicología del Consumidor': 'Thermomètre de psychologie du consommateur',
    'Valores registrados o estimados a partir de reseñas y calificaciones.':
      'Valeurs enregistrées ou estimées à partir des avis et des notes.',
    'Confianza Percibida': 'Confiance perçue', 'Prueba Social': 'Preuve sociale',
    'Decisión Racional vs. Impulsiva': 'Décision rationnelle ou impulsive',
    'Lealtad Emocional': 'Fidélité émotionnelle', 'Confianza': 'Confiance',
    'Prueba social': 'Preuve sociale', 'Decisión racional': 'Décision rationnelle',
    'Lealtad': 'Fidélité', 'Driver más fuerte': 'Facteur le plus fort',
    'Principal freno de compra': 'Principal frein à l’achat',
    'Sin reseñas para detectar drivers': 'Aucun avis pour identifier les facteurs d’achat',
    'Gráfico de radar de los cuatro drivers de compra': 'Graphique radar des quatre facteurs d’achat',
    'El puntaje se actualiza con las reseñas y calificaciones disponibles.':
      'Les scores sont mis à jour avec les avis et les notes disponibles.',
    'Desempeño por empresa': 'Performance par entreprise',
    'Explora el sentimiento de cada marca y abre su ficha.': 'Explorez le ressenti et ouvrez la fiche de chaque marque.',
    'Registro y comentarios': 'Registre et commentaires',
    'Comentarios': 'Commentaires', 'Reseñas registradas': 'Avis enregistrés',
    'Sentimiento promedio': 'Sentiment moyen', 'Promedio general': 'Moyenne générale',
    'Opiniones positivas': 'Avis positifs', 'Del total de reseñas': 'Sur tous les avis',
    'Marca líder': 'Marque en tête', 'Reseñas': 'Avis',
    'Puntuación promedio': 'Note moyenne', 'De 5 estrellas': 'Sur 5 étoiles',
    'Respuestas': 'Réponses', 'Encuestas activas': 'Sondages actifs',
    'Opiniones recibidas': 'Avis reçus', 'Publicadas por tu empresa': 'Publiés par votre entreprise',
    'En tus encuestas': 'Dans vos sondages', 'Opiniones sobre tu empresa': 'Avis sur votre entreprise',
    'Encuestas de tu empresa': 'Sondages de votre entreprise', 'MÓDULO 04': 'MODULE 04',
    'Escucha a tus clientes y descubre qué necesita mejorar cada empresa.':
      'Écoutez vos clients et découvrez les améliorations nécessaires.',
    'NUEVA ENCUESTA': 'NOUVEAU SONDAGE', '¿Qué podemos mejorar?': 'Que pouvons-nous améliorer ?',
    'Crea una pregunta y agrega opciones separadas por comas.':
      'Créez une question et ajoutez des choix séparés par des virgules.',
    'Publicar encuesta para': 'Publier le sondage pour',
    'La comunidad': 'La communauté', 'Categoría': 'Catégorie', 'Pregunta': 'Question',
    'Opciones de respuesta': 'Choix de réponse', 'Publicar encuesta': 'Publier le sondage',
    'PANORAMA DE PARTICIPACIÓN': 'APERÇU DE LA PARTICIPATION',
    'Las ideas que impulsan mejoras': 'Des idées pour progresser',
    'Actividad de las encuestas y respuestas por categoría.': 'Activité des sondages et réponses par catégorie.',
    'PARTICIPA': 'PARTICIPER', 'Todas las categorías': 'Toutes les catégories',
    'Encuestas de la comunidad': 'Sondages communautaires', 'Opiniones abiertas para todos.': 'Avis ouverts à tous.',
    'Encuestas de empresas': 'Sondages des entreprises', 'Preguntas publicadas por una empresa.': 'Questions publiées par une entreprise.',
    'Tecnología': 'Technologie', 'Belleza': 'Beauté', 'Moda': 'Mode',
    'Alimentos y bebidas': 'Alimentation et boissons', 'Deportes': 'Sports',
    'Retail': 'Commerce', 'Logística': 'Logistique', 'Otra': 'Autre',
    'MÓDULO 06 · PANEL PRIVADO': 'MODULE 06 · ESPACE PRIVÉ',
    'Consulta el pulso, las opiniones y la participación en tus encuestas.':
      'Consultez l’activité, les avis clients et la participation aux sondages.',
    'COMENTARIOS DE CLIENTES': 'COMMENTAIRES CLIENTS', 'OPINIONES DE CLIENTES': 'AVIS CLIENTS',
    'MÓDULO 01': 'MODULE 01', 'MÓDULO 02': 'MODULE 02', 'MÓDULO 03': 'MODULE 03',
    'Consulta reseñas y comparte tus opiniones sobre las empresas.':
      'Consultez les avis et partagez votre opinion sur les entreprises.',
    'Comparte tu opinión': 'Partagez votre avis',
    'Una reseña breve y una puntuación ayudan a otras personas.': 'Un avis court et une note aident les autres.',
    'Nombre de la empresa': 'Nom de l’entreprise', 'Selecciona una categoría': 'Choisissez une catégorie',
    'Opinión corta': 'Avis court', 'Puntuación por estrellas': 'Note en étoiles',
    'Publicar opinión': 'Publier un avis', 'RESUMEN DE RESEÑAS': 'RÉSUMÉ DES AVIS',
    'La voz de la comunidad': 'La voix de la communauté', 'COMENTARIOS': 'COMMENTAIRES',
    'Todas las empresas': 'Toutes les entreprises',
    'Busca una experiencia o filtra por empresa y puntuación.':
      'Recherchez une expérience ou filtrez par entreprise et par note.',
    'Buscar comentario...': 'Rechercher un commentaire...', 'Todas': 'Toutes',
    'Positivo': 'Positif', 'Neutral': 'Neutre', 'Negativo': 'Négatif',
    '4–5 estrellas': '4–5 étoiles', '3 estrellas': '3 étoiles', '1–2 estrellas': '1–2 étoiles',
    'De empresas': 'Des entreprises', 'Respuestas por categoría': 'Réponses par catégorie',
    'Comunidad': 'Communauté', 'Eliminar': 'Supprimer',
    'ANÁLISIS DE MERCADO': 'ANALYSE DE MARCHÉ',
    'Positivas': 'Positives', 'Neutrales': 'Neutres', 'Negativas': 'Négatives',
    '0/100 promedio': 'Moyenne 0/100',
    'Consulta el desempeño, la reputación y las opiniones de cada empresa.':
      'Consultez la performance, la réputation et les avis de chaque entreprise.',
    'Reseñas de la empresa': 'Avis sur l’entreprise', 'Buscar en esta empresa...': 'Rechercher dans cette entreprise...',
    '¿Cómo fue tu experiencia? (máximo 500 caracteres)': 'Comment s’est passée votre expérience ? (500 caractères max.)',
    'Máximo 500 caracteres.': '500 caractères maximum.',
    'Las encuestas de usuarios normales se publican para la comunidad.':
      'Les sondages des comptes personnels sont publiés dans la communauté.',
    'Escribe entre 2 y 5 opciones, separadas por comas.': 'Saisissez 2 à 5 choix séparés par des virgules.',
    '¿Qué te gustaría que mejoráramos?': 'Que souhaitez-vous nous voir améliorer ?',
    'Más variedad, Mejor atención, Precios': 'Plus de choix, Meilleur service, Prix',
    'Filtrar encuestas por categoría': 'Filtrer les sondages par catégorie',
    'Resumen visual de encuestas y respuestas': 'Aperçu des sondages et des réponses',
    'Aún no hay encuestas de la comunidad en esta categoría.': 'Aucun sondage communautaire dans cette catégorie.',
    'Aún no hay encuestas de empresas en esta categoría.': 'Aucun sondage d’entreprise dans cette catégorie.',
    'Tu empresa aún no ha publicado encuestas.': 'Votre entreprise n’a pas encore publié de sondage.',
    'Información de la empresa': 'Informations sur l’entreprise', '¿A qué se dedica la empresa?': 'Quelle est l’activité de l’entreprise ?',
    'Sitio web (opcional)': 'Site web (facultatif)', 'Teléfono de la empresa (opcional)': 'Téléphone de l’entreprise (facultatif)',
    'Ciudad de la empresa (opcional)': 'Ville de l’entreprise (facultatif)',
    'Correo de contacto (opcional)': 'E-mail de contact (facultatif)',
    '© 2026 StudioMCD. Inteligencia de mercado accesible.': '© 2026 StudioMCD. L’analyse de marché accessible.',
    'PERSONALIZA TU EMPRESA': 'PERSONNALISEZ VOTRE ENTREPRISE',
    '¿Permites elegir una foto para el logo?': 'Autorisez-vous le choix d’une photo pour le logo ?',
    'StudioMCD solo accederá a la imagen que selecciones. El logo elegido será público en el perfil de tu empresa.':
      'StudioMCD accédera uniquement à l’image choisie. Le logo sera public sur le profil de votre entreprise.',
    'Ahora no': 'Pas maintenant', 'Sí, abrir galería': 'Oui, ouvrir la galerie',
    'Elige tu logo': 'Choisissez votre logo', 'O usa una foto de tu dispositivo': 'Ou utilisez une photo de votre appareil',
    'Elegir otra foto': 'Choisir une autre photo', 'Cerrar': 'Fermer',
    'La foto debe ser JPG, PNG o WebP y no superar 5 MB.': 'La photo doit être au format JPG, PNG ou WebP et ne pas dépasser 5 Mo.',
    'Logo predeterminado': 'Logo par défaut',
    'El logo predeterminado se ilustra automáticamente según la categoría de tu empresa.':
      'L’illustration du logo par défaut dépend automatiquement de la catégorie de votre entreprise.',
    'Logo predeterminado para la categoría:': 'Logo par défaut pour la catégorie :',
    'Usar logo de categoría': 'Utiliser le logo de la catégorie', 'Guardando el logo de categoría…': 'Enregistrement du logo de catégorie…',
    'Logo de categoría guardado.': 'Logo de catégorie enregistré.',
    'Cambiar logo': 'Changer le logo', 'Empresa': 'Entreprise', 'Usuario': 'Utilisateur',
    'Guardando el diseño…': 'Enregistrement du design…', 'Logo predeterminado guardado.': 'Logo par défaut enregistré.',
    'Subiendo y guardando el logo…': 'Envoi et enregistrement du logo…',
    'Logo actualizado y visible en el perfil público de la empresa.':
      'Logo mis à jour et visible sur le profil public de l’entreprise.',
    'Este navegador no admite notificaciones.': 'Ce navigateur ne prend pas en charge les notifications.',
    'Opciones predeterminadas para': 'Options par défaut pour',
    'Notificaciones activas mientras la aplicación esté abierta.': 'Les notifications sont actives lorsque l’application est ouverte.',
    'Se solicitará permiso del navegador al activar esta opción.': 'L’autorisation du navigateur sera demandée à l’activation.',
    'Permiso concedido. Conectando avisos en tiempo real…': 'Autorisation accordée. Connexion aux mises à jour…',
    'No se pudo conectar a las actualizaciones. Revisa la publicación Realtime de Supabase.':
      'Connexion aux mises à jour impossible. Vérifiez la publication Realtime de Supabase.',
    'Nueva encuesta en StudioMCD': 'Nouveau sondage sur StudioMCD',
    'Hay una nueva encuesta disponible.': 'Un nouveau sondage est disponible.',
    'Nueva opinión sobre tu empresa': 'Nouvel avis sur votre entreprise',
    'Tu empresa recibió una nueva opinión.': 'Votre entreprise a reçu un nouvel avis.'
  },
  it: {
    'Configuración': 'Impostazioni', 'PREFERENCIAS': 'PREFERENZE', 'Cuenta': 'Account',
    'Idioma': 'Lingua', 'Notificaciones': 'Notifiche', 'Ajustes': 'Aspetto',
    'Cerrar sesión': 'Esci', 'Cerrar configuración': 'Chiudi impostazioni',
    'Selecciona el idioma de la interfaz.': 'Seleziona la lingua dell’interfaccia.',
    'Idioma de la aplicación': 'Lingua dell’applicazione', 'Español': 'Spagnolo',
    'Bienvenido': 'Benvenuto',
    'Bienvenido a StudioMCD': 'Benvenuto su StudioMCD',
    'Fecha y hora actual': 'Data e ora attuali',
    'Ir al inicio': 'Torna all’inizio',
    'Qué es StudioMCD': 'Che cos’è StudioMCD',
    'Plataforma de análisis de mercado, pulso de marcas y diagnóstico estratégico.':
      'Una piattaforma per l’analisi di mercato, il monitoraggio dei brand e la diagnosi strategica.',
    'Cómo funciona': 'Come funziona',
    'De dónde surgió': 'Da dove nasce',
    'Evalúa empresas y drivers, registra y analiza comentarios (voz del cliente), compara marcas, gestiona encuestas y estructura planes de acción.':
      'Valuta aziende e driver, raccogli e analizza i commenti dei clienti, confronta i brand, gestisci sondaggi e struttura piani d’azione.',
    'En qué puede ayudarte': 'Come può aiutarti',
    'Detecta brechas y patrones críticos, identifica palancas de mejora, prioriza decisiones con base en datos y da seguimiento claro a cada marca.':
      'Individua divari e pattern critici, riconosci leve di miglioramento, definisci priorità basate sui dati e monitora ogni brand con chiarezza.',
    'Continuar': 'Continua',
    'Tu perfil, tu perspectiva': 'Il tuo profilo, il tuo punto di vista',
    'Crea un perfil para compartir opiniones o administrar la presencia de tu empresa.':
      'Crea un profilo per condividere opinioni o gestire la presenza della tua azienda.',
    'Iniciar sesión': 'Accedi', 'Crear perfil': 'Crea profilo',
    'Correo electrónico': 'Indirizzo e-mail', 'Contraseña': 'Password',
    'Confirmar contraseña': 'Conferma password', 'Tipo de perfil': 'Tipo di profilo',
    'Nombre completo': 'Nome completo', 'Usa al menos 8 caracteres.': 'Usa almeno 8 caratteri.',
    'Tipo de perfil:': 'Tipo di profilo:', 'Teléfono (opcional)': 'Telefono (facoltativo)',
    'Ciudad (opcional)': 'Città (facoltativa)', 'Guardar perfil': 'Salva profilo',
    'Nueva contraseña (opcional)': 'Nuova password (facoltativa)',
    'Confirmar nueva contraseña': 'Conferma nuova password',
    'Deja la contraseña vacía si no deseas cambiarla.': 'Lascia vuoto il campo per mantenere la password attuale.',
    'Actualizar acceso': 'Aggiorna credenziali', 'Identificador (@usuario)': 'Nome utente (@username)',
    'Guardar @usuario': 'Salva nome utente',
    'El @usuario solo se puede cambiar cada 30 días.': 'Il nome utente può essere cambiato solo ogni 30 giorni.',
    'Puedes cambiarlo ahora.': 'Puoi cambiarlo ora.',
    'Podrás cambiarlo de nuevo a partir del {date}.': 'Potrai cambiarlo di nuovo dal {date}.',
    'El @usuario solo se puede cambiar cada 30 días. Podrás cambiarlo de nuevo a partir del {date}.':
      'Il nome utente può essere cambiato solo ogni 30 giorni. Potrai cambiarlo di nuovo dal {date}.',
    'El @usuario se actualizó correctamente. Podrás cambiarlo de nuevo a partir del {date}.':
      'Nome utente aggiornato. Potrai cambiarlo di nuovo dal {date}.',
    'La disponibilidad para cambiar el @usuario no está configurada. Ejecuta supabase/schema.sql.':
      'La modifica del nome utente non è configurata. Esegui supabase/schema.sql.',
    'El @usuario se actualizó correctamente.': 'Nome utente aggiornato.',
    'El perfil se guardó correctamente.': 'Profilo salvato.',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión.':
      'Richiesta di cambio e-mail inviata. Conferma il nuovo indirizzo prima di usarlo per accedere.',
    'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión. La contraseña se actualizó correctamente.':
      'Richiesta di cambio e-mail inviata. Conferma il nuovo indirizzo prima di usarlo per accedere. Password aggiornata.',
    'La contraseña se actualizó correctamente.': 'Password aggiornata.',
    'Confirma la nueva contraseña para cambiarla.': 'Conferma la nuova password per modificarla.',
    'Las contraseñas no coinciden.': 'Le password non coincidono.',
    'La contraseña debe tener al menos 8 caracteres.': 'La password deve contenere almeno 8 caratteri.',
    'Brillo de la pantalla': 'Luminosità dello schermo', 'Más oscuro': 'Più scuro', 'Más claro': 'Più chiaro',
    'No hay cambios de acceso para guardar.': 'Non ci sono modifiche di accesso da salvare.',
    'El nombre debe tener al menos 2 caracteres.': 'Il nome deve contenere almeno 2 caratteri.',
    'Ese ya es tu @usuario actual.': 'Questo è già il tuo nome utente.',
    'Comprobando disponibilidad…': 'Verifica disponibilità…',
    'El @usuario ya está en uso. Elige otro.': 'Questo nome utente è già in uso. Scegline un altro.',
    'El @usuario debe tener entre 3 y 30 caracteres: letras a-z, números, punto, guion o guion bajo.':
      'Il nome utente deve avere 3–30 caratteri: a-z, numeri, punti, trattini o underscore.',
    'Usa tu correo y contraseña para iniciar sesión. La cuenta se activa sin confirmación por correo.':
      'Accedi con e-mail e password. L’account si attiva senza conferma via e-mail.',
    'Perfil': 'Profilo', 'Nombre': 'Nome', 'Correo': 'E-mail', 'Identificador': 'Nome utente',
    'Activar notificaciones': 'Attiva notifiche', 'Desactivar notificaciones': 'Disattiva notifiche',
    'Recibe avisos del navegador sobre encuestas y reseñas nuevas mientras StudioMCD esté abierto.':
      'Ricevi avvisi del browser su nuovi sondaggi e recensioni mentre StudioMCD è aperto.',
    'Modo oscuro': 'Modalità scura', 'Modo claro': 'Modalità chiara',
    'StudioMCD - Análisis de Mercado': 'StudioMCD - Analisi di mercato',
    'Inteligencia competitiva': 'Intelligence competitiva',
    'El pulso de tus marcas, en un solo lugar': 'Il polso dei tuoi marchi, in un unico posto',
    'Consulta métricas, registra opiniones y explora lo que dicen tus clientes.':
      'Consulta le metriche, condividi opinioni e scopri cosa dicono i clienti.',
    'Registrar opinión': 'Invia un’opinione', 'Ver pulso': 'Vedi il polso',
    'Pulso de marcas': 'Andamento dei marchi',
    'Empresas': 'Aziende', 'Encuestas': 'Sondaggi', 'Mi empresa': 'La mia azienda',
    'Comparador': 'Confronto', 'MÓDULO 05 · BENCHMARKING': 'MODULO 05 · CONFRONTO',
    'Compara el desempeño y los drivers de compra de dos empresas.':
      'Confronta le prestazioni e i fattori d’acquisto di due aziende.',
    'Empresa A': 'Azienda A', 'Empresa B': 'Azienda B', 'Selecciona una empresa': 'Seleziona un’azienda',
    'Puntuación general': 'Punteggio generale', 'Volumen de reseñas': 'Numero di recensioni',
    'Ventaja de {company} · +{difference} {unit}': 'Vantaggio di {company} · +{difference} {unit}',
    'Empate': 'Parità', 'punto': 'punto', 'puntos': 'punti', 'reseña': 'recensione', 'reseñas': 'recensioni',
    'Ventaja competitiva principal': 'Principale vantaggio competitivo',
    '{company} destaca en {metric}, con {difference} puntos más que {opponent}.':
      '{company} si distingue in {metric}, con {difference} punti in più rispetto a {opponent}.',
    'No hay una ventaja clara en puntuación o drivers.': 'Non emerge un vantaggio chiaro nei punteggi o nei fattori d’acquisto.',
    'No hay empresas suficientes para compararlas.': 'Non ci sono abbastanza aziende da confrontare.',
    'Empresas para comparar': 'Aziende da confrontare',
    'SIMULADOR DE CAMPAÑA': 'SIMULATORE DI CAMPAGNA',
    'Simulador de Campaña / Diagnóstico Rápido': 'Simulatore di campagna / Diagnosi rapida',
    'Elige un objetivo para generar un diagnóstico y un plan de acción para esta marca.':
      'Scegli un obiettivo per generare una diagnosi e un piano d’azione per questo marchio.',
    'Objetivo de campaña': 'Obiettivo della campagna', 'Captación': 'Acquisizione',
    'Conversión': 'Conversione', 'Fidelización': 'Fidelizzazione', 'Lanzamiento': 'Lancio',
    'Diagnóstico estratégico': 'Diagnosi strategica',
    'Cuello de botella principal': 'Principale ostacolo', 'Mayor fortaleza': 'Punto di forza principale',
    'Plan de acción · 3 recomendaciones': 'Piano d’azione · 3 raccomandazioni',
    'Prioridad para {objective}': 'Priorità per {objective}',
    'Aprovecha la fortaleza': 'Valorizza il punto di forza', 'Activa el objetivo': 'Attiva l’obiettivo',
    'Valida una hipótesis': 'Convalida un’ipotesi', 'Sin datos': 'Dati insufficienti',
    'El principal cuello de botella de {company} es {bottleneck} ({bottleneckScore}/100); su mayor fortaleza es {strength} ({strengthScore}/100). Prioriza {objective} resolviendo ese freno y escalando lo que ya funciona.':
      'Il principale ostacolo di {company} è {bottleneck} ({bottleneckScore}/100), mentre il punto di forza è {strength} ({strengthScore}/100). Dai priorità a {objective}, risolvendo l’ostacolo e ampliando ciò che funziona.',
    'Sin reseñas o drivers registrados, todavía no hay base suficiente para detectar una fortaleza o un cuello de botella de {company}. Usa el plan como una prueba inicial y actualiza el diagnóstico con nuevas opiniones.':
      'Senza recensioni o fattori d’acquisto registrati, non ci sono dati sufficienti per individuare punti di forza o ostacoli per {company}. Usa il piano come test iniziale e aggiorna la diagnosi con nuove opinioni.',
    'La puntuación general no está disponible sin reseñas; los drivers registrados muestran como prioridad {bottleneck} ({bottleneckScore}/100) y como fortaleza {strength} ({strengthScore}/100).':
      'Il punteggio generale non è disponibile senza recensioni; i fattori registrati indicano {bottleneck} ({bottleneckScore}/100) come priorità e {strength} ({strengthScore}/100) come punto di forza.',
    'Antes de escalar, recopila reseñas verificadas de {company} y confirma qué atributo de {category} valoran más sus clientes.':
      'Prima di ampliare la campagna, raccogli recensioni verificate su {company} e conferma quale attributo di {category} apprezzano di più i clienti.',
    'Valida las necesidades de clientes potenciales de {category} con una prueba piloto de {company} antes de ampliar la inversión.':
      'Valida le esigenze dei potenziali clienti {category} con un test pilota di {company} prima di aumentare l’investimento.',
    'Revisa las reseñas recientes de {company}, corrige el problema más repetido y comunica el cambio en el canal de compra de {category}.':
      'Esamina le recensioni recenti di {company}, correggi il problema più ricorrente e comunica il cambiamento nel canale d’acquisto di {category}.',
    'Publica tres testimonios verificables de {company} junto a una garantía y condiciones de compra visibles para {category}.':
      'Pubblica tre testimonianze verificabili su {company}, con garanzia e condizioni d’acquisto {category} ben visibili.',
    'Solicita una reseña honesta después de cada compra o servicio de {company} y reutiliza solo testimonios autorizados.':
      'Dopo ogni acquisto o servizio di {company}, chiedi una recensione onesta e riutilizza solo testimonianze autorizzate.',
    'Añade a la ficha de {company} una comparativa de precio y beneficios, más una FAQ con las dudas de {category}.':
      'Aggiungi alla scheda di {company} un confronto di prezzi e vantaggi, oltre a una FAQ sui dubbi relativi a {category}.',
    'Segmenta clientes actuales de {company} y prueba un beneficio de recompra con invitación personal a su programa de referidos.':
      'Segmenta i clienti attuali di {company} e prova un vantaggio per il riacquisto con un invito personale al programma referral.',
    'Crea dos anuncios para {category} que comuniquen la señal más fuerte de {company} ({strength}); compara clics y costo por lead tras siete días.':
      'Crea due annunci {category} che mettano in evidenza il segnale più forte di {company} ({strength}); confronta clic e costo per lead dopo sette giorni.',
    'Muestra la señal más fuerte de {company} ({strength}) junto al botón de compra en una página de {category} y mide la conversión semanal.':
      'Mostra il segnale più forte di {company} ({strength}) vicino al pulsante d’acquisto in una landing {category} e misura la conversione settimanale.',
    'Usa la señal más fuerte de {company} ({strength}) para diseñar un beneficio recurrente para clientes actuales y mide la recompra a 30 días.':
      'Usa il segnale più forte di {company} ({strength}) per creare un vantaggio ricorrente e misura i riacquisti a 30 giorni.',
    'Construye el mensaje de lanzamiento de {company} alrededor de su señal más fuerte ({strength}) y valida la promesa con una lista de espera.':
      'Costruisci il messaggio di lancio di {company} attorno al segnale più forte ({strength}) e convalida la promessa con una lista d’attesa.',
    'Lanza una campaña de captación para dos audiencias de {category} con una oferta inicial y formulario breve; mide el costo por lead.':
      'Lancia una campagna di acquisizione per due audience {category} con un’offerta iniziale e un modulo breve; misura il costo per lead.',
    'Configura retargeting para visitantes de {company} con una oferta y CTA específicos de {category}; mide compras completadas.':
      'Configura il retargeting dei visitatori di {company} con un’offerta e una CTA {category}; misura gli acquisti completati.',
    'Programa un contacto poscompra a los siete días y un código de referido para {company}; mide recompra y recomendaciones.':
      'Programma un contatto post-acquisto dopo sette giorni e un codice referral per {company}; misura riacquisti e raccomandazioni.',
    'Abre una lista de espera para {company} con acceso anticipado y publica demostraciones con creadores de {category}; mide registros.':
      'Apri una lista d’attesa per {company} con accesso anticipato e pubblica demo con creator {category}; misura le iscrizioni.',
    'Métricas generales y desempeño de cada empresa.': 'Metriche generali e performance aziendali.',
    'TERMÓMETRO DE COMPRA': 'FATTORI D’ACQUISTO',
    'Termómetro de Psicología del Consumidor': 'Termometro di psicologia del consumatore',
    'Valores registrados o estimados a partir de reseñas y calificaciones.':
      'Valori registrati o stimati in base a recensioni e valutazioni.',
    'Confianza Percibida': 'Fiducia percepita', 'Prueba Social': 'Riprova sociale',
    'Decisión Racional vs. Impulsiva': 'Decisione razionale o impulsiva',
    'Lealtad Emocional': 'Fedeltà emotiva', 'Confianza': 'Fiducia',
    'Prueba social': 'Riprova sociale', 'Decisión racional': 'Decisione razionale',
    'Lealtad': 'Fedeltà', 'Driver más fuerte': 'Fattore più forte',
    'Principal freno de compra': 'Principale ostacolo all’acquisto',
    'Sin reseñas para detectar drivers': 'Nessuna recensione per individuare i fattori d’acquisto',
    'Gráfico de radar de los cuatro drivers de compra': 'Grafico radar dei quattro fattori d’acquisto',
    'El puntaje se actualiza con las reseñas y calificaciones disponibles.':
      'I punteggi si aggiornano in base alle recensioni e valutazioni disponibili.',
    'Desempeño por empresa': 'Performance per azienda',
    'Explora el sentimiento de cada marca y abre su ficha.': 'Esplora le opinioni su ogni marchio e apri il profilo.',
    'Registro y comentarios': 'Registro e commenti',
    'Comentarios': 'Commenti', 'Reseñas registradas': 'Recensioni inviate',
    'Sentimiento promedio': 'Opinione media', 'Promedio general': 'Media generale',
    'Opiniones positivas': 'Opinioni positive', 'Del total de reseñas': 'Sul totale delle recensioni',
    'Marca líder': 'Marchio leader', 'Reseñas': 'Recensioni',
    'Puntuación promedio': 'Valutazione media', 'De 5 estrellas': 'Su 5 stelle',
    'Respuestas': 'Risposte', 'Encuestas activas': 'Sondaggi attivi',
    'Opiniones recibidas': 'Opinioni ricevute', 'Publicadas por tu empresa': 'Pubblicati dalla tua azienda',
    'En tus encuestas': 'Nei tuoi sondaggi', 'Opiniones sobre tu empresa': 'Opinioni sulla tua azienda',
    'Encuestas de tu empresa': 'Sondaggi della tua azienda', 'MÓDULO 04': 'MODULO 04',
    'Escucha a tus clientes y descubre qué necesita mejorar cada empresa.':
      'Ascolta i clienti e scopri cosa può migliorare ogni azienda.',
    'NUEVA ENCUESTA': 'NUOVO SONDAGGIO', '¿Qué podemos mejorar?': 'Cosa possiamo migliorare?',
    'Crea una pregunta y agrega opciones separadas por comas.':
      'Crea una domanda e aggiungi opzioni separate da virgole.',
    'Publicar encuesta para': 'Pubblica il sondaggio per',
    'La comunidad': 'La comunità', 'Categoría': 'Categoria', 'Pregunta': 'Domanda',
    'Opciones de respuesta': 'Opzioni di risposta', 'Publicar encuesta': 'Pubblica sondaggio',
    'PANORAMA DE PARTICIPACIÓN': 'PANORAMICA DELLA PARTECIPAZIONE',
    'Las ideas que impulsan mejoras': 'Idee che favoriscono il miglioramento',
    'Actividad de las encuestas y respuestas por categoría.': 'Attività dei sondaggi e risposte per categoria.',
    'PARTICIPA': 'PARTECIPA', 'Todas las categorías': 'Tutte le categorie',
    'Encuestas de la comunidad': 'Sondaggi della comunità', 'Opiniones abiertas para todos.': 'Opinioni aperte a tutti.',
    'Encuestas de empresas': 'Sondaggi aziendali', 'Preguntas publicadas por una empresa.': 'Domande pubblicate da un’azienda.',
    'Tecnología': 'Tecnologia', 'Belleza': 'Bellezza', 'Moda': 'Moda',
    'Alimentos y bebidas': 'Cibo e bevande', 'Deportes': 'Sport',
    'Retail': 'Commercio', 'Logística': 'Logistica', 'Otra': 'Altro',
    'MÓDULO 06 · PANEL PRIVADO': 'MODULO 06 · AREA PRIVATA',
    'Consulta el pulso, las opiniones y la participación en tus encuestas.':
      'Consulta l’attività, le opinioni dei clienti e la partecipazione ai sondaggi.',
    'COMENTARIOS DE CLIENTES': 'COMMENTI DEI CLIENTI', 'OPINIONES DE CLIENTES': 'RECENSIONI DEI CLIENTI',
    'MÓDULO 01': 'MODULO 01', 'MÓDULO 02': 'MODULO 02', 'MÓDULO 03': 'MODULO 03',
    'Consulta reseñas y comparte tus opiniones sobre las empresas.':
      'Consulta le recensioni e condividi la tua opinione sulle aziende.',
    'Comparte tu opinión': 'Condividi la tua opinione',
    'Una reseña breve y una puntuación ayudan a otras personas.': 'Una breve recensione e una valutazione aiutano gli altri.',
    'Nombre de la empresa': 'Nome dell’azienda', 'Selecciona una categoría': 'Seleziona una categoria',
    'Opinión corta': 'Opinione breve', 'Puntuación por estrellas': 'Valutazione in stelle',
    'Publicar opinión': 'Pubblica opinione', 'RESUMEN DE RESEÑAS': 'RIEPILOGO RECENSIONI',
    'La voz de la comunidad': 'La voce della comunità', 'COMENTARIOS': 'COMMENTI',
    'Todas las empresas': 'Tutte le aziende',
    'Busca una experiencia o filtra por empresa y puntuación.':
      'Cerca un’esperienza o filtra per azienda e valutazione.',
    'Buscar comentario...': 'Cerca un commento...', 'Todas': 'Tutte',
    'Positivo': 'Positivo', 'Neutral': 'Neutrale', 'Negativo': 'Negativo',
    '4–5 estrellas': '4–5 stelle', '3 estrellas': '3 stelle', '1–2 estrellas': '1–2 stelle',
    'De empresas': 'Dalle aziende', 'Respuestas por categoría': 'Risposte per categoria',
    'Comunidad': 'Comunità', 'Eliminar': 'Elimina',
    'ANÁLISIS DE MERCADO': 'ANALISI DI MERCATO',
    'Positivas': 'Positive', 'Neutrales': 'Neutre', 'Negativas': 'Negative',
    '0/100 promedio': 'Media 0/100',
    'Consulta el desempeño, la reputación y las opiniones de cada empresa.':
      'Consulta le performance, la reputazione e le recensioni di ogni azienda.',
    'Reseñas de la empresa': 'Recensioni dell’azienda', 'Buscar en esta empresa...': 'Cerca in questa azienda...',
    '¿Cómo fue tu experiencia? (máximo 500 caracteres)': 'Com’è stata la tua esperienza? (massimo 500 caratteri)',
    'Máximo 500 caracteres.': 'Massimo 500 caratteri.',
    'Las encuestas de usuarios normales se publican para la comunidad.':
      'I sondaggi degli account personali vengono pubblicati nella comunità.',
    'Escribe entre 2 y 5 opciones, separadas por comas.': 'Inserisci da 2 a 5 opzioni separate da virgole.',
    '¿Qué te gustaría que mejoráramos?': 'Cosa vorresti che migliorassimo?',
    'Más variedad, Mejor atención, Precios': 'Più varietà, Miglior servizio, Prezzi',
    'Filtrar encuestas por categoría': 'Filtra i sondaggi per categoria',
    'Resumen visual de encuestas y respuestas': 'Panoramica di sondaggi e risposte',
    'Aún no hay encuestas de la comunidad en esta categoría.': 'Non ci sono ancora sondaggi della comunità in questa categoria.',
    'Aún no hay encuestas de empresas en esta categoría.': 'Non ci sono ancora sondaggi aziendali in questa categoria.',
    'Tu empresa aún no ha publicado encuestas.': 'La tua azienda non ha ancora pubblicato sondaggi.',
    'Información de la empresa': 'Informazioni sull’azienda', '¿A qué se dedica la empresa?': 'Di cosa si occupa l’azienda?',
    'Sitio web (opcional)': 'Sito web (facoltativo)', 'Teléfono de la empresa (opcional)': 'Telefono aziendale (facoltativo)',
    'Ciudad de la empresa (opcional)': 'Città dell’azienda (facoltativa)',
    'Correo de contacto (opcional)': 'E-mail di contatto (facoltativa)',
    '© 2026 StudioMCD. Inteligencia de mercado accesible.': '© 2026 StudioMCD. Analisi di mercato accessibile.',
    'PERSONALIZA TU EMPRESA': 'PERSONALIZZA LA TUA AZIENDA',
    '¿Permites elegir una foto para el logo?': 'Consenti di scegliere una foto per il logo?',
    'StudioMCD solo accederá a la imagen que selecciones. El logo elegido será público en el perfil de tu empresa.':
      'StudioMCD accederà solo all’immagine selezionata. Il logo sarà pubblico sul profilo aziendale.',
    'Ahora no': 'Non ora', 'Sí, abrir galería': 'Sì, apri la galleria',
    'Elige tu logo': 'Scegli il logo', 'O usa una foto de tu dispositivo': 'Oppure usa una foto del dispositivo',
    'Elegir otra foto': 'Scegli un’altra foto', 'Cerrar': 'Chiudi',
    'La foto debe ser JPG, PNG o WebP y no superar 5 MB.': 'La foto deve essere JPG, PNG o WebP e non superare 5 MB.',
    'Logo predeterminado': 'Logo predefinito',
    'El logo predeterminado se ilustra automáticamente según la categoría de tu empresa.':
      'L’illustrazione del logo predefinito viene scelta in base alla categoria aziendale.',
    'Logo predeterminado para la categoría:': 'Logo predefinito per la categoria:',
    'Usar logo de categoría': 'Usa logo della categoria', 'Guardando el logo de categoría…': 'Salvataggio del logo di categoria…',
    'Logo de categoría guardado.': 'Logo di categoria salvato.',
    'Cambiar logo': 'Cambia logo', 'Empresa': 'Azienda', 'Usuario': 'Utente',
    'Guardando el diseño…': 'Salvataggio del design…', 'Logo predeterminado guardado.': 'Logo predefinito salvato.',
    'Subiendo y guardando el logo…': 'Caricamento e salvataggio del logo…',
    'Logo actualizado y visible en el perfil público de la empresa.':
      'Logo aggiornato e visibile sul profilo pubblico aziendale.',
    'Este navegador no admite notificaciones.': 'Questo browser non supporta le notifiche.',
    'Opciones predeterminadas para': 'Opzioni predefinite per',
    'Notificaciones activas mientras la aplicación esté abierta.': 'Le notifiche sono attive mentre l’app è aperta.',
    'Se solicitará permiso del navegador al activar esta opción.': 'Quando attivi l’opzione verrà richiesto il permesso del browser.',
    'Permiso concedido. Conectando avisos en tiempo real…': 'Permesso concesso. Connessione agli aggiornamenti…',
    'No se pudo conectar a las actualizaciones. Revisa la publicación Realtime de Supabase.':
      'Impossibile connettersi agli aggiornamenti. Controlla la pubblicazione Realtime di Supabase.',
    'Nueva encuesta en StudioMCD': 'Nuovo sondaggio su StudioMCD',
    'Hay una nueva encuesta disponible.': 'È disponibile un nuovo sondaggio.',
    'Nueva opinión sobre tu empresa': 'Nuova recensione sulla tua azienda',
    'Tu empresa recibió una nueva opinión.': 'La tua azienda ha ricevuto una nuova recensione.'
  }
};

Object.assign(uiTranslations.en, {
  'Usuario (@usuario)': 'Username (@handle)',
  'Debe ser único. Se guarda en minúsculas y sin espacios; puedes escribirlo con o sin @.':
    'It must be unique. It is stored in lowercase without spaces; enter it with or without @.',
  'Nombre comercial': 'Business name',
  'Personaliza la apariencia de la aplicación.': 'Customize the app appearance.',
  'ENCUESTAS': 'SURVEYS',
  'Registra el perfil de tu empresa': 'Register your company profile',
  'Crea tu perfil de usuario': 'Create your user profile',
  'Acceso correcto. Cargando tu perfil…': 'Signed in. Loading your profile…',
  'Comprobando @{username}…': 'Checking @{username}…',
  'El @{username} ya está en uso. Elige otro.': '@{username} is already taken. Choose another.',
  'Supabase no encuentra is_username_available. Ejecuta completo supabase/schema.sql en SQL Editor y vuelve a intentarlo.':
    'Supabase cannot find is_username_available. Run the entire supabase/schema.sql in the SQL Editor, then try again.',
  'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.':
    'Your account was created, but Supabase did not sign you in. Disable email confirmation in Auth to enable immediate access.',
  'Cuenta creada. Iniciando sesión…': 'Account created. Signing in…',
  'No se pudo completar la solicitud.': 'The request could not be completed.',
  'No se pudo guardar el perfil.': 'Could not save the profile.',
  'No se pudieron actualizar las credenciales.': 'Could not update the sign-in details.',
  'No se pudo actualizar el @usuario.': 'Could not update the username.',
  'No se pudieron iniciar las notificaciones.': 'Could not start notifications.',
  'Notificaciones desactivadas.': 'Notifications are off.',
  'El permiso está bloqueado. Puedes habilitarlo en los ajustes del navegador.':
    'Permission is blocked. You can enable it in your browser settings.',
  'No se concedió permiso para mostrar notificaciones.': 'Permission to show notifications was not granted.',
  'No se pudo activar la configuración.': 'Could not enable this setting.',
  'El navegador no pudo mostrar la notificación; revisa sus permisos.':
    'The browser could not show the notification. Check its permissions.',
  'No se pudo guardar esta preferencia en el navegador.': 'Could not save this preference in the browser.',
  'No se pudo cerrar el canal de notificaciones.': 'Could not close the notifications channel.',
  'El logo se actualizó; la foto anterior no pudo eliminarse del almacenamiento.':
    'The logo was updated, but the previous photo could not be deleted from storage.',
  'No se pudo guardar el logo.': 'Could not save the logo.',
  'Elige una imagen JPG, PNG o WebP.': 'Choose a JPG, PNG, or WebP image.',
  'La imagen supera el límite de 5 MB.': 'The image exceeds the 5 MB limit.',
  'No se encontró el perfil de empresa activo.': 'The active company profile was not found.',
  'No se pudo subir el logo.': 'Could not upload the logo.',
  'Solo un usuario con el correo confirmado puede publicar una opinión.':
    'Only a user with a confirmed email can submit a review.',
  'Tu opinión se publicó correctamente.': 'Your review was submitted.',
  'No se pudo publicar tu opinión.': 'Could not submit your review.',
  'Solo una cuenta de empresa confirmada puede crear encuestas.':
    'Only a confirmed company account can create surveys.',
  'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.':
    'Your company profile was not found. Sign in again or contact support.',
  'Agrega entre 2 y 5 opciones diferentes para publicar la encuesta.':
    'Add 2 to 5 different options to publish the survey.',
  'Encuesta publicada en el bloque de tu empresa.': 'Survey published in your company section.',
  'Encuesta publicada para la comunidad.': 'Survey published for the community.',
  'No se pudo guardar la encuesta.': 'Could not save the survey.',
  'Inicia sesión con un correo confirmado para responder.':
    'Sign in with a confirmed email address to respond.',
  'Guardando tu respuesta...': 'Saving your response...',
  'No se pudo guardar tu respuesta.': 'Could not save your response.',
  'No se pudo eliminar la encuesta.': 'Could not delete the survey.',
  'No se pudo eliminar la opinión.': 'Could not delete the review.',
  'Agrega una descripción para completar el perfil público de tu empresa.':
    'Add a description to complete your public company profile.',
  'Aún no hay opiniones sobre tu empresa.': 'There are no reviews about your company yet.',
  'No hay reseñas que coincidan con tu búsqueda.': 'No reviews match your search.',
  'No se encontraron comentarios con estos filtros.': 'No comments match these filters.',
  'Aún no hay reseñas': 'No reviews yet',
  'Sentimiento de clientes · {score}/100': 'Customer sentiment · {score}/100',
  '1 reseña · {percent}% positivas': '1 review · {percent}% positive',
  '{count} reseñas · {percent}% positivas': '{count} reviews · {percent}% positive',
  '{score}/100 promedio': '{score}/100 average',
  'Abrir empresa {brand}, calificación {score} de 100':
    'Open {brand}, rating {score} out of 100',
  '{sentiment}: {count}': '{sentiment}: {count}',
  'Logo de {company}': 'Logo for {company}',
  'Logo de la empresa': 'Company logo',
  'Reseñas de {brand}': 'Reviews for {brand}',
  '{brand} ({category})': '{brand} ({category})',
  'Eliminar tu opinión de {brand}': 'Delete your review of {brand}',
  'Eliminar encuesta: {question}': 'Delete survey: {question}',
  '{communityCount} comunidad · {companyCount} empresas':
    '{communityCount} community · {companyCount} companies',
  '{answers} respuestas en {surveys} encuestas': '{answers} responses across {surveys} surveys',
  'Tu respuesta está guardada; puedes cambiarla · {count} voto':
    'Your response is saved; you can change it · {count} vote',
  'Tu respuesta está guardada; puedes cambiarla · {count} votos':
    'Your response is saved; you can change it · {count} votes',
  '{count} voto · Elige una opción': '{count} vote · Choose an option',
  '{count} votos · Elige una opción': '{count} votes · Choose an option',
  '{rating} de 5 estrellas': '{rating} out of 5 stars',
  'de 5 estrellas': 'out of 5 stars',
  '1 opinión publicada': '1 review submitted',
  '{count} opiniones publicadas': '{count} reviews submitted',
  '1 reseña registrada': '1 review submitted',
  '{count} reseñas registradas': '{count} reviews submitted',
  'Muy buena': 'Very good',
  'Buena': 'Good',
  'En desarrollo': 'Developing',
  'Necesita atención': 'Needs attention',
  'Sin categoría': 'Uncategorized',
  'opiniones positivas': 'positive reviews',
  'reputación de clientes': 'customer reputation',
  '{brand} ofrece productos y servicios en la categoría {category}. Su desempeño se resume a partir de las experiencias compartidas por sus clientes.':
    '{brand} offers products and services in the {category} category. Its performance is summarized from customer experiences.',
  'Acceso a la cuenta': 'Account access',
  'Buscar comentarios': 'Search comments',
  'Buscar en las reseñas de esta empresa': 'Search this company’s reviews',
  'Filtrar por empresa': 'Filter by company',
  'Filtrar por puntuación': 'Filter by rating',
  'Lista de comentarios': 'Comments list',
  'Módulos principales': 'Main modules',
  'Opciones de configuración': 'Settings options',
  'Panel de configuración': 'Settings panel',
  'Puntuación del 1 al 5': 'Rating from 1 to 5',
  'Accesos principales': 'Main shortcuts',
  '1 estrella': '1 star',
  '2 estrellas': '2 stars',
  '3 estrellas': '3 stars',
  '4 estrellas': '4 stars',
  '5 estrellas': '5 stars',
  '@usuario': '@username',
  'https://ejemplo.com': 'https://example.com'
});

Object.assign(uiTranslations['zh-CN'], {
  'Usuario (@usuario)': '用户名 (@用户名)',
  'Debe ser único. Se guarda en minúsculas y sin espacios; puedes escribirlo con o sin @.':
    '用户名必须唯一。保存时会转换为小写并移除空格；输入时可带或不带 @。',
  'Nombre comercial': '企业名称',
  'Personaliza la apariencia de la aplicación.': '自定义应用外观。',
  'ENCUESTAS': '调查',
  'Registra el perfil de tu empresa': '注册企业资料',
  'Crea tu perfil de usuario': '创建个人资料',
  'Acceso correcto. Cargando tu perfil…': '登录成功，正在加载资料…',
  'Comprobando @{username}…': '正在检查 @{username}…',
  'El @{username} ya está en uso. Elige otro.': '@{username} 已被使用，请选择其他用户名。',
  'Supabase no encuentra is_username_available. Ejecuta completo supabase/schema.sql en SQL Editor y vuelve a intentarlo.':
    'Supabase 找不到 is_username_available。请在 SQL Editor 中完整运行 supabase/schema.sql，然后重试。',
  'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.':
    '账户已创建，但 Supabase 未自动登录。请在 Auth 中关闭邮箱确认，以启用即时登录。',
  'Cuenta creada. Iniciando sesión…': '账户已创建，正在登录…',
  'No se pudo completar la solicitud.': '无法完成请求。',
  'No se pudo guardar el perfil.': '无法保存资料。',
  'No se pudieron actualizar las credenciales.': '无法更新登录信息。',
  'No se pudo actualizar el @usuario.': '无法更新用户名。',
  'No se pudieron iniciar las notificaciones.': '无法启动通知。',
  'Notificaciones desactivadas.': '通知已关闭。',
  'El permiso está bloqueado. Puedes habilitarlo en los ajustes del navegador.':
    '通知权限已被阻止。可在浏览器设置中启用。',
  'No se concedió permiso para mostrar notificaciones.': '未获准显示通知。',
  'No se pudo activar la configuración.': '无法启用此设置。',
  'El navegador no pudo mostrar la notificación; revisa sus permisos.':
    '浏览器无法显示通知，请检查权限设置。',
  'No se pudo guardar esta preferencia en el navegador.': '无法在浏览器中保存此偏好设置。',
  'No se pudo cerrar el canal de notificaciones.': '无法关闭通知频道。',
  'El logo se actualizó; la foto anterior no pudo eliminarse del almacenamiento.':
    '徽标已更新，但无法从存储中删除旧照片。',
  'No se pudo guardar el logo.': '无法保存徽标。',
  'Elige una imagen JPG, PNG o WebP.': '请选择 JPG、PNG 或 WebP 图片。',
  'La imagen supera el límite de 5 MB.': '图片超过 5 MB 的限制。',
  'No se encontró el perfil de empresa activo.': '未找到当前企业资料。',
  'No se pudo subir el logo.': '无法上传徽标。',
  'Solo un usuario con el correo confirmado puede publicar una opinión.':
    '只有已确认邮箱的用户才能发布评价。',
  'Tu opinión se publicó correctamente.': '评价已成功发布。',
  'No se pudo publicar tu opinión.': '无法发布评价。',
  'Solo una cuenta de empresa confirmada puede crear encuestas.':
    '只有已确认的企业账户才能创建调查。',
  'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.':
    '未找到企业资料。请重新登录或联系支持团队。',
  'Agrega entre 2 y 5 opciones diferentes para publicar la encuesta.':
    '请添加 2 至 5 个不同选项后再发布调查。',
  'Encuesta publicada en el bloque de tu empresa.': '调查已发布到企业版块。',
  'Encuesta publicada para la comunidad.': '调查已发布到社区。',
  'No se pudo guardar la encuesta.': '无法保存调查。',
  'Inicia sesión con un correo confirmado para responder.': '请使用已确认邮箱的账户登录后参与。',
  'Guardando tu respuesta...': '正在保存你的回答...',
  'No se pudo guardar tu respuesta.': '无法保存你的回答。',
  'No se pudo eliminar la encuesta.': '无法删除调查。',
  'No se pudo eliminar la opinión.': '无法删除评价。',
  'Agrega una descripción para completar el perfil público de tu empresa.':
    '请添加描述以完善企业公开资料。',
  'Aún no hay opiniones sobre tu empresa.': '目前还没有关于你企业的评价。',
  'No hay reseñas que coincidan con tu búsqueda.': '没有符合搜索条件的评价。',
  'No se encontraron comentarios con estos filtros.': '没有符合这些筛选条件的评论。',
  'Aún no hay reseñas': '暂无评价',
  'Sentimiento de clientes · {score}/100': '客户情绪 · {score}/100',
  '1 reseña · {percent}% positivas': '1 条评价 · {percent}% 为正面',
  '{count} reseñas · {percent}% positivas': '{count} 条评价 · {percent}% 为正面',
  '{score}/100 promedio': '{score}/100 平均分',
  'Abrir empresa {brand}, calificación {score} de 100': '打开企业 {brand}，评分为 100 分中的 {score} 分',
  '{sentiment}: {count}': '{sentiment}：{count}',
  'Logo de {company}': '{company} 的徽标',
  'Logo de la empresa': '企业徽标',
  'Reseñas de {brand}': '{brand} 的评价',
  '{brand} ({category})': '{brand}（{category}）',
  'Eliminar tu opinión de {brand}': '删除你对 {brand} 的评价',
  'Eliminar encuesta: {question}': '删除调查：{question}',
  '{communityCount} comunidad · {companyCount} empresas': '社区 {communityCount} 项 · 企业 {companyCount} 项',
  '{answers} respuestas en {surveys} encuestas': '{surveys} 项调查收到 {answers} 条回答',
  'Tu respuesta está guardada; puedes cambiarla · {count} voto': '回答已保存，可修改 · {count} 票',
  'Tu respuesta está guardada; puedes cambiarla · {count} votos': '回答已保存，可修改 · {count} 票',
  '{count} voto · Elige una opción': '{count} 票 · 请选择一个选项',
  '{count} votos · Elige una opción': '{count} 票 · 请选择一个选项',
  '{rating} de 5 estrellas': '5 星评分：{rating} 星',
  'de 5 estrellas': '满分 5 星',
  '1 opinión publicada': '已发布 1 条评价',
  '{count} opiniones publicadas': '已发布 {count} 条评价',
  '1 reseña registrada': '已提交 1 条评价',
  '{count} reseñas registradas': '已提交 {count} 条评价',
  'Muy buena': '非常好',
  'Buena': '良好',
  'En desarrollo': '有待提升',
  'Necesita atención': '需要改进',
  'Sin categoría': '未分类',
  'opiniones positivas': '正面评价',
  'reputación de clientes': '客户口碑',
  '{brand} ofrece productos y servicios en la categoría {category}. Su desempeño se resume a partir de las experiencias compartidas por sus clientes.':
    '{brand} 提供{category}类别的产品和服务。其表现根据客户分享的体验进行汇总。',
  'Acceso a la cuenta': '账户访问',
  'Buscar comentarios': '搜索评论',
  'Buscar en las reseñas de esta empresa': '搜索此企业的评价',
  'Filtrar por empresa': '按企业筛选',
  'Filtrar por puntuación': '按评分筛选',
  'Lista de comentarios': '评论列表',
  'Módulos principales': '主要模块',
  'Opciones de configuración': '设置选项',
  'Panel de configuración': '设置面板',
  'Puntuación del 1 al 5': '1 至 5 分评分',
  '1 estrella': '1 星',
  '2 estrellas': '2 星',
  '3 estrellas': '3 星',
  '4 estrellas': '4 星',
  '5 estrellas': '5 星',
  '@usuario': '@用户名',
  'https://ejemplo.com': 'https://example.com'
});

Object.assign(uiTranslations.fr, {
  'Usuario (@usuario)': 'Nom d’utilisateur (@pseudo)',
  'Debe ser único. Se guarda en minúsculas y sin espacios; puedes escribirlo con o sin @.':
    'Il doit être unique. Il est enregistré en minuscules et sans espaces ; saisissez-le avec ou sans @.',
  'Nombre comercial': 'Nom commercial',
  'Personaliza la apariencia de la aplicación.': 'Personnalisez l’apparence de l’application.',
  'ENCUESTAS': 'SONDAGES',
  'Registra el perfil de tu empresa': 'Créer le profil de votre entreprise',
  'Crea tu perfil de usuario': 'Créer votre profil utilisateur',
  'Acceso correcto. Cargando tu perfil…': 'Connexion réussie. Chargement du profil…',
  'Comprobando @{username}…': 'Vérification de @{username}…',
  'El @{username} ya está en uso. Elige otro.': '@{username} est déjà pris. Choisissez-en un autre.',
  'Supabase no encuentra is_username_available. Ejecuta completo supabase/schema.sql en SQL Editor y vuelve a intentarlo.':
    'Supabase ne trouve pas is_username_available. Exécutez entièrement supabase/schema.sql dans l’éditeur SQL, puis réessayez.',
  'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.':
    'Le compte a été créé, mais Supabase ne vous a pas connecté. Désactivez la confirmation par e-mail dans Auth pour permettre la connexion immédiate.',
  'Cuenta creada. Iniciando sesión…': 'Compte créé. Connexion…',
  'No se pudo completar la solicitud.': 'La demande n’a pas pu aboutir.',
  'No se pudo guardar el perfil.': 'Impossible d’enregistrer le profil.',
  'No se pudieron actualizar las credenciales.': 'Impossible de mettre à jour les identifiants.',
  'No se pudo actualizar el @usuario.': 'Impossible de mettre à jour le nom d’utilisateur.',
  'No se pudieron iniciar las notificaciones.': 'Impossible de démarrer les notifications.',
  'Notificaciones desactivadas.': 'Notifications désactivées.',
  'El permiso está bloqueado. Puedes habilitarlo en los ajustes del navegador.':
    'L’autorisation est bloquée. Vous pouvez l’activer dans les paramètres du navigateur.',
  'No se concedió permiso para mostrar notificaciones.': 'L’autorisation d’afficher les notifications a été refusée.',
  'No se pudo activar la configuración.': 'Impossible d’activer ce paramètre.',
  'El navegador no pudo mostrar la notificación; revisa sus permisos.':
    'Le navigateur n’a pas pu afficher la notification. Vérifiez ses autorisations.',
  'No se pudo guardar esta preferencia en el navegador.': 'Impossible d’enregistrer cette préférence dans le navigateur.',
  'No se pudo cerrar el canal de notificaciones.': 'Impossible de fermer le canal de notifications.',
  'El logo se actualizó; la foto anterior no pudo eliminarse del almacenamiento.':
    'Le logo a été mis à jour, mais l’ancienne photo n’a pas pu être supprimée du stockage.',
  'No se pudo guardar el logo.': 'Impossible d’enregistrer le logo.',
  'Elige una imagen JPG, PNG o WebP.': 'Choisissez une image JPG, PNG ou WebP.',
  'La imagen supera el límite de 5 MB.': 'L’image dépasse la limite de 5 Mo.',
  'No se encontró el perfil de empresa activo.': 'Le profil actif de l’entreprise est introuvable.',
  'No se pudo subir el logo.': 'Impossible de téléverser le logo.',
  'Solo un usuario con el correo confirmado puede publicar una opinión.':
    'Seul un utilisateur dont l’adresse e-mail est confirmée peut publier un avis.',
  'Tu opinión se publicó correctamente.': 'Votre avis a été publié.',
  'No se pudo publicar tu opinión.': 'Impossible de publier votre avis.',
  'Solo una cuenta de empresa confirmada puede crear encuestas.':
    'Seul un compte d’entreprise confirmé peut créer des sondages.',
  'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.':
    'Le profil de votre entreprise est introuvable. Reconnectez-vous ou contactez l’assistance.',
  'Agrega entre 2 y 5 opciones diferentes para publicar la encuesta.':
    'Ajoutez 2 à 5 choix différents pour publier le sondage.',
  'Encuesta publicada en el bloque de tu empresa.': 'Sondage publié dans l’espace de votre entreprise.',
  'Encuesta publicada para la comunidad.': 'Sondage publié dans la communauté.',
  'No se pudo guardar la encuesta.': 'Impossible d’enregistrer le sondage.',
  'Inicia sesión con un correo confirmado para responder.':
    'Connectez-vous avec une adresse e-mail confirmée pour répondre.',
  'Guardando tu respuesta...': 'Enregistrement de votre réponse...',
  'No se pudo guardar tu respuesta.': 'Impossible d’enregistrer votre réponse.',
  'No se pudo eliminar la encuesta.': 'Impossible de supprimer le sondage.',
  'No se pudo eliminar la opinión.': 'Impossible de supprimer l’avis.',
  'Agrega una descripción para completar el perfil público de tu empresa.':
    'Ajoutez une description pour compléter le profil public de votre entreprise.',
  'Aún no hay opiniones sobre tu empresa.': 'Aucun avis sur votre entreprise pour le moment.',
  'No hay reseñas que coincidan con tu búsqueda.': 'Aucun avis ne correspond à votre recherche.',
  'No se encontraron comentarios con estos filtros.': 'Aucun commentaire ne correspond à ces filtres.',
  'Aún no hay reseñas': 'Aucun avis pour le moment',
  'Sentimiento de clientes · {score}/100': 'Sentiment des clients · {score}/100',
  '1 reseña · {percent}% positivas': '1 avis · {percent} % positifs',
  '{count} reseñas · {percent}% positivas': '{count} avis · {percent} % positifs',
  '{score}/100 promedio': 'Moyenne : {score}/100',
  'Abrir empresa {brand}, calificación {score} de 100': 'Ouvrir {brand}, note de {score} sur 100',
  '{sentiment}: {count}': '{sentiment} : {count}',
  'Logo de {company}': 'Logo de {company}',
  'Logo de la empresa': 'Logo de l’entreprise',
  'Reseñas de {brand}': 'Avis sur {brand}',
  '{brand} ({category})': '{brand} ({category})',
  'Eliminar tu opinión de {brand}': 'Supprimer votre avis sur {brand}',
  'Eliminar encuesta: {question}': 'Supprimer le sondage : {question}',
  '{communityCount} comunidad · {companyCount} empresas':
    '{communityCount} communauté · {companyCount} entreprises',
  '{answers} respuestas en {surveys} encuestas': '{answers} réponses sur {surveys} sondages',
  'Tu respuesta está guardada; puedes cambiarla · {count} voto':
    'Votre réponse est enregistrée ; vous pouvez la modifier · {count} vote',
  'Tu respuesta está guardada; puedes cambiarla · {count} votos':
    'Votre réponse est enregistrée ; vous pouvez la modifier · {count} votes',
  '{count} voto · Elige una opción': '{count} vote · Choisissez une option',
  '{count} votos · Elige una opción': '{count} votes · Choisissez une option',
  '{rating} de 5 estrellas': '{rating} étoiles sur 5',
  'de 5 estrellas': 'sur 5 étoiles',
  '1 opinión publicada': '1 avis publié',
  '{count} opiniones publicadas': '{count} avis publiés',
  '1 reseña registrada': '1 avis enregistré',
  '{count} reseñas registradas': '{count} avis enregistrés',
  'Muy buena': 'Très bonne',
  'Buena': 'Bonne',
  'En desarrollo': 'En développement',
  'Necesita atención': 'À améliorer',
  'Sin categoría': 'Sans catégorie',
  'opiniones positivas': 'avis positifs',
  'reputación de clientes': 'réputation auprès des clients',
  '{brand} ofrece productos y servicios en la categoría {category}. Su desempeño se resume a partir de las experiencias compartidas por sus clientes.':
    '{brand} propose des produits et services dans la catégorie {category}. Ses performances sont résumées à partir des expériences partagées par ses clients.',
  'Acceso a la cuenta': 'Accès au compte',
  'Buscar comentarios': 'Rechercher des commentaires',
  'Buscar en las reseñas de esta empresa': 'Rechercher dans les avis de cette entreprise',
  'Filtrar por empresa': 'Filtrer par entreprise',
  'Filtrar por puntuación': 'Filtrer par note',
  'Lista de comentarios': 'Liste des commentaires',
  'Módulos principales': 'Modules principaux',
  'Opciones de configuración': 'Options des paramètres',
  'Panel de configuración': 'Panneau des paramètres',
  'Puntuación del 1 al 5': 'Note de 1 à 5',
  'Accesos principales': 'Accès principaux',
  '1 estrella': '1 étoile',
  '2 estrellas': '2 étoiles',
  '3 estrellas': '3 étoiles',
  '4 estrellas': '4 étoiles',
  '5 estrellas': '5 étoiles',
  '@usuario': '@pseudo',
  'https://ejemplo.com': 'https://exemple.fr'
});

Object.assign(uiTranslations.it, {
  'Usuario (@usuario)': 'Utente (@username)',
  'Debe ser único. Se guarda en minúsculas y sin espacios; puedes escribirlo con o sin @.':
    'Deve essere univoco. Viene salvato in minuscolo e senza spazi; puoi inserirlo con o senza @.',
  'Nombre comercial': 'Nome commerciale',
  'Personaliza la apariencia de la aplicación.': 'Personalizza l’aspetto dell’applicazione.',
  'ENCUESTAS': 'SONDAGGI',
  'Registra el perfil de tu empresa': 'Registra il profilo della tua azienda',
  'Crea tu perfil de usuario': 'Crea il tuo profilo utente',
  'Acceso correcto. Cargando tu perfil…': 'Accesso riuscito. Caricamento del profilo…',
  'Comprobando @{username}…': 'Verifica di @{username}…',
  'El @{username} ya está en uso. Elige otro.': '@{username} è già in uso. Scegline un altro.',
  'Supabase no encuentra is_username_available. Ejecuta completo supabase/schema.sql en SQL Editor y vuelve a intentarlo.':
    'Supabase non trova is_username_available. Esegui tutto supabase/schema.sql nell’editor SQL e riprova.',
  'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.':
    'L’account è stato creato, ma Supabase non ha eseguito l’accesso. Disattiva la conferma e-mail in Auth per abilitare l’accesso immediato.',
  'Cuenta creada. Iniciando sesión…': 'Account creato. Accesso in corso…',
  'No se pudo completar la solicitud.': 'Impossibile completare la richiesta.',
  'No se pudo guardar el perfil.': 'Impossibile salvare il profilo.',
  'No se pudieron actualizar las credenciales.': 'Impossibile aggiornare le credenziali.',
  'No se pudo actualizar el @usuario.': 'Impossibile aggiornare il nome utente.',
  'No se pudieron iniciar las notificaciones.': 'Impossibile avviare le notifiche.',
  'Notificaciones desactivadas.': 'Notifiche disattivate.',
  'El permiso está bloqueado. Puedes habilitarlo en los ajustes del navegador.':
    'L’autorizzazione è bloccata. Puoi abilitarla nelle impostazioni del browser.',
  'No se concedió permiso para mostrar notificaciones.': 'Non è stata concessa l’autorizzazione a mostrare le notifiche.',
  'No se pudo activar la configuración.': 'Impossibile attivare questa impostazione.',
  'El navegador no pudo mostrar la notificación; revisa sus permisos.':
    'Il browser non ha potuto mostrare la notifica. Controlla le autorizzazioni.',
  'No se pudo guardar esta preferencia en el navegador.': 'Impossibile salvare questa preferenza nel browser.',
  'No se pudo cerrar el canal de notificaciones.': 'Impossibile chiudere il canale delle notifiche.',
  'El logo se actualizó; la foto anterior no pudo eliminarse del almacenamiento.':
    'Il logo è stato aggiornato, ma non è stato possibile eliminare la foto precedente dallo spazio di archiviazione.',
  'No se pudo guardar el logo.': 'Impossibile salvare il logo.',
  'Elige una imagen JPG, PNG o WebP.': 'Scegli un’immagine JPG, PNG o WebP.',
  'La imagen supera el límite de 5 MB.': 'L’immagine supera il limite di 5 MB.',
  'No se encontró el perfil de empresa activo.': 'Profilo aziendale attivo non trovato.',
  'No se pudo subir el logo.': 'Impossibile caricare il logo.',
  'Solo un usuario con el correo confirmado puede publicar una opinión.':
    'Solo un utente con e-mail confermata può pubblicare un’opinione.',
  'Tu opinión se publicó correctamente.': 'La tua opinione è stata pubblicata.',
  'No se pudo publicar tu opinión.': 'Impossibile pubblicare la tua opinione.',
  'Solo una cuenta de empresa confirmada puede crear encuestas.':
    'Solo un account aziendale confermato può creare sondaggi.',
  'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.':
    'Profilo aziendale non trovato. Accedi di nuovo o contatta l’assistenza.',
  'Agrega entre 2 y 5 opciones diferentes para publicar la encuesta.':
    'Aggiungi da 2 a 5 opzioni diverse per pubblicare il sondaggio.',
  'Encuesta publicada en el bloque de tu empresa.': 'Sondaggio pubblicato nella sezione della tua azienda.',
  'Encuesta publicada para la comunidad.': 'Sondaggio pubblicato nella comunità.',
  'No se pudo guardar la encuesta.': 'Impossibile salvare il sondaggio.',
  'Inicia sesión con un correo confirmado para responder.':
    'Accedi con un indirizzo e-mail confermato per rispondere.',
  'Guardando tu respuesta...': 'Salvataggio della tua risposta...',
  'No se pudo guardar tu respuesta.': 'Impossibile salvare la tua risposta.',
  'No se pudo eliminar la encuesta.': 'Impossibile eliminare il sondaggio.',
  'No se pudo eliminar la opinión.': 'Impossibile eliminare l’opinione.',
  'Agrega una descripción para completar el perfil público de tu empresa.':
    'Aggiungi una descrizione per completare il profilo pubblico della tua azienda.',
  'Aún no hay opiniones sobre tu empresa.': 'Non ci sono ancora opinioni sulla tua azienda.',
  'No hay reseñas que coincidan con tu búsqueda.': 'Nessuna recensione corrisponde alla ricerca.',
  'No se encontraron comentarios con estos filtros.': 'Nessun commento corrisponde a questi filtri.',
  'Aún no hay reseñas': 'Nessuna recensione disponibile',
  'Sentimiento de clientes · {score}/100': 'Opinioni dei clienti · {score}/100',
  '1 reseña · {percent}% positivas': '1 recensione · {percent}% positive',
  '{count} reseñas · {percent}% positivas': '{count} recensioni · {percent}% positive',
  '{score}/100 promedio': 'Media: {score}/100',
  'Abrir empresa {brand}, calificación {score} de 100': 'Apri {brand}, valutazione {score} su 100',
  '{sentiment}: {count}': '{sentiment}: {count}',
  'Logo de {company}': 'Logo di {company}',
  'Logo de la empresa': 'Logo aziendale',
  'Reseñas de {brand}': 'Recensioni su {brand}',
  '{brand} ({category})': '{brand} ({category})',
  'Eliminar tu opinión de {brand}': 'Elimina la tua opinione su {brand}',
  'Eliminar encuesta: {question}': 'Elimina sondaggio: {question}',
  '{communityCount} comunidad · {companyCount} empresas':
    '{communityCount} comunità · {companyCount} aziende',
  '{answers} respuestas en {surveys} encuestas': '{answers} risposte in {surveys} sondaggi',
  'Tu respuesta está guardada; puedes cambiarla · {count} voto':
    'La risposta è salvata; puoi modificarla · {count} voto',
  'Tu respuesta está guardada; puedes cambiarla · {count} votos':
    'La risposta è salvata; puoi modificarla · {count} voti',
  '{count} voto · Elige una opción': '{count} voto · Scegli un’opzione',
  '{count} votos · Elige una opción': '{count} voti · Scegli un’opzione',
  '{rating} de 5 estrellas': '{rating} stelle su 5',
  'de 5 estrellas': 'su 5 stelle',
  '1 opinión publicada': '1 opinione pubblicata',
  '{count} opiniones publicadas': '{count} opinioni pubblicate',
  '1 reseña registrada': '1 recensione inviata',
  '{count} reseñas registradas': '{count} recensioni inviate',
  'Muy buena': 'Molto buona',
  'Buena': 'Buona',
  'En desarrollo': 'In crescita',
  'Necesita atención': 'Da migliorare',
  'Sin categoría': 'Senza categoria',
  'opiniones positivas': 'opinioni positive',
  'reputación de clientes': 'reputazione presso i clienti',
  '{brand} ofrece productos y servicios en la categoría {category}. Su desempeño se resume a partir de las experiencias compartidas por sus clientes.':
    '{brand} offre prodotti e servizi nella categoria {category}. Il rendimento è riassunto in base alle esperienze condivise dai clienti.',
  'Acceso a la cuenta': 'Accesso all’account',
  'Buscar comentarios': 'Cerca commenti',
  'Buscar en las reseñas de esta empresa': 'Cerca nelle recensioni di questa azienda',
  'Filtrar por empresa': 'Filtra per azienda',
  'Filtrar por puntuación': 'Filtra per valutazione',
  'Lista de comentarios': 'Elenco dei commenti',
  'Módulos principales': 'Moduli principali',
  'Opciones de configuración': 'Opzioni delle impostazioni',
  'Panel de configuración': 'Pannello delle impostazioni',
  'Puntuación del 1 al 5': 'Valutazione da 1 a 5',
  '1 estrella': '1 stella',
  '2 estrellas': '2 stelle',
  '3 estrellas': '3 stelle',
  '4 estrellas': '4 stelle',
  '5 estrellas': '5 stelle',
  '@usuario': '@username',
  'https://ejemplo.com': 'https://esempio.it'
});

Object.assign(uiTranslations.en, {
  'Crea tu perfil de Comunidad': 'Create your Community profile',
  'Consulta alertas dentro de StudioMCD y recibe avisos del navegador si autorizas las notificaciones.':
    'View alerts in StudioMCD and receive browser notifications if you allow them.',
  'Historial de alertas': 'Alert history',
  'Limpiar historial': 'Clear history',
  'Las alertas se conservan aquí aunque el navegador no tenga permiso.':
    'Alerts remain available here even if browser permission is denied.',
  'Las alertas se guardan en la aplicación; activa el permiso para recibir avisos del navegador.':
    'Alerts are saved in the app; allow browser notifications to receive them.',
  'El permiso está pendiente. El historial de alertas sigue disponible aquí.':
    'Permission is pending. Your alert history remains available here.',
  'No se concedió permiso para mostrar notificaciones. El historial sigue disponible aquí.':
    'Notification permission was not granted. Your alert history remains available here.',
  'Aún no hay alertas registradas.': 'No alerts yet.',
  'No se pudo guardar el historial de alertas en este navegador.':
    'Could not save alert history in this browser.',
  'No se pudo conectar a las actualizaciones en tiempo real. Revisa la publicación Realtime de Supabase.':
    'Could not connect to real-time updates. Check the Supabase Realtime publication.',
  'Reseña negativa recibida': 'Negative review received',
  'Caída de reputación o puntaje': 'Reputation or score drop',
  'El puntaje promedio de {company} bajó de {previous}/100 a {current}/100 tras una nueva opinión.':
    '{company}’s average score fell from {previous}/100 to {current}/100 after a new review.',
  'Sugerencia estratégica para {company}': 'Strategic suggestion for {company}',
  'Construye una estrategia guiada a partir del objetivo, los drivers y las reseñas de esta marca.':
    'Build a guided strategy from this brand’s objective, drivers, and reviews.',
  '1. Objetivo de campaña': '1. Campaign objective',
  '2. Canal / enfoque': '2. Channel / approach',
  'Recomendación automática': 'Automatic recommendation',
  'Redes sociales y testimonios': 'Social media and testimonials',
  'Anuncios y captación': 'Ads and acquisition',
  'Página de venta y educación': 'Sales page and education',
  'Email, fidelización y referidos': 'Email, loyalty, and referrals',
  'Atención y experiencia': 'Service and experience',
  'Estrategia guiada': 'Guided strategy',
  'Canal y enfoque recomendado': 'Recommended channel and approach',
  'Objetivo: {objective}': 'Objective: {objective}',
  'Mensaje central': 'Core message',
  'Atrae nuevos clientes: ': 'Attract new customers: ',
  'Facilita la decisión de compra: ': 'Make the purchase decision easier: ',
  'Fortalece la relación con tus clientes: ': 'Strengthen customer relationships: ',
  'Presenta la propuesta al mercado: ': 'Introduce the offer to the market: ',
  'Mejoramos cada detalle para que tu experiencia con {company} sea más simple y confiable.':
    'We improve every detail to make your experience with {company} simpler and more reliable.',
  'Pregunta a clientes potenciales qué atributo de {category} valoran más antes de definir la promesa de {company}.':
    'Ask prospective customers which {category} attribute they value most before defining {company}’s promise.',
  'Compra con confianza: {company} comunica condiciones claras y respaldo verificable.':
    'Buy with confidence: {company} offers clear terms and verifiable support.',
  'Conoce experiencias reales de clientes que ya eligieron {company}.':
    'Explore real experiences from customers who chose {company}.',
  'Compara beneficios, precio y garantía de {company} antes de decidir.':
    'Compare {company}’s benefits, price, and warranty before deciding.',
  'Gracias por elegir {company}: vuelve y disfruta un beneficio pensado para ti.':
    'Thanks for choosing {company}: come back for a benefit designed for you.',
  'Publica tres piezas con {channel} que muestren una experiencia real de {company}; orienta el llamado a {objective} y mide respuestas y clics.':
    'Publish three {channel} posts showing a real {company} experience; tailor the call to {objective} and track responses and clicks.',
  'Prueba dos anuncios de {company} para {category} con una propuesta y llamado a {objective}; compara costo por resultado al séptimo día.':
    'Test two {company} ads for {category} with a clear offer and {objective} call to action; compare cost per result after seven days.',
  'Ajusta la página de {company} con beneficios, condiciones y preguntas frecuentes; alinea el llamado a {objective} y mide conversiones.':
    'Update {company}’s page with benefits, terms, and FAQs; align its call to action with {objective} and track conversions.',
  'Envía a clientes de {company} una secuencia breve con un beneficio y referido para {objective}; mide recompra y recomendaciones.':
    'Send {company} customers a short sequence with a benefit and referral for {objective}; track repeat purchases and referrals.',
  'Corrige una fricción repetida de {company} y comunica la mejora en cada punto de atención; mide satisfacción y reclamos durante dos semanas.':
    'Fix a recurring {company} issue and communicate the improvement at every service touchpoint; track satisfaction and complaints for two weeks.',
  'Mapa comparativo de desempeño': 'Comparative performance map',
  'Gráfico radar comparativo de {companyA} y {companyB}': 'Comparative radar chart for {companyA} and {companyB}',
  'Ganador por categoría': 'Category winner',
  'Ganador por categoría: {company}': 'Category winner: {company}',
  'Empate por categoría': 'Category tie',
  'Balance neto: {difference} {unit} · Indicadores favorables {winsA}–{winsB}':
    'Net balance: {difference} {unit} · Favorable metrics {winsA}–{winsB}',
  'Brecha exacta: {difference} {unit}': 'Exact gap: {difference} {unit}',
  'Ventaja diferencial y área a vigilar': 'Differentiating advantage and area to watch',
  'Ventaja diferencial: {metric} · +{difference} puntos': 'Differentiating advantage: {metric} · +{difference} points',
  'Ventaja diferencial: sin una brecha positiva.': 'Differentiating advantage: no positive gap.',
  'Área a vigilar: {metric} · {difference} puntos detrás': 'Area to watch: {metric} · {difference} points behind',
  'Área a vigilar: no hay rezagos frente al competidor en estos indicadores.':
    'Area to watch: no gaps against the competitor in these metrics.',
  'Conclusión ejecutiva · Cómo superar al competidor': 'Executive conclusion · How to outperform the competitor',
  'No hay una ventaja global clara. {company} puede diferenciarse priorizando esta acción: {action}':
    'There is no clear overall leader. {company} can stand out by prioritizing this action: {action}',
  '{company} puede recortar la brecha con {opponent} mejorando {metric} ({difference} puntos): {action}':
    '{company} can close the gap with {opponent} by improving {metric} ({difference} points): {action}',
  '{company} mantiene una posición competitiva. Refuerza su ventaja en {metric} con pruebas y seguimiento mensual.':
    '{company} remains competitive. Reinforce its advantage in {metric} with testing and monthly tracking.',
  'Prueba una propuesta diferenciadora en un segmento concreto y mide su resultado antes de escalar.':
    'Test a differentiated offer with a focused segment and measure the result before scaling.',
  'Confianza Percibida': 'Perceived trust',
  'Decisión Racional vs. Impulsiva': 'Rational vs. impulsive decision',
  'Lealtad Emocional': 'Emotional loyalty',
  'Puntuación': 'Score',
  'Café': 'Coffee',
  'Joyería': 'Jewelry',
  'Gráfica y diseño': 'Graphic design',
  'Alimentos': 'Food',
  'Color de fondo del logo': 'Logo background color',
  'Colores de fondo predefinidos': 'Predefined background colors',
  'Color del rubro': 'Category color',
  'Azul': 'Blue',
  'Ámbar': 'Amber',
  'Guardar logo y color': 'Save logo and color',
  'Resumen Ejecutivo': 'Executive summary',
  'CIERRE ESTRATÉGICO': 'STRATEGIC WRAP-UP',
  'Indicadores clave y diagnóstico listo para compartir con tu equipo.':
    'Key metrics and a diagnosis ready to share with your team.',
  'Copiar diagnóstico': 'Copy diagnosis',
  'Diagnóstico copiado al portapapeles.': 'Diagnosis copied to clipboard.',
  'No se pudo copiar el diagnóstico. Revisa los permisos del navegador.':
    'Could not copy the diagnosis. Check your browser permissions.',
  'Puntuación general: {score}': 'Overall score: {score}',
  'Volumen de reseñas: {count}': 'Review volume: {count}',
  'Opiniones positivas: {percent}': 'Positive reviews: {percent}',
  'Driver más fuerte: {driver}': 'Strongest driver: {driver}',
  'Principal área a vigilar: {driver}': 'Main area to watch: {driver}',
  'Objetivo de campaña: {objective}': 'Campaign objective: {objective}',
  'Próxima acción: {action}': 'Next action: {action}',
  'Reseñas registradas': 'Reviews recorded',
  'Driver más fuerte': 'Strongest driver',
  'Área a vigilar': 'Area to watch',
  'Crea una pregunta y agrega opciones separadas por comas.':
    'Create a question and add comma-separated options.',
  'Solo las cuentas de Comunidad o Empresa pueden crear encuestas.':
    'Only Community or Company accounts can create surveys.',
  'No hay datos suficientes para detectar un driver.':
    'There is not enough data to detect a driver.'
});

Object.assign(uiTranslations['zh-CN'], {
  'Crea tu perfil de Comunidad': '创建社区账户',
  'Consulta alertas dentro de StudioMCD y recibe avisos del navegador si autorizas las notificaciones.':
    '在 StudioMCD 中查看提醒，并在授权后接收浏览器通知。',
  'Historial de alertas': '提醒记录', 'Limpiar historial': '清除记录',
  'Las alertas se conservan aquí aunque el navegador no tenga permiso.': '即使浏览器未授权，提醒仍会保存在这里。',
  'Estrategia guiada': '策略向导', 'Canal y enfoque recomendado': '推荐渠道与方向',
  'Mensaje central': '核心信息', 'Mapa comparativo de desempeño': '表现对比图',
  'Ganador por categoría': '分类领先者', 'Empate por categoría': '分类平局',
  'Ventaja diferencial y área a vigilar': '差异优势与关注领域',
  'Conclusión ejecutiva · Cómo superar al competidor': '执行结论 · 如何超越竞争对手',
  'Resumen Ejecutivo': '执行摘要', 'CIERRE ESTRATÉGICO': '战略总结',
  'Copiar diagnóstico': '复制诊断',   'Diagnóstico copiado al portapapeles.': '诊断已复制。',
  'Color de fondo del logo': '标志背景色', 'Colores de fondo predefinidos': '预设背景色',
  'Guardar logo y color': '保存标志和颜色', 'Café': '咖啡', 'Joyería': '珠宝',
  'Gráfica y diseño': '平面设计', 'Alimentos': '食品',
  'Color del rubro': '行业配色', 'Azul': '蓝色', 'Ámbar': '琥珀色',
  'Construye una estrategia guiada a partir del objetivo, los drivers y las reseñas de esta marca.':
    '根据目标、购买驱动因素和评价，为品牌制定分步策略。',
  '1. Objetivo de campaña': '1. 营销目标', '2. Canal / enfoque': '2. 渠道 / 方向',
  'Recomendación automática': '自动推荐', 'Redes sociales y testimonios': '社交媒体与客户评价',
  'Anuncios y captación': '广告与获客', 'Página de venta y educación': '销售页面与产品教育',
  'Email, fidelización y referidos': '邮件、客户忠诚与推荐', 'Atención y experiencia': '服务与体验',
  'Canal y enfoque recomendado': '推荐渠道与方向', 'Objetivo: {objective}': '目标：{objective}',
  'Atrae nuevos clientes: ': '吸引新客户：', 'Facilita la decisión de compra: ': '促进购买决策：',
  'Fortalece la relación con tus clientes: ': '加强客户关系：', 'Presenta la propuesta al mercado: ': '向市场介绍产品：',
  'Compra con confianza: {company} comunica condiciones claras y respaldo verificable.':
    '放心购买：{company}提供清晰的交易条件和可验证的保障。',
  'Conoce experiencias reales de clientes que ya eligieron {company}.':
    '了解选择了{company}的客户的真实体验。',
  'Compara beneficios, precio y garantía de {company} antes de decidir.':
    '决策前比较{company}的优势、价格和保修。',
  'Gracias por elegir {company}: vuelve y disfruta un beneficio pensado para ti.':
    '感谢选择{company}：再次光临即可享受专属优惠。',
  'Mapa comparativo de desempeño': '表现对比图',
  'Balance neto: {difference} {unit} · Indicadores favorables {winsA}–{winsB}':
    '净差：{difference}{unit} · 指标优势 {winsA}–{winsB}',
  'Brecha exacta: {difference} {unit}': '精确差距：{difference}{unit}',
  'Ventaja diferencial: {metric} · +{difference} puntos': '差异优势：{metric} · +{difference}分',
  'Ventaja diferencial: sin una brecha positiva.': '差异优势：暂无正向差距。',
  'Área a vigilar: {metric} · {difference} puntos detrás': '关注领域：{metric} · 落后{difference}分',
  'Área a vigilar: no hay rezagos frente al competidor en estos indicadores.': '关注领域：这些指标目前没有落后于竞争对手。',
  'Conclusión ejecutiva · Cómo superar al competidor': '执行结论 · 如何超越竞争对手',
  'Resumen Ejecutivo': '执行摘要', 'CIERRE ESTRATÉGICO': '战略总结',
  'Copiar diagnóstico': '复制诊断', 'Diagnóstico copiado al portapapeles.': '诊断已复制。',
  'Puntuación general: {score}': '总体评分：{score}', 'Volumen de reseñas: {count}': '评价数量：{count}',
  'Opiniones positivas: {percent}': '正面评价：{percent}', 'Driver más fuerte: {driver}': '最强购买驱动：{driver}',
  'Principal área a vigilar: {driver}': '主要关注领域：{driver}', 'Objetivo de campaña: {objective}': '营销目标：{objective}',
  'Próxima acción: {action}': '下一步行动：{action}', 'Reseñas registradas': '已记录评价',
  'Driver más fuerte': '最强购买驱动', 'Área a vigilar': '关注领域',
  'Crea tu perfil de Comunidad': '创建社区账户',
  'Solo las cuentas de Comunidad o Empresa pueden crear encuestas.':
    '仅社区或企业账户可以创建调查。',
  'Reseña negativa recibida': '收到负面评价', 'Caída de reputación o puntaje': '声誉或评分下降',
  'Sugerencia estratégica para {company}': '{company} 的策略建议',
  'El puntaje promedio de {company} bajó de {previous}/100 a {current}/100 tras una nueva opinión.':
    '{company}收到新评价后，平均评分从{previous}/100降至{current}/100。'
});

Object.assign(uiTranslations.fr, {
  'Crea tu perfil de Comunidad': 'Créer votre profil Communauté',
  'Consulta alertas dentro de StudioMCD y recibe avisos del navegador si autorizas las notificaciones.':
    'Consultez les alertes dans StudioMCD et recevez des notifications du navigateur si vous les autorisez.',
  'Historial de alertas': 'Historique des alertes', 'Limpiar historial': 'Effacer l’historique',
  'Las alertas se conservan aquí aunque el navegador no tenga permiso.':
    'Les alertes restent disponibles ici même sans autorisation du navigateur.',
  'Estrategia guiada': 'Stratégie guidée', 'Canal y enfoque recomendado': 'Canal et approche recommandés',
  'Mensaje central': 'Message principal', 'Mapa comparativo de desempeño': 'Carte comparative des performances',
  'Ganador por categoría': 'Gagnant par catégorie', 'Empate por categoría': 'Égalité par catégorie',
  'Ventaja diferencial y área a vigilar': 'Avantage distinctif et point de vigilance',
  'Conclusión ejecutiva · Cómo superar al competidor': 'Conclusion exécutive · Dépasser le concurrent',
  'Resumen Ejecutivo': 'Résumé exécutif', 'CIERRE ESTRATÉGICO': 'SYNTHÈSE STRATÉGIQUE',
  'Copiar diagnóstico': 'Copier le diagnostic', 'Diagnóstico copiado al portapapeles.': 'Diagnostic copié.',
  'Color de fondo del logo': 'Couleur de fond du logo', 'Colores de fondo predefinidos': 'Couleurs de fond prédéfinies',
  'Guardar logo y color': 'Enregistrer le logo et la couleur',
  'Café': 'Café', 'Joyería': 'Bijouterie', 'Gráfica y diseño': 'Graphisme et design', 'Alimentos': 'Alimentation',
  'Color del rubro': 'Couleur de la catégorie', 'Azul': 'Bleu', 'Ámbar': 'Ambre',
  'Construye una estrategia guiada a partir del objetivo, los drivers y las reseñas de esta marca.':
    'Construisez une stratégie guidée à partir de l’objectif, des leviers et des avis de la marque.',
  '1. Objetivo de campaña': '1. Objectif de campagne', '2. Canal / enfoque': '2. Canal / approche',
  'Recomendación automática': 'Recommandation automatique', 'Redes sociales y testimonios': 'Réseaux sociaux et témoignages',
  'Anuncios y captación': 'Publicités et acquisition', 'Página de venta y educación': 'Page de vente et information',
  'Email, fidelización y referidos': 'E-mail, fidélisation et recommandations', 'Atención y experiencia': 'Service et expérience',
  'Canal y enfoque recomendado': 'Canal et approche recommandés', 'Objetivo: {objective}': 'Objectif : {objective}',
  'Atrae nuevos clientes: ': 'Attirez de nouveaux clients : ', 'Facilita la decisión de compra: ': 'Facilitez la décision d’achat : ',
  'Fortalece la relación con tus clientes: ': 'Renforcez la relation client : ', 'Presenta la propuesta al mercado: ': 'Présentez l’offre au marché : ',
  'Compra con confianza: {company} comunica condiciones claras y respaldo verificable.':
    'Achetez en confiance : {company} présente des conditions claires et des garanties vérifiables.',
  'Conoce experiencias reales de clientes que ya eligieron {company}.':
    'Découvrez les expériences réelles des clients qui ont choisi {company}.',
  'Compara beneficios, precio y garantía de {company} antes de decidir.':
    'Comparez les avantages, le prix et la garantie de {company} avant de décider.',
  'Gracias por elegir {company}: vuelve y disfruta un beneficio pensado para ti.':
    'Merci d’avoir choisi {company} : revenez profiter d’un avantage conçu pour vous.',
  'Mapa comparativo de desempeño': 'Carte comparative des performances',
  'Balance neto: {difference} {unit} · Indicadores favorables {winsA}–{winsB}':
    'Écart net : {difference} {unit} · Indicateurs favorables {winsA}–{winsB}',
  'Brecha exacta: {difference} {unit}': 'Écart exact : {difference} {unit}',
  'Ventaja diferencial: {metric} · +{difference} puntos': 'Avantage distinctif : {metric} · +{difference} points',
  'Ventaja diferencial: sin una brecha positiva.': 'Avantage distinctif : aucun écart positif.',
  'Área a vigilar: {metric} · {difference} puntos detrás': 'Point de vigilance : {metric} · {difference} points de retard',
  'Área a vigilar: no hay rezagos frente al competidor en estos indicadores.':
    'Point de vigilance : aucun retard sur ces indicateurs face au concurrent.',
  'Puntuación general: {score}': 'Score général : {score}', 'Volumen de reseñas: {count}': 'Nombre d’avis : {count}',
  'Opiniones positivas: {percent}': 'Avis positifs : {percent}', 'Driver más fuerte: {driver}': 'Levier le plus fort : {driver}',
  'Principal área a vigilar: {driver}': 'Principal point de vigilance : {driver}',
  'Objetivo de campaña: {objective}': 'Objectif de campagne : {objective}', 'Próxima acción: {action}': 'Prochaine action : {action}',
  'Reseñas registradas': 'Avis enregistrés', 'Driver más fuerte': 'Levier le plus fort', 'Área a vigilar': 'Point de vigilance',
  'El puntaje promedio de {company} bajó de {previous}/100 a {current}/100 tras una nueva opinión.':
    'Le score moyen de {company} est passé de {previous}/100 à {current}/100 après un nouvel avis.',
  'Prueba una propuesta diferenciadora en un segmento concreto y mide su resultado antes de escalar.':
    'Testez une offre différenciante sur un segment ciblé et mesurez le résultat avant de l’élargir.',
  'Solo las cuentas de Comunidad o Empresa pueden crear encuestas.':
    'Seuls les comptes Communauté ou Entreprise peuvent créer des sondages.',
  'Reseña negativa recibida': 'Avis négatif reçu', 'Caída de reputación o puntaje': 'Baisse de réputation ou de score',
  'Sugerencia estratégica para {company}': 'Suggestion stratégique pour {company}'
});

Object.assign(uiTranslations.it, {
  'Crea tu perfil de Comunidad': 'Crea il tuo profilo Community',
  'Consulta alertas dentro de StudioMCD y recibe avisos del navegador si autorizas las notificaciones.':
    'Consulta gli avvisi in StudioMCD e ricevi notifiche del browser se le autorizzi.',
  'Historial de alertas': 'Cronologia degli avvisi', 'Limpiar historial': 'Cancella cronologia',
  'Las alertas se conservan aquí aunque el navegador no tenga permiso.':
    'Gli avvisi restano disponibili qui anche senza autorizzazione del browser.',
  'Estrategia guiada': 'Strategia guidata', 'Canal y enfoque recomendado': 'Canale e approccio consigliati',
  'Mensaje central': 'Messaggio centrale', 'Mapa comparativo de desempeño': 'Mappa comparativa delle prestazioni',
  'Ganador por categoría': 'Vincitore per categoria', 'Empate por categoría': 'Parità per categoria',
  'Ventaja diferencial y área a vigilar': 'Vantaggio distintivo e area da monitorare',
  'Conclusión ejecutiva · Cómo superar al competidor': 'Conclusione esecutiva · Come superare il concorrente',
  'Resumen Ejecutivo': 'Riepilogo esecutivo', 'CIERRE ESTRATÉGICO': 'SINTESI STRATEGICA',
  'Copiar diagnóstico': 'Copia diagnosi', 'Diagnóstico copiado al portapapeles.': 'Diagnosi copiata.',
  'Color de fondo del logo': 'Colore di sfondo del logo', 'Colores de fondo predefinidos': 'Colori di sfondo predefiniti',
  'Guardar logo y color': 'Salva logo e colore',
  'Café': 'Caffè', 'Joyería': 'Gioielleria', 'Gráfica y diseño': 'Grafica e design', 'Alimentos': 'Alimentari',
  'Color del rubro': 'Colore della categoria', 'Azul': 'Blu', 'Ámbar': 'Ambra',
  'Construye una estrategia guiada a partir del objetivo, los drivers y las reseñas de esta marca.':
    'Costruisci una strategia guidata in base all’obiettivo, ai driver e alle recensioni del marchio.',
  '1. Objetivo de campaña': '1. Obiettivo della campagna', '2. Canal / enfoque': '2. Canale / approccio',
  'Recomendación automática': 'Consiglio automatico', 'Redes sociales y testimonios': 'Social media e testimonianze',
  'Anuncios y captación': 'Annunci e acquisizione', 'Página de venta y educación': 'Pagina di vendita e informazione',
  'Email, fidelización y referidos': 'E-mail, fidelizzazione e referral', 'Atención y experiencia': 'Assistenza ed esperienza',
  'Canal y enfoque recomendado': 'Canale e approccio consigliati', 'Objetivo: {objective}': 'Obiettivo: {objective}',
  'Atrae nuevos clientes: ': 'Attira nuovi clienti: ', 'Facilita la decisión de compra: ': 'Facilita la decisione d’acquisto: ',
  'Fortalece la relación con tus clientes: ': 'Rafforza il rapporto con i clienti: ', 'Presenta la propuesta al mercado: ': 'Presenta l’offerta al mercato: ',
  'Compra con confianza: {company} comunica condiciones claras y respaldo verificable.':
    'Acquista in fiducia: {company} comunica condizioni chiare e garanzie verificabili.',
  'Conoce experiencias reales de clientes que ya eligieron {company}.':
    'Scopri le esperienze reali dei clienti che hanno scelto {company}.',
  'Compara beneficios, precio y garantía de {company} antes de decidir.':
    'Confronta vantaggi, prezzo e garanzia di {company} prima di decidere.',
  'Gracias por elegir {company}: vuelve y disfruta un beneficio pensado para ti.':
    'Grazie per aver scelto {company}: torna e approfitta di un vantaggio pensato per te.',
  'Mapa comparativo de desempeño': 'Mappa comparativa delle prestazioni',
  'Balance neto: {difference} {unit} · Indicadores favorables {winsA}–{winsB}':
    'Bilancio netto: {difference} {unit} · Indicatori favorevoli {winsA}–{winsB}',
  'Brecha exacta: {difference} {unit}': 'Divario esatto: {difference} {unit}',
  'Ventaja diferencial: {metric} · +{difference} puntos': 'Vantaggio distintivo: {metric} · +{difference} punti',
  'Ventaja diferencial: sin una brecha positiva.': 'Vantaggio distintivo: nessun divario positivo.',
  'Área a vigilar: {metric} · {difference} puntos detrás': 'Area da monitorare: {metric} · {difference} punti indietro',
  'Área a vigilar: no hay rezagos frente al competidor en estos indicadores.':
    'Area da monitorare: nessun ritardo rispetto al concorrente su questi indicatori.',
  'Puntuación general: {score}': 'Punteggio generale: {score}', 'Volumen de reseñas: {count}': 'Numero di recensioni: {count}',
  'Opiniones positivas: {percent}': 'Recensioni positive: {percent}', 'Driver más fuerte: {driver}': 'Driver più forte: {driver}',
  'Principal área a vigilar: {driver}': 'Principale area da monitorare: {driver}',
  'Objetivo de campaña: {objective}': 'Obiettivo della campagna: {objective}', 'Próxima acción: {action}': 'Prossima azione: {action}',
  'Reseñas registradas': 'Recensioni registrate', 'Driver más fuerte': 'Driver più forte', 'Área a vigilar': 'Area da monitorare',
  'El puntaje promedio de {company} bajó de {previous}/100 a {current}/100 tras una nueva opinión.':
    'Il punteggio medio di {company} è sceso da {previous}/100 a {current}/100 dopo una nuova recensione.',
  'Prueba una propuesta diferenciadora en un segmento concreto y mide su resultado antes de escalar.':
    'Prova un’offerta distintiva su un segmento specifico e misura il risultato prima di ampliarla.',
  'Solo las cuentas de Comunidad o Empresa pueden crear encuestas.':
    'Solo gli account Community o Azienda possono creare sondaggi.',
  'Reseña negativa recibida': 'Recensione negativa ricevuta', 'Caída de reputación o puntaje': 'Calo della reputazione o del punteggio',
  'Sugerencia estratégica para {company}': 'Suggerimento strategico per {company}'
});

const accountLifecycleTranslations = {
  en: {
    'Nombre de la comunidad': 'Community name',
    'Preparando pregunta de desafío…': 'Preparing security question…',
    'Elige y responde una pregunta de desafío.': 'Choose and answer a security question.',
    'Pregunta de desafío': 'Security question',
    'Elige una pregunta': 'Choose a question',
    '¿Cuál fue el nombre de tu primera mascota?': 'What was the name of your first pet?',
    '¿En qué ciudad naciste?': 'In which city were you born?',
    '¿Cuál era tu apodo de infancia?': 'What was your childhood nickname?',
    '¿Cómo se llamaba tu primera escuela?': 'What was the name of your first school?',
    'Respuesta': 'Answer',
    'Configura tu pregunta de desafío': 'Set up your security question',
    'Necesitarás la respuesta para cambiar o recuperar tu contraseña, y para confirmar la eliminación de la cuenta.':
      'You will need the answer to change or recover your password and to confirm account deletion.',
    'Guardar pregunta de desafío': 'Save security question',
    'Responde tu pregunta de desafío para cambiar la contraseña': 'Answer your security question to change your password',
    'Pregunta de desafío registrada: {question}': 'Security question: {question}',
    'Responde la pregunta de desafío antes de cambiar la contraseña.':
      'Answer your security question before changing your password.',
    'Eliminar cuenta': 'Delete account',
    'Esta acción es permanente. Se eliminarán tu perfil, tus reseñas y tus encuestas.':
      'This action is permanent. Your profile, reviews, and surveys will be deleted.',
    'Escribe ELIMINAR para confirmar': 'Type DELETE to confirm',
    'Motivo de abandono': 'Reason for leaving',
    'Selecciona un motivo': 'Choose a reason',
    'Ya no necesito la plataforma': 'I no longer need the platform',
    'Problemas técnicos': 'Technical issues',
    'No encuentro lo que necesito': 'I cannot find what I need',
    'Preocupaciones de privacidad': 'Privacy concerns',
    'Cierre o cambio de negocio': 'Business closed or changed',
    'Otro motivo': 'Other reason',
    '¿Qué podríamos mejorar?': 'What could we improve?',
    'Respuesta de desafío': 'Security answer',
    'Eliminar mi cuenta permanentemente': 'Permanently delete my account',
    'Este correo ya está registrado. Inicia sesión o usa otro correo.':
      'This email is already registered. Sign in or use another email.',
    'Configura primero una pregunta de desafío en la sección Cuenta.':
      'First set up a security question in the Account section.',
    'La respuesta de desafío no es correcta.': 'The security answer is incorrect.',
    'La pregunta de desafío ya está configurada.': 'The security question is already set up.',
    'La pregunta de desafío se guardó correctamente.': 'Security question saved successfully.',
    'Responde la pregunta de desafío para cambiar tu contraseña.':
      'Answer your security question to change your password.',
    'Escribe ELIMINAR exactamente para continuar.': 'Type DELETE exactly to continue.',
    'Completa el motivo y la sugerencia de mejora para continuar.':
      'Provide a reason and a suggestion for improvement to continue.',
    'Tu cuenta se eliminó correctamente.': 'Your account was deleted successfully.',
    'No se pudo contactar el servicio de seguridad de cuenta. Verifica que la función account-security esté desplegada.':
      'Could not reach the account security service. Make sure the account-security function is deployed.',
    'No se pudo guardar la pregunta de desafío.': 'Could not save the security question.',
    'No se pudo eliminar la cuenta.': 'Could not delete the account.',
    'No se encontró el perfil de la cuenta.': 'Account profile was not found.',
    'La cuenta se eliminó, pero algunos recursos asociados no pudieron limpiarse.':
      'The account was deleted, but some associated resources could not be cleaned up.',
    'Tus encuestas finalizadas': 'Your ended surveys',
    'Finaliza en: {time}': 'Ends in: {time}',
    'Encuesta cerrada': 'Survey closed',
    'El plazo para responder esta encuesta terminó.': 'The response period for this survey has ended.'
  },
  'zh-CN': {
    'Nombre de la comunidad': '社区名称',
    'Preparando pregunta de desafío…': '正在准备安全问题…',
    'Elige y responde una pregunta de desafío.': '请选择并回答一个安全问题。',
    'Pregunta de desafío': '安全问题',
    'Elige una pregunta': '选择一个问题',
    '¿Cuál fue el nombre de tu primera mascota?': '你的第一只宠物叫什么名字？',
    '¿En qué ciudad naciste?': '你出生在哪个城市？',
    '¿Cuál era tu apodo de infancia?': '你小时候的昵称是什么？',
    '¿Cómo se llamaba tu primera escuela?': '你的第一所学校叫什么名字？',
    'Respuesta': '答案',
    'Configura tu pregunta de desafío': '设置安全问题',
    'Necesitarás la respuesta para cambiar o recuperar tu contraseña, y para confirmar la eliminación de la cuenta.':
      '更改或恢复密码以及确认删除账户时都需要回答此问题。',
    'Guardar pregunta de desafío': '保存安全问题',
    'Responde tu pregunta de desafío para cambiar la contraseña': '回答安全问题以更改密码',
    'Pregunta de desafío registrada: {question}': '安全问题：{question}',
    'Responde la pregunta de desafío antes de cambiar la contraseña.': '更改密码前请回答安全问题。',
    'Eliminar cuenta': '删除账户',
    'Esta acción es permanente. Se eliminarán tu perfil, tus reseñas y tus encuestas.':
      '此操作不可撤销。你的资料、评价和调查将被删除。',
    'Escribe ELIMINAR para confirmar': '输入“删除”以确认',
    'Motivo de abandono': '离开原因',
    'Selecciona un motivo': '选择原因',
    'Ya no necesito la plataforma': '我不再需要此平台',
    'Problemas técnicos': '技术问题',
    'No encuentro lo que necesito': '找不到所需功能',
    'Preocupaciones de privacidad': '隐私顾虑',
    'Cierre o cambio de negocio': '业务关闭或变更',
    'Otro motivo': '其他原因',
    '¿Qué podríamos mejorar?': '我们可以改进什么？',
    'Respuesta de desafío': '安全问题答案',
    'Eliminar mi cuenta permanentemente': '永久删除我的账户',
    'Este correo ya está registrado. Inicia sesión o usa otro correo.': '此邮箱已注册。请登录或使用其他邮箱。',
    'Configura primero una pregunta de desafío en la sección Cuenta.': '请先在账户设置中配置安全问题。',
    'La respuesta de desafío no es correcta.': '安全问题答案不正确。',
    'La pregunta de desafío ya está configurada.': '安全问题已设置。',
    'La pregunta de desafío se guardó correctamente.': '安全问题已成功保存。',
    'Responde la pregunta de desafío para cambiar tu contraseña.': '回答安全问题以更改密码。',
    'Escribe ELIMINAR exactamente para continuar.': '请准确输入“删除”以继续。',
    'Completa el motivo y la sugerencia de mejora para continuar.': '请填写离开原因和改进建议。',
    'Tu cuenta se eliminó correctamente.': '账户已成功删除。',
    'No se pudo contactar el servicio de seguridad de cuenta. Verifica que la función account-security esté desplegada.':
      '无法连接账户安全服务。请确认已部署 account-security 函数。',
    'No se pudo guardar la pregunta de desafío.': '无法保存安全问题。',
    'No se pudo eliminar la cuenta.': '无法删除账户。',
    'No se encontró el perfil de la cuenta.': '未找到账户资料。',
    'La cuenta se eliminó, pero algunos recursos asociados no pudieron limpiarse.':
      '账户已删除，但部分关联资源未能清理。',
    'Tus encuestas finalizadas': '你已结束的调查',
    'Finaliza en: {time}': '剩余时间：{time}',
    'Encuesta cerrada': '调查已结束',
    'El plazo para responder esta encuesta terminó.': '此调查的答题时间已结束。'
  },
  fr: {
    'Nombre de la comunidad': 'Nom de la communauté',
    'Preparando pregunta de desafío…': 'Préparation de la question de sécurité…',
    'Elige y responde una pregunta de desafío.': 'Choisissez et répondez à une question de sécurité.',
    'Pregunta de desafío': 'Question de sécurité',
    'Elige una pregunta': 'Choisissez une question',
    '¿Cuál fue el nombre de tu primera mascota?': 'Quel était le nom de votre premier animal ?',
    '¿En qué ciudad naciste?': 'Dans quelle ville êtes-vous né(e) ?',
    '¿Cuál era tu apodo de infancia?': 'Quel était votre surnom d’enfance ?',
    '¿Cómo se llamaba tu primera escuela?': 'Quel était le nom de votre première école ?',
    'Respuesta': 'Réponse',
    'Configura tu pregunta de desafío': 'Configurez votre question de sécurité',
    'Necesitarás la respuesta para cambiar o recuperar tu contraseña, y para confirmar la eliminación de la cuenta.':
      'Vous aurez besoin de la réponse pour modifier ou récupérer votre mot de passe et confirmer la suppression du compte.',
    'Guardar pregunta de desafío': 'Enregistrer la question de sécurité',
    'Responde tu pregunta de desafío para cambiar la contraseña': 'Répondez à votre question de sécurité pour changer le mot de passe',
    'Pregunta de desafío registrada: {question}': 'Question de sécurité : {question}',
    'Responde la pregunta de desafío antes de cambiar la contraseña.': 'Répondez à la question de sécurité avant de changer le mot de passe.',
    'Eliminar cuenta': 'Supprimer le compte',
    'Esta acción es permanente. Se eliminarán tu perfil, tus reseñas y tus encuestas.':
      'Cette action est irréversible. Votre profil, vos avis et vos sondages seront supprimés.',
    'Escribe ELIMINAR para confirmar': 'Saisissez SUPPRIMER pour confirmer',
    'Motivo de abandono': 'Motif de départ',
    'Selecciona un motivo': 'Choisissez un motif',
    'Ya no necesito la plataforma': 'Je n’ai plus besoin de la plateforme',
    'Problemas técnicos': 'Problèmes techniques',
    'No encuentro lo que necesito': 'Je ne trouve pas ce dont j’ai besoin',
    'Preocupaciones de privacidad': 'Préoccupations concernant la confidentialité',
    'Cierre o cambio de negocio': 'Fermeture ou changement d’activité',
    'Otro motivo': 'Autre motif',
    '¿Qué podríamos mejorar?': 'Que pourrions-nous améliorer ?',
    'Respuesta de desafío': 'Réponse de sécurité',
    'Eliminar mi cuenta permanentemente': 'Supprimer définitivement mon compte',
    'Este correo ya está registrado. Inicia sesión o usa otro correo.': 'Cette adresse e-mail est déjà enregistrée. Connectez-vous ou utilisez-en une autre.',
    'Configura primero una pregunta de desafío en la sección Cuenta.': 'Configurez d’abord une question de sécurité dans la section Compte.',
    'La respuesta de desafío no es correcta.': 'La réponse de sécurité est incorrecte.',
    'La pregunta de desafío ya está configurada.': 'La question de sécurité est déjà configurée.',
    'La pregunta de desafío se guardó correctamente.': 'Question de sécurité enregistrée.',
    'Responde la pregunta de desafío para cambiar tu contraseña.': 'Répondez à la question de sécurité pour changer votre mot de passe.',
    'Escribe ELIMINAR exactamente para continuar.': 'Saisissez exactement SUPPRIMER pour continuer.',
    'Completa el motivo y la sugerencia de mejora para continuar.': 'Indiquez un motif et une suggestion d’amélioration pour continuer.',
    'Tu cuenta se eliminó correctamente.': 'Votre compte a été supprimé.',
    'No se pudo contactar el servicio de seguridad de cuenta. Verifica que la función account-security esté desplegada.':
      'Impossible de contacter le service de sécurité du compte. Vérifiez que la fonction account-security est déployée.',
    'No se pudo guardar la pregunta de desafío.': 'Impossible d’enregistrer la question de sécurité.',
    'No se pudo eliminar la cuenta.': 'Impossible de supprimer le compte.',
    'No se encontró el perfil de la cuenta.': 'Le profil du compte est introuvable.',
    'La cuenta se eliminó, pero algunos recursos asociados no pudieron limpiarse.':
      'Le compte a été supprimé, mais certaines ressources associées n’ont pas pu être nettoyées.',
    'Tus encuestas finalizadas': 'Vos sondages terminés',
    'Finaliza en: {time}': 'Se termine dans : {time}',
    'Encuesta cerrada': 'Sondage terminé',
    'El plazo para responder esta encuesta terminó.': 'La période de réponse à ce sondage est terminée.'
  },
  it: {
    'Nombre de la comunidad': 'Nome della comunità',
    'Preparando pregunta de desafío…': 'Preparazione della domanda di sicurezza…',
    'Elige y responde una pregunta de desafío.': 'Scegli e rispondi a una domanda di sicurezza.',
    'Pregunta de desafío': 'Domanda di sicurezza',
    'Elige una pregunta': 'Scegli una domanda',
    '¿Cuál fue el nombre de tu primera mascota?': 'Come si chiamava il tuo primo animale domestico?',
    '¿En qué ciudad naciste?': 'In quale città sei nato/a?',
    '¿Cuál era tu apodo de infancia?': 'Qual era il tuo soprannome da bambino/a?',
    '¿Cómo se llamaba tu primera escuela?': 'Come si chiamava la tua prima scuola?',
    'Respuesta': 'Risposta',
    'Configura tu pregunta de desafío': 'Configura la domanda di sicurezza',
    'Necesitarás la respuesta para cambiar o recuperar tu contraseña, y para confirmar la eliminación de la cuenta.':
      'Ti servirà la risposta per cambiare o recuperare la password e confermare l’eliminazione dell’account.',
    'Guardar pregunta de desafío': 'Salva la domanda di sicurezza',
    'Responde tu pregunta de desafío para cambiar la contraseña': 'Rispondi alla domanda di sicurezza per cambiare la password',
    'Pregunta de desafío registrada: {question}': 'Domanda di sicurezza: {question}',
    'Responde la pregunta de desafío antes de cambiar la contraseña.': 'Rispondi alla domanda di sicurezza prima di cambiare la password.',
    'Eliminar cuenta': 'Elimina account',
    'Esta acción es permanente. Se eliminarán tu perfil, tus reseñas y tus encuestas.':
      'Questa azione è permanente. Il profilo, le recensioni e i sondaggi verranno eliminati.',
    'Escribe ELIMINAR para confirmar': 'Scrivi ELIMINA per confermare',
    'Motivo de abandono': 'Motivo dell’abbandono',
    'Selecciona un motivo': 'Seleziona un motivo',
    'Ya no necesito la plataforma': 'Non ho più bisogno della piattaforma',
    'Problemas técnicos': 'Problemi tecnici',
    'No encuentro lo que necesito': 'Non trovo ciò che mi serve',
    'Preocupaciones de privacidad': 'Problemi di privacy',
    'Cierre o cambio de negocio': 'Chiusura o cambio di attività',
    'Otro motivo': 'Altro motivo',
    '¿Qué podríamos mejorar?': 'Cosa potremmo migliorare?',
    'Respuesta de desafío': 'Risposta di sicurezza',
    'Eliminar mi cuenta permanentemente': 'Elimina definitivamente il mio account',
    'Este correo ya está registrado. Inicia sesión o usa otro correo.': 'Questa e-mail è già registrata. Accedi o usane un’altra.',
    'Configura primero una pregunta de desafío en la sección Cuenta.': 'Configura prima una domanda di sicurezza nella sezione Account.',
    'La respuesta de desafío no es correcta.': 'La risposta di sicurezza non è corretta.',
    'La pregunta de desafío ya está configurada.': 'La domanda di sicurezza è già configurata.',
    'La pregunta de desafío se guardó correctamente.': 'Domanda di sicurezza salvata.',
    'Responde la pregunta de desafío para cambiar tu contraseña.': 'Rispondi alla domanda di sicurezza per cambiare la password.',
    'Escribe ELIMINAR exactamente para continuar.': 'Scrivi esattamente ELIMINA per continuare.',
    'Completa el motivo y la sugerencia de mejora para continuar.': 'Indica un motivo e un suggerimento per continuare.',
    'Tu cuenta se eliminó correctamente.': 'Account eliminato correttamente.',
    'No se pudo contactar el servicio de seguridad de cuenta. Verifica que la función account-security esté desplegada.':
      'Impossibile contattare il servizio di sicurezza dell’account. Verifica che la funzione account-security sia distribuita.',
    'No se pudo guardar la pregunta de desafío.': 'Impossibile salvare la domanda di sicurezza.',
    'No se pudo eliminar la cuenta.': 'Impossibile eliminare l’account.',
    'No se encontró el perfil de la cuenta.': 'Profilo dell’account non trovato.',
    'La cuenta se eliminó, pero algunos recursos asociados no pudieron limpiarse.':
      'L’account è stato eliminato, ma alcune risorse associate non sono state pulite.',
    'Tus encuestas finalizadas': 'I tuoi sondaggi terminati',
    'Finaliza en: {time}': 'Termina tra: {time}',
    'Encuesta cerrada': 'Sondaggio chiuso',
    'El plazo para responder esta encuesta terminó.': 'Il periodo per rispondere al sondaggio è terminato.'
  }
};

Object.entries(accountLifecycleTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const featureTranslations = {
  en: {
    'Olvidé mi contraseña': 'Forgot password',
    'Si el correo está asociado a una cuenta, recibirás un enlace para restablecer la contraseña.':
      'If the email is associated with an account, you will receive a password reset link.',
    'No se pudo enviar el enlace de recuperación.': 'Could not send the recovery link.',
    'Para restablecer la contraseña, ingresa una nueva y responde la pregunta de desafío.':
      'To reset your password, enter a new one and answer your security question.',
    'La contraseña se restableció correctamente. Ya puedes usarla para iniciar sesión.':
      'Password reset successfully. You can now sign in with it.',
    '¿Estás seguro de eliminar tu cuenta permanentemente?': 'Are you sure you want to permanently delete your account?',
    '¿Eliminar tu comentario? Esta acción no se puede deshacer.': 'Delete your comment? This cannot be undone.',
    'Eliminar opinión': 'Delete review',
    'Logo de mi categoría': 'My category logo',
    'Joyas': 'Jewelry',
    'Móviles': 'Mobile devices',
    'Otro negocio': 'Other business',
    'Amarillo': 'Yellow',
    'Marrón': 'Brown',
    'Rojo': 'Red',
    'Rosa': 'Pink',
    'Morado': 'Purple',
    'Verde': 'Green',
    'Gris': 'Gray',
    'Naranja': 'Orange',
    'Estrategias conectadas con los drivers': 'Strategies tied to customer drivers',
    'Psicología del consumidor': 'Consumer psychology',
    'Inbound marketing': 'Inbound marketing',
    'Estrategia de nicho': 'Niche strategy',
    'Marketing de contenidos': 'Content marketing',
    'El driver {metric} marca {score}/100. Aplica esta acción prioritaria: {action}':
      'The {metric} driver scores {score}/100. Prioritize this action: {action}',
    'Sin datos de reseñas, valida la principal objeción con entrevistas breves antes de elegir el mensaje.':
      'Without review data, validate the main objection through brief interviews before choosing a message.',
    'En {category}, enfoca la propuesta en clientes que valoren {strength}; prueba un segmento pequeño y compara leads o conversiones antes de escalar.':
      'For {category}, focus the offer on customers who value {strength}; test a small segment and compare leads or conversions before scaling.',
    'Valida un segmento concreto de {category} con entrevistas y una prueba pequeña antes de ampliar la inversión.':
      'Validate a specific {category} segment with interviews and a small test before increasing investment.',
    'Crea contenido para {category} sobre {metric}; responde la objeción observada y mide guardados, clics y consultas durante dos semanas.':
      'Create {category} content about {metric}, address the observed objection, and track saves, clicks, and inquiries for two weeks.',
    'Sin datos, publica una guía básica para {category} y mide clics y consultas para crear una línea base.':
      'Without data, publish a basic {category} guide and track clicks and inquiries to establish a baseline.',
    'Ventajas': 'Advantages',
    'Desventajas': 'Disadvantages',
    'Posibles desventajas': 'Potential disadvantages',
    'No se detectan brechas positivas en puntuación o drivers.': 'No positive gaps were found in scores or drivers.',
    'No se detectan brechas negativas en puntuación o drivers.': 'No negative gaps were found in scores or drivers.',
    '{company} supera a {opponent} en {metric} por {difference} puntos.':
      '{company} is ahead of {opponent} by {difference} points in {metric}.',
    '{company} queda por debajo de {opponent} en {metric} por {difference} puntos.':
      '{company} trails {opponent} by {difference} points in {metric}.',
    'Posible desventaja: no hay reseñas para validar la reputación; interpreta los drivers con cautela.':
      'Potential disadvantage: there are no reviews to validate reputation; interpret the drivers cautiously.',
    'Posible desventaja: {company} tiene {count} reseñas frente a {opponentCount}; la muestra menor puede ser menos representativa.':
      'Potential disadvantage: {company} has {count} reviews versus {opponentCount} for its competitor; the smaller sample may be less representative.',
    'Posible desventaja: reseñas y drivers no representan por sí solos ventas ni cuota de mercado; valida la lectura con datos comerciales.':
      'Potential disadvantage: reviews and drivers alone do not represent sales or market share; validate the analysis with commercial data.',
    'La puntuación general y los drivers están empatados en el agregado. {company} debe evitar competir solo por precio y probar una propuesta de nicho con evidencia: {action}':
      'Overall scores and drivers are tied. {company} should avoid competing on price alone and test an evidence-based niche offer: {action}',
    '{company} puede recortar la brecha con {opponent} priorizando {metric} ({difference} puntos detrás): {action}':
      '{company} can close the gap with {opponent} by prioritizing {metric} ({difference} points behind): {action}',
    'La lectura combina cinco indicadores en escala comparable, pero no mide ventas ni cuota de mercado. {company} cuenta con {companyReviews} reseñas y {companyScore}/100, frente a {opponent} con {opponentReviews} reseñas y {opponentScore}/100.':
      'The analysis combines five comparable indicators but does not measure sales or market share. {company} has {companyReviews} reviews and a score of {companyScore}/100, versus {opponent} with {opponentReviews} reviews and {opponentScore}/100.',
    'Semana 1 · Diagnóstico': 'Week 1 · Diagnosis',
    'Semanas 2–3 · Prueba competitiva': 'Weeks 2–3 · Competitive test',
    'Semana 4 · Decisión de inversión': 'Week 4 · Investment decision',
    'Revisa reseñas recientes de {company} y {opponent}; valida si {metric} coincide con la principal fricción que reportan los clientes.':
      'Review recent feedback for {company} and {opponent}; validate whether {metric} matches customers’ main reported friction.',
    'Enfoca un mensaje de nicho en {metric} y ejecuta esta acción: {action}':
      'Focus a niche message on {metric} and run this action: {action}',
    'Compara conversión, costo por cliente y puntuación de reseñas con la línea base; escala solo si mejora el resultado sin deteriorar la experiencia.':
      'Compare conversion, customer acquisition cost, and review scores against the baseline; scale only if results improve without harming the experience.'
  },
  'zh-CN': {
    'Olvidé mi contraseña': '忘记密码',
    'Si el correo está asociado a una cuenta, recibirás un enlace para restablecer la contraseña.':
      '如果该邮箱关联了账户，你将收到密码重置链接。',
    'No se pudo enviar el enlace de recuperación.': '无法发送恢复链接。',
    'Para restablecer la contraseña, ingresa una nueva y responde la pregunta de desafío.':
      '要重置密码，请输入新密码并回答安全问题。',
    'La contraseña se restableció correctamente. Ya puedes usarla para iniciar sesión.':
      '密码已重置成功。现在可以使用新密码登录。',
    '¿Estás seguro de eliminar tu cuenta permanentemente?': '确定要永久删除账户吗？',
    '¿Eliminar tu comentario? Esta acción no se puede deshacer.': '删除你的评论？此操作无法撤销。',
    'Eliminar opinión': '删除评价',
    'Logo de mi categoría': '我的类别标志',
    'Joyas': '珠宝',
    'Móviles': '手机',
    'Otro negocio': '其他业务',
    'Amarillo': '黄色', 'Azul': '蓝色', 'Marrón': '棕色', 'Rojo': '红色',
    'Rosa': '粉色', 'Morado': '紫色', 'Verde': '绿色', 'Gris': '灰色', 'Naranja': '橙色',
    'Estrategias conectadas con los drivers': '与客户驱动因素相结合的策略',
    'Psicología del consumidor': '消费者心理',
    'Inbound marketing': '集客营销',
    'Estrategia de nicho': '细分市场策略',
    'Marketing de contenidos': '内容营销',
    'El driver {metric} marca {score}/100. Aplica esta acción prioritaria: {action}':
      '{metric}驱动因素得分为{score}/100。优先采取以下行动：{action}',
    'Sin datos de reseñas, valida la principal objeción con entrevistas breves antes de elegir el mensaje.':
      '没有评价数据时，先通过简短访谈验证主要顾虑，再确定传播信息。',
    'En {category}, enfoca la propuesta en clientes que valoren {strength}; prueba un segmento pequeño y compara leads o conversiones antes de escalar.':
      '在{category}领域，面向重视{strength}的客户设计方案；先测试小型客群，再比较潜在客户或转化效果。',
    'Valida un segmento concreto de {category} con entrevistas y una prueba pequeña antes de ampliar la inversión.':
      '在增加投入前，通过访谈和小规模测试验证{category}的具体细分客群。',
    'Crea contenido para {category} sobre {metric}; responde la objeción observada y mide guardados, clics y consultas durante dos semanas.':
      '围绕{metric}为{category}制作内容，回应观察到的顾虑，并跟踪两周的收藏、点击和咨询。',
    'Sin datos, publica una guía básica para {category} y mide clics y consultas para crear una línea base.':
      '没有数据时，先发布{category}基础指南，并跟踪点击和咨询以建立基线。',
    'Ventajas': '优势', 'Desventajas': '劣势', 'Posibles desventajas': '潜在劣势',
    'No se detectan brechas positivas en puntuación o drivers.': '评分或驱动因素方面未发现正向差距。',
    'No se detectan brechas negativas en puntuación o drivers.': '评分或驱动因素方面未发现负向差距。',
    '{company} supera a {opponent} en {metric} por {difference} puntos.':
      '{company}在{metric}上比{opponent}高{difference}分。',
    '{company} queda por debajo de {opponent} en {metric} por {difference} puntos.':
      '{company}在{metric}上比{opponent}低{difference}分。',
    'Posible desventaja: no hay reseñas para validar la reputación; interpreta los drivers con cautela.':
      '潜在劣势：没有评价可验证声誉；请谨慎解读驱动因素。',
    'Posible desventaja: {company} tiene {count} reseñas frente a {opponentCount}; la muestra menor puede ser menos representativa.':
      '潜在劣势：{company}有{count}条评价，对手有{opponentCount}条；较小样本的代表性可能较低。',
    'Posible desventaja: reseñas y drivers no representan por sí solos ventas ni cuota de mercado; valida la lectura con datos comerciales.':
      '潜在劣势：评价和驱动因素本身并不代表销售额或市场份额；请用商业数据验证。',
    'La puntuación general y los drivers están empatados en el agregado. {company} debe evitar competir solo por precio y probar una propuesta de nicho con evidencia: {action}':
      '总体评分和驱动因素持平。{company}应避免只靠价格竞争，并用数据测试细分市场方案：{action}',
    '{company} puede recortar la brecha con {opponent} priorizando {metric} ({difference} puntos detrás): {action}':
      '{company}可以优先改善{metric}（落后{difference}分）来缩小与{opponent}的差距：{action}',
    'La lectura combina cinco indicadores en escala comparable, pero no mide ventas ni cuota de mercado. {company} cuenta con {companyReviews} reseñas y {companyScore}/100, frente a {opponent} con {opponentReviews} reseñas y {opponentScore}/100.':
      '分析结合了五项可比较指标，但不衡量销售额或市场份额。{company}有{companyReviews}条评价，得分{companyScore}/100；{opponent}有{opponentReviews}条评价，得分{opponentScore}/100。',
    'Semana 1 · Diagnóstico': '第1周 · 诊断',
    'Semanas 2–3 · Prueba competitiva': '第2–3周 · 竞争测试',
    'Semana 4 · Decisión de inversión': '第4周 · 投资决策',
    'Revisa reseñas recientes de {company} y {opponent}; valida si {metric} coincide con la principal fricción que reportan los clientes.':
      '查看{company}和{opponent}的近期评价，验证{metric}是否对应客户反映的主要阻碍。',
    'Enfoca un mensaje de nicho en {metric} y ejecuta esta acción: {action}':
      '围绕{metric}聚焦细分市场信息并执行以下行动：{action}',
    'Compara conversión, costo por cliente y puntuación de reseñas con la línea base; escala solo si mejora el resultado sin deteriorar la experiencia.':
      '将转化率、获客成本和评价得分与基线比较；只有在结果改善且体验未变差时才扩大投入。'
  },
  fr: {
    'Olvidé mi contraseña': 'Mot de passe oublié',
    'Si el correo está asociado a una cuenta, recibirás un enlace para restablecer la contraseña.':
      'Si cette adresse est associée à un compte, vous recevrez un lien de réinitialisation.',
    'No se pudo enviar el enlace de recuperación.': 'Impossible d’envoyer le lien de récupération.',
    'Para restablecer la contraseña, ingresa una nueva y responde la pregunta de desafío.':
      'Pour réinitialiser le mot de passe, saisissez-en un nouveau et répondez à la question de sécurité.',
    'La contraseña se restableció correctamente. Ya puedes usarla para iniciar sesión.':
      'Le mot de passe a été réinitialisé. Vous pouvez maintenant vous connecter.',
    '¿Estás seguro de eliminar tu cuenta permanentemente?': 'Voulez-vous vraiment supprimer définitivement votre compte ?',
    '¿Eliminar tu comentario? Esta acción no se puede deshacer.': 'Supprimer votre commentaire ? Cette action est irréversible.',
    'Eliminar opinión': 'Supprimer l’avis',
    'Logo de mi categoría': 'Logo de ma catégorie',
    'Joyas': 'Bijoux', 'Móviles': 'Mobiles', 'Otro negocio': 'Autre activité',
    'Amarillo': 'Jaune', 'Azul': 'Bleu', 'Marrón': 'Marron', 'Rojo': 'Rouge',
    'Rosa': 'Rose', 'Morado': 'Violet', 'Verde': 'Vert', 'Gris': 'Gris', 'Naranja': 'Orange',
    'Estrategias conectadas con los drivers': 'Stratégies liées aux leviers clients',
    'Psicología del consumidor': 'Psychologie du consommateur',
    'Inbound marketing': 'Inbound marketing',
    'Estrategia de nicho': 'Stratégie de niche',
    'Marketing de contenidos': 'Marketing de contenu',
    'El driver {metric} marca {score}/100. Aplica esta acción prioritaria: {action}':
      'Le levier {metric} obtient {score}/100. Priorisez cette action : {action}',
    'Sin datos de reseñas, valida la principal objeción con entrevistas breves antes de elegir el mensaje.':
      'Sans données d’avis, validez la principale objection par de courts entretiens avant de choisir le message.',
    'En {category}, enfoca la propuesta en clientes que valoren {strength}; prueba un segmento pequeño y compara leads o conversiones antes de escalar.':
      'Dans {category}, ciblez les clients qui valorisent {strength} ; testez un petit segment et comparez les prospects ou conversions avant d’élargir.',
    'Valida un segmento concreto de {category} con entrevistas y una prueba pequeña antes de ampliar la inversión.':
      'Validez un segment précis de {category} par des entretiens et un petit test avant d’augmenter l’investissement.',
    'Crea contenido para {category} sobre {metric}; responde la objeción observada y mide guardados, clics y consultas durante dos semanas.':
      'Créez du contenu pour {category} sur {metric}, répondez à l’objection observée et mesurez enregistrements, clics et demandes pendant deux semaines.',
    'Sin datos, publica una guía básica para {category} y mide clics y consultas para crear una línea base.':
      'Sans données, publiez un guide de base pour {category} et mesurez clics et demandes afin d’établir une référence.',
    'Ventajas': 'Avantages', 'Desventajas': 'Inconvénients', 'Posibles desventajas': 'Inconvénients possibles',
    'No se detectan brechas positivas en puntuación o drivers.': 'Aucun écart positif détecté dans les scores ou les leviers.',
    'No se detectan brechas negativas en puntuación o drivers.': 'Aucun écart négatif détecté dans les scores ou les leviers.',
    '{company} supera a {opponent} en {metric} por {difference} puntos.':
      '{company} devance {opponent} de {difference} points sur {metric}.',
    '{company} queda por debajo de {opponent} en {metric} por {difference} puntos.':
      '{company} accuse un retard de {difference} points sur {metric} par rapport à {opponent}.',
    'Posible desventaja: no hay reseñas para validar la reputación; interpreta los drivers con cautela.':
      'Inconvénient possible : aucun avis ne permet de valider la réputation ; interprétez les leviers avec prudence.',
    'Posible desventaja: {company} tiene {count} reseñas frente a {opponentCount}; la muestra menor puede ser menos representativa.':
      'Inconvénient possible : {company} compte {count} avis contre {opponentCount} ; l’échantillon réduit peut être moins représentatif.',
    'Posible desventaja: reseñas y drivers no representan por sí solos ventas ni cuota de mercado; valida la lectura con datos comerciales.':
      'Inconvénient possible : les avis et leviers ne représentent pas à eux seuls les ventes ou la part de marché ; vérifiez avec les données commerciales.',
    'La puntuación general y los drivers están empatados en el agregado. {company} debe evitar competir solo por precio y probar una propuesta de nicho con evidencia: {action}':
      'Les scores globaux et leviers sont à égalité. {company} devrait éviter la concurrence par les prix seuls et tester une offre de niche étayée : {action}',
    '{company} puede recortar la brecha con {opponent} priorizando {metric} ({difference} puntos detrás): {action}':
      '{company} peut réduire l’écart avec {opponent} en priorisant {metric} ({difference} points de retard) : {action}',
    'La lectura combina cinco indicadores en escala comparable, pero no mide ventas ni cuota de mercado. {company} cuenta con {companyReviews} reseñas y {companyScore}/100, frente a {opponent} con {opponentReviews} reseñas y {opponentScore}/100.':
      'L’analyse combine cinq indicateurs comparables, mais ne mesure ni les ventes ni la part de marché. {company} compte {companyReviews} avis et obtient {companyScore}/100, contre {opponent} avec {opponentReviews} avis et {opponentScore}/100.',
    'Semana 1 · Diagnóstico': 'Semaine 1 · Diagnostic',
    'Semanas 2–3 · Prueba competitiva': 'Semaines 2–3 · Test concurrentiel',
    'Semana 4 · Decisión de inversión': 'Semaine 4 · Décision d’investissement',
    'Revisa reseñas recientes de {company} y {opponent}; valida si {metric} coincide con la principal fricción que reportan los clientes.':
      'Examinez les avis récents de {company} et {opponent} ; vérifiez si {metric} correspond au principal irritant signalé.',
    'Enfoca un mensaje de nicho en {metric} y ejecuta esta acción: {action}':
      'Concentrez un message de niche sur {metric} et lancez cette action : {action}',
    'Compara conversión, costo por cliente y puntuación de reseñas con la línea base; escala solo si mejora el resultado sin deteriorar la experiencia.':
      'Comparez conversion, coût d’acquisition et scores d’avis à la référence ; élargissez uniquement si les résultats progressent sans dégrader l’expérience.'
  },
  it: {
    'Olvidé mi contraseña': 'Password dimenticata',
    'Si el correo está asociado a una cuenta, recibirás un enlace para restablecer la contraseña.':
      'Se l’indirizzo è associato a un account, riceverai un link per reimpostare la password.',
    'No se pudo enviar el enlace de recuperación.': 'Impossibile inviare il link di recupero.',
    'Para restablecer la contraseña, ingresa una nueva y responde la pregunta de desafío.':
      'Per reimpostare la password, inseriscine una nuova e rispondi alla domanda di sicurezza.',
    'La contraseña se restableció correctamente. Ya puedes usarla para iniciar sesión.':
      'Password reimpostata correttamente. Ora puoi accedere con quella nuova.',
    '¿Estás seguro de eliminar tu cuenta permanentemente?': 'Vuoi eliminare definitivamente il tuo account?',
    '¿Eliminar tu comentario? Esta acción no se puede deshacer.': 'Eliminare il tuo commento? L’azione è irreversibile.',
    'Eliminar opinión': 'Elimina recensione',
    'Logo de mi categoría': 'Logo della mia categoria',
    'Joyas': 'Gioielli', 'Móviles': 'Dispositivi mobili', 'Otro negocio': 'Altra attività',
    'Amarillo': 'Giallo', 'Azul': 'Blu', 'Marrón': 'Marrone', 'Rojo': 'Rosso',
    'Rosa': 'Rosa', 'Morado': 'Viola', 'Verde': 'Verde', 'Gris': 'Grigio', 'Naranja': 'Arancione',
    'Estrategias conectadas con los drivers': 'Strategie collegate ai driver',
    'Psicología del consumidor': 'Psicologia del consumatore',
    'Inbound marketing': 'Inbound marketing',
    'Estrategia de nicho': 'Strategia di nicchia',
    'Marketing de contenidos': 'Content marketing',
    'El driver {metric} marca {score}/100. Aplica esta acción prioritaria: {action}':
      'Il driver {metric} ha un punteggio di {score}/100. Dai priorità a questa azione: {action}',
    'Sin datos de reseñas, valida la principal objeción con entrevistas breves antes de elegir el mensaje.':
      'Senza dati sulle recensioni, verifica l’obiezione principale con brevi interviste prima di scegliere il messaggio.',
    'En {category}, enfoca la propuesta en clientes que valoren {strength}; prueba un segmento pequeño y compara leads o conversiones antes de escalar.':
      'Per {category}, rivolgi l’offerta ai clienti che apprezzano {strength}; prova un piccolo segmento e confronta contatti o conversioni prima di ampliare.',
    'Valida un segmento concreto de {category} con entrevistas y una prueba pequeña antes de ampliar la inversión.':
      'Valida un segmento specifico di {category} con interviste e un test ridotto prima di aumentare l’investimento.',
    'Crea contenido para {category} sobre {metric}; responde la objeción observada y mide guardados, clics y consultas durante dos semanas.':
      'Crea contenuti per {category} su {metric}, rispondi all’obiezione osservata e misura salvataggi, clic e richieste per due settimane.',
    'Sin datos, publica una guía básica para {category} y mide clics y consultas para crear una línea base.':
      'Senza dati, pubblica una guida di base per {category} e misura clic e richieste per definire un riferimento.',
    'Ventajas': 'Vantaggi', 'Desventajas': 'Svantaggi', 'Posibles desventajas': 'Possibili svantaggi',
    'No se detectan brechas positivas en puntuación o drivers.': 'Nessun divario positivo nei punteggi o nei driver.',
    'No se detectan brechas negativas en puntuación o drivers.': 'Nessun divario negativo nei punteggi o nei driver.',
    '{company} supera a {opponent} en {metric} por {difference} puntos.':
      '{company} supera {opponent} di {difference} punti in {metric}.',
    '{company} queda por debajo de {opponent} en {metric} por {difference} puntos.':
      '{company} è sotto {opponent} di {difference} punti in {metric}.',
    'Posible desventaja: no hay reseñas para validar la reputación; interpreta los drivers con cautela.':
      'Possibile svantaggio: non ci sono recensioni per verificare la reputazione; interpreta i driver con cautela.',
    'Posible desventaja: {company} tiene {count} reseñas frente a {opponentCount}; la muestra menor puede ser menos representativa.':
      'Possibile svantaggio: {company} ha {count} recensioni contro {opponentCount}; il campione più piccolo può essere meno rappresentativo.',
    'Posible desventaja: reseñas y drivers no representan por sí solos ventas ni cuota de mercado; valida la lectura con datos comerciales.':
      'Possibile svantaggio: recensioni e driver non rappresentano da soli vendite o quota di mercato; verifica con dati commerciali.',
    'La puntuación general y los drivers están empatados en el agregado. {company} debe evitar competir solo por precio y probar una propuesta de nicho con evidencia: {action}':
      'Punteggi complessivi e driver sono in parità. {company} dovrebbe evitare di competere solo sul prezzo e testare un’offerta di nicchia basata su dati: {action}',
    '{company} puede recortar la brecha con {opponent} priorizando {metric} ({difference} puntos detrás): {action}':
      '{company} può ridurre il divario con {opponent} dando priorità a {metric} ({difference} punti di ritardo): {action}',
    'La lectura combina cinco indicadores en escala comparable, pero no mide ventas ni cuota de mercado. {company} cuenta con {companyReviews} reseñas y {companyScore}/100, frente a {opponent} con {opponentReviews} reseñas y {opponentScore}/100.':
      'L’analisi combina cinque indicatori comparabili, ma non misura vendite o quota di mercato. {company} ha {companyReviews} recensioni e un punteggio di {companyScore}/100, contro {opponent} con {opponentReviews} recensioni e {opponentScore}/100.',
    'Semana 1 · Diagnóstico': 'Settimana 1 · Diagnosi',
    'Semanas 2–3 · Prueba competitiva': 'Settimane 2–3 · Test competitivo',
    'Semana 4 · Decisión de inversión': 'Settimana 4 · Decisione d’investimento',
    'Revisa reseñas recientes de {company} y {opponent}; valida si {metric} coincide con la principal fricción que reportan los clientes.':
      'Esamina le recensioni recenti di {company} e {opponent}; verifica se {metric} coincide con il principale problema segnalato dai clienti.',
    'Enfoca un mensaje de nicho en {metric} y ejecuta esta acción: {action}':
      'Concentra un messaggio di nicchia su {metric} e attua questa azione: {action}',
    'Compara conversión, costo por cliente y puntuación de reseñas con la línea base; escala solo si mejora el resultado sin deteriorar la experiencia.':
      'Confronta conversioni, costo di acquisizione e punteggi delle recensioni con la base; amplia solo se i risultati migliorano senza peggiorare l’esperienza.'
  }
};

Object.assign(featureTranslations.en, {
  'Completa los campos obligatorios para continuar.': 'Fill in all required fields to continue.',
  'El formato del correo electrónico no es válido.': 'The email address format is invalid.',
  'La contraseña debe tener al menos 8 caracteres.': 'The password must be at least 8 characters long.',
  'Revisa el formato del campo e inténtalo de nuevo.': 'Check the field format and try again.',
  'Correo electrónico o contraseña incorrectos. Verifica los datos; el correo podría no estar registrado.':
    'Incorrect email or password. Check your details; the email may not be registered.',
  'Confirma el correo electrónico antes de iniciar sesión.': 'Confirm your email address before signing in.',
  'No se pudo iniciar sesión. Error {code}: {message}': 'Could not sign in. Error {code}: {message}',
  'No tienes acceso a internet. Comprueba tu conexión e inténtalo de nuevo.':
    "You don't have internet access. Check your connection and try again.",
  'Las credenciales son válidas, pero no se encontró un perfil para esta cuenta en public.profiles.':
    'The credentials are valid, but no profile was found for this account in public.profiles.',
  'Supabase no permitió leer el perfil. Revisa las políticas RLS de public.profiles.':
    'Supabase could not read the profile. Check the RLS policies on public.profiles.',
  'Supabase no pudo leer el perfil. Error {code}: {message}': 'Supabase could not read the profile. Error {code}: {message}',
  'La cuenta se autenticó, pero no se pudo cargar la empresa. Error {code}: {message}':
    'The account was authenticated, but the company could not be loaded. Error {code}: {message}',
  'La cuenta se autenticó, pero no se pudieron cargar sus datos. Error {code}: {message}':
    'The account was authenticated, but its data could not be loaded. Error {code}: {message}',
  'La sesión es válida, pero no se pudo preparar la interfaz. Error {code}: {message}':
    'The session is valid, but the interface could not be prepared. Error {code}: {message}',
  'No se pudo configurar la conexión con Supabase: {message}': 'Could not configure the Supabase connection: {message}',
  'No se pudo recuperar la sesión existente. Error {code}: {message}':
    'Could not restore the existing session. Error {code}: {message}'
});
Object.assign(featureTranslations['zh-CN'], {
  'Completa los campos obligatorios para continuar.': '请填写所有必填字段后继续。',
  'El formato del correo electrónico no es válido.': '电子邮件地址格式无效。',
  'La contraseña debe tener al menos 8 caracteres.': '密码至少需要 8 个字符。',
  'Revisa el formato del campo e inténtalo de nuevo.': '请检查字段格式并重试。',
  'Correo electrónico o contraseña incorrectos. Verifica los datos; el correo podría no estar registrado.':
    '电子邮件或密码错误。请检查信息；该邮箱可能尚未注册。',
  'Confirma el correo electrónico antes de iniciar sesión.': '请先验证电子邮件地址再登录。',
  'No se pudo iniciar sesión. Error {code}: {message}': '无法登录。错误 {code}：{message}',
  'No tienes acceso a internet. Comprueba tu conexión e inténtalo de nuevo.':
    '你无法访问互联网。请检查网络连接并重试。',
  'Las credenciales son válidas, pero no se encontró un perfil para esta cuenta en public.profiles.':
    '凭据有效，但在 public.profiles 中未找到此账户的资料。',
  'Supabase no permitió leer el perfil. Revisa las políticas RLS de public.profiles.':
    'Supabase 无法读取资料。请检查 public.profiles 的 RLS 策略。',
  'Supabase no pudo leer el perfil. Error {code}: {message}': 'Supabase 无法读取资料。错误 {code}：{message}',
  'La cuenta se autenticó, pero no se pudo cargar la empresa. Error {code}: {message}':
    '账户已通过身份验证，但无法加载企业信息。错误 {code}：{message}',
  'La cuenta se autenticó, pero no se pudieron cargar sus datos. Error {code}: {message}':
    '账户已通过身份验证，但无法加载其数据。错误 {code}：{message}',
  'La sesión es válida, pero no se pudo preparar la interfaz. Error {code}: {message}':
    '会话有效，但无法准备界面。错误 {code}：{message}',
  'No se pudo configurar la conexión con Supabase: {message}': '无法配置 Supabase 连接：{message}',
  'No se pudo recuperar la sesión existente. Error {code}: {message}': '无法恢复现有会话。错误 {code}：{message}'
});
Object.assign(featureTranslations.fr, {
  'Completa los campos obligatorios para continuar.': 'Remplissez tous les champs obligatoires pour continuer.',
  'El formato del correo electrónico no es válido.': 'Le format de l’adresse e-mail est invalide.',
  'La contraseña debe tener al menos 8 caracteres.': 'Le mot de passe doit comporter au moins 8 caractères.',
  'Revisa el formato del campo e inténtalo de nuevo.': 'Vérifiez le format du champ et réessayez.',
  'Correo electrónico o contraseña incorrectos. Verifica los datos; el correo podría no estar registrado.':
    'Adresse e-mail ou mot de passe incorrect. Vérifiez vos données ; cette adresse n’est peut-être pas enregistrée.',
  'Confirma el correo electrónico antes de iniciar sesión.': 'Confirmez votre adresse e-mail avant de vous connecter.',
  'No se pudo iniciar sesión. Error {code}: {message}': 'Connexion impossible. Erreur {code} : {message}',
  'No tienes acceso a internet. Comprueba tu conexión e inténtalo de nuevo.':
    'Vous n’avez pas accès à Internet. Vérifiez votre connexion et réessayez.',
  'Las credenciales son válidas, pero no se encontró un perfil para esta cuenta en public.profiles.':
    'Les identifiants sont valides, mais aucun profil n’a été trouvé pour ce compte dans public.profiles.',
  'Supabase no permitió leer el perfil. Revisa las políticas RLS de public.profiles.':
    'Supabase n’a pas pu lire le profil. Vérifiez les règles RLS de public.profiles.',
  'Supabase no pudo leer el perfil. Error {code}: {message}': 'Supabase n’a pas pu lire le profil. Erreur {code} : {message}',
  'La cuenta se autenticó, pero no se pudo cargar la empresa. Error {code}: {message}':
    'Le compte est authentifié, mais l’entreprise n’a pas pu être chargée. Erreur {code} : {message}',
  'La cuenta se autenticó, pero no se pudieron cargar sus datos. Error {code}: {message}':
    'Le compte est authentifié, mais ses données n’ont pas pu être chargées. Erreur {code} : {message}',
  'La sesión es válida, pero no se pudo preparar la interfaz. Error {code}: {message}':
    'La session est valide, mais l’interface n’a pas pu être préparée. Erreur {code} : {message}',
  'No se pudo configurar la conexión con Supabase: {message}': 'Impossible de configurer la connexion Supabase : {message}',
  'No se pudo recuperar la sesión existente. Error {code}: {message}':
    'Impossible de restaurer la session existante. Erreur {code} : {message}'
});
Object.assign(featureTranslations.it, {
  'Completa los campos obligatorios para continuar.': 'Compila tutti i campi obbligatori per continuare.',
  'El formato del correo electrónico no es válido.': 'Il formato dell’indirizzo email non è valido.',
  'La contraseña debe tener al menos 8 caracteres.': 'La password deve contenere almeno 8 caratteri.',
  'Revisa el formato del campo e inténtalo de nuevo.': 'Controlla il formato del campo e riprova.',
  'Correo electrónico o contraseña incorrectos. Verifica los datos; el correo podría no estar registrado.':
    'Email o password non corretti. Verifica i dati; l’indirizzo potrebbe non essere registrato.',
  'Confirma el correo electrónico antes de iniciar sesión.': 'Conferma l’indirizzo email prima di accedere.',
  'No se pudo iniciar sesión. Error {code}: {message}': 'Accesso non riuscito. Errore {code}: {message}',
  'No tienes acceso a internet. Comprueba tu conexión e inténtalo de nuevo.':
    'Non hai accesso a Internet. Controlla la connessione e riprova.',
  'Las credenciales son válidas, pero no se encontró un perfil para esta cuenta en public.profiles.':
    'Le credenziali sono valide, ma non è stato trovato un profilo per questo account in public.profiles.',
  'Supabase no permitió leer el perfil. Revisa las políticas RLS de public.profiles.':
    'Supabase non ha potuto leggere il profilo. Controlla le policy RLS di public.profiles.',
  'Supabase no pudo leer el perfil. Error {code}: {message}': 'Supabase non ha potuto leggere il profilo. Errore {code}: {message}',
  'La cuenta se autenticó, pero no se pudo cargar la empresa. Error {code}: {message}':
    'Account autenticato, ma non è stato possibile caricare l’azienda. Errore {code}: {message}',
  'La cuenta se autenticó, pero no se pudieron cargar sus datos. Error {code}: {message}':
    'Account autenticato, ma non è stato possibile caricare i dati. Errore {code}: {message}',
  'La sesión es válida, pero no se pudo preparar la interfaz. Error {code}: {message}':
    'La sessione è valida, ma non è stato possibile preparare l’interfaccia. Errore {code}: {message}',
  'No se pudo configurar la conexión con Supabase: {message}': 'Impossibile configurare la connessione Supabase: {message}',
  'No se pudo recuperar la sesión existente. Error {code}: {message}':
    'Impossibile ripristinare la sessione esistente. Errore {code}: {message}'
});

Object.assign(featureTranslations.en, {
  'Validación de datos': 'Data validation',
  'Optimización continua': 'Continuous optimization',
  'Debilidad prioritaria': 'Priority weakness',
  'Estrategia prioritaria': 'Priority strategy',
  'Foco según las señales': 'Focus based on signals',
  'La prioridad se eligió por su puntuación relativa frente a las demás debilidades detectadas.':
    'This priority ranked highest against the other detected weaknesses.',
  'Plan de acción priorizado': 'Prioritized action plan',
  'Acción {number}': 'Action {number}',
  'Complemento cercano a la prioridad': 'Close secondary priority',
  'Liderazgo por indicador': 'Metric leadership',
  'Plan diferencial recomendado': 'Differentiated competitive plan',
  'Aún no hay datos suficientes para cuantificar una debilidad. La prioridad es construir una línea base verificable.':
    'There is not enough data to quantify a weakness yet. First establish a verifiable baseline.',
  'La prioridad ponderada es {strategy} ({score}/100); las señales y cifras que la sustentan aparecen abajo.':
    'The highest weighted priority is {strategy} ({score}/100); its supporting signals and figures are below.',
  'Con base en {company}: promedio no disponible y {count} reseñas.':
    'For {company}: average unavailable, with {count} reviews.',
  'Con base en {company}: promedio {score}/100 y {count} reseñas.':
    'For {company}: average score {score}/100 across {count} reviews.',
  'Driver más débil: {weak} ({low}/100); más fuerte: {strong} ({high}/100); brecha: {gap} puntos.':
    'Weakest driver: {weak} ({low}/100); strongest: {strong} ({high}/100); gap: {gap} points.',
  'No hay drivers suficientes para calcular una brecha.': 'There are not enough drivers to calculate a gap.',
  'Variación mensual de puntuación: {delta} puntos ({previous} a {latest}).':
    'Monthly score change: {delta} points ({previous} to {latest}).',
  'Variación mensual de reseñas: {delta} ({previous} a {latest}).':
    'Monthly review-volume change: {delta} ({previous} to {latest}).',
  'Sin dos cortes mensuales comparables para estimar la tendencia.':
    'There are not two comparable monthly periods to estimate a trend.',
  'Comentarios: {critical}% críticos y {positive}% positivos. Objeción más repetida: {topic} ({count} de {sampleCount} comentarios analizados).':
    'Reviews: {critical}% critical and {positive}% positive. Most repeated objection: {topic} ({count} of {sampleCount} comments analyzed).',
  'Comentarios: {critical}% críticos y {positive}% positivos; no se detectó una objeción recurrente.':
    'Reviews: {critical}% critical and {positive}% positive; no recurring objection was detected.',
  'No hay texto de reseñas para medir objeciones; hay {total} reseñas contabilizadas.':
    'There is no review text to analyze for objections; {total} reviews are counted.',
  'No hay texto de reseñas para medir la proporción de comentarios críticos y positivos.':
    'There is no review text available to measure critical and positive proportions.',
  'La prioridad ponderada es {strategy} ({score}/100); las señales específicas y sus cifras aparecen abajo.':
    'The top weighted priority is {strategy} ({score}/100); its specific supporting figures appear below.',
  'Aún no hay datos suficientes para cuantificar una debilidad; recopila una línea base antes de invertir.':
    'There is not enough data to quantify a weakness; collect a baseline before investing.',
  'Para {company}, prioriza {strategy} ({score}/100); la lectura combina calificación, volumen, drivers, comentarios e historial disponible.':
    'For {company}, prioritize {strategy} ({score}/100); the analysis combines ratings, volume, drivers, feedback, and available history.',
  '{strategy} quedó a {difference} puntos de criticidad; se incluye como complemento, no como eje principal.':
    '{strategy} scored within {difference} criticality points, so it is included only as a secondary focus.',
  '{metric}: empate entre {companies} con {score} {unit}.': '{metric}: tie between {companies} at {score} {unit}.',
  '{metric}: lidera {companies} con {score} {unit}.': '{metric}: {companies} leads with {score} {unit}.',
  'Aún no hay suficientes reseñas o drivers para calcular una brecha fiable frente a {opponent}.':
    'There are not enough reviews or drivers to calculate a reliable gap against {opponent}.',
  'Frente a {opponent}, {company} está {difference} puntos por debajo en {metric}; la prioridad interna es {strategy}.':
    'Against {opponent}, {company} trails by {difference} points in {metric}; its internal priority is {strategy}.',
  '{company} no presenta una brecha negativa cuantificada frente a {opponent}; mantiene {strategy} como prioridad de mejora continua.':
    '{company} has no quantified deficit against {opponent}; {strategy} remains its continuous-improvement priority.',
  '{leader} obtiene el mayor promedio combinado ({leaderScore}/100). Para recortar la brecha, {company} debe priorizar {metric}, donde queda {difference} puntos detrás, y validar la acción en un segmento controlado.':
    '{leader} has the highest combined average ({leaderScore}/100). To close the gap, {company} should prioritize {metric}, where it trails by {difference} points, and validate the change with a controlled segment.',
  'La comparación todavía tiene datos incompletos. No declares un liderazgo; reúne reseñas y drivers comparables antes de decidir inversión.':
    'The comparison is incomplete. Avoid declaring a leader; gather comparable reviews and drivers before making investment decisions.',
  'Los promedios combinados no muestran una brecha concluyente. Compara los liderazgos por driver y prueba una mejora medible antes de ampliar inversión.':
    'Combined averages show no decisive gap. Compare driver leaders and test a measurable improvement before increasing investment.',
  'La puntuación compuesta resume la calificación disponible y el promedio de drivers; no representa ventas ni cuota de mercado. Valida cualquier decisión con conversiones reales.':
    'The composite score summarizes available ratings and average drivers; it does not represent sales or market share. Validate decisions against actual conversions.',
  '{company} · acción {number} ({strategy}): {action}': '{company} · action {number} ({strategy}): {action}',
  'Reduce la fricción en {driver}: publica condiciones, respaldo o evidencia verificable junto al punto de decisión y mide consultas y conversiones durante 14 días.':
    'Reduce friction around {driver}: show clear terms, support, or verifiable proof at the decision point, then track inquiries and conversions for 14 days.',
  'Responde la objeción de {topic} observada en {topicCount} de {sampleCount} comentarios analizados; compara la proporción de comentarios críticos después del cambio.':
    'Address the {topic} objection found in {topicCount} of {sampleCount} comments analyzed; compare the critical-review share after the change.',
  'Solicita una opinión neutral después de cada experiencia confirmada y compara el volumen mensual sin condicionar el tipo de valoración.':
    'Request neutral feedback after each confirmed experience and compare monthly review volume without conditioning the rating.',
  'Usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    'Use {driver} ({score}/100) as proof on an acquisition page with one clear call to action; track visits and inquiries for 14 days.',
  'Activa una solicitud de reseña poscompra para todos los clientes elegibles y compara el próximo corte con las {count} reseñas actuales.':
    'Request post-purchase reviews from all eligible customers and compare the next period with the current {count} reviews.',
  'Publica una prueba de contenido por canal con enlace etiquetado y registra clics, consultas y conversión antes de ampliar inversión.':
    'Test one content asset per channel with tagged links; track clicks, inquiries, and conversion before increasing investment.',
  'Convierte la objeción de {topic} ({count} menciones) en una respuesta visible: FAQ, guía breve o demostración junto a la oferta.':
    'Turn the {topic} objection ({count} mentions) into a visible answer: an FAQ, short guide, or demonstration near the offer.',
  'Publica tres piezas que contesten preguntas reales de clientes de {category}; mide guardados, clics y consultas durante dos semanas.':
    'Publish three pieces answering real {category} customer questions; track saves, clicks, and inquiries for two weeks.',
  'Revisa las nuevas reseñas al cierre del periodo y confirma si disminuyen las menciones de {topic} antes de escalar el formato.':
    'Review new feedback at the end of the period and confirm whether {topic} mentions decline before scaling the format.',
  'Prueba un segmento que valore {strong} ({high}/100), en vez de comunicar una oferta amplia; contrástalo con la brecha de {weak} ({low}/100).':
    'Test a segment that values {strong} ({high}/100) instead of a broad offer; compare it with the {weak} gap ({low}/100).',
  'Compara dos mensajes para {category} con el mismo canal, presupuesto y periodo; registra consultas y conversiones por variante.':
    'Compare two messages for {category} using the same channel, budget, and period; track inquiries and conversions for each variant.',
  'Mantén la variante que mejore conversión sin reducir la puntuación de reseñas; valida el resultado antes de escalar.':
    'Keep the variant that improves conversion without lowering review scores; validate the result before scaling.',
  'Mantén el nivel actual de {metric} ({score}/100) y revisa semanalmente nuevas reseñas para detectar una caída temprana.':
    'Maintain the current {metric} level ({score}/100) and review new feedback weekly to catch early declines.',
  'Prueba una mejora acotada para {category} con una métrica de conversión y una línea base antes de ampliar inversión.':
    'Test a focused improvement for {category} using a conversion metric and baseline before increasing investment.',
  'Compara puntuación, volumen y objeciones al siguiente corte mensual; cambia la prioridad solo si una señal empeora de forma consistente.':
    'Compare score, volume, and objections at the next monthly period; change priorities only when a signal worsens consistently.',
  'Durante 14 días, solicita de forma neutral una opinión a cada cliente con experiencia confirmada y registra calificación, texto y fecha para crear una línea base.':
    'For 14 days, neutrally request feedback from each customer with a confirmed experience and record the rating, text, and date to establish a baseline.',
  'Entrevista a cinco clientes potenciales de {category} sobre sus criterios de compra; conserva las objeciones textuales para orientar la primera prueba.':
    'Interview five prospective {category} customers about their purchase criteria; record their exact objections to guide the first test.',
  'Antes de invertir en una campaña, carga reseñas reales y al menos dos cortes mensuales comparables.':
    'Before investing in a campaign, add real reviews and at least two comparable monthly periods.',
  'Refuerza {driver} con condiciones claras y una prueba verificable; mide si disminuyen las dudas en el siguiente corte.':
    'Reinforce {driver} with clear terms and verifiable proof; check whether customer doubts decline in the next period.',
  'Aprovecha {driver} ({score}/100) en una llamada a la acción y mide consultas antes de escalar.':
    'Use {driver} ({score}/100) in a call to action and track inquiries before scaling.',
  'Publica una respuesta breve sobre {topic} y observa si baja su recurrencia en nuevas reseñas.':
    'Publish a concise answer about {topic} and check whether it recurs less in new reviews.',
  'Contrasta una oferta para clientes que valoren {strong} con otra más amplia y compara conversión.':
    'Compare a focused offer for customers who value {strong} with a broader one, and measure conversion.'
});
Object.assign(featureTranslations['zh-CN'], {
  'Validación de datos': '数据验证', 'Optimización continua': '持续优化',
  'Debilidad prioritaria': '优先改进项', 'Estrategia prioritaria': '优先策略',
  'Foco según las señales': '基于信号的重点', 'Plan de acción priorizado': '优先行动计划',
  'Acción {number}': '行动 {number}', 'Complemento cercano a la prioridad': '接近优先级的补充项',
  'Liderazgo por indicador': '各指标领先情况', 'Plan diferencial recomendado': '差异化竞争计划',
  'Aún no hay datos suficientes para cuantificar una debilidad. La prioridad es construir una línea base verificable.':
    '目前数据不足以量化弱点。优先建立可验证的基线。',
  'La prioridad ponderada es {strategy} ({score}/100); las señales y cifras que la sustentan aparecen abajo.':
    '加权优先项为{strategy}（{score}/100）；支持该结论的信号和数据见下方。',
  'Con base en {company}: promedio no disponible y {count} reseñas.':
    '根据{company}的数据：暂无平均分，共{count}条评价。',
  'Con base en {company}: promedio {score}/100 y {count} reseñas.':
    '根据{company}的数据：平均分{score}/100，共{count}条评价。',
  'Driver más débil: {weak} ({low}/100); más fuerte: {strong} ({high}/100); brecha: {gap} puntos.':
    '最弱驱动因素：{weak}（{low}/100）；最强：{strong}（{high}/100）；差距：{gap}分。',
  'No hay drivers suficientes para calcular una brecha.': '驱动因素数据不足，无法计算差距。',
  'Variación mensual de puntuación: {delta} puntos ({previous} a {latest}).':
    '月度评分变化：{delta}分（{previous}至{latest}）。',
  'Variación mensual de reseñas: {delta} ({previous} a {latest}).':
    '月度评价数量变化：{delta}（{previous}至{latest}）。',
  'Sin dos cortes mensuales comparables para estimar la tendencia.': '缺少两个可比较的月份，无法估算趋势。',
  'Comentarios: {critical}% críticos y {positive}% positivos. Objeción más repetida: {topic} ({count} de {sampleCount} comentarios analizados).':
    '评价中{critical}%为负面、{positive}%为正面。最常见异议：{topic}（分析的{sampleCount}条中有{count}条）。',
  'Comentarios: {critical}% críticos y {positive}% positivos; no se detectó una objeción recurrente.':
    '评价中{critical}%为负面、{positive}%为正面；未发现重复异议。',
  'No hay texto de reseñas para medir objeciones; hay {total} reseñas contabilizadas.':
    '没有评价文本可分析异议；共计{total}条评价。',
  'No hay texto de reseñas para medir la proporción de comentarios críticos y positivos.':
    '没有评价文本可计算正面和负面比例。',
  'La prioridad ponderada es {strategy} ({score}/100); las señales específicas y sus cifras aparecen abajo.':
    '加权优先项为{strategy}（{score}/100）；具体信号和数据见下方。',
  'Aún no hay datos suficientes para cuantificar una debilidad; recopila una línea base antes de invertir.':
    '数据不足以量化弱点；投资前请先收集基线。',
  'Para {company}, prioriza {strategy} ({score}/100); la lectura combina calificación, volumen, drivers, comentarios e historial disponible.':
    '对于{company}，优先处理{strategy}（{score}/100）；分析结合评分、数量、驱动因素、评价和可用历史。',
  '{strategy} quedó a {difference} puntos de criticidad; se incluye como complemento, no como eje principal.':
    '{strategy}的严重度仅低{difference}分，因此作为补充而非主要方向。',
  '{metric}: empate entre {companies} con {score} {unit}.': '{metric}：{companies}并列，得分{score}{unit}。',
  '{metric}: lidera {companies} con {score} {unit}.': '{metric}：{companies}领先，得分{score}{unit}。',
  'Aún no hay suficientes reseñas o drivers para calcular una brecha fiable frente a {opponent}.':
    '评价或驱动因素不足，无法可靠计算与{opponent}的差距。',
  'Frente a {opponent}, {company} está {difference} puntos por debajo en {metric}; la prioridad interna es {strategy}.':
    '与{opponent}相比，{company}在{metric}上落后{difference}分；内部优先项为{strategy}。',
  '{company} no presenta una brecha negativa cuantificada frente a {opponent}; mantiene {strategy} como prioridad de mejora continua.':
    '{company}相较{opponent}没有量化劣势；持续改进重点为{strategy}。',
  '{leader} obtiene el mayor promedio combinado ({leaderScore}/100). Para recortar la brecha, {company} debe priorizar {metric}, donde queda {difference} puntos detrás, y validar la acción en un segmento controlado.':
    '{leader}的综合平均分最高（{leaderScore}/100）。{company}应优先改善落后{difference}分的{metric}，并在受控细分市场中验证。',
  'La comparación todavía tiene datos incompletos. No declares un liderazgo; reúne reseñas y drivers comparables antes de decidir inversión.':
    '比较数据尚不完整。请先收集可比评价和驱动因素，再判断领先者或投资。',
  'Los promedios combinados no muestran una brecha concluyente. Compara los liderazgos por driver y prueba una mejora medible antes de ampliar inversión.':
    '综合平均分未显示明确差距。请比较各驱动因素的领先情况，并先测试可衡量的改进。',
  'La puntuación compuesta resume la calificación disponible y el promedio de drivers; no representa ventas ni cuota de mercado. Valida cualquier decisión con conversiones reales.':
    '综合评分汇总现有评分和驱动因素平均值，不代表销售额或市场份额。请用实际转化率验证决策。',
  '{company} · acción {number} ({strategy}): {action}': '{company} · 行动{number}（{strategy}）：{action}'
});
Object.assign(featureTranslations.fr, {
  'Validación de datos': 'Validation des données', 'Optimización continua': 'Optimisation continue',
  'Debilidad prioritaria': 'Faiblesse prioritaire', 'Estrategia prioritaria': 'Stratégie prioritaire',
  'Foco según las señales': 'Priorité selon les signaux', 'Plan de acción priorizado': 'Plan d’action priorisé',
  'Acción {number}': 'Action {number}', 'Complemento cercano a la prioridad': 'Priorité secondaire proche',
  'Liderazgo por indicador': 'Leadership par indicateur', 'Plan diferencial recomendado': 'Plan concurrentiel différencié',
  'Aún no hay datos suficientes para cuantificar una debilidad. La prioridad es construir una línea base verificable.':
    'Les données ne suffisent pas encore à quantifier une faiblesse. Établissez d’abord une référence vérifiable.',
  'La prioridad ponderada es {strategy} ({score}/100); las señales y cifras que la sustentan aparecen abajo.':
    'La priorité pondérée est {strategy} ({score}/100) ; les signaux et chiffres à l’appui figurent ci-dessous.',
  'Con base en {company}: promedio no disponible y {count} reseñas.':
    'Pour {company} : moyenne indisponible et {count} avis.',
  'Con base en {company}: promedio {score}/100 y {count} reseñas.':
    'Pour {company} : moyenne de {score}/100 sur {count} avis.',
  'Driver más débil: {weak} ({low}/100); más fuerte: {strong} ({high}/100); brecha: {gap} puntos.':
    'Levier le plus faible : {weak} ({low}/100) ; le plus fort : {strong} ({high}/100) ; écart : {gap} points.',
  'No hay drivers suficientes para calcular una brecha.': 'Pas assez de leviers pour calculer un écart.',
  'Variación mensual de puntuación: {delta} puntos ({previous} a {latest}).':
    'Évolution mensuelle du score : {delta} points ({previous} à {latest}).',
  'Variación mensual de reseñas: {delta} ({previous} a {latest}).':
    'Évolution mensuelle du volume d’avis : {delta} ({previous} à {latest}).',
  'Sin dos cortes mensuales comparables para estimar la tendencia.': 'Deux périodes mensuelles comparables sont nécessaires pour estimer la tendance.',
  'Comentarios: {critical}% críticos y {positive}% positivos. Objeción más repetida: {topic} ({count} de {sampleCount} comentarios analizados).':
    'Avis : {critical}% critiques et {positive}% positifs. Objection la plus fréquente : {topic} ({count} sur {sampleCount} commentaires analysés).',
  'Comentarios: {critical}% críticos y {positive}% positivos; no se detectó una objeción recurrente.':
    'Avis : {critical}% critiques et {positive}% positifs ; aucune objection récurrente détectée.',
  'No hay texto de reseñas para medir objeciones; hay {total} reseñas contabilizadas.':
    'Aucun texte d’avis pour analyser les objections ; {total} avis sont comptabilisés.',
  'No hay texto de reseñas para medir la proporción de comentarios críticos y positivos.':
    'Aucun texte d’avis ne permet de mesurer les proportions positives et critiques.',
  'La prioridad ponderada es {strategy} ({score}/100); las señales específicas y sus cifras aparecen abajo.':
    'La priorité pondérée est {strategy} ({score}/100) ; les signaux détaillés figurent ci-dessous.',
  'Aún no hay datos suficientes para cuantificar una debilidad; recopila una línea base antes de invertir.':
    'Les données ne suffisent pas à quantifier une faiblesse ; établissez une référence avant d’investir.',
  'Para {company}, prioriza {strategy} ({score}/100); la lectura combina calificación, volumen, drivers, comentarios e historial disponible.':
    'Pour {company}, priorisez {strategy} ({score}/100) ; l’analyse combine scores, volume, leviers, avis et historique disponible.',
  '{strategy} quedó a {difference} puntos de criticidad; se incluye como complemento, no como eje principal.':
    '{strategy} est à {difference} points de criticité ; cette piste reste complémentaire.',
  '{metric}: empate entre {companies} con {score} {unit}.': '{metric} : égalité entre {companies} avec {score} {unit}.',
  '{metric}: lidera {companies} con {score} {unit}.': '{metric} : {companies} est en tête avec {score} {unit}.',
  'Aún no hay suficientes reseñas o drivers para calcular una brecha fiable frente a {opponent}.':
    'Pas assez d’avis ou de leviers pour calculer un écart fiable face à {opponent}.',
  'Frente a {opponent}, {company} está {difference} puntos por debajo en {metric}; la prioridad interna es {strategy}.':
    'Face à {opponent}, {company} accuse un retard de {difference} points sur {metric} ; sa priorité est {strategy}.',
  '{company} no presenta una brecha negativa cuantificada frente a {opponent}; mantiene {strategy} como prioridad de mejora continua.':
    '{company} ne présente aucun écart négatif quantifié face à {opponent} ; {strategy} reste une priorité d’amélioration continue.',
  '{leader} obtiene el mayor promedio combinado ({leaderScore}/100). Para recortar la brecha, {company} debe priorizar {metric}, donde queda {difference} puntos detrás, y validar la acción en un segmento controlado.':
    '{leader} obtient la meilleure moyenne combinée ({leaderScore}/100). Pour réduire l’écart, {company} doit prioriser {metric}, avec {difference} points de retard, puis tester l’action sur un segment contrôlé.',
  'La comparación todavía tiene datos incompletos. No declares un liderazgo; reúne reseñas y drivers comparables antes de decidir inversión.':
    'La comparaison est incomplète. Ne déclarez pas de leader avant de réunir des avis et leviers comparables.',
  'Los promedios combinados no muestran una brecha concluyente. Compara los liderazgos por driver y prueba una mejora medible antes de ampliar inversión.':
    'Les moyennes combinées ne montrent pas d’écart décisif. Comparez les leviers et testez une amélioration mesurable avant d’investir davantage.',
  'La puntuación compuesta resume la calificación disponible y el promedio de drivers; no representa ventas ni cuota de mercado. Valida cualquier decisión con conversiones reales.':
    'Le score composé résume les notes disponibles et la moyenne des leviers ; il ne représente ni les ventes ni la part de marché. Vérifiez toute décision avec les conversions réelles.',
  '{company} · acción {number} ({strategy}): {action}': '{company} · action {number} ({strategy}) : {action}'
});
Object.assign(featureTranslations.it, {
  'Validación de datos': 'Validazione dei dati', 'Optimización continua': 'Ottimizzazione continua',
  'Debilidad prioritaria': 'Debolezza prioritaria', 'Estrategia prioritaria': 'Strategia prioritaria',
  'Foco según las señales': 'Priorità in base ai segnali', 'Plan de acción priorizado': 'Piano d’azione prioritario',
  'Acción {number}': 'Azione {number}', 'Complemento cercano a la prioridad': 'Priorità secondaria vicina',
  'Liderazgo por indicador': 'Leadership per indicatore', 'Plan diferencial recomendado': 'Piano competitivo differenziato',
  'Aún no hay datos suficientes para cuantificar una debilidad. La prioridad es construir una línea base verificable.':
    'I dati non bastano ancora per quantificare una debolezza. Prima crea una base di riferimento verificabile.',
  'La prioridad ponderada es {strategy} ({score}/100); las señales y cifras que la sustentan aparecen abajo.':
    'La priorità ponderata è {strategy} ({score}/100); i segnali e i dati a supporto sono riportati sotto.',
  'Con base en {company}: promedio no disponible y {count} reseñas.':
    'Per {company}: media non disponibile e {count} recensioni.',
  'Con base en {company}: promedio {score}/100 y {count} reseñas.':
    'Per {company}: media {score}/100 su {count} recensioni.',
  'Driver más débil: {weak} ({low}/100); más fuerte: {strong} ({high}/100); brecha: {gap} puntos.':
    'Driver più debole: {weak} ({low}/100); più forte: {strong} ({high}/100); divario: {gap} punti.',
  'No hay drivers suficientes para calcular una brecha.': 'Driver insufficienti per calcolare un divario.',
  'Variación mensual de puntuación: {delta} puntos ({previous} a {latest}).':
    'Variazione mensile del punteggio: {delta} punti ({previous}–{latest}).',
  'Variación mensual de reseñas: {delta} ({previous} a {latest}).':
    'Variazione mensile delle recensioni: {delta} ({previous}–{latest}).',
  'Sin dos cortes mensuales comparables para estimar la tendencia.': 'Servono due periodi mensili comparabili per stimare la tendenza.',
  'Comentarios: {critical}% críticos y {positive}% positivos. Objeción más repetida: {topic} ({count} de {sampleCount} comentarios analizados).':
    'Recensioni: {critical}% critiche e {positive}% positive. Obiezione più frequente: {topic} ({count} su {sampleCount} commenti analizzati).',
  'Comentarios: {critical}% críticos y {positive}% positivos; no se detectó una objeción recurrente.':
    'Recensioni: {critical}% critiche e {positive}% positive; nessuna obiezione ricorrente rilevata.',
  'No hay texto de reseñas para medir objeciones; hay {total} reseñas contabilizadas.':
    'Non ci sono testi da analizzare; sono conteggiate {total} recensioni.',
  'No hay texto de reseñas para medir la proporción de comentarios críticos y positivos.':
    'Non ci sono testi per misurare la quota di commenti critici e positivi.',
  'La prioridad ponderada es {strategy} ({score}/100); las señales específicas y sus cifras aparecen abajo.':
    'La priorità ponderata è {strategy} ({score}/100); i segnali specifici sono riportati sotto.',
  'Aún no hay datos suficientes para cuantificar una debilidad; recopila una línea base antes de invertir.':
    'I dati non bastano per quantificare una debolezza; raccogli una base di riferimento prima di investire.',
  'Para {company}, prioriza {strategy} ({score}/100); la lectura combina calificación, volumen, drivers, comentarios e historial disponible.':
    'Per {company}, dai priorità a {strategy} ({score}/100); l’analisi combina valutazioni, volume, driver, commenti e storico disponibile.',
  '{strategy} quedó a {difference} puntos de criticidad; se incluye como complemento, no como eje principal.':
    '{strategy} è a {difference} punti di criticità; resta una priorità complementare.',
  '{metric}: empate entre {companies} con {score} {unit}.': '{metric}: parità tra {companies} con {score} {unit}.',
  '{metric}: lidera {companies} con {score} {unit}.': '{metric}: {companies} è in testa con {score} {unit}.',
  'Aún no hay suficientes reseñas o drivers para calcular una brecha fiable frente a {opponent}.':
    'Recensioni o driver insufficienti per calcolare un divario affidabile rispetto a {opponent}.',
  'Frente a {opponent}, {company} está {difference} puntos por debajo en {metric}; la prioridad interna es {strategy}.':
    'Rispetto a {opponent}, {company} è indietro di {difference} punti su {metric}; la priorità interna è {strategy}.',
  '{company} no presenta una brecha negativa cuantificada frente a {opponent}; mantiene {strategy} como prioridad de mejora continua.':
    '{company} non presenta un divario negativo quantificato rispetto a {opponent}; {strategy} resta una priorità di miglioramento.',
  '{leader} obtiene el mayor promedio combinado ({leaderScore}/100). Para recortar la brecha, {company} debe priorizar {metric}, donde queda {difference} puntos detrás, y validar la acción en un segmento controlado.':
    '{leader} ha la media combinata più alta ({leaderScore}/100). Per ridurre il divario, {company} deve dare priorità a {metric}, con {difference} punti di ritardo, e testare l’azione su un segmento controllato.',
  'La comparación todavía tiene datos incompletos. No declares un liderazgo; reúne reseñas y drivers comparables antes de decidir inversión.':
    'Il confronto è incompleto. Raccogli recensioni e driver comparabili prima di dichiarare un leader o decidere investimenti.',
  'Los promedios combinados no muestran una brecha concluyente. Compara los liderazgos por driver y prueba una mejora medible antes de ampliar inversión.':
    'Le medie combinate non mostrano un divario decisivo. Confronta i driver e testa un miglioramento misurabile prima di aumentare l’investimento.',
  'La puntuación compuesta resume la calificación disponible y el promedio de drivers; no representa ventas ni cuota de mercado. Valida cualquier decisión con conversiones reales.':
    'Il punteggio composto riassume le valutazioni e la media dei driver; non rappresenta vendite o quota di mercato. Verifica le decisioni con conversioni reali.',
  '{company} · acción {number} ({strategy}): {action}': '{company} · azione {number} ({strategy}): {action}'
});

Object.assign(featureTranslations.en, {
  'Brecha entre drivers': 'Driver gap',
  'Variación mensual': 'Monthly change',
  'Foco prioritario': 'Priority focus',
  'Foco: Retención y confianza': 'Focus: Retention and trust',
  'Palanca: Prueba social': 'Leverage: Social proof',
  'Sin dos cortes comparables': 'No comparable periods',
  'Driver más débil': 'Weakest driver',
  'Resumen Ejecutivo · {company}': 'Executive Summary · {company}',
  'dudas del proceso de compra': 'purchase-process doubts',
  'calificación general': 'overall rating',
  'precio': 'price',
  'demora o entrega': 'delivery time',
  'atención': 'service',
  'calidad': 'quality',
  'confianza': 'trust',
  'información o claridad': 'information or clarity',
  'Responde la objeción de {topic} observada en {topicCount} de {sampleCount} comentarios analizados; compara la proporción de comentarios críticos después del cambio.':
    'Address the {topic} objection found in {topicCount} of {sampleCount} comments analyzed; compare the critical-review share after the change.'
});
Object.assign(featureTranslations['zh-CN'], {
  'Brecha entre drivers': '驱动因素差距',
  'Variación mensual': '月度变化',
  'Foco prioritario': '优先重点',
  'Foco: Retención y confianza': '重点：留存与信任',
  'Palanca: Prueba social': '杠杆：社会认同',
  'Sin dos cortes comparables': '没有可比较的周期',
  'Driver más débil': '最弱驱动因素',
  'Resumen Ejecutivo · {company}': '执行摘要 · {company}',
  'dudas del proceso de compra': '购买流程中的疑虑',
  'calificación general': '总体评分',
  'precio': '价格',
  'demora o entrega': '交付延迟',
  'atención': '服务',
  'calidad': '质量',
  'confianza': '信任',
  'información o claridad': '信息或说明清晰度',
  'La prioridad se eligió por su puntuación relativa frente a las demás debilidades detectadas.':
    '该优先项根据其相对于其他已发现弱点的评分确定。',
  'Responde la objeción de {topic} observada en {topicCount} de {sampleCount} comentarios analizados; compara la proporción de comentarios críticos después del cambio.':
    '回应分析的{sampleCount}条评论中有{topicCount}条提到的{topic}异议；改进后比较负面评论比例。',
  'Reduce la fricción en {driver}: publica condiciones, respaldo o evidencia verificable junto al punto de decisión y mide consultas y conversiones durante 14 días.':
    '降低{driver}相关的决策阻力：在决策点展示清晰条件、保障或可验证证据，并跟踪14天内的咨询和转化。',
  'Solicita una opinión neutral después de cada experiencia confirmada y compara el volumen mensual sin condicionar el tipo de valoración.':
    '在每次确认的服务体验后中立地征求反馈，并比较月度评价数量，不引导评价倾向。',
  'Usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    '在获客页面中将{driver}（{score}/100）作为证明，并设置单一行动号召；跟踪14天的访问和咨询。',
  'Activa una solicitud de reseña poscompra para todos los clientes elegibles y compara el próximo corte con las {count} reseñas actuales.':
    '向所有符合条件的客户发送购后评价邀请，并将下个周期与当前{count}条评价比较。',
  'Publica una prueba de contenido por canal con enlace etiquetado y registra clics, consultas y conversión antes de ampliar inversión.':
    '每个渠道测试一项带标记链接的内容，并在增加投入前记录点击、咨询和转化。',
  'Convierte la objeción de {topic} ({count} menciones) en una respuesta visible: FAQ, guía breve o demostración junto a la oferta.':
    '将{topic}异议（提及{count}次）转化为清晰答复：在方案旁提供常见问题、简短指南或演示。',
  'Publica tres piezas que contesten preguntas reales de clientes de {category}; mide guardados, clics y consultas durante dos semanas.':
    '发布三项内容，回答{category}客户的真实问题；跟踪两周的收藏、点击和咨询。',
  'Revisa las nuevas reseñas al cierre del periodo y confirma si disminuyen las menciones de {topic} antes de escalar el formato.':
    '周期结束时检查新评价，确认{topic}提及次数是否下降，再扩大该内容形式。',
  'Prueba un segmento que valore {strong} ({high}/100), en vez de comunicar una oferta amplia; contrástalo con la brecha de {weak} ({low}/100).':
    '不要面向所有人推广宽泛方案；测试重视{strong}（{high}/100）的细分客群，并对照{weak}（{low}/100）的差距。',
  'Compara dos mensajes para {category} con el mismo canal, presupuesto y periodo; registra consultas y conversiones por variante.':
    '使用相同渠道、预算和周期，为{category}比较两种信息，并分别记录咨询和转化。',
  'Mantén la variante que mejore conversión sin reducir la puntuación de reseñas; valida el resultado antes de escalar.':
    '保留能提高转化且不降低评价得分的版本；扩大投放前先验证结果。',
  'Mantén el nivel actual de {metric} ({score}/100) y revisa semanalmente nuevas reseñas para detectar una caída temprana.':
    '保持{metric}当前水平（{score}/100），每周检查新评价以尽早发现下滑。',
  'Prueba una mejora acotada para {category} con una métrica de conversión y una línea base antes de ampliar inversión.':
    '先为{category}测试一项范围有限的改进，设定转化指标和基线，再增加投入。',
  'Compara puntuación, volumen y objeciones al siguiente corte mensual; cambia la prioridad solo si una señal empeora de forma consistente.':
    '下个周期比较评分、数量和异议；只有某项信号持续恶化时才调整优先级。',
  'Durante 14 días, solicita de forma neutral una opinión a cada cliente con experiencia confirmada y registra calificación, texto y fecha para crear una línea base.':
    '连续14天向每位已确认体验的客户中立地征求评价，并记录评分、文本和日期以建立基线。',
  'Entrevista a cinco clientes potenciales de {category} sobre sus criterios de compra; conserva las objeciones textuales para orientar la primera prueba.':
    '访谈五位{category}潜在客户，了解其购买标准；记录原话中的顾虑以指导首次测试。',
  'Antes de invertir en una campaña, carga reseñas reales y al menos dos cortes mensuales comparables.':
    '投入营销活动前，先录入真实评价和至少两个可比较的月度周期。',
  'Refuerza {driver} con condiciones claras y una prueba verificable; mide si disminuyen las dudas en el siguiente corte.':
    '通过清晰条款和可验证证据强化{driver}；在下个周期检查疑虑是否减少。',
  'Aprovecha {driver} ({score}/100) en una llamada a la acción y mide consultas antes de escalar.':
    '在行动号召中突出{driver}（{score}/100），扩大投入前先跟踪咨询。',
  'Publica una respuesta breve sobre {topic} y observa si baja su recurrencia en nuevas reseñas.':
    '发布关于{topic}的简短答复，并观察其在新评价中的重复率是否下降。',
  'Contrasta una oferta para clientes que valoren {strong} con otra más amplia y compara conversión.':
    '比较面向重视{strong}的客户的细分方案与宽泛方案，并衡量转化率。'
});
Object.assign(featureTranslations.fr, {
  'Brecha entre drivers': 'Écart entre les leviers',
  'Variación mensual': 'Évolution mensuelle',
  'Foco prioritario': 'Priorité principale',
  'Foco: Retención y confianza': 'Axe : fidélisation et confiance',
  'Palanca: Prueba social': 'Levier : preuve sociale',
  'Sin dos cortes comparables': 'Aucune période comparable',
  'Driver más débil': 'Levier le plus faible',
  'Resumen Ejecutivo · {company}': 'Résumé exécutif · {company}',
  'dudas del proceso de compra': 'doutes liés au processus d’achat',
  'calificación general': 'note globale',
  'precio': 'prix',
  'demora o entrega': 'délai ou livraison',
  'atención': 'service',
  'calidad': 'qualité',
  'confianza': 'confiance',
  'información o claridad': 'information ou clarté',
  'La prioridad se eligió por su puntuación relativa frente a las demás debilidades detectadas.':
    'Cette priorité a été choisie selon son score relatif aux autres faiblesses détectées.',
  'Responde la objeción de {topic} observada en {topicCount} de {sampleCount} comentarios analizados; compara la proporción de comentarios críticos después del cambio.':
    'Répondez à l’objection {topic}, relevée dans {topicCount} des {sampleCount} commentaires analysés ; comparez la part des avis critiques après le changement.',
  'Reduce la fricción en {driver}: publica condiciones, respaldo o evidencia verificable junto al punto de decisión y mide consultas y conversiones durante 14 días.':
    'Réduisez les freins liés à {driver} : affichez des conditions claires et des preuves vérifiables au point de décision, puis mesurez demandes et conversions pendant 14 jours.',
  'Solicita una opinión neutral después de cada experiencia confirmada y compara el volumen mensual sin condicionar el tipo de valoración.':
    'Demandez un avis neutre après chaque expérience confirmée et comparez le volume mensuel sans orienter la note.',
  'Usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    'Mettez en avant {driver} ({score}/100) sur une page d’acquisition avec un seul appel à l’action ; mesurez visites et demandes pendant 14 jours.',
  'Activa una solicitud de reseña poscompra para todos los clientes elegibles y compara el próximo corte con las {count} reseñas actuales.':
    'Sollicitez un avis après achat auprès de tous les clients éligibles et comparez la prochaine période aux {count} avis actuels.',
  'Publica una prueba de contenido por canal con enlace etiquetado y registra clics, consultas y conversión antes de ampliar inversión.':
    'Testez un contenu par canal avec un lien balisé et mesurez clics, demandes et conversions avant d’augmenter l’investissement.',
  'Convierte la objeción de {topic} ({count} menciones) en una respuesta visible: FAQ, guía breve o demostración junto a la oferta.':
    'Transformez l’objection {topic} ({count} mentions) en réponse visible : FAQ, guide bref ou démonstration près de l’offre.',
  'Publica tres piezas que contesten preguntas reales de clientes de {category}; mide guardados, clics y consultas durante dos semanas.':
    'Publiez trois contenus répondant aux vraies questions des clients de {category} ; mesurez enregistrements, clics et demandes pendant deux semaines.',
  'Revisa las nuevas reseñas al cierre del periodo y confirma si disminuyen las menciones de {topic} antes de escalar el formato.':
    'À la fin de la période, vérifiez si les mentions de {topic} diminuent dans les nouveaux avis avant de généraliser le format.',
  'Prueba un segmento que valore {strong} ({high}/100), en vez de comunicar una oferta amplia; contrástalo con la brecha de {weak} ({low}/100).':
    'Testez un segment sensible à {strong} ({high}/100) plutôt qu’une offre large ; comparez avec l’écart de {weak} ({low}/100).',
  'Compara dos mensajes para {category} con el mismo canal, presupuesto y periodo; registra consultas y conversiones por variante.':
    'Comparez deux messages pour {category} avec le même canal, budget et durée ; suivez demandes et conversions par variante.',
  'Mantén la variante que mejore conversión sin reducir la puntuación de reseñas; valida el resultado antes de escalar.':
    'Gardez la variante qui améliore les conversions sans réduire les notes ; validez le résultat avant de l’étendre.',
  'Mantén el nivel actual de {metric} ({score}/100) y revisa semanalmente nuevas reseñas para detectar una caída temprana.':
    'Maintenez {metric} à son niveau actuel ({score}/100) et examinez les nouveaux avis chaque semaine pour détecter une baisse.',
  'Prueba una mejora acotada para {category} con una métrica de conversión y una línea base antes de ampliar inversión.':
    'Testez une amélioration ciblée pour {category} avec un indicateur de conversion et une référence avant d’investir davantage.',
  'Compara puntuación, volumen y objeciones al siguiente corte mensual; cambia la prioridad solo si una señal empeora de forma consistente.':
    'Comparez scores, volume et objections à la prochaine période ; ne changez de priorité qu’en cas de dégradation persistante.',
  'Durante 14 días, solicita de forma neutral una opinión a cada cliente con experiencia confirmada y registra calificación, texto y fecha para crear una línea base.':
    'Pendant 14 jours, demandez un avis neutre à chaque client dont l’expérience est confirmée et consignez note, texte et date pour établir une référence.',
  'Entrevista a cinco clientes potenciales de {category} sobre sus criterios de compra; conserva las objeciones textuales para orientar la primera prueba.':
    'Interrogez cinq prospects de {category} sur leurs critères d’achat et conservez leurs objections exactes pour guider le premier test.',
  'Antes de invertir en una campaña, carga reseñas reales y al menos dos cortes mensuales comparables.':
    'Avant d’investir dans une campagne, ajoutez des avis réels et au moins deux périodes mensuelles comparables.',
  'Refuerza {driver} con condiciones claras y una prueba verificable; mide si disminuyen las dudas en el siguiente corte.':
    'Renforcez {driver} avec des conditions claires et une preuve vérifiable ; vérifiez si les doutes diminuent à la prochaine période.',
  'Aprovecha {driver} ({score}/100) en una llamada a la acción y mide consultas antes de escalar.':
    'Mettez {driver} ({score}/100) dans un appel à l’action et mesurez les demandes avant d’élargir.',
  'Publica una respuesta breve sobre {topic} y observa si baja su recurrencia en nuevas reseñas.':
    'Publiez une réponse concise sur {topic} et vérifiez si le sujet revient moins dans les nouveaux avis.',
  'Contrasta una oferta para clientes que valoren {strong} con otra más amplia y compara conversión.':
    'Comparez une offre ciblant les clients sensibles à {strong} avec une offre plus large et mesurez les conversions.'
});
Object.assign(featureTranslations.it, {
  'Brecha entre drivers': 'Divario tra i driver',
  'Variación mensual': 'Variazione mensile',
  'Foco prioritario': 'Priorità principale',
  'Foco: Retención y confianza': 'Focus: fidelizzazione e fiducia',
  'Palanca: Prueba social': 'Leva: prova sociale',
  'Sin dos cortes comparables': 'Nessun periodo comparabile',
  'Driver más débil': 'Driver più debole',
  'Resumen Ejecutivo · {company}': 'Riepilogo esecutivo · {company}',
  'dudas del proceso de compra': 'dubbi sul processo di acquisto',
  'calificación general': 'valutazione complessiva',
  'precio': 'prezzo',
  'demora o entrega': 'ritardo o consegna',
  'atención': 'assistenza',
  'calidad': 'qualità',
  'confianza': 'fiducia',
  'información o claridad': 'informazioni o chiarezza',
  'La prioridad se eligió por su puntuación relativa frente a las demás debilidades detectadas.':
    'La priorità è stata scelta in base al punteggio relativo rispetto alle altre debolezze rilevate.',
  'Responde la objeción de {topic} observada en {topicCount} de {sampleCount} comentarios analizados; compara la proporción de comentarios críticos después del cambio.':
    'Rispondi all’obiezione {topic}, rilevata in {topicCount} dei {sampleCount} commenti analizzati; confronta la quota di recensioni critiche dopo la modifica.',
  'Reduce la fricción en {driver}: publica condiciones, respaldo o evidencia verificable junto al punto de decisión y mide consultas y conversiones durante 14 días.':
    'Riduci gli ostacoli legati a {driver}: mostra condizioni chiare e prove verificabili nel punto decisionale, poi misura richieste e conversioni per 14 giorni.',
  'Solicita una opinión neutral después de cada experiencia confirmada y compara el volumen mensual sin condicionar el tipo de valoración.':
    'Chiedi un parere neutrale dopo ogni esperienza confermata e confronta il volume mensile senza influenzare il giudizio.',
  'Usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    'Usa {driver} ({score}/100) come prova in una pagina di acquisizione con un’unica chiamata all’azione; misura visite e richieste per 14 giorni.',
  'Activa una solicitud de reseña poscompra para todos los clientes elegibles y compara el próximo corte con las {count} reseñas actuales.':
    'Chiedi una recensione dopo l’acquisto a tutti i clienti idonei e confronta il prossimo periodo con le {count} recensioni attuali.',
  'Publica una prueba de contenido por canal con enlace etiquetado y registra clics, consultas y conversión antes de ampliar inversión.':
    'Testa un contenuto per canale con un link tracciato e registra clic, richieste e conversioni prima di aumentare l’investimento.',
  'Convierte la objeción de {topic} ({count} menciones) en una respuesta visible: FAQ, guía breve o demostración junto a la oferta.':
    'Trasforma l’obiezione {topic} ({count} menzioni) in una risposta visibile: FAQ, guida breve o dimostrazione accanto all’offerta.',
  'Publica tres piezas que contesten preguntas reales de clientes de {category}; mide guardados, clics y consultas durante dos semanas.':
    'Pubblica tre contenuti che rispondano alle domande reali dei clienti di {category}; misura salvataggi, clic e richieste per due settimane.',
  'Revisa las nuevas reseñas al cierre del periodo y confirma si disminuyen las menciones de {topic} antes de escalar el formato.':
    'Alla fine del periodo verifica se le menzioni di {topic} diminuiscono nelle nuove recensioni prima di ampliare il formato.',
  'Prueba un segmento que valore {strong} ({high}/100), en vez de comunicar una oferta amplia; contrástalo con la brecha de {weak} ({low}/100).':
    'Testa un segmento che apprezza {strong} ({high}/100) invece di un’offerta ampia; confrontalo con il divario di {weak} ({low}/100).',
  'Compara dos mensajes para {category} con el mismo canal, presupuesto y periodo; registra consultas y conversiones por variante.':
    'Confronta due messaggi per {category} con lo stesso canale, budget e periodo; registra richieste e conversioni per variante.',
  'Mantén la variante que mejore conversión sin reducir la puntuación de reseñas; valida el resultado antes de escalar.':
    'Mantieni la variante che migliora le conversioni senza ridurre i punteggi; verifica il risultato prima di ampliarla.',
  'Mantén el nivel actual de {metric} ({score}/100) y revisa semanalmente nuevas reseñas para detectar una caída temprana.':
    'Mantieni {metric} al livello attuale ({score}/100) e controlla ogni settimana le nuove recensioni per rilevare cali precoci.',
  'Prueba una mejora acotada para {category} con una métrica de conversión y una línea base antes de ampliar inversión.':
    'Testa un miglioramento mirato per {category} con una metrica di conversione e una base di riferimento prima di aumentare l’investimento.',
  'Compara puntuación, volumen y objeciones al siguiente corte mensual; cambia la prioridad solo si una señal empeora de forma consistente.':
    'Confronta punteggi, volume e obiezioni nel prossimo periodo mensile; cambia priorità solo se un segnale peggiora con costanza.',
  'Durante 14 días, solicita de forma neutral una opinión a cada cliente con experiencia confirmada y registra calificación, texto y fecha para crear una línea base.':
    'Per 14 giorni chiedi un parere neutrale a ogni cliente con esperienza confermata e registra punteggio, testo e data per creare una base di riferimento.',
  'Entrevista a cinco clientes potenciales de {category} sobre sus criterios de compra; conserva las objeciones textuales para orientar la primera prueba.':
    'Intervista cinque potenziali clienti di {category} sui criteri d’acquisto e conserva le obiezioni testuali per guidare il primo test.',
  'Antes de invertir en una campaña, carga reseñas reales y al menos dos cortes mensuales comparables.':
    'Prima di investire in una campagna, inserisci recensioni reali e almeno due periodi mensili comparabili.',
  'Refuerza {driver} con condiciones claras y una prueba verificable; mide si disminuyen las dudas en el siguiente corte.':
    'Rafforza {driver} con condizioni chiare e prove verificabili; verifica se i dubbi diminuiscono nel periodo successivo.',
  'Aprovecha {driver} ({score}/100) en una llamada a la acción y mide consultas antes de escalar.':
    'Usa {driver} ({score}/100) in una chiamata all’azione e misura le richieste prima di ampliare.',
  'Publica una respuesta breve sobre {topic} y observa si baja su recurrencia en nuevas reseñas.':
    'Pubblica una risposta breve su {topic} e controlla se ricorre meno nelle nuove recensioni.',
  'Contrasta una oferta para clientes que valoren {strong} con otra más amplia y compara conversión.':
    'Confronta un’offerta per clienti che apprezzano {strong} con una più ampia e misura le conversioni.'
});
Object.assign(featureTranslations.en, {
  'La voz del cliente concentra {count} menciones sobre {topic}; el complemento convierte ese patrón en contenido útil sin desplazar la prioridad principal.':
    'Customer feedback contains {count} mentions of {topic}; this complement turns that pattern into useful content without displacing the main priority.',
  'Marketing de contenidos: publica una FAQ o guía breve sobre {topic}, enlázala junto a la oferta y mide clics, consultas y recurrencia del tema durante 14 días.':
    'Content marketing: publish an FAQ or short guide about {topic}, link it beside the offer, and track clicks, inquiries, and topic recurrence for 14 days.',
  'No hay un patrón textual dominante; inbound marketing puede aprovechar {driver} ({score}/100) como evidencia y medir consultas antes de escalar.':
    'There is no dominant text pattern; inbound marketing can use {driver} ({score}/100) as evidence and measure inquiries before scaling.',
  'Inbound marketing: crea una página de captación que destaque {driver} ({score}/100) con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    'Inbound marketing: create a landing page highlighting {driver} ({score}/100) with one call to action; track visits and inquiries for 14 days.',
  'No hay comentarios suficientes para atribuir una objeción. Primero recopila opiniones verificables; no se recomienda asumir una necesidad de mercado.':
    'There are not enough comments to identify an objection. First collect verifiable feedback; do not assume an unmet market need.',
  'Validación de datos: solicita opiniones neutrales a clientes con experiencia confirmada; registra tema, calificación y fecha durante 14 días antes de elegir una campaña.':
    'Data validation: neutrally request feedback from customers with a confirmed experience; log topic, rating, and date for 14 days before selecting a campaign.'
});
Object.assign(featureTranslations['zh-CN'], {
  'La voz del cliente concentra {count} menciones sobre {topic}; el complemento convierte ese patrón en contenido útil sin desplazar la prioridad principal.':
    '客户反馈中有{count}次提到{topic}；此补充策略将该模式转化为实用内容，同时不取代主要优先事项。',
  'Marketing de contenidos: publica una FAQ o guía breve sobre {topic}, enlázala junto a la oferta y mide clics, consultas y recurrencia del tema durante 14 días.':
    '内容营销：发布关于{topic}的常见问题或简短指南，将其链接放在方案旁，并跟踪14天内的点击、咨询和该主题的重复提及。',
  'No hay un patrón textual dominante; inbound marketing puede aprovechar {driver} ({score}/100) como evidencia y medir consultas antes de escalar.':
    '没有明显的文本模式；入站营销可利用{driver}（{score}/100）作为证据，并在扩大投入前跟踪咨询。',
  'Inbound marketing: crea una página de captación que destaque {driver} ({score}/100) con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    '入站营销：创建突出{driver}（{score}/100）的获客页面并设置单一行动号召；跟踪14天内的访问和咨询。',
  'No hay comentarios suficientes para atribuir una objeción. Primero recopila opiniones verificables; no se recomienda asumir una necesidad de mercado.':
    '评论不足，无法判断客户异议。请先收集可验证的反馈，不要假设存在未满足的市场需求。',
  'Validación de datos: solicita opiniones neutrales a clientes con experiencia confirmada; registra tema, calificación y fecha durante 14 días antes de elegir una campaña.':
    '数据验证：中立地邀请已确认体验的客户反馈；在选择营销活动前，连续14天记录主题、评分和日期。'
});
Object.assign(featureTranslations.fr, {
  'La voz del cliente concentra {count} menciones sobre {topic}; el complemento convierte ese patrón en contenido útil sin desplazar la prioridad principal.':
    'Les retours clients mentionnent {topic} {count} fois ; ce complément transforme ce signal en contenu utile sans écarter la priorité principale.',
  'Marketing de contenidos: publica una FAQ o guía breve sobre {topic}, enlázala junto a la oferta y mide clics, consultas y recurrencia del tema durante 14 días.':
    'Marketing de contenu : publiez une FAQ ou un guide bref sur {topic} près de l’offre, puis mesurez clics, demandes et récurrence du sujet pendant 14 jours.',
  'No hay un patrón textual dominante; inbound marketing puede aprovechar {driver} ({score}/100) como evidencia y medir consultas antes de escalar.':
    'Aucun motif textuel dominant ne ressort ; l’inbound marketing peut valoriser {driver} ({score}/100) et mesurer les demandes avant d’élargir.',
  'Inbound marketing: crea una página de captación que destaque {driver} ({score}/100) con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    'Inbound marketing : créez une page d’acquisition mettant en avant {driver} ({score}/100) avec un seul appel à l’action ; mesurez visites et demandes pendant 14 jours.',
  'No hay comentarios suficientes para atribuir una objeción. Primero recopila opiniones verificables; no se recomienda asumir una necesidad de mercado.':
    'Les commentaires ne suffisent pas à identifier une objection. Recueillez d’abord des retours vérifiables sans supposer un besoin non satisfait.',
  'Validación de datos: solicita opiniones neutrales a clientes con experiencia confirmada; registra tema, calificación y fecha durante 14 días antes de elegir una campaña.':
    'Validation des données : demandez un avis neutre aux clients ayant une expérience confirmée et consignez sujet, note et date pendant 14 jours avant de choisir une campagne.'
});
Object.assign(featureTranslations.it, {
  'La voz del cliente concentra {count} menciones sobre {topic}; el complemento convierte ese patrón en contenido útil sin desplazar la prioridad principal.':
    'I feedback dei clienti menzionano {topic} {count} volte; il complemento trasforma il segnale in contenuti utili senza spostare la priorità principale.',
  'Marketing de contenidos: publica una FAQ o guía breve sobre {topic}, enlázala junto a la oferta y mide clics, consultas y recurrencia del tema durante 14 días.':
    'Content marketing: pubblica una FAQ o una guida breve su {topic} accanto all’offerta e misura clic, richieste e ricorrenza del tema per 14 giorni.',
  'No hay un patrón textual dominante; inbound marketing puede aprovechar {driver} ({score}/100) como evidencia y medir consultas antes de escalar.':
    'Non emerge un tema testuale dominante; l’inbound marketing può valorizzare {driver} ({score}/100) e misurare le richieste prima di ampliare.',
  'Inbound marketing: crea una página de captación que destaque {driver} ({score}/100) con una llamada a la acción única; mide visitas y consultas durante 14 días.':
    'Inbound marketing: crea una pagina di acquisizione che evidenzi {driver} ({score}/100) con un’unica call to action e misura visite e richieste per 14 giorni.',
  'No hay comentarios suficientes para atribuir una objeción. Primero recopila opiniones verificables; no se recomienda asumir una necesidad de mercado.':
    'I commenti non bastano per identificare un’obiezione. Raccogli prima feedback verificabili, senza presumere un bisogno insoddisfatto.',
  'Validación de datos: solicita opiniones neutrales a clientes con experiencia confirmada; registra tema, calificación y fecha durante 14 días antes de elegir una campaña.':
    'Validazione dei dati: chiedi opinioni neutrali ai clienti con un’esperienza confermata e registra tema, valutazione e data per 14 giorni prima di scegliere una campagna.'
});
Object.assign(featureTranslations.en, {
  'Solo las cuentas con perfil de Usuario, Comunidad o Empresa pueden crear encuestas.':
    'Only signed-in User, Community, or Company accounts can create surveys.',
  'Selecciona una categoría para publicar la encuesta.': 'Select a category before publishing the survey.',
  'Escribe una pregunta de hasta 160 caracteres.': 'Enter a question of up to 160 characters.',
  'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.':
    'Add 2 to 5 unique comma-separated options; do not leave an option blank.',
  'No se pudo guardar la encuesta: Supabase rechazó la operación por permisos (RLS). Código {code}: {reason}':
    'Could not save the survey: Supabase rejected the request due to permissions (RLS). Code {code}: {reason}',
  'No se pudo guardar la encuesta: la tabla o una columna no coincide con el esquema actual. Código {code}: {reason}':
    'Could not save the survey: the table or a column does not match the current schema. Code {code}: {reason}',
  'No se pudo inicializar Supabase al guardar la encuesta: {reason}':
    'Could not initialize Supabase while saving the survey: {reason}',
  'No se pudo guardar la encuesta. Código {code}: {reason}':
    'Could not save the survey. Code {code}: {reason}'
});
Object.assign(featureTranslations['zh-CN'], {
  'Solo las cuentas con perfil de Usuario, Comunidad o Empresa pueden crear encuestas.':
    '仅已登录的用户、社区或企业账户可以创建调查。',
  'Selecciona una categoría para publicar la encuesta.': '发布调查前请选择类别。',
  'Escribe una pregunta de hasta 160 caracteres.': '请输入不超过160个字符的问题。',
  'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.':
    '请添加2至5个以逗号分隔的唯一选项，不要留空。',
  'No se pudo guardar la encuesta: Supabase rechazó la operación por permisos (RLS). Código {code}: {reason}':
    '无法保存调查：Supabase因权限（RLS）拒绝了请求。代码{code}：{reason}',
  'No se pudo guardar la encuesta: la tabla o una columna no coincide con el esquema actual. Código {code}: {reason}':
    '无法保存调查：表或列与当前Supabase架构不匹配。代码{code}：{reason}',
  'No se pudo inicializar Supabase al guardar la encuesta: {reason}':
    '保存调查时无法初始化Supabase：{reason}',
  'No se pudo guardar la encuesta. Código {code}: {reason}':
    '无法保存调查。代码{code}：{reason}'
});
Object.assign(featureTranslations.fr, {
  'Solo las cuentas con perfil de Usuario, Comunidad o Empresa pueden crear encuestas.':
    'Seuls les comptes connectés de type Utilisateur, Communauté ou Entreprise peuvent créer un sondage.',
  'Selecciona una categoría para publicar la encuesta.': 'Choisissez une catégorie avant de publier le sondage.',
  'Escribe una pregunta de hasta 160 caracteres.': 'Saisissez une question de 160 caractères maximum.',
  'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.':
    'Ajoutez 2 à 5 choix uniques séparés par des virgules ; aucun choix ne doit être vide.',
  'No se pudo guardar la encuesta: Supabase rechazó la operación por permisos (RLS). Código {code}: {reason}':
    'Impossible d’enregistrer le sondage : Supabase a refusé la requête pour des raisons de droits (RLS). Code {code} : {reason}',
  'No se pudo guardar la encuesta: la tabla o una columna no coincide con el esquema actual. Código {code}: {reason}':
    'Impossible d’enregistrer le sondage : la table ou une colonne ne correspond pas au schéma actuel. Code {code} : {reason}',
  'No se pudo inicializar Supabase al guardar la encuesta: {reason}':
    'Impossible d’initialiser Supabase lors de l’enregistrement du sondage : {reason}',
  'No se pudo guardar la encuesta. Código {code}: {reason}':
    'Impossible d’enregistrer le sondage. Code {code} : {reason}'
});
Object.assign(featureTranslations.it, {
  'Solo las cuentas con perfil de Usuario, Comunidad o Empresa pueden crear encuestas.':
    'Solo gli account connessi di tipo Utente, Comunità o Azienda possono creare sondaggi.',
  'Selecciona una categoría para publicar la encuesta.': 'Seleziona una categoria prima di pubblicare il sondaggio.',
  'Escribe una pregunta de hasta 160 caracteres.': 'Inserisci una domanda di massimo 160 caratteri.',
  'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.':
    'Aggiungi da 2 a 5 opzioni uniche separate da virgole; non lasciare opzioni vuote.',
  'No se pudo guardar la encuesta: Supabase rechazó la operación por permisos (RLS). Código {code}: {reason}':
    'Impossibile salvare il sondaggio: Supabase ha rifiutato la richiesta per autorizzazioni (RLS). Codice {code}: {reason}',
  'No se pudo guardar la encuesta: la tabla o una columna no coincide con el esquema actual. Código {code}: {reason}':
    'Impossibile salvare il sondaggio: la tabella o una colonna non corrisponde allo schema attuale. Codice {code}: {reason}',
  'No se pudo inicializar Supabase al guardar la encuesta: {reason}':
    'Impossibile inizializzare Supabase durante il salvataggio del sondaggio: {reason}',
  'No se pudo guardar la encuesta. Código {code}: {reason}':
    'Impossibile salvare il sondaggio. Codice {code}: {reason}'
});
Object.assign(featureTranslations.en, {
  'Automático': 'Automatic',
  'Manual': 'Manual',
  'consultas calificadas': 'qualified inquiries',
  'conversiones de compra': 'purchase conversions',
  'recompra y referidos': 'repeat purchases and referrals',
  'pruebas iniciales': 'initial trials',
  'clics, guardados y consultas': 'clicks, saves, and inquiries',
  'costo por consulta calificada y conversión': 'cost per qualified inquiry and conversion',
  'visitas que llegan a consulta o compra': 'visits that lead to an inquiry or purchase',
  'recompra, referidos y bajas': 'repeat purchases, referrals, and unsubscribes',
  'tiempo de respuesta y resolución': 'response and resolution time',
  'Táctica para el objetivo': 'Objective-specific tactic',
  'Intervención sobre la debilidad prioritaria': 'Intervention on the priority weakness',
  'Ejecución para el canal elegido': 'Execution for the selected channel',
  'Medición de la combinación': 'Measure the selected combination',
  'Combinación elegida: {objective} · canal {channel} ({mode}). Prioridad: {strategy} ({criticality}); driver foco: {weakDriver} ({weakScore}). KPI objetivo: {objectiveKpi}.':
    'Selected combination: {objective} · {mode} channel {channel}. Priority: {strategy} ({criticality}); focus driver: {weakDriver} ({weakScore}). Objective KPI: {objectiveKpi}.',
  'Captación: enfoca {company} en un segmento de {category} que valore {strongDriver} ({strongScore}); usa las {reviewCount} reseñas como prueba social y corrige {weakDriver} ({weakScore}) antes de aumentar la inversión.':
    'Acquisition: target a {category} segment that values {strongDriver} ({strongScore}); use {company}’s {reviewCount} reviews as social proof and address {weakDriver} ({weakScore}) before increasing spend.',
  'Conversión: elimina fricción en {weakDriver} ({weakScore}) para {company}; responde {objection} ({objectionCount} de {sampleCount} comentarios analizados) y prueba una llamada a la acción clara para {category}.':
    'Conversion: reduce friction around {weakDriver} ({weakScore}) for {company}; address {objection} ({objectionCount} of {sampleCount} analyzed comments) and test a clear call to action for {category}.',
  'Fidelización: para {company}, protege {strongDriver} ({strongScore}) y mejora {weakDriver} ({weakScore}) con seguimiento poscompra y una solicitud de recomendación no condicionada.':
    'Retention: protect {strongDriver} ({strongScore}) and improve {weakDriver} ({weakScore}) for {company} with post-purchase follow-up and an unbiased referral request.',
  'Lanzamiento: posiciona {company} en {category} alrededor de {strongDriver} ({strongScore}); presenta {averageScore} de valoración y {reviewCount} reseñas como evidencia disponible, y valida el mensaje con un segmento pequeño.':
    'Launch: position {company} in {category} around {strongDriver} ({strongScore}); use its {averageScore} rating and {reviewCount} reviews as available proof, then validate the message with a small segment.',
  'Redes sociales y testimonios: publica dos variantes que respondan {objection} y destaquen {strongDriver} ({strongScore}); compara guardados, clics y consultas por variante durante el mismo periodo.':
    'Social and testimonials: publish two variants addressing {objection} and highlighting {strongDriver} ({strongScore}); compare saves, clicks, and inquiries for each over the same period.',
  'Anuncios y captación: dirige dos anuncios a segmentos distintos de {category}; usa {strongDriver} ({strongScore}) como prueba, trata {weakDriver} ({weakScore}) en el mensaje y compara costo por consulta calificada.':
    'Paid acquisition: target two ads to distinct {category} segments; use {strongDriver} ({strongScore}) as proof, address {weakDriver} ({weakScore}), and compare cost per qualified inquiry.',
  'Página de venta y educación: coloca {averageScore} de valoración, {reviewCount} reseñas y una respuesta a {objection} junto a una sola llamada a la acción; mide qué proporción de visitas consulta o compra.':
    'Landing page: show the {averageScore} rating, {reviewCount} reviews, and an answer to {objection} beside one clear call to action; measure the share of visits that inquire or buy.',
  'Email, fidelización y referidos: segmenta clientes con consentimiento; usa {strongDriver} ({strongScore}) para reforzar el vínculo y una acción concreta sobre {weakDriver} ({weakScore}); registra recompra y referidos por envío.':
    'Email and loyalty: segment opted-in customers; use {strongDriver} ({strongScore}) to reinforce loyalty and address {weakDriver} ({weakScore}); track repeat purchases and referrals per send.',
  'Atención y experiencia: ajusta el guion para resolver {objection} y mejorar {weakDriver} ({weakScore}); compara tiempo de respuesta, resolución y comentarios críticos ({criticalShare}) antes y después.':
    'Customer experience: update the service script to resolve {objection} and improve {weakDriver} ({weakScore}); compare response time, resolution, and critical feedback ({criticalShare}) before and after.',
  'Mide {objectiveKpi} y {channelKpi} durante 14 días. StudioMCD aún no guarda esos indicadores: crea su línea base y compárala con {averageScore}, {reviewCount} reseñas y {criticalShare} de comentarios críticos; escala solo si mejora el KPI sin deteriorar la calificación.':
    'Track {objectiveKpi} and {channelKpi} for 14 days. StudioMCD does not store these metrics yet, so establish a baseline and compare it with {averageScore}, {reviewCount} reviews, and {criticalShare} critical feedback; scale only if the KPI improves without lowering ratings.'
});
Object.assign(featureTranslations['zh-CN'], {
  'Automático': '自动',
  'Manual': '手动',
  'consultas calificadas': '合格咨询',
  'conversiones de compra': '购买转化',
  'recompra y referidos': '复购与推荐',
  'pruebas iniciales': '初次试用',
  'clics, guardados y consultas': '点击、收藏和咨询',
  'costo por consulta calificada y conversión': '每次合格咨询成本与转化率',
  'visitas que llegan a consulta o compra': '访问后咨询或购买的比例',
  'recompra, referidos y bajas': '复购、推荐和退订',
  'tiempo de respuesta y resolución': '响应与解决时间',
  'Táctica para el objetivo': '目标战术',
  'Intervención sobre la debilidad prioritaria': '针对首要弱点的干预',
  'Ejecución para el canal elegido': '所选渠道的执行方案',
  'Medición de la combinación': '组合效果衡量',
  'Combinación elegida: {objective} · canal {channel} ({mode}). Prioridad: {strategy} ({criticality}); driver foco: {weakDriver} ({weakScore}). KPI objetivo: {objectiveKpi}.':
    '所选组合：{objective} · {mode}渠道{channel}。优先策略：{strategy}（{criticality}）；重点驱动因素：{weakDriver}（{weakScore}）。目标KPI：{objectiveKpi}。',
  'Captación: enfoca {company} en un segmento de {category} que valore {strongDriver} ({strongScore}); usa las {reviewCount} reseñas como prueba social y corrige {weakDriver} ({weakScore}) antes de aumentar la inversión.':
    '获客：面向重视{strongDriver}（{strongScore}）的{category}细分客群推广{company}；将现有{reviewCount}条评价作为社会证明，并在增加投入前改善{weakDriver}（{weakScore}）。',
  'Conversión: elimina fricción en {weakDriver} ({weakScore}) para {company}; responde {objection} ({objectionCount} de {sampleCount} comentarios analizados) y prueba una llamada a la acción clara para {category}.':
    '转化：为{company}降低{weakDriver}（{weakScore}）带来的阻碍；回应{objection}异议（分析的{sampleCount}条评论中有{objectionCount}条提及），并为{category}测试清晰的行动号召。',
  'Fidelización: para {company}, protege {strongDriver} ({strongScore}) y mejora {weakDriver} ({weakScore}) con seguimiento poscompra y una solicitud de recomendación no condicionada.':
    '留存：通过购后跟进和不带倾向的推荐邀请，维护{company}的{strongDriver}（{strongScore}）并改善{weakDriver}（{weakScore}）。',
  'Lanzamiento: posiciona {company} en {category} alrededor de {strongDriver} ({strongScore}); presenta {averageScore} de valoración y {reviewCount} reseñas como evidencia disponible, y valida el mensaje con un segmento pequeño.':
    '发布：围绕{strongDriver}（{strongScore}）在{category}市场定位{company}；展示{averageScore}评分和{reviewCount}条评价，并先在小型客群中验证信息。',
  'Redes sociales y testimonios: publica dos variantes que respondan {objection} y destaquen {strongDriver} ({strongScore}); compara guardados, clics y consultas por variante durante el mismo periodo.':
    '社交媒体与评价：发布两个版本，回应{objection}并突出{strongDriver}（{strongScore}）；在相同周期比较各版本的收藏、点击和咨询。',
  'Anuncios y captación: dirige dos anuncios a segmentos distintos de {category}; usa {strongDriver} ({strongScore}) como prueba, trata {weakDriver} ({weakScore}) en el mensaje y compara costo por consulta calificada.':
    '广告获客：向不同的{category}客群投放两个广告；用{strongDriver}（{strongScore}）作为证明，在文案中回应{weakDriver}（{weakScore}），并比较每次合格咨询成本。',
  'Página de venta y educación: coloca {averageScore} de valoración, {reviewCount} reseñas y una respuesta a {objection} junto a una sola llamada a la acción; mide qué proporción de visitas consulta o compra.':
    '销售与教育页面：在单一行动号召旁展示{averageScore}评分、{reviewCount}条评价以及对{objection}的回应；衡量访问后咨询或购买的比例。',
  'Email, fidelización y referidos: segmenta clientes con consentimiento; usa {strongDriver} ({strongScore}) para reforzar el vínculo y una acción concreta sobre {weakDriver} ({weakScore}); registra recompra y referidos por envío.':
    '邮件与忠诚计划：对已同意接收信息的客户分组；用{strongDriver}（{strongScore}）巩固关系并改善{weakDriver}（{weakScore}），逐次记录复购和推荐。',
  'Atención y experiencia: ajusta el guion para resolver {objection} y mejorar {weakDriver} ({weakScore}); compara tiempo de respuesta, resolución y comentarios críticos ({criticalShare}) antes y después.':
    '服务体验：调整服务话术以解决{objection}并改善{weakDriver}（{weakScore}）；比较调整前后的响应时间、解决率和负面评价比例（{criticalShare}）。',
  'Mide {objectiveKpi} y {channelKpi} durante 14 días. StudioMCD aún no guarda esos indicadores: crea su línea base y compárala con {averageScore}, {reviewCount} reseñas y {criticalShare} de comentarios críticos; escala solo si mejora el KPI sin deteriorar la calificación.':
    '连续14天跟踪{objectiveKpi}和{channelKpi}。StudioMCD尚未保存这些指标，请先建立基线，再与{averageScore}评分、{reviewCount}条评价和{criticalShare}负面评价比例比较；只有KPI改善且评分未下降时才扩大投入。'
});
Object.assign(featureTranslations.fr, {
  'Automático': 'Automatique',
  'Manual': 'Manuel',
  'consultas calificadas': 'demandes qualifiées',
  'conversiones de compra': 'conversions d’achat',
  'recompra y referidos': 'achats répétés et recommandations',
  'pruebas iniciales': 'premiers essais',
  'clics, guardados y consultas': 'clics, enregistrements et demandes',
  'costo por consulta calificada y conversión': 'coût par demande qualifiée et conversion',
  'visitas que llegan a consulta o compra': 'visites menant à une demande ou un achat',
  'recompra, referidos y bajas': 'achats répétés, recommandations et désabonnements',
  'tiempo de respuesta y resolución': 'délais de réponse et de résolution',
  'Táctica para el objetivo': 'Tactique liée à l’objectif',
  'Intervención sobre la debilidad prioritaria': 'Intervention sur la faiblesse prioritaire',
  'Ejecución para el canal elegido': 'Exécution sur le canal choisi',
  'Medición de la combinación': 'Mesure de la combinaison',
  'Combinación elegida: {objective} · canal {channel} ({mode}). Prioridad: {strategy} ({criticality}); driver foco: {weakDriver} ({weakScore}). KPI objetivo: {objectiveKpi}.':
    'Combinaison choisie : {objective} · canal {channel} ({mode}). Priorité : {strategy} ({criticality}) ; levier ciblé : {weakDriver} ({weakScore}). KPI : {objectiveKpi}.',
  'Captación: enfoca {company} en un segmento de {category} que valore {strongDriver} ({strongScore}); usa las {reviewCount} reseñas como prueba social y corrige {weakDriver} ({weakScore}) antes de aumentar la inversión.':
    'Acquisition : ciblez un segment de {category} sensible à {strongDriver} ({strongScore}) ; utilisez les {reviewCount} avis de {company} comme preuve sociale et améliorez {weakDriver} ({weakScore}) avant d’investir davantage.',
  'Conversión: elimina fricción en {weakDriver} ({weakScore}) para {company}; responde {objection} ({objectionCount} de {sampleCount} comentarios analizados) y prueba una llamada a la acción clara para {category}.':
    'Conversion : réduisez les freins liés à {weakDriver} ({weakScore}) pour {company} ; répondez à {objection} ({objectionCount} sur {sampleCount} commentaires analysés) et testez un appel à l’action clair pour {category}.',
  'Fidelización: para {company}, protege {strongDriver} ({strongScore}) y mejora {weakDriver} ({weakScore}) con seguimiento poscompra y una solicitud de recomendación no condicionada.':
    'Fidélisation : protégez {strongDriver} ({strongScore}) et améliorez {weakDriver} ({weakScore}) pour {company} grâce au suivi après achat et à une demande de recommandation neutre.',
  'Lanzamiento: posiciona {company} en {category} alrededor de {strongDriver} ({strongScore}); presenta {averageScore} de valoración y {reviewCount} reseñas como evidencia disponible, y valida el mensaje con un segmento pequeño.':
    'Lancement : positionnez {company} dans {category} autour de {strongDriver} ({strongScore}) ; présentez la note de {averageScore} et les {reviewCount} avis disponibles, puis testez le message sur un petit segment.',
  'Redes sociales y testimonios: publica dos variantes que respondan {objection} y destaquen {strongDriver} ({strongScore}); compara guardados, clics y consultas por variante durante el mismo periodo.':
    'Réseaux sociaux et témoignages : publiez deux variantes répondant à {objection} et mettant en avant {strongDriver} ({strongScore}) ; comparez enregistrements, clics et demandes sur la même période.',
  'Anuncios y captación: dirige dos anuncios a segmentos distintos de {category}; usa {strongDriver} ({strongScore}) como prueba, trata {weakDriver} ({weakScore}) en el mensaje y compara costo por consulta calificada.':
    'Publicité : ciblez deux segments distincts de {category} ; utilisez {strongDriver} ({strongScore}) comme preuve, traitez {weakDriver} ({weakScore}) dans le message et comparez le coût par demande qualifiée.',
  'Página de venta y educación: coloca {averageScore} de valoración, {reviewCount} reseñas y una respuesta a {objection} junto a una sola llamada a la acción; mide qué proporción de visitas consulta o compra.':
    'Page de vente : affichez la note de {averageScore}, les {reviewCount} avis et une réponse à {objection} près d’un seul appel à l’action ; mesurez la part des visites menant à une demande ou un achat.',
  'Email, fidelización y referidos: segmenta clientes con consentimiento; usa {strongDriver} ({strongScore}) para reforzar el vínculo y una acción concreta sobre {weakDriver} ({weakScore}); registra recompra y referidos por envío.':
    'E-mail et fidélisation : segmentez les clients ayant donné leur accord ; valorisez {strongDriver} ({strongScore}) et améliorez {weakDriver} ({weakScore}), puis suivez achats répétés et recommandations par envoi.',
  'Atención y experiencia: ajusta el guion para resolver {objection} y mejorar {weakDriver} ({weakScore}); compara tiempo de respuesta, resolución y comentarios críticos ({criticalShare}) antes y después.':
    'Service client : adaptez le script pour résoudre {objection} et améliorer {weakDriver} ({weakScore}) ; comparez les délais, la résolution et les avis critiques ({criticalShare}) avant et après.',
  'Mide {objectiveKpi} y {channelKpi} durante 14 días. StudioMCD aún no guarda esos indicadores: crea su línea base y compárala con {averageScore}, {reviewCount} reseñas y {criticalShare} de comentarios críticos; escala solo si mejora el KPI sin deteriorar la calificación.':
    'Mesurez {objectiveKpi} et {channelKpi} pendant 14 jours. StudioMCD ne conserve pas encore ces indicateurs : établissez une référence et comparez-la à {averageScore}, {reviewCount} avis et {criticalShare} d’avis critiques ; élargissez uniquement si le KPI progresse sans dégrader les notes.'
});
Object.assign(featureTranslations.it, {
  'Automático': 'Automatico',
  'Manual': 'Manuale',
  'consultas calificadas': 'richieste qualificate',
  'conversiones de compra': 'conversioni di acquisto',
  'recompra y referidos': 'riacquisti e referral',
  'pruebas iniciales': 'prove iniziali',
  'clics, guardados y consultas': 'clic, salvataggi e richieste',
  'costo por consulta calificada y conversión': 'costo per richiesta qualificata e conversione',
  'visitas que llegan a consulta o compra': 'visite che portano a richieste o acquisti',
  'recompra, referidos y bajas': 'riacquisti, referral e disiscrizioni',
  'tiempo de respuesta y resolución': 'tempi di risposta e risoluzione',
  'Táctica para el objetivo': 'Tattica per l’obiettivo',
  'Intervención sobre la debilidad prioritaria': 'Intervento sulla debolezza prioritaria',
  'Ejecución para el canal elegido': 'Esecuzione sul canale scelto',
  'Medición de la combinación': 'Misurazione della combinazione',
  'Combinación elegida: {objective} · canal {channel} ({mode}). Prioridad: {strategy} ({criticality}); driver foco: {weakDriver} ({weakScore}). KPI objetivo: {objectiveKpi}.':
    'Combinazione scelta: {objective} · canale {channel} ({mode}). Priorità: {strategy} ({criticality}); driver da migliorare: {weakDriver} ({weakScore}). KPI obiettivo: {objectiveKpi}.',
  'Captación: enfoca {company} en un segmento de {category} que valore {strongDriver} ({strongScore}); usa las {reviewCount} reseñas como prueba social y corrige {weakDriver} ({weakScore}) antes de aumentar la inversión.':
    'Acquisizione: rivolgiti a un segmento di {category} che apprezza {strongDriver} ({strongScore}); usa le {reviewCount} recensioni di {company} come prova sociale e migliora {weakDriver} ({weakScore}) prima di aumentare l’investimento.',
  'Conversión: elimina fricción en {weakDriver} ({weakScore}) para {company}; responde {objection} ({objectionCount} de {sampleCount} comentarios analizados) y prueba una llamada a la acción clara para {category}.':
    'Conversione: riduci gli ostacoli legati a {weakDriver} ({weakScore}) per {company}; rispondi a {objection} ({objectionCount} su {sampleCount} commenti analizzati) e testa una chiamata all’azione chiara per {category}.',
  'Fidelización: para {company}, protege {strongDriver} ({strongScore}) y mejora {weakDriver} ({weakScore}) con seguimiento poscompra y una solicitud de recomendación no condicionada.':
    'Fidelizzazione: proteggi {strongDriver} ({strongScore}) e migliora {weakDriver} ({weakScore}) per {company} con follow-up post-acquisto e una richiesta di referral non condizionata.',
  'Lanzamiento: posiciona {company} en {category} alrededor de {strongDriver} ({strongScore}); presenta {averageScore} de valoración y {reviewCount} reseñas como evidencia disponible, y valida el mensaje con un segmento pequeño.':
    'Lancio: posiziona {company} in {category} attorno a {strongDriver} ({strongScore}); usa la valutazione di {averageScore} e le {reviewCount} recensioni come prova e verifica il messaggio su un piccolo segmento.',
  'Redes sociales y testimonios: publica dos variantes que respondan {objection} y destaquen {strongDriver} ({strongScore}); compara guardados, clics y consultas por variante durante el mismo periodo.':
    'Social e testimonianze: pubblica due varianti che rispondano a {objection} e mettano in evidenza {strongDriver} ({strongScore}); confronta salvataggi, clic e richieste nello stesso periodo.',
  'Anuncios y captación: dirige dos anuncios a segmentos distintos de {category}; usa {strongDriver} ({strongScore}) como prueba, trata {weakDriver} ({weakScore}) en el mensaje y compara costo por consulta calificada.':
    'Annunci: indirizza due annunci a segmenti diversi di {category}; usa {strongDriver} ({strongScore}) come prova, affronta {weakDriver} ({weakScore}) nel messaggio e confronta il costo per richiesta qualificata.',
  'Página de venta y educación: coloca {averageScore} de valoración, {reviewCount} reseñas y una respuesta a {objection} junto a una sola llamada a la acción; mide qué proporción de visitas consulta o compra.':
    'Pagina di vendita: mostra la valutazione di {averageScore}, le {reviewCount} recensioni e una risposta a {objection} accanto a un’unica chiamata all’azione; misura quante visite generano richieste o acquisti.',
  'Email, fidelización y referidos: segmenta clientes con consentimiento; usa {strongDriver} ({strongScore}) para reforzar el vínculo y una acción concreta sobre {weakDriver} ({weakScore}); registra recompra y referidos por envío.':
    'Email e fidelizzazione: segmenta i clienti consenzienti; valorizza {strongDriver} ({strongScore}) e migliora {weakDriver} ({weakScore}), poi registra riacquisti e referral per invio.',
  'Atención y experiencia: ajusta el guion para resolver {objection} y mejorar {weakDriver} ({weakScore}); compara tiempo de respuesta, resolución y comentarios críticos ({criticalShare}) antes y después.':
    'Assistenza: aggiorna lo script per risolvere {objection} e migliorare {weakDriver} ({weakScore}); confronta tempi di risposta, risoluzione e recensioni critiche ({criticalShare}) prima e dopo.',
  'Mide {objectiveKpi} y {channelKpi} durante 14 días. StudioMCD aún no guarda esos indicadores: crea su línea base y compárala con {averageScore}, {reviewCount} reseñas y {criticalShare} de comentarios críticos; escala solo si mejora el KPI sin deteriorar la calificación.':
    'Misura {objectiveKpi} e {channelKpi} per 14 giorni. StudioMCD non salva ancora questi indicatori: crea una base e confrontala con {averageScore}, {reviewCount} recensioni e {criticalShare} di commenti critici; amplia solo se il KPI migliora senza peggiorare i punteggi.'
});

Object.entries(featureTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

Object.assign(uiTranslations.en, {
  'Datos insuficientes para comparar': 'Insufficient data to compare',
  'No hay datos suficientes para comparar esta categoría.': 'There is not enough data to compare this category.',
  'Ventajas, desventajas y análisis por empresa': 'Company advantages, disadvantages, and analysis',
  'Lidera {metric} con {score}/100, una ventaja de {difference} puntos frente a la empresa comparada.':
    'Leads in {metric} at {score}/100, {difference} points ahead of the other company.',
  'Mejor señal propia: {metric} ({score}/100); no supera una brecha comparable de forma concluyente.':
    'Best internal signal: {metric} ({score}/100); no conclusive comparative lead is established.',
  'No hay una ventaja cuantificable con los datos disponibles.': 'No quantifiable advantage is available from the current data.',
  'Evidencia favorable en comentarios ({topic}): “{quote}”.': 'Favorable review evidence ({topic}): “{quote}”.',
  '{company} marca {score}/100 en {metric}, {difference} puntos por debajo de {opponent}.':
    '{company} scores {score}/100 in {metric}, {difference} points behind {opponent}.',
  'El freno observado es {topic}: {count} comentario(s) crítico(s) de {sample} con texto.':
    'The observed friction is {topic}: {count} critical comment(s) among {sample} with text.',
  'Dentro de su propio perfil, {driver} es el driver más bajo ({score}/100), aunque no queda por debajo de la otra empresa en una métrica comparable.':
    'Within its own profile, {driver} is the lowest driver ({score}/100), though it does not trail the other company on a comparable metric.',
  'No se identificó un freno cuantificable; faltan datos comparables.': 'No quantifiable vulnerability was identified; comparable data is missing.',
  'La reseña que concreta este riesgo dice: “{quote}”.': 'The review that illustrates this risk says: “{quote}”.',
  'No hay reseñas que validen la reputación; interpreta drivers y promedio con cautela.':
    'There are no reviews to validate reputation; interpret drivers and averages cautiously.',
  'La muestra es menor: {count} reseñas frente a {opponentCount} de {opponent}; la incertidumbre puede ser mayor.':
    'The sample is smaller: {count} reviews versus {opponentCount} for {opponent}; uncertainty may be higher.',
  'Las reseñas y drivers no miden ventas ni cuota de mercado; valida esta lectura con conversión y recompra.':
    'Reviews and drivers do not measure sales or market share; validate this reading with conversion and repeat purchases.',
  'Aún no hay datos suficientes para recomendar una intervención específica.':
    'There is not enough data to recommend a specific intervention yet.',
  '{leader} lidera el promedio combinado con {score}/100; la cifra orienta la posición, pero no sustituye ventas ni cuota de mercado.':
    '{leader} leads the combined average at {score}/100; this indicates positioning, but does not replace sales or market share.',
  'El promedio combinado está empatado; la decisión debe basarse en las brechas por driver y en la fricción concreta que revelan los comentarios.':
    'The combined average is tied; decisions should rely on driver gaps and the specific friction revealed by reviews.',
  'No hay suficiente cobertura común para declarar un liderazgo. Completa las métricas faltantes y valida el resultado con conversión y recompra.':
    'There is not enough shared coverage to declare a leader. Complete missing metrics and validate results with conversion and repeat purchases.',
  'La calificación observada es {scoreA}/100 para {companyA} y {scoreB}/100 para {companyB}; hay {reviewsA} y {reviewsB} reseñas, respectivamente. Son señales de reputación, no una medición de ventas.':
    'Observed ratings are {scoreA}/100 for {companyA} and {scoreB}/100 for {companyB}, with {reviewsA} and {reviewsB} reviews respectively. These indicate reputation, not sales.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; sus comentarios señalan {topic}, con evidencia: “{quote}”.':
    'Decision for {company}: first close the {difference}-point gap in {metric} versus {opponent}; its reviews flag {topic}, evidenced by: “{quote}”.',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión.':
    'Decision for {company}: defend {metric}, where it leads by {difference} points; focus the next test on {topic} and verify its effect on conversion.',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial.':
    'Decision for {company}: do not increase investment until {topic} is validated with a comparable sample and a commercial KPI.',
  'Configuración elegida: {objective} con {channel} ({mode}); KPI objetivo: {objectiveKpi} y KPI del canal: {channelKpi}.':
    'Selected setup: {objective} using {channel} ({mode}); objective KPI: {objectiveKpi}, channel KPI: {channelKpi}.',
  'Voz del cliente': 'Customer voice',
  'Patrón crítico: {topic}, en {count} comentario(s) de {sample} con texto. Evidencia: “{quote}”.':
    'Critical pattern: {topic}, in {count} of {sample} comments with text. Evidence: “{quote}”.',
  'No emerge una objeción crítica recurrente; esta opinión resume la señal disponible: “{quote}”.':
    'No recurring critical objection emerged; this review summarizes the available signal: “{quote}”.',
  'Hay reseñas contabilizadas, pero no se dispone de texto para identificar objeciones reales.':
    'Reviews are counted, but there is no text available to identify actual objections.',
  'Aún no hay comentarios para analizar la voz del cliente.': 'There are no comments to analyze customer voice yet.',
  'Clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    'Classify {count} critical signals about {topic} and fix the customer touchpoint described here: “{quote}”. Review new mentions at the next checkpoint.',
  'Prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    'Test a concrete fix for {topic} and compare its recurrence in new reviews at the next checkpoint.',
  'Cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    'Close the {difference}-point gap in {metric} versus {opponent} with a bounded test; record the same indicator before and after.',
  'Aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    'Grow the verified review sample from {count} before treating results as a stable preference; request neutral feedback after each eligible experience.',
  'Eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    'Improve {driver} ({score}/100) with a measurable intervention at the customer decision point; recalculate it at the next checkpoint.',
  'Compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    'Compare ratings with conversion and repeat purchases at the next checkpoint to confirm which signal predicts business results.',
  'Compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    'Compare two variants for {metric} with the same audience, period, and channel; keep the variant that narrows the relative gap without harming the experience.',
  'Convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    'Turn favorable feedback about {topic} into social proof, with permission and without promising outcomes unsupported by reviews.',
  'calidad y durabilidad': 'quality and durability',
  'variedad o disponibilidad': 'variety or availability',
  'experiencia general': 'overall experience',
  'promedio de drivers': 'average driver score',
  'el recorrido de compra': 'the purchase journey',
  'El freno observado es {topic}: {count} de {sample} comentarios con texto son críticos.':
    'The main friction is {topic}: {count} of {sample} comments with text are critical.',
  'Patrón crítico: {topic}, en {count} de {sample} comentarios con texto. Evidencia: “{quote}”.':
    'Critical pattern: {topic}, in {count} of {sample} comments with text. Evidence: “{quote}”.',
  'Diseña para {company} una prueba de mejora sobre {topic}; registra la frecuencia actual y verifica el cambio en la siguiente revisión.':
    'Design an improvement test for {company} around {topic}; record its current frequency and verify the change in the next review.',
  'En {company}, enfoca el próximo ciclo en {metric}: la distancia frente a {opponent} es de {difference} puntos. Compara el indicador con una línea base.':
    'For {company}, focus the next cycle on {metric}: the gap versus {opponent} is {difference} points. Compare the metric with a baseline.',
  'En {company}, reúne más evidencia de clientes a partir de las {count} reseñas actuales; compara la próxima muestra antes de decidir un cambio de posicionamiento.':
    'For {company}, gather more customer evidence beyond the current {count} reviews; compare the next sample before changing positioning.',
  'En {company}, intervén en el momento de decisión para mejorar {driver} ({score}/100) y verifica el resultado en el próximo corte.':
    'For {company}, intervene at the decision point to improve {driver} ({score}/100) and verify the result at the next checkpoint.',
  'En {company}, contrasta calificación, conversión y recompra en el próximo corte para identificar qué medida anticipa mejor el desempeño.':
    'For {company}, compare ratings, conversion, and repeat purchases at the next checkpoint to identify which measure best predicts performance.',
  'En {company}, prueba dos mensajes orientados a {metric} bajo condiciones equivalentes y selecciona el que cierre más la distancia competitiva sin afectar la experiencia.':
    'For {company}, test two messages for {metric} under equivalent conditions and select the one that closes more of the competitive gap without harming the experience.',
  'En {company}, amplifica la señal positiva de {topic} con una historia de cliente autorizada y verifica si genera consultas calificadas.':
    'For {company}, amplify the positive signal for {topic} with an authorized customer story and verify whether it drives qualified inquiries.',
  'Para {company}, aplica una corrección sobre {topic} en el punto de contacto correspondiente; compara su frecuencia con la línea base en el próximo corte.':
    'For {company}, apply a fix for {topic} at the relevant touchpoint; compare its frequency with the baseline at the next checkpoint.',
  'Fragmento real de cliente: “{quote}”.': 'Actual customer excerpt: “{quote}”.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte para validar la mejora.':
    'Decision for {company}: first close the {difference}-point gap in {metric} versus {opponent}; monitor {topic} at the next checkpoint to validate improvement.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte. Ejecuta una prueba de 14 días en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    'Decision for {company}: first close the {difference}-point gap in {metric} versus {opponent}; monitor {topic} at the next checkpoint. Run a 14-day test at one touchpoint and scale only if the metric improves without harming conversion or ratings.',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión. Mantén el mismo público y periodo para distinguir una ventaja sostenible de una variación de muestra.':
    'Decision for {company}: defend {metric}, where it leads by {difference} points; focus the next test on {topic} and confirm its effect on conversion. Keep the same audience and period to distinguish a durable advantage from sample variation.',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial; fija ahora una línea base de conversión y recompra para decidir el siguiente ciclo.':
    'Decision for {company}: do not increase investment until {topic} is validated with a comparable sample and a commercial KPI; establish a conversion and repeat-purchase baseline for the next cycle.',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; sigue {topic} en el próximo corte y prueba una mejora durante 14 días antes de ampliar recursos.':
    '{company}’s competitive priority is to recover {difference} points in {metric} versus {opponent}; track {topic} at the next checkpoint and test an improvement for 14 days before scaling resources.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; prueba una mejora acotada en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    'Decision for {company}: first close the {difference}-point gap in {metric} versus {opponent}; test a focused improvement at one touchpoint and scale only if the metric improves without harming conversion or ratings.',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; observa {topic} y valida una mejora antes de ampliar recursos.':
    '{company}’s competitive priority is to recover {difference} points in {metric} versus {opponent}; monitor {topic} and validate an improvement before scaling resources.',
  'Para sostener su diferencial, {company} debe retener {metric} (+{difference} puntos) y comprobar si {topic} mejora conversión con el mismo público y periodo.':
    'To sustain its edge, {company} should retain {metric} (+{difference} points) and test whether {topic} improves conversion with the same audience and period.',
  'En {company}, congela la ampliación de gasto y establece una referencia comparable de {topic}; decide tras observar conversión y recompra en el próximo ciclo.':
    'For {company}, pause additional spend and establish a comparable baseline for {topic}; decide after observing conversion and repeat purchases next cycle.',
  'En {company}, clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    'For {company}, classify {count} critical signals about {topic} and fix the customer touchpoint described here: “{quote}”. Review new mentions at the next checkpoint.',
  'Para {company}, prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    'For {company}, test a concrete fix for {topic} and compare its recurrence in new reviews at the next checkpoint.',
  'Para {company}, cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    'For {company}, close the {difference}-point gap in {metric} versus {opponent} with a bounded test; record the same indicator before and after.',
  'Para {company}, aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    'For {company}, grow the verified review sample from {count} before treating results as a stable preference; request neutral feedback after each eligible experience.',
  'Para {company}, eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    'For {company}, improve {driver} ({score}/100) with a measurable intervention at the customer decision point; recalculate it at the next checkpoint.',
  'Para {company}, compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    'For {company}, compare ratings with conversion and repeat purchases at the next checkpoint to confirm which signal predicts business results.',
  'Para {company}, compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    'For {company}, compare two variants for {metric} with the same audience, period, and channel; keep the variant that narrows the relative gap without harming the experience.',
  'Para {company}, convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    'For {company}, turn favorable feedback about {topic} into social proof, with permission and without promising outcomes unsupported by reviews.'
});

Object.assign(uiTranslations['zh-CN'], {
  'Datos insuficientes para comparar': '比较数据不足',
  'No hay datos suficientes para comparar esta categoría.': '没有足够的数据来比较此类别。',
  'Ventajas, desventajas y análisis por empresa': '各企业的优势、劣势与分析',
  'Lidera {metric} con {score}/100, una ventaja de {difference} puntos frente a la empresa comparada.':
    '{metric}以{score}/100领先另一家企业{difference}分。',
  'Mejor señal propia: {metric} ({score}/100); no supera una brecha comparable de forma concluyente.':
    '自身最佳信号：{metric}（{score}/100）；尚无明确的可比领先优势。',
  'No hay una ventaja cuantificable con los datos disponibles.': '现有数据无法量化优势。',
  'Evidencia favorable en comentarios ({topic}): “{quote}”.': '评论中的正面证据（{topic}）：“{quote}”。',
  '{company} marca {score}/100 en {metric}, {difference} puntos por debajo de {opponent}.':
    '{company}的{metric}为{score}/100，比{opponent}低{difference}分。',
  'El freno observado es {topic}: {count} comentario(s) crítico(s) de {sample} con texto.':
    '观察到的阻碍是{topic}：{sample}条文本评论中有{count}条负面评论。',
  'Dentro de su propio perfil, {driver} es el driver más bajo ({score}/100), aunque no queda por debajo de la otra empresa en una métrica comparable.':
    '在自身表现中，{driver}最低（{score}/100），但在可比指标上并未落后于另一家企业。',
  'No se identificó un freno cuantificable; faltan datos comparables.': '未发现可量化的阻碍；缺少可比较数据。',
  'La reseña que concreta este riesgo dice: “{quote}”.': '体现该风险的评论是：“{quote}”。',
  'No hay reseñas que validen la reputación; interpreta drivers y promedio con cautela.':
    '没有评价来验证声誉；请谨慎解读驱动因素和平均分。',
  'La muestra es menor: {count} reseñas frente a {opponentCount} de {opponent}; la incertidumbre puede ser mayor.':
    '样本较小：{count}条评价，而{opponent}有{opponentCount}条；不确定性可能更高。',
  'Las reseñas y drivers no miden ventas ni cuota de mercado; valida esta lectura con conversión y recompra.':
    '评价和驱动因素不衡量销售额或市场份额；请用转化和复购验证。',
  'Aún no hay datos suficientes para recomendar una intervención específica.': '目前没有足够数据推荐具体干预措施。',
  '{leader} lidera el promedio combinado con {score}/100; la cifra orienta la posición, pero no sustituye ventas ni cuota de mercado.':
    '{leader}的综合平均分以{score}/100领先；该数值反映定位，但不能替代销售额或市场份额。',
  'El promedio combinado está empatado; la decisión debe basarse en las brechas por driver y en la fricción concreta que revelan los comentarios.':
    '综合平均分持平；决策应依据驱动因素差距及评论揭示的具体阻碍。',
  'No hay suficiente cobertura común para declarar un liderazgo. Completa las métricas faltantes y valida el resultado con conversión y recompra.':
    '共同数据不足以判断领先者。请补齐缺失指标，并用转化和复购验证。',
  'La calificación observada es {scoreA}/100 para {companyA} y {scoreB}/100 para {companyB}; hay {reviewsA} y {reviewsB} reseñas, respectivamente. Son señales de reputación, no una medición de ventas.':
    '{companyA}评分为{scoreA}/100，{companyB}为{scoreB}/100，评价数分别为{reviewsA}和{reviewsB}。这些反映声誉，而非销售额。',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; sus comentarios señalan {topic}, con evidencia: “{quote}”.':
    '{company}的决策：先缩小与{opponent}在{metric}上的{difference}分差距；评论指出{topic}，证据为：“{quote}”。',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión.':
    '{company}的决策：巩固{metric}的{difference}分优势；下一次测试聚焦{topic}并验证转化效果。',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial.':
    '{company}的决策：在用可比样本和商业KPI验证{topic}之前，不要扩大投入。',
  'Configuración elegida: {objective} con {channel} ({mode}); KPI objetivo: {objectiveKpi} y KPI del canal: {channelKpi}.':
    '所选方案：{objective}，渠道为{channel}（{mode}）；目标KPI：{objectiveKpi}，渠道KPI：{channelKpi}。',
  'Voz del cliente': '客户反馈',
  'Patrón crítico: {topic}, en {count} comentario(s) de {sample} con texto. Evidencia: “{quote}”.':
    '负面模式：{topic}，{sample}条文本评论中有{count}条。证据：“{quote}”。',
  'No emerge una objeción crítica recurrente; esta opinión resume la señal disponible: “{quote}”.':
    '未发现反复出现的负面顾虑；此评论概括了现有信号：“{quote}”。',
  'Hay reseñas contabilizadas, pero no se dispone de texto para identificar objeciones reales.':
    '已统计评价，但没有文本可识别实际顾虑。',
  'Aún no hay comentarios para analizar la voz del cliente.': '目前没有评论可分析客户反馈。',
  'Clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    '归类{topic}的{count}条负面信号，并修复客户描述的接触点：“{quote}”。在下次统计时检查新增提及。',
  'Prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    '针对{topic}测试具体改进，并在下次统计时比较新评价中的重复率。',
  'Cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    '通过小规模测试缩小与{opponent}在{metric}上的{difference}分差距；前后记录相同指标。',
  'Aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    '在将结果视为稳定偏好前，先从{count}条增加已验证评价样本；每次符合条件的体验后邀请中立反馈。',
  'Eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    '在客户决策流程中采取可衡量措施以提升{driver}（{score}/100）；下次统计时重新计算。',
  'Compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    '下次统计时将评分与转化和复购比较，确认哪项信号能预测商业结果。',
  'Compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    '使用相同受众、周期和渠道测试两种{metric}方案；保留能缩小差距且不损害体验的方案。',
  'Convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    '在获得许可且不夸大评论未证实结果的前提下，将{topic}的正面评价转化为社会认同内容。',
  'calidad y durabilidad': '质量与耐用性',
  'variedad o disponibilidad': '品类与库存',
  'experiencia general': '整体体验',
  'promedio de drivers': '驱动因素平均分',
  'el recorrido de compra': '购买流程',
  'El freno observado es {topic}: {count} de {sample} comentarios con texto son críticos.':
    '主要阻碍是{topic}：{sample}条文本评论中有{count}条负面评论。',
  'Patrón crítico: {topic}, en {count} de {sample} comentarios con texto. Evidencia: “{quote}”.':
    '负面模式：{topic}，{sample}条文本评论中有{count}条。证据：“{quote}”。',
  'Diseña para {company} una prueba de mejora sobre {topic}; registra la frecuencia actual y verifica el cambio en la siguiente revisión.':
    '围绕{topic}为{company}设计改进测试；记录当前频率并在下次复核时验证变化。',
  'En {company}, enfoca el próximo ciclo en {metric}: la distancia frente a {opponent} es de {difference} puntos. Compara el indicador con una línea base.':
    '{company}下一周期聚焦{metric}：与{opponent}相差{difference}分。将该指标与基线比较。',
  'En {company}, reúne más evidencia de clientes a partir de las {count} reseñas actuales; compara la próxima muestra antes de decidir un cambio de posicionamiento.':
    '{company}目前有{count}条评价；收集更多客户证据，并在调整定位前比较下一批样本。',
  'En {company}, intervén en el momento de decisión para mejorar {driver} ({score}/100) y verifica el resultado en el próximo corte.':
    '在{company}的决策环节采取措施以提升{driver}（{score}/100），并在下次统计时验证结果。',
  'En {company}, contrasta calificación, conversión y recompra en el próximo corte para identificar qué medida anticipa mejor el desempeño.':
    '下次统计时比较{company}的评分、转化和复购，确定哪项指标最能预测表现。',
  'En {company}, prueba dos mensajes orientados a {metric} bajo condiciones equivalentes y selecciona el que cierre más la distancia competitiva sin afectar la experiencia.':
    '在相同条件下为{company}测试两种围绕{metric}的信息，选择能缩小竞争差距且不损害体验的方案。',
  'En {company}, amplifica la señal positiva de {topic} con una historia de cliente autorizada y verifica si genera consultas calificadas.':
    '通过获得授权的客户案例放大{company}在{topic}上的正面信号，并验证其是否带来合格咨询。',
  'Para {company}, aplica una corrección sobre {topic} en el punto de contacto correspondiente; compara su frecuencia con la línea base en el próximo corte.':
    '对于{company}，在相关接触点改进{topic}；下次统计时将其频率与基线比较。',
  'Fragmento real de cliente: “{quote}”.': '真实客户摘录：“{quote}”。',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte para validar la mejora.':
    '{company}的决策：先缩小与{opponent}在{metric}上的{difference}分差距；下次统计时监测{topic}以验证改进。',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte. Ejecuta una prueba de 14 días en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    '{company}的决策：先缩小与{opponent}在{metric}上的{difference}分差距；下次统计时监测{topic}。在一个接触点进行14天测试，只有指标改善且转化或评分未受损时才扩大。',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión. Mantén el mismo público y periodo para distinguir una ventaja sostenible de una variación de muestra.':
    '{company}的决策：巩固{metric}的{difference}分优势；下一次测试聚焦{topic}并验证转化效果。保持受众和周期一致，以区分持续优势与样本波动。',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial; fija ahora una línea base de conversión y recompra para decidir el siguiente ciclo.':
    '{company}的决策：在用可比样本和商业KPI验证{topic}之前，不要扩大投入；现在建立转化和复购基线以决定下一周期。',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; sigue {topic} en el próximo corte y prueba una mejora durante 14 días antes de ampliar recursos.':
    '{company}的竞争优先事项是缩小与{opponent}在{metric}上的{difference}分差距；下次统计时跟踪{topic}，并先进行14天改进测试再扩大资源。',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; prueba una mejora acotada en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    '{company}的决策：先缩小与{opponent}在{metric}上的{difference}分差距；在一个接触点测试有限改进，只有指标改善且未损害转化或评分时才扩大。',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; observa {topic} y valida una mejora antes de ampliar recursos.':
    '{company}的竞争优先事项是缩小与{opponent}在{metric}上的{difference}分差距；跟踪{topic}并在扩大资源前验证改进。',
  'Para sostener su diferencial, {company} debe retener {metric} (+{difference} puntos) y comprobar si {topic} mejora conversión con el mismo público y periodo.':
    '为保持优势，{company}应维持{metric}（+{difference}分），并用相同受众和周期验证{topic}是否提升转化。',
  'En {company}, congela la ampliación de gasto y establece una referencia comparable de {topic}; decide tras observar conversión y recompra en el próximo ciclo.':
    '对于{company}，暂停增加支出并建立可比的{topic}基线；在下一周期观察转化和复购后再决策。',
  'En {company}, clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    '对于{company}，归类{topic}的{count}条负面信号，并修复客户描述的接触点：“{quote}”。下次统计时检查新增提及。',
  'Para {company}, prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    '对于{company}，针对{topic}测试具体改进，并在下次统计时比较新评价中的重复率。',
  'Para {company}, cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    '对于{company}，通过小规模测试缩小与{opponent}在{metric}上的{difference}分差距；前后记录相同指标。',
  'Para {company}, aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    '对于{company}，在将结果视为稳定偏好前，从{count}条增加已验证评价样本；每次符合条件的体验后邀请中立反馈。',
  'Para {company}, eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    '对于{company}，在客户决策流程中采取可衡量措施以提升{driver}（{score}/100）；下次统计时重新计算。',
  'Para {company}, compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    '对于{company}，下次统计时将评分与转化和复购比较，确认哪项信号能预测商业结果。',
  'Para {company}, compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    '对于{company}，使用相同受众、周期和渠道测试两种{metric}方案；保留能缩小差距且不损害体验的方案。',
  'Para {company}, convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    '对于{company}，在获得许可且不夸大评论未证实结果的前提下，将{topic}的正面评价转化为社会认同内容。'
});

Object.assign(uiTranslations.fr, {
  'Datos insuficientes para comparar': 'Données insuffisantes pour comparer',
  'No hay datos suficientes para comparar esta categoría.': 'Les données sont insuffisantes pour comparer cette catégorie.',
  'Ventajas, desventajas y análisis por empresa': 'Avantages, inconvénients et analyse par entreprise',
  'Lidera {metric} con {score}/100, una ventaja de {difference} puntos frente a la empresa comparada.':
    'Mène sur {metric} avec {score}/100, soit {difference} points d’avance sur l’autre entreprise.',
  'Mejor señal propia: {metric} ({score}/100); no supera una brecha comparable de forma concluyente.':
    'Meilleur indicateur interne : {metric} ({score}/100) ; aucun avantage comparatif concluant.',
  'No hay una ventaja cuantificable con los datos disponibles.': 'Aucun avantage quantifiable avec les données disponibles.',
  'Evidencia favorable en comentarios ({topic}): “{quote}”.': 'Avis favorable ({topic}) : « {quote} ». ',
  '{company} marca {score}/100 en {metric}, {difference} puntos por debajo de {opponent}.':
    '{company} obtient {score}/100 sur {metric}, soit {difference} points de moins que {opponent}.',
  'El freno observado es {topic}: {count} comentario(s) crítico(s) de {sample} con texto.':
    'Le frein observé concerne {topic} : {count} commentaire(s) critique(s) sur {sample} commentaires textuels.',
  'Dentro de su propio perfil, {driver} es el driver más bajo ({score}/100), aunque no queda por debajo de la otra empresa en una métrica comparable.':
    'Dans son propre profil, {driver} est le levier le plus faible ({score}/100), sans retard sur une mesure comparable.',
  'No se identificó un freno cuantificable; faltan datos comparables.': 'Aucun frein quantifiable identifié ; les données comparables manquent.',
  'La reseña que concreta este riesgo dice: “{quote}”.': 'L’avis illustrant ce risque indique : « {quote} ». ',
  'No hay reseñas que validen la reputación; interpreta drivers y promedio con cautela.':
    'Aucun avis ne valide la réputation ; interprétez les leviers et la moyenne avec prudence.',
  'La muestra es menor: {count} reseñas frente a {opponentCount} de {opponent}; la incertidumbre puede ser mayor.':
    'L’échantillon est plus réduit : {count} avis contre {opponentCount} pour {opponent} ; l’incertitude peut être plus élevée.',
  'Las reseñas y drivers no miden ventas ni cuota de mercado; valida esta lectura con conversión y recompra.':
    'Les avis et leviers ne mesurent ni ventes ni part de marché ; vérifiez cette analyse avec la conversion et le réachat.',
  'Aún no hay datos suficientes para recomendar una intervención específica.': 'Les données ne suffisent pas encore pour recommander une intervention précise.',
  '{leader} lidera el promedio combinado con {score}/100; la cifra orienta la posición, pero no sustituye ventas ni cuota de mercado.':
    '{leader} mène la moyenne combinée avec {score}/100 ; ce chiffre indique une position, mais ne remplace ni les ventes ni la part de marché.',
  'El promedio combinado está empatado; la decisión debe basarse en las brechas por driver y en la fricción concreta que revelan los comentarios.':
    'La moyenne combinée est à égalité ; la décision doit s’appuyer sur les écarts entre leviers et les frictions relevées dans les avis.',
  'No hay suficiente cobertura común para declarar un liderazgo. Completa las métricas faltantes y valida el resultado con conversión y recompra.':
    'La couverture commune est insuffisante pour désigner un leader. Complétez les mesures manquantes et vérifiez avec conversion et réachat.',
  'La calificación observada es {scoreA}/100 para {companyA} y {scoreB}/100 para {companyB}; hay {reviewsA} y {reviewsB} reseñas, respectivamente. Son señales de reputación, no una medición de ventas.':
    'Les notes observées sont de {scoreA}/100 pour {companyA} et {scoreB}/100 pour {companyB}, avec respectivement {reviewsA} et {reviewsB} avis. Elles indiquent la réputation, pas les ventes.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; sus comentarios señalan {topic}, con evidencia: “{quote}”.':
    'Décision pour {company} : réduire d’abord l’écart de {difference} points sur {metric} face à {opponent} ; les avis signalent {topic}, preuve : « {quote} ». ',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión.':
    'Décision pour {company} : défendre {metric}, avec {difference} points d’avance ; le prochain test portera sur {topic} et son effet sur la conversion.',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial.':
    'Décision pour {company} : ne pas augmenter l’investissement avant de valider {topic} avec un échantillon comparable et un KPI commercial.',
  'Configuración elegida: {objective} con {channel} ({mode}); KPI objetivo: {objectiveKpi} y KPI del canal: {channelKpi}.':
    'Configuration choisie : {objective} via {channel} ({mode}) ; KPI de l’objectif : {objectiveKpi}, KPI du canal : {channelKpi}.',
  'Voz del cliente': 'Voix du client',
  'Patrón crítico: {topic}, en {count} comentario(s) de {sample} con texto. Evidencia: “{quote}”.':
    'Signal critique : {topic}, dans {count} avis sur {sample} avis textuels. Preuve : « {quote} ». ',
  'No emerge una objeción crítica recurrente; esta opinión resume la señal disponible: “{quote}”.':
    'Aucune objection critique récurrente ; cet avis résume le signal disponible : « {quote} ». ',
  'Hay reseñas contabilizadas, pero no se dispone de texto para identificar objeciones reales.':
    'Des avis sont comptabilisés, mais aucun texte ne permet d’identifier les objections réelles.',
  'Aún no hay comentarios para analizar la voz del cliente.': 'Aucun commentaire à analyser pour le moment.',
  'Clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    'Classez {count} signaux critiques sur {topic} et corrigez le point de contact décrit : « {quote} ». Vérifiez les nouvelles mentions au prochain relevé.',
  'Prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    'Testez une correction concrète de {topic} et comparez sa récurrence dans les prochains avis.',
  'Cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    'Réduisez de {difference} points l’écart sur {metric} face à {opponent} avec un test limité ; relevez le même indicateur avant et après.',
  'Aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    'Augmentez l’échantillon d’avis vérifiés au-delà de {count} avant de conclure à une préférence stable ; sollicitez un retour neutre après chaque expérience éligible.',
  'Eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    'Améliorez {driver} ({score}/100) par une intervention mesurable au moment de la décision ; recalculez au prochain relevé.',
  'Compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    'Comparez les notes à la conversion et au réachat au prochain relevé pour confirmer le signal prédictif.',
  'Compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    'Comparez deux variantes de {metric} auprès du même public, sur la même période et le même canal ; gardez celle qui réduit l’écart sans dégrader l’expérience.',
  'Convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    'Transformez l’avis favorable sur {topic} en preuve sociale, avec autorisation et sans promesse non étayée.',
  'calidad y durabilidad': 'qualité et durabilité',
  'variedad o disponibilidad': 'variété ou disponibilité',
  'experiencia general': 'expérience globale',
  'promedio de drivers': 'moyenne des leviers',
  'el recorrido de compra': 'le parcours d’achat',
  'El freno observado es {topic}: {count} de {sample} comentarios con texto son críticos.':
    'Le principal frein est {topic} : {count} avis critiques sur {sample} commentaires textuels.',
  'Patrón crítico: {topic}, en {count} de {sample} comentarios con texto. Evidencia: “{quote}”.':
    'Signal critique : {topic}, dans {count} avis sur {sample} avis textuels. Preuve : « {quote} ». ',
  'Diseña para {company} una prueba de mejora sobre {topic}; registra la frecuencia actual y verifica el cambio en la siguiente revisión.':
    'Concevez pour {company} un test d’amélioration sur {topic} ; relevez la fréquence actuelle et vérifiez l’évolution au prochain contrôle.',
  'En {company}, enfoca el próximo ciclo en {metric}: la distancia frente a {opponent} es de {difference} puntos. Compara el indicador con una línea base.':
    'Pour {company}, concentrez le prochain cycle sur {metric} : l’écart avec {opponent} est de {difference} points. Comparez à une référence.',
  'En {company}, reúne más evidencia de clientes a partir de las {count} reseñas actuales; compara la próxima muestra antes de decidir un cambio de posicionamiento.':
    'Pour {company}, recueillez davantage de retours au-delà des {count} avis actuels ; comparez le prochain échantillon avant de modifier le positionnement.',
  'En {company}, intervén en el momento de decisión para mejorar {driver} ({score}/100) y verifica el resultado en el próximo corte.':
    'Pour {company}, intervenez au moment de décision pour améliorer {driver} ({score}/100) et vérifiez au prochain relevé.',
  'En {company}, contrasta calificación, conversión y recompra en el próximo corte para identificar qué medida anticipa mejor el desempeño.':
    'Pour {company}, comparez notes, conversion et réachat au prochain relevé afin d’identifier la meilleure mesure prédictive.',
  'En {company}, prueba dos mensajes orientados a {metric} bajo condiciones equivalentes y selecciona el que cierre más la distancia competitiva sin afectar la experiencia.':
    'Pour {company}, testez deux messages sur {metric} dans des conditions équivalentes et retenez celui qui réduit l’écart sans dégrader l’expérience.',
  'En {company}, amplifica la señal positiva de {topic} con una historia de cliente autorizada y verifica si genera consultas calificadas.':
    'Pour {company}, amplifiez le signal positif sur {topic} avec un témoignage autorisé et vérifiez s’il génère des demandes qualifiées.',
  'Para {company}, aplica una corrección sobre {topic} en el punto de contacto correspondiente; compara su frecuencia con la línea base en el próximo corte.':
    'Pour {company}, corrigez {topic} au point de contact concerné ; comparez sa fréquence à la référence au prochain relevé.',
  'Fragmento real de cliente: “{quote}”.': 'Extrait réel d’un client : « {quote} ». ',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte para validar la mejora.':
    'Décision pour {company} : réduire d’abord de {difference} points l’écart sur {metric} face à {opponent} ; surveillez {topic} au prochain relevé.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte. Ejecuta una prueba de 14 días en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    'Décision pour {company} : réduire d’abord de {difference} points l’écart sur {metric} face à {opponent} ; surveillez {topic} au prochain relevé. Testez pendant 14 jours sur un point de contact et élargissez uniquement si la mesure progresse sans dégrader conversion ou notes.',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión. Mantén el mismo público y periodo para distinguir una ventaja sostenible de una variación de muestra.':
    'Décision pour {company} : défendre {metric}, avec {difference} points d’avance ; testez {topic} et confirmez l’effet sur la conversion. Gardez le même public et la même période pour distinguer un avantage durable d’une variation d’échantillon.',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial; fija ahora una línea base de conversión y recompra para decidir el siguiente ciclo.':
    'Décision pour {company} : ne pas augmenter l’investissement avant de valider {topic} avec un échantillon comparable et un KPI commercial ; établissez une référence de conversion et de réachat pour le prochain cycle.',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; sigue {topic} en el próximo corte y prueba una mejora durante 14 días antes de ampliar recursos.':
    'La priorité concurrentielle de {company} est de récupérer {difference} points sur {metric} face à {opponent} ; suivez {topic} au prochain relevé et testez une amélioration pendant 14 jours avant d’élargir les ressources.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; prueba una mejora acotada en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    'Décision pour {company} : réduisez d’abord l’écart de {difference} points sur {metric} face à {opponent} ; testez une amélioration ciblée à un point de contact et élargissez seulement si l’indicateur progresse sans affecter la conversion ou les notes.',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; observa {topic} y valida una mejora antes de ampliar recursos.':
    'La priorité concurrentielle de {company} est de récupérer {difference} points sur {metric} face à {opponent} ; suivez {topic} et validez une amélioration avant d’élargir les ressources.',
  'Para sostener su diferencial, {company} debe retener {metric} (+{difference} puntos) y comprobar si {topic} mejora conversión con el mismo público y periodo.':
    'Pour préserver son avantage, {company} doit maintenir {metric} (+{difference} points) et vérifier si {topic} améliore la conversion avec le même public et la même période.',
  'En {company}, congela la ampliación de gasto y establece una referencia comparable de {topic}; decide tras observar conversión y recompra en el próximo ciclo.':
    'Pour {company}, suspendez toute hausse des dépenses et établissez une référence comparable pour {topic} ; décidez après observation de la conversion et du réachat au prochain cycle.',
  'En {company}, clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    'Pour {company}, classez {count} signaux critiques sur {topic} et corrigez le point de contact décrit : « {quote} ». Vérifiez les nouvelles mentions au prochain relevé.',
  'Para {company}, prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    'Pour {company}, testez une correction concrète de {topic} et comparez sa récurrence dans les prochains avis.',
  'Para {company}, cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    'Pour {company}, réduisez de {difference} points l’écart sur {metric} face à {opponent} avec un test limité ; relevez le même indicateur avant et après.',
  'Para {company}, aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    'Pour {company}, augmentez l’échantillon d’avis vérifiés au-delà de {count} avant de conclure à une préférence stable ; sollicitez un retour neutre après chaque expérience éligible.',
  'Para {company}, eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    'Pour {company}, améliorez {driver} ({score}/100) par une intervention mesurable au moment de la décision ; recalculez au prochain relevé.',
  'Para {company}, compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    'Pour {company}, comparez les notes à la conversion et au réachat au prochain relevé pour confirmer le signal prédictif.',
  'Para {company}, compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    'Pour {company}, comparez deux variantes de {metric} auprès du même public, sur la même période et le même canal ; gardez celle qui réduit l’écart sans dégrader l’expérience.',
  'Para {company}, convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    'Pour {company}, transformez l’avis favorable sur {topic} en preuve sociale, avec autorisation et sans promesse non étayée.'
});

Object.assign(uiTranslations.it, {
  'Datos insuficientes para comparar': 'Dati insufficienti per il confronto',
  'No hay datos suficientes para comparar esta categoría.': 'Dati insufficienti per confrontare questa categoria.',
  'Ventajas, desventajas y análisis por empresa': 'Vantaggi, svantaggi e analisi per azienda',
  'Lidera {metric} con {score}/100, una ventaja de {difference} puntos frente a la empresa comparada.':
    'È in testa in {metric} con {score}/100, {difference} punti sopra l’altra azienda.',
  'Mejor señal propia: {metric} ({score}/100); no supera una brecha comparable de forma concluyente.':
    'Miglior segnale interno: {metric} ({score}/100); non emerge un vantaggio comparativo conclusivo.',
  'No hay una ventaja cuantificable con los datos disponibles.': 'I dati disponibili non consentono di quantificare un vantaggio.',
  'Evidencia favorable en comentarios ({topic}): “{quote}”.': 'Commento favorevole ({topic}): “{quote}”.',
  '{company} marca {score}/100 en {metric}, {difference} puntos por debajo de {opponent}.':
    '{company} ottiene {score}/100 in {metric}, {difference} punti sotto {opponent}.',
  'El freno observado es {topic}: {count} comentario(s) crítico(s) de {sample} con texto.':
    'L’ostacolo osservato è {topic}: {count} commenti critici su {sample} con testo.',
  'Dentro de su propio perfil, {driver} es el driver más bajo ({score}/100), aunque no queda por debajo de la otra empresa en una métrica comparable.':
    'Nel proprio profilo, {driver} è il fattore più basso ({score}/100), ma non è sotto l’altra azienda su una metrica comparabile.',
  'No se identificó un freno cuantificable; faltan datos comparables.': 'Nessun ostacolo quantificabile; mancano dati comparabili.',
  'La reseña que concreta este riesgo dice: “{quote}”.': 'La recensione che illustra questo rischio dice: “{quote}”.',
  'No hay reseñas que validen la reputación; interpreta drivers y promedio con cautela.':
    'Non ci sono recensioni per convalidare la reputazione; interpreta con cautela fattori e media.',
  'La muestra es menor: {count} reseñas frente a {opponentCount} de {opponent}; la incertidumbre puede ser mayor.':
    'Il campione è più piccolo: {count} recensioni contro {opponentCount} di {opponent}; l’incertezza può essere maggiore.',
  'Las reseñas y drivers no miden ventas ni cuota de mercado; valida esta lectura con conversión y recompra.':
    'Recensioni e fattori non misurano vendite o quota di mercato; verifica con conversioni e riacquisti.',
  'Aún no hay datos suficientes para recomendar una intervención específica.': 'Dati insufficienti per raccomandare un intervento specifico.',
  '{leader} lidera el promedio combinado con {score}/100; la cifra orienta la posición, pero no sustituye ventas ni cuota de mercado.':
    '{leader} guida la media combinata con {score}/100; il dato indica il posizionamento, ma non sostituisce vendite o quota di mercato.',
  'El promedio combinado está empatado; la decisión debe basarse en las brechas por driver y en la fricción concreta que revelan los comentarios.':
    'La media combinata è pari; la decisione deve basarsi sui divari dei fattori e sugli attriti concreti nelle recensioni.',
  'No hay suficiente cobertura común para declarar un liderazgo. Completa las métricas faltantes y valida el resultado con conversión y recompra.':
    'La copertura comune non basta per indicare un leader. Completa le metriche e verifica con conversioni e riacquisti.',
  'La calificación observada es {scoreA}/100 para {companyA} y {scoreB}/100 para {companyB}; hay {reviewsA} y {reviewsB} reseñas, respectivamente. Son señales de reputación, no una medición de ventas.':
    'I punteggi osservati sono {scoreA}/100 per {companyA} e {scoreB}/100 per {companyB}, con {reviewsA} e {reviewsB} recensioni. Indicano la reputazione, non le vendite.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; sus comentarios señalan {topic}, con evidencia: “{quote}”.':
    'Decisione per {company}: colmare prima il divario di {difference} punti in {metric} rispetto a {opponent}; le recensioni segnalano {topic}: “{quote}”.',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión.':
    'Decisione per {company}: difendere {metric}, con un vantaggio di {difference} punti; concentra il prossimo test su {topic} e verifica l’effetto sulle conversioni.',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial.':
    'Decisione per {company}: non aumentare l’investimento finché {topic} non è verificato con un campione comparabile e un KPI commerciale.',
  'Configuración elegida: {objective} con {channel} ({mode}); KPI objetivo: {objectiveKpi} y KPI del canal: {channelKpi}.':
    'Configurazione scelta: {objective} con {channel} ({mode}); KPI obiettivo: {objectiveKpi}, KPI del canale: {channelKpi}.',
  'Voz del cliente': 'Voce del cliente',
  'Patrón crítico: {topic}, en {count} comentario(s) de {sample} con texto. Evidencia: “{quote}”.':
    'Schema critico: {topic}, in {count} commenti su {sample} con testo. Prova: “{quote}”.',
  'No emerge una objeción crítica recurrente; esta opinión resume la señal disponible: “{quote}”.':
    'Non emerge un’obiezione critica ricorrente; questa opinione riassume il segnale disponibile: “{quote}”.',
  'Hay reseñas contabilizadas, pero no se dispone de texto para identificar objeciones reales.':
    'Le recensioni sono conteggiate, ma manca il testo per individuare obiezioni reali.',
  'Aún no hay comentarios para analizar la voz del cliente.': 'Non ci sono ancora commenti da analizzare.',
  'Clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    'Classifica {count} segnali critici su {topic} e correggi il punto di contatto descritto: “{quote}”. Verifica le nuove menzioni al prossimo rilevamento.',
  'Prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    'Testa una correzione concreta per {topic} e confronta la ricorrenza nelle nuove recensioni.',
  'Cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    'Riduci il divario di {difference} punti in {metric} rispetto a {opponent} con un test circoscritto; registra lo stesso indicatore prima e dopo.',
  'Aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    'Aumenta il campione di recensioni verificate da {count} prima di considerare stabile la preferenza; chiedi un feedback neutrale dopo ogni esperienza idonea.',
  'Eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    'Migliora {driver} ({score}/100) con un intervento misurabile nel percorso decisionale; ricalcola al prossimo rilevamento.',
  'Compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    'Confronta punteggio, conversioni e riacquisti al prossimo rilevamento per verificare quale segnale predice i risultati.',
  'Compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    'Confronta due varianti di {metric} con lo stesso pubblico, periodo e canale; mantieni quella che riduce il divario senza peggiorare l’esperienza.',
  'Convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    'Trasforma il feedback positivo su {topic} in prova sociale, con autorizzazione e senza promettere risultati non dimostrati.',
  'calidad y durabilidad': 'qualità e durata',
  'variedad o disponibilidad': 'varietà o disponibilità',
  'experiencia general': 'esperienza complessiva',
  'promedio de drivers': 'media dei fattori',
  'el recorrido de compra': 'il percorso d’acquisto',
  'El freno observado es {topic}: {count} de {sample} comentarios con texto son críticos.':
    'L’ostacolo principale è {topic}: {count} commenti critici su {sample} con testo.',
  'Patrón crítico: {topic}, en {count} de {sample} comentarios con texto. Evidencia: “{quote}”.':
    'Schema critico: {topic}, in {count} commenti su {sample} con testo. Prova: “{quote}”.',
  'Diseña para {company} una prueba de mejora sobre {topic}; registra la frecuencia actual y verifica el cambio en la siguiente revisión.':
    'Progetta per {company} un test di miglioramento su {topic}; rileva la frequenza attuale e verifica il cambiamento al prossimo controllo.',
  'En {company}, enfoca el próximo ciclo en {metric}: la distancia frente a {opponent} es de {difference} puntos. Compara el indicador con una línea base.':
    'Per {company}, concentra il prossimo ciclo su {metric}: la distanza da {opponent} è di {difference} punti. Confronta con una base.',
  'En {company}, reúne más evidencia de clientes a partir de las {count} reseñas actuales; compara la próxima muestra antes de decidir un cambio de posicionamiento.':
    'Per {company}, raccogli più feedback oltre alle {count} recensioni attuali; confronta il prossimo campione prima di cambiare posizionamento.',
  'En {company}, intervén en el momento de decisión para mejorar {driver} ({score}/100) y verifica el resultado en el próximo corte.':
    'Per {company}, intervieni nel momento decisionale per migliorare {driver} ({score}/100) e verifica al prossimo rilevamento.',
  'En {company}, contrasta calificación, conversión y recompra en el próximo corte para identificar qué medida anticipa mejor el desempeño.':
    'Per {company}, confronta punteggi, conversioni e riacquisti al prossimo rilevamento per identificare la misura più predittiva.',
  'En {company}, prueba dos mensajes orientados a {metric} bajo condiciones equivalentes y selecciona el que cierre más la distancia competitiva sin afectar la experiencia.':
    'Per {company}, testa due messaggi su {metric} in condizioni equivalenti e scegli quello che riduce il divario senza peggiorare l’esperienza.',
  'En {company}, amplifica la señal positiva de {topic} con una historia de cliente autorizada y verifica si genera consultas calificadas.':
    'Per {company}, amplifica il segnale positivo su {topic} con una testimonianza autorizzata e verifica se genera richieste qualificate.',
  'Para {company}, aplica una corrección sobre {topic} en el punto de contacto correspondiente; compara su frecuencia con la línea base en el próximo corte.':
    'Per {company}, correggi {topic} nel punto di contatto pertinente; confrontane la frequenza con la base al prossimo rilevamento.',
  'Fragmento real de cliente: “{quote}”.': 'Estratto reale del cliente: “{quote}”.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte para validar la mejora.':
    'Decisione per {company}: colmare prima il divario di {difference} punti in {metric} rispetto a {opponent}; monitora {topic} al prossimo rilevamento.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; monitoriza {topic} en el siguiente corte. Ejecuta una prueba de 14 días en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    'Decisione per {company}: colmare prima il divario di {difference} punti in {metric} rispetto a {opponent}; monitora {topic} al prossimo rilevamento. Testa per 14 giorni un punto di contatto e amplia solo se l’indicatore migliora senza peggiorare conversioni o valutazioni.',
  'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión. Mantén el mismo público y periodo para distinguir una ventaja sostenible de una variación de muestra.':
    'Decisione per {company}: difendi {metric}, con un vantaggio di {difference} punti; testa {topic} e verifica l’effetto sulle conversioni. Mantieni pubblico e periodo uguali per distinguere un vantaggio sostenibile dalla variazione del campione.',
  'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial; fija ahora una línea base de conversión y recompra para decidir el siguiente ciclo.':
    'Decisione per {company}: non aumentare l’investimento finché {topic} non è verificato con un campione comparabile e un KPI commerciale; definisci ora una base di conversioni e riacquisti per il ciclo successivo.',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; sigue {topic} en el próximo corte y prueba una mejora durante 14 días antes de ampliar recursos.':
    'La priorità competitiva di {company} è recuperare {difference} punti in {metric} rispetto a {opponent}; monitora {topic} al prossimo rilevamento e testa un miglioramento per 14 giorni prima di aumentare le risorse.',
  'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; prueba una mejora acotada en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.':
    'Decisione per {company}: riduci prima il divario di {difference} punti in {metric} rispetto a {opponent}; testa un miglioramento mirato in un punto di contatto e amplia solo se l’indicatore migliora senza influire su conversioni o valutazioni.',
  'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; observa {topic} y valida una mejora antes de ampliar recursos.':
    'La priorità competitiva di {company} è recuperare {difference} punti in {metric} rispetto a {opponent}; monitora {topic} e valida un miglioramento prima di aumentare le risorse.',
  'Para sostener su diferencial, {company} debe retener {metric} (+{difference} puntos) y comprobar si {topic} mejora conversión con el mismo público y periodo.':
    'Per mantenere il vantaggio, {company} deve conservare {metric} (+{difference} punti) e verificare se {topic} migliora le conversioni con pubblico e periodo invariati.',
  'En {company}, congela la ampliación de gasto y establece una referencia comparable de {topic}; decide tras observar conversión y recompra en el próximo ciclo.':
    'Per {company}, sospendi l’aumento della spesa e stabilisci una base comparabile per {topic}; decidi dopo aver osservato conversioni e riacquisti nel prossimo ciclo.',
  'En {company}, clasifica {count} señales críticas sobre {topic} y corrige el punto de contacto descrito por clientes: “{quote}”. Revisa nuevas menciones en el siguiente corte.':
    'Per {company}, classifica {count} segnali critici su {topic} e correggi il punto di contatto descritto: “{quote}”. Verifica le nuove menzioni al prossimo rilevamento.',
  'Para {company}, prueba una corrección concreta para {topic} y compara su recurrencia en nuevas reseñas al siguiente corte.':
    'Per {company}, testa una correzione concreta per {topic} e confronta la ricorrenza nelle nuove recensioni.',
  'Para {company}, cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.':
    'Per {company}, riduci il divario di {difference} punti in {metric} rispetto a {opponent} con un test circoscritto; registra lo stesso indicatore prima e dopo.',
  'Para {company}, aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.':
    'Per {company}, aumenta il campione di recensioni verificate da {count} prima di considerare stabile la preferenza; chiedi feedback neutrale dopo ogni esperienza idonea.',
  'Para {company}, eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.':
    'Per {company}, migliora {driver} ({score}/100) con un intervento misurabile nel percorso decisionale; ricalcola al prossimo rilevamento.',
  'Para {company}, compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.':
    'Per {company}, confronta punteggi, conversioni e riacquisti al prossimo rilevamento per verificare quale segnale predice i risultati.',
  'Para {company}, compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.':
    'Per {company}, confronta due varianti di {metric} con lo stesso pubblico, periodo e canale; mantieni quella che riduce il divario senza peggiorare l’esperienza.',
  'Para {company}, convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.':
    'Per {company}, trasforma il feedback positivo su {topic} in prova sociale, con autorizzazione e senza promettere risultati non dimostrati.'
});

const structuredAnalysisTranslations = {
  en: {
    'Diagnóstico y cierre estratégico · {company}': 'Structured diagnosis and strategic close · {company}',
    'Panorama y desempeño numérico': 'Performance overview',
    'Estructura de drivers y brechas': 'Driver structure and gaps',
    'Voz del cliente': 'Voice of the customer',
    'Síntesis causal': 'Causal synthesis',
    'Plan de acción según la selección actual': 'Action plan for the current selections',
    'Cierre estratégico': 'Strategic close',
    'Riesgo crítico': 'Critical risk',
    'Palanca de mayor impacto': 'Highest-impact lever',
    'Plan de medición y validación': 'Measurement and validation plan',
    'Criterio de decisión': 'Decision criterion',
    'Cierre estratégico · Riesgo, palanca y validación': 'Strategic close · Risk, lever, and validation',
    'estabilidad del software': 'software stability',
    'duración de batería': 'battery life',
    'rendimiento de aplicaciones': 'app performance',
    'actualizaciones y guía': 'updates and guidance',
    'La calificación general no está disponible; hay {reviewCount} reseñas registradas. Distribución de {sampleCount} opiniones clasificables: {positive}% positivas, {neutral}% neutrales y {critical}% críticas.':
      'Overall rating is unavailable; {reviewCount} reviews are recorded. Of {sampleCount} classifiable opinions: {positive}% positive, {neutral}% neutral, and {critical}% critical.',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. Distribución de {sampleCount} opiniones clasificables: {positive}% positivas, {neutral}% neutrales y {critical}% críticas.':
      'Overall rating: {score}/100; {reviewCount} reviews recorded. Of {sampleCount} classifiable opinions: {positive}% positive, {neutral}% neutral, and {critical}% critical.',
    'No hay calificación ni opiniones analizables; se registran {reviewCount} reseñas sin datos suficientes para medir el tono.':
      'No rating or analyzable opinions are available; {reviewCount} reviews are recorded, but there is not enough data to assess sentiment.',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. No hay opiniones clasificables para calcular proporciones de tono.':
      'Overall rating: {score}/100; {reviewCount} reviews recorded. No classifiable opinions are available to calculate sentiment proportions.',
    'Entre {previous} y {latest}, la puntuación cambió {delta} puntos.': 'The rating changed by {delta} points between {previous} and {latest}.',
    'Entre {previous} y {latest}, el volumen cambió {delta} reseñas.': 'Review volume changed by {delta} between {previous} and {latest}.',
    'Hay historial, pero no dos cortes comparables con el mismo indicador para calcular una tendencia.':
      'History exists, but it does not contain two comparable periods for the same metric.',
    'No hay historial mensual comparable; no se puede estimar una tendencia sin inventar una variación.':
      'There is no comparable monthly history; a trend cannot be estimated without inventing a change.',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100); más débil: {weak} ({low}/100); brecha: {gap} puntos. {interpretation}':
      'Driver average: {average}/100. Strongest: {strong} ({high}/100); weakest: {weak} ({low}/100); gap: {gap} points. {interpretation}',
    'No hay suficientes drivers disponibles para calcular promedio, fortaleza ni brecha.':
      'There are not enough drivers to calculate an average, strongest driver, or gap.',
    'Una brecha amplia sugiere una experiencia irregular entre atributos; es una señal de priorización, no una causa probada.':
      'A wide gap suggests an uneven experience across attributes; it is a prioritization signal, not a proven cause.',
    'La brecha es moderada; conviene proteger el atributo fuerte mientras se mejora el rezagado.':
      'The gap is moderate; protect the strongest attribute while improving the lagging one.',
    'Los drivers están relativamente equilibrados; valida cambios con comentarios y próximos cortes.':
      'Drivers are relatively balanced; validate changes against reviews and future periods.',
    '“{topic}”: {count} menciones, {criticalCount} críticas entre {sampleCount} opiniones con texto.{example} Impacto potencial: {impact}':
      '“{topic}”: {count} mentions, {criticalCount} critical among {sampleCount} written opinions.{example} Potential impact: {impact}',
    'La recurrencia puede elevar la fricción y afectar confianza, conversión o recompra; valídalo con métricas comerciales.':
      'Recurring mentions can increase friction and affect trust, conversion, or repeat purchase; validate this with commercial metrics.',
    'Hay texto de clientes, pero no aparece un patrón temático recurrente entre las categorías analizadas.':
      'Customer text is available, but no recurring pattern appears among the analyzed themes.',
    'Hay reseñas registradas, pero no texto disponible para sintetizar la voz del cliente.':
      'Reviews are recorded, but there is no text available to summarize customer feedback.',
    'Aún no hay comentarios; no se atribuye una causa a partir de datos inexistentes.':
      'There are no comments yet; no cause is inferred from missing data.',
    'Síntesis causal: el rezago en {driver} ({score}/100) coincide con {topic} en {count} de {sample} comentarios críticos. La combinación es consistente con fricción en la experiencia, pero no demuestra por sí sola causalidad.':
      'Causal synthesis: the lagging {driver} ({score}/100) coincides with {topic} in {count} of {sample} critical comments. This is consistent with customer friction but does not prove causation.',
    'Síntesis causal: {topic} aparece en {count} de {sample} comentarios críticos; sin drivers comparables, no se puede vincular el patrón a un atributo específico de la experiencia.':
      'Causal synthesis: {topic} appears in {count} of {sample} critical comments; without comparable drivers, the pattern cannot be tied to a specific experience attribute.',
    'Síntesis causal: {driver} es el rezago medible ({score}/100), pero no hay objeciones recurrentes en el texto para explicar su origen; trátalo como hipótesis por validar.':
      'Causal synthesis: {driver} is the measurable lag ({score}/100), but the text contains no recurring objections to explain it; treat this as a hypothesis to validate.',
    'Síntesis causal: faltan comentarios, drivers o cortes comparables suficientes para explicar el resultado; primero establece una línea base.':
      'Causal synthesis: there are not enough comments, drivers, or comparable periods to explain the result; establish a baseline first.',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Critical risk: {metric} is {difference} points below {opponent} and coincides with critical mentions of {topic}; this gap may weaken preference versus alternatives.',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Critical risk: {metric} is {difference} points below {opponent}; this gap may weaken preference versus alternatives.',
    'Riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      'Critical risk: {topic} accounts for {count} of {sample} critical opinions; if persistent, it may erode satisfaction and repeat purchase.',
    'Riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      'Critical risk: {driver} is at {score}/100, the profile’s lowest score; monitor it as it could become a source of friction if it worsens.',
    'Riesgo crítico no cuantificable: no hay suficientes comentarios o drivers; evita interpretar la ausencia de señales como ausencia de riesgo.':
      'Critical risk cannot be quantified: there are not enough comments or drivers. Do not treat missing signals as proof of no risk.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      'Highest-impact lever: defend {metric} ({score}/100), with a {difference}-point lead over {opponent}; positive comments also mention {topic}.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      'Highest-impact lever: defend {metric} ({score}/100), with a {difference}-point lead over {opponent}.',
    'Palanca de mayor impacto: activar {driver} ({score}/100), reforzado por menciones favorables de {topic}; conviértelo en una prueba concreta en el punto de decisión.':
      'Highest-impact lever: activate {driver} ({score}/100), reinforced by positive mentions of {topic}; make it tangible at the decision point.',
    'Palanca de mayor impacto: activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      'Highest-impact lever: activate {driver} ({score}/100) as concrete proof at the decision point.',
    'Palanca de mayor impacto: usar la calificación disponible ({score}/100) como señal inicial y validarla con más reseñas y consultas.':
      'Highest-impact lever: use the available rating ({score}/100) as an initial signal and validate it with more reviews and inquiries.',
    'Palanca por validar: primero recopila evidencia comparable de clientes; todavía no hay una fortaleza cuantificada para amplificar.':
      'Lever to validate: first collect comparable customer evidence; there is not yet a quantified strength to amplify.',
    'Plan de medición (14 días): comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      '14-day measurement plan: compare the critical-comment rate ({criticalRate}; n={sample}) and weakest driver, {driver} ({driverBaseline}/100; operational target {driverTarget}/100); also track ratings and inquiries or repeat purchases outside StudioMCD.',
    'Muestra pequeña: interpreta la proporción como señal direccional, no como prueba concluyente.':
      'Small sample: treat the proportion as directional, not conclusive evidence.',
    'Plan de medición: primero recopilar reseñas, drivers y métricas de conversión; aún no existe una línea base para fijar una meta de mejora.':
      'Measurement plan: first collect reviews, drivers, and conversion metrics; there is no baseline yet for setting an improvement target.',
    'Criterio de decisión: establece una línea base antes de escalar; sin datos observables, cualquier cambio sería especulativo.':
      'Decision criterion: establish a baseline before scaling; without observable data, any change would be speculative.',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos el driver, sin perder más de 2 puntos de calificación cuando esté disponible.':
      '{company}: prioritize closing the {metric} gap versus {opponent}; after 14 days, scale only if the critical rate drops by at least 5 percentage points or the driver improves by 5 points, without losing more than 2 rating points when available.',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía la táctica únicamente si la tasa crítica baja 5 puntos porcentuales o el driver rezagado mejora 5 puntos, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company}: protect the advantage in {metric} versus {opponent}; expand the tactic only if the critical rate drops by 5 percentage points or the lagging driver improves by 5 points, keeping ratings within 2 points when available.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos el driver priorizado, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Decision criterion: after 14 days, scale only if the critical rate drops by at least 5 percentage points or the priority driver improves by 5 points, without a rating drop greater than 2 points when available. Otherwise, adjust the intervention and measure again.'
  },
  'zh-CN': {
    'Diagnóstico y cierre estratégico · {company}': '{company} · 结构化诊断与战略总结',
    'Panorama y desempeño numérico': '整体表现与数据概览',
    'Estructura de drivers y brechas': '驱动因素结构与差距',
    'Voz del cliente': '客户之声',
    'Síntesis causal': '因果分析',
    'Plan de acción según la selección actual': '当前选项对应的行动计划',
    'Cierre estratégico': '战略总结',
    'Riesgo crítico': '关键风险',
    'Palanca de mayor impacto': '最高影响杠杆',
    'Plan de medición y validación': '衡量与验证计划',
    'Criterio de decisión': '决策标准',
    'Cierre estratégico · Riesgo, palanca y validación': '战略总结 · 风险、杠杆与验证',
    'estabilidad del software': '软件稳定性',
    'duración de batería': '电池续航',
    'rendimiento de aplicaciones': '应用性能',
    'actualizaciones y guía': '更新与使用指南',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. Distribución de {sampleCount} opiniones clasificables: {positive}% positivas, {neutral}% neutrales y {critical}% críticas.':
      '总体评分：{score}/100；已记录{reviewCount}条评价。在{sampleCount}条可分类意见中，{positive}%为正面，{neutral}%为中性，{critical}%为负面。',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100); más débil: {weak} ({low}/100); brecha: {gap} puntos. {interpretation}':
      '驱动因素均值：{average}/100。最强：{strong}（{high}/100）；最弱：{weak}（{low}/100）；差距：{gap}分。{interpretation}',
    '“{topic}”: {count} menciones, {criticalCount} críticas entre {sampleCount} opiniones con texto.{example} Impacto potencial: {impact}':
      '“{topic}”：共提及{count}次，其中{sampleCount}条文字意见中有{criticalCount}条为负面。{example}潜在影响：{impact}',
    'La recurrencia puede elevar la fricción y afectar confianza, conversión o recompra; valídalo con métricas comerciales.':
      '反复出现的问题可能增加决策阻力并影响信任、转化或复购；请用商业指标验证。',
    'Síntesis causal: el rezago en {driver} ({score}/100) coincide con {topic} en {count} de {sample} comentarios críticos. La combinación es consistente con fricción en la experiencia, pero no demuestra por sí sola causalidad.':
      '因果分析：{driver}得分偏低（{score}/100），并与{sample}条负面评论中的{count}条{topic}提及同时出现。这与体验阻力相符，但不能单独证明因果关系。',
    'Riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      '关键风险：{topic}占{sample}条负面意见中的{count}条；若持续存在，可能损害满意度与复购。',
    'Riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      '关键风险：{driver}为{score}/100，是当前最低项；若进一步恶化，可能形成体验阻力。',
    'Palanca de mayor impacto: activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      '最高影响杠杆：在决策环节将{driver}（{score}/100）转化为可验证的具体证据。',
    'Plan de medición (14 días): comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      '14天衡量计划：比较负面意见比例（{criticalRate}；n={sample}）及最弱驱动因素{driver}（{driverBaseline}/100；运营目标{driverTarget}/100）；并在StudioMCD之外记录评分、咨询或复购。',
    'Muestra pequeña: interpreta la proporción como señal direccional, no como prueba concluyente.':
      '样本较小：该比例仅作方向性参考，并非确凿证据。',
    'Criterio de decisión: establece una línea base antes de escalar; sin datos observables, cualquier cambio sería especulativo.':
      '决策标准：扩大投入前先建立基线；缺少可观察数据时，任何判断都只是推测。',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos el driver priorizado, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      '决策标准：14天后，只有负面意见比例至少下降5个百分点或重点驱动因素提升5分，且可用评分下降不超过2分时才扩大投入；否则调整方案并重新衡量。'
  },
  fr: {
    'Diagnóstico y cierre estratégico · {company}': 'Diagnostic structuré et conclusion stratégique · {company}',
    'Panorama y desempeño numérico': 'Vue d’ensemble et résultats chiffrés',
    'Estructura de drivers y brechas': 'Structure des leviers et écarts',
    'Voz del cliente': 'Voix du client',
    'Síntesis causal': 'Synthèse causale',
    'Plan de acción según la selección actual': 'Plan d’action selon les choix actuels',
    'Cierre estratégico': 'Conclusion stratégique',
    'Riesgo crítico': 'Risque critique',
    'Palanca de mayor impacto': 'Levier à plus fort impact',
    'Plan de medición y validación': 'Plan de mesure et de validation',
    'Criterio de decisión': 'Critère de décision',
    'Cierre estratégico · Riesgo, palanca y validación': 'Conclusion stratégique · Risque, levier et validation',
    'estabilidad del software': 'stabilité logicielle',
    'duración de batería': 'autonomie de la batterie',
    'rendimiento de aplicaciones': 'performances des applications',
    'actualizaciones y guía': 'mises à jour et guide',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. Distribución de {sampleCount} opiniones clasificables: {positive}% positivas, {neutral}% neutrales y {critical}% críticas.':
      'Note globale : {score}/100 ; {reviewCount} avis enregistrés. Sur {sampleCount} avis classifiables : {positive}% positifs, {neutral}% neutres et {critical}% critiques.',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100); más débil: {weak} ({low}/100); brecha: {gap} puntos. {interpretation}':
      'Moyenne des leviers : {average}/100. Plus fort : {strong} ({high}/100) ; plus faible : {weak} ({low}/100) ; écart : {gap} points. {interpretation}',
    '“{topic}”: {count} menciones, {criticalCount} críticas entre {sampleCount} opiniones con texto.{example} Impacto potencial: {impact}':
      '« {topic} » : {count} mentions, dont {criticalCount} critiques parmi {sampleCount} avis textuels.{example} Impact potentiel : {impact}',
    'La recurrencia puede elevar la fricción y afectar confianza, conversión o recompra; valídalo con métricas comerciales.':
      'La récurrence peut accroître les frictions et affecter la confiance, la conversion ou le réachat ; vérifiez-le avec des indicateurs commerciaux.',
    'Síntesis causal: el rezago en {driver} ({score}/100) coincide con {topic} en {count} de {sample} comentarios críticos. La combinación es consistente con fricción en la experiencia, pero no demuestra por sí sola causalidad.':
      'Synthèse causale : le score faible de {driver} ({score}/100) coïncide avec {topic} dans {count} des {sample} avis critiques. Cela concorde avec un frein dans l’expérience, sans prouver une causalité.',
    'Riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      'Risque critique : {topic} représente {count} avis critiques sur {sample} ; s’il persiste, il peut nuire à la satisfaction et au réachat.',
    'Riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      'Risque critique : {driver} obtient {score}/100, le score le plus faible du profil ; surveillez-le car il peut devenir un frein s’il baisse.',
    'Palanca de mayor impacto: activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      'Levier à plus fort impact : valorisez {driver} ({score}/100) avec une preuve concrète au moment de la décision.',
    'Plan de medición (14 días): comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      'Plan de mesure (14 jours) : comparez le taux d’avis critiques ({criticalRate} ; n={sample}) et le levier le plus faible, {driver} ({driverBaseline}/100 ; objectif opérationnel {driverTarget}/100) ; suivez aussi les notes, demandes ou réachats hors StudioMCD.',
    'Muestra pequeña: interpreta la proporción como señal direccional, no como prueba concluyente.':
      'Échantillon réduit : interprétez cette proportion comme une tendance, pas comme une preuve concluante.',
    'Criterio de decisión: establece una línea base antes de escalar; sin datos observables, cualquier cambio sería especulativo.':
      'Critère de décision : établissez une référence avant d’augmenter les moyens ; sans données observables, toute conclusion serait spéculative.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos el driver priorizado, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Critère de décision : au 14e jour, élargissez uniquement si le taux critique baisse d’au moins 5 points ou si le levier prioritaire progresse de 5 points, sans baisse de note supérieure à 2 points lorsqu’elle est disponible. Sinon, ajustez puis mesurez à nouveau.'
  },
  it: {
    'Diagnóstico y cierre estratégico · {company}': 'Diagnosi strutturata e chiusura strategica · {company}',
    'Panorama y desempeño numérico': 'Panoramica e risultati numerici',
    'Estructura de drivers y brechas': 'Struttura dei driver e divari',
    'Voz del cliente': 'Voce del cliente',
    'Síntesis causal': 'Sintesi causale',
    'Plan de acción según la selección actual': 'Piano d’azione in base alle scelte correnti',
    'Cierre estratégico': 'Chiusura strategica',
    'Riesgo crítico': 'Rischio critico',
    'Palanca de mayor impacto': 'Leva a maggiore impatto',
    'Plan de medición y validación': 'Piano di misurazione e validazione',
    'Criterio de decisión': 'Criterio decisionale',
    'Cierre estratégico · Riesgo, palanca y validación': 'Chiusura strategica · Rischio, leva e validazione',
    'estabilidad del software': 'stabilità del software',
    'duración de batería': 'autonomia della batteria',
    'rendimiento de aplicaciones': 'prestazioni delle app',
    'actualizaciones y guía': 'aggiornamenti e guida',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. Distribución de {sampleCount} opiniones clasificables: {positive}% positivas, {neutral}% neutrales y {critical}% críticas.':
      'Valutazione complessiva: {score}/100; {reviewCount} recensioni registrate. Su {sampleCount} opinioni classificabili: {positive}% positive, {neutral}% neutre e {critical}% critiche.',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100); más débil: {weak} ({low}/100); brecha: {gap} puntos. {interpretation}':
      'Media dei driver: {average}/100. Più forte: {strong} ({high}/100); più debole: {weak} ({low}/100); divario: {gap} punti. {interpretation}',
    '“{topic}”: {count} menciones, {criticalCount} críticas entre {sampleCount} opiniones con texto.{example} Impacto potencial: {impact}':
      '“{topic}”: {count} menzioni, {criticalCount} critiche su {sampleCount} opinioni testuali.{example} Impatto potenziale: {impact}',
    'La recurrencia puede elevar la fricción y afectar confianza, conversión o recompra; valídalo con métricas comerciales.':
      'La ricorrenza può aumentare gli ostacoli e influire su fiducia, conversioni o riacquisti; verificalo con metriche commerciali.',
    'Síntesis causal: el rezago en {driver} ({score}/100) coincide con {topic} en {count} de {sample} comentarios críticos. La combinación es consistente con fricción en la experiencia, pero no demuestra por sí sola causalidad.':
      'Sintesi causale: il punteggio basso di {driver} ({score}/100) coincide con {topic} in {count} dei {sample} commenti critici. È coerente con un ostacolo nell’esperienza, ma non ne dimostra la causalità.',
    'Riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      'Rischio critico: {topic} rappresenta {count} opinioni critiche su {sample}; se persiste può ridurre soddisfazione e riacquisti.',
    'Riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      'Rischio critico: {driver} è a {score}/100, il valore più basso del profilo; monitoralo perché può diventare un ostacolo se peggiora.',
    'Palanca de mayor impacto: activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      'Leva a maggiore impatto: valorizza {driver} ({score}/100) con una prova concreta nel punto decisionale.',
    'Plan de medición (14 días): comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      'Piano di misurazione (14 giorni): confronta il tasso di commenti critici ({criticalRate}; n={sample}) e il driver più debole, {driver} ({driverBaseline}/100; obiettivo operativo {driverTarget}/100); registra anche valutazioni, richieste o riacquisti fuori da StudioMCD.',
    'Muestra pequeña: interpreta la proporción como señal direccional, no como prueba concluyente.':
      'Campione ridotto: considera la proporzione un’indicazione, non una prova conclusiva.',
    'Criterio de decisión: establece una línea base antes de escalar; sin datos observables, cualquier cambio sería especulativo.':
      'Criterio decisionale: definisci una base prima di aumentare gli investimenti; senza dati osservabili ogni conclusione sarebbe speculativa.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos el driver priorizado, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Criterio decisionale: al 14° giorno amplia solo se il tasso critico scende di almeno 5 punti percentuali o il driver prioritario migliora di 5 punti, senza perdere più di 2 punti di valutazione quando disponibile. Altrimenti modifica l’intervento e misura di nuovo.'
  }
};
Object.entries(structuredAnalysisTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const additionalAnalysisTranslations = {
  en: {
    'Diagnóstico estructurado por empresa': 'Structured diagnosis by company',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100; {strongDeviation} frente al promedio) y más débil: {weak} ({low}/100; {weakDeviation} frente al promedio); brecha entre ambos: {gap} puntos. {interpretation}':
      'Driver average: {average}/100. Strongest: {strong} ({high}/100; {strongDeviation} versus average) and weakest: {weak} ({low}/100; {weakDeviation} versus average); gap: {gap} points. {interpretation}',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Critical risk: {metric} is {difference} points below {opponent} and coincides with critical mentions of {topic}; this gap may weaken preference versus alternatives.',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Critical risk: {metric} is {difference} points below {opponent}; this gap may weaken preference versus alternatives.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      'Highest-impact lever: defend {metric} ({score}/100), with a {difference}-point lead over {opponent}; positive comments also mention {topic}.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      'Highest-impact lever: defend {metric} ({score}/100), with a {difference}-point lead over {opponent}.'
  },
  'zh-CN': {
    'Diagnóstico estructurado por empresa': '各企业结构化诊断',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100; {strongDeviation} frente al promedio) y más débil: {weak} ({low}/100; {weakDeviation} frente al promedio); brecha entre ambos: {gap} puntos. {interpretation}':
      '驱动因素均值：{average}/100。最强：{strong}（{high}/100；相对均值{strongDeviation}分），最弱：{weak}（{low}/100；相对均值{weakDeviation}分）；两者相差{gap}分。{interpretation}',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      '关键风险：{metric}比{opponent}低{difference}分，并伴随{topic}的负面提及；该差距可能削弱相对偏好。',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      '关键风险：{metric}比{opponent}低{difference}分；该差距可能削弱相对偏好。',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      '最高影响杠杆：保持{metric}（{score}/100），领先{opponent}{difference}分；正面评论也提到{topic}。',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      '最高影响杠杆：保持{metric}（{score}/100），领先{opponent}{difference}分。'
  },
  fr: {
    'Diagnóstico estructurado por empresa': 'Diagnostic structuré par entreprise',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100; {strongDeviation} frente al promedio) y más débil: {weak} ({low}/100; {weakDeviation} frente al promedio); brecha entre ambos: {gap} puntos. {interpretation}':
      'Moyenne des leviers : {average}/100. Plus fort : {strong} ({high}/100 ; {strongDeviation} par rapport à la moyenne) et plus faible : {weak} ({low}/100 ; {weakDeviation}) ; écart : {gap} points. {interpretation}',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Risque critique : {metric} est inférieur de {difference} points à {opponent} et coïncide avec des avis critiques sur {topic} ; cet écart peut affaiblir la préférence.',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Risque critique : {metric} est inférieur de {difference} points à {opponent} ; cet écart peut affaiblir la préférence.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      'Levier prioritaire : défendre {metric} ({score}/100), avec {difference} points d’avance sur {opponent} ; les avis positifs mentionnent aussi {topic}.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      'Levier prioritaire : défendre {metric} ({score}/100), avec {difference} points d’avance sur {opponent}.'
  },
  it: {
    'Diagnóstico estructurado por empresa': 'Diagnosi strutturata per azienda',
    'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100; {strongDeviation} frente al promedio) y más débil: {weak} ({low}/100; {weakDeviation} frente al promedio); brecha entre ambos: {gap} puntos. {interpretation}':
      'Media dei driver: {average}/100. Più forte: {strong} ({high}/100; {strongDeviation} rispetto alla media) e più debole: {weak} ({low}/100; {weakDeviation}); divario: {gap} punti. {interpretation}',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Rischio critico: {metric} è inferiore di {difference} punti a {opponent} e coincide con commenti critici su {topic}; il divario può indebolire la preferenza.',
    'Riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Rischio critico: {metric} è inferiore di {difference} punti a {opponent}; il divario può indebolire la preferenza.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      'Leva prioritaria: difendi {metric} ({score}/100), con {difference} punti di vantaggio su {opponent}; i commenti positivi citano anche {topic}.',
    'Palanca de mayor impacto: defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      'Leva prioritaria: difendi {metric} ({score}/100), con {difference} punti di vantaggio su {opponent}.'
  }
};
Object.entries(additionalAnalysisTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const voiceOfCustomerTranslations = {
  en: {
    '“{topic}”: {count} coincidencias entre {sampleCount} opiniones con texto; hay {criticalCount} con tono crítico.{example}':
      '“{topic}”: {count} matches among {sampleCount} written opinions; {criticalCount} are critical.{example}',
    'La recurrencia de estos temas puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto con métricas comerciales antes de atribuir causalidad.':
      'Recurring themes may increase friction and affect trust, conversion, or repeat purchase; validate the effect with commercial metrics before inferring causality.'
  },
  'zh-CN': {
    '“{topic}”: {count} coincidencias entre {sampleCount} opiniones con texto; hay {criticalCount} con tono crítico.{example}':
      '“{topic}”：在{sampleCount}条文字意见中出现{count}次，其中{criticalCount}条为负面。{example}',
    'La recurrencia de estos temas puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto con métricas comerciales antes de atribuir causalidad.':
      '这些主题反复出现可能增加决策阻力并影响信任、转化或复购；在推断因果关系前，请用商业指标验证其影响。'
  },
  fr: {
    '“{topic}”: {count} coincidencias entre {sampleCount} opiniones con texto; hay {criticalCount} con tono crítico.{example}':
      '« {topic} » : {count} occurrences parmi {sampleCount} avis textuels, dont {criticalCount} critiques.{example}',
    'La recurrencia de estos temas puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto con métricas comerciales antes de atribuir causalidad.':
      'La récurrence de ces thèmes peut accroître les frictions et affecter la confiance, la conversion ou le réachat ; vérifiez cet effet avec des indicateurs commerciaux avant d’en déduire une causalité.'
  },
  it: {
    '“{topic}”: {count} coincidencias entre {sampleCount} opiniones con texto; hay {criticalCount} con tono crítico.{example}':
      '“{topic}”: {count} occorrenze su {sampleCount} opinioni testuali; {criticalCount} hanno tono critico.{example}',
    'La recurrencia de estos temas puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto con métricas comerciales antes de atribuir causalidad.':
      'La ricorrenza di questi temi può aumentare gli ostacoli e influire su fiducia, conversioni o riacquisti; verifica l’effetto con metriche commerciali prima di dedurre un nesso causale.'
  }
};
Object.entries(voiceOfCustomerTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const missingAnalysisTranslations = {
  en: {
    'Criterio de decisión: la muestra de opiniones aún es menor que 5; no uses su proporción para escalar. Amplía la observación hasta reunir una base más estable y vuelve a evaluar el driver disponible.':
      'Decision criterion: fewer than five opinions are available; do not scale based on their proportion. Continue collecting observations for a more stable baseline and reassess the available driver.'
  },
  'zh-CN': {
    'No hay historial mensual comparable; no se puede estimar una tendencia sin inventar una variación.':
      '没有可比较的月度历史；不能在缺少数据时推测趋势。',
    'No hay suficientes drivers disponibles para calcular promedio, fortaleza ni brecha.':
      '可用驱动因素不足，无法计算均值、强项或差距。',
    'Aún no hay comentarios; no se atribuye una causa a partir de datos inexistentes.':
      '目前没有评论；不会根据不存在的数据推断原因。',
    'Síntesis causal: faltan comentarios, drivers o cortes comparables suficientes para explicar el resultado; primero establece una línea base.':
      '因果分析：评论、驱动因素或可比周期不足以解释结果；请先建立基线。',
    'Riesgo crítico no cuantificable: no hay suficientes comentarios o drivers; evita interpretar la ausencia de señales como ausencia de riesgo.':
      '关键风险无法量化：评论或驱动因素不足；没有信号不代表没有风险。',
    'Palanca por validar: primero recopila evidencia comparable de clientes; todavía no hay una fortaleza cuantificada para amplificar.':
      '待验证杠杆：先收集可比较的客户证据；目前没有可量化的优势可供放大。',
    'Plan de medición: primero recopilar reseñas, drivers y métricas de conversión; aún no existe una línea base para fijar una meta de mejora.':
      '衡量计划：先收集评价、驱动因素和转化指标；目前没有基线可用于设定改进目标。',
    'Hay reseñas registradas, pero no texto disponible para sintetizar la voz del cliente.':
      '已记录评价，但没有可用于总结客户反馈的文字。',
    'Criterio de decisión: la muestra de opiniones aún es menor que 5; no uses su proporción para escalar. Amplía la observación hasta reunir una base más estable y vuelve a evaluar el driver disponible.':
      '决策标准：意见样本少于5条，不要据此比例扩大投入。继续收集数据以建立更稳定的基线，再评估现有驱动因素。'
  },
  fr: {
    'No hay historial mensual comparable; no se puede estimar una tendencia sin inventar una variación.':
      'Aucun historique mensuel comparable ne permet d’estimer une tendance sans inventer une évolution.',
    'No hay suficientes drivers disponibles para calcular promedio, fortaleza ni brecha.':
      'Les leviers disponibles ne suffisent pas à calculer une moyenne, un point fort ou un écart.',
    'Aún no hay comentarios; no se atribuye una causa a partir de datos inexistentes.':
      'Aucun commentaire pour le moment ; aucune cause n’est déduite de données inexistantes.',
    'Síntesis causal: faltan comentarios, drivers o cortes comparables suficientes para explicar el resultado; primero establece una línea base.':
      'Synthèse causale : les commentaires, leviers ou périodes comparables sont insuffisants pour expliquer le résultat ; établissez d’abord une référence.',
    'Riesgo crítico no cuantificable: no hay suficientes comentarios o drivers; evita interpretar la ausencia de señales como ausencia de riesgo.':
      'Risque critique non quantifiable : les commentaires ou leviers sont insuffisants ; l’absence de signaux ne signifie pas l’absence de risque.',
    'Palanca por validar: primero recopila evidencia comparable de clientes; todavía no hay una fortaleza cuantificada para amplificar.':
      'Levier à valider : recueillez d’abord des retours clients comparables ; aucun point fort quantifié ne peut encore être amplifié.',
    'Plan de medición: primero recopilar reseñas, drivers y métricas de conversión; aún no existe una línea base para fijar una meta de mejora.':
      'Plan de mesure : recueillez d’abord des avis, des leviers et des indicateurs de conversion ; aucune référence ne permet encore de fixer un objectif.',
    'Hay reseñas registradas, pero no texto disponible para sintetizar la voz del cliente.':
      'Des avis sont enregistrés, mais aucun texte ne permet de résumer la voix du client.',
    'Criterio de decisión: la muestra de opiniones aún es menor que 5; no uses su proporción para escalar. Amplía la observación hasta reunir una base más estable y vuelve a evaluar el driver disponible.':
      'Critère de décision : moins de cinq avis sont disponibles ; ne vous appuyez pas sur leur proportion pour élargir. Recueillez davantage d’observations puis réévaluez le levier disponible.'
  },
  it: {
    'No hay historial mensual comparable; no se puede estimar una tendencia sin inventar una variación.':
      'Non esiste uno storico mensile comparabile per stimare una tendenza senza inventare variazioni.',
    'No hay suficientes drivers disponibles para calcular promedio, fortaleza ni brecha.':
      'I driver disponibili non bastano per calcolare media, punto forte o divario.',
    'Aún no hay comentarios; no se atribuye una causa a partir de datos inexistentes.':
      'Non ci sono ancora commenti; non si deducono cause da dati inesistenti.',
    'Síntesis causal: faltan comentarios, drivers o cortes comparables suficientes para explicar el resultado; primero establece una línea base.':
      'Sintesi causale: commenti, driver o periodi comparabili non bastano a spiegare il risultato; definisci prima una base di riferimento.',
    'Riesgo crítico no cuantificable: no hay suficientes comentarios o drivers; evita interpretar la ausencia de señales como ausencia de riesgo.':
      'Rischio critico non quantificabile: commenti o driver insufficienti; l’assenza di segnali non indica assenza di rischio.',
    'Palanca por validar: primero recopila evidencia comparable de clientes; todavía no hay una fortaleza cuantificada para amplificar.':
      'Leva da verificare: raccogli prima evidenze comparabili dai clienti; non c’è ancora un punto di forza quantificato da amplificare.',
    'Plan de medición: primero recopilar reseñas, drivers y métricas de conversión; aún no existe una línea base para fijar una meta de mejora.':
      'Piano di misurazione: raccogli prima recensioni, driver e metriche di conversione; manca una base per fissare un obiettivo di miglioramento.',
    'Hay reseñas registradas, pero no texto disponible para sintetizar la voz del cliente.':
      'Sono registrate recensioni, ma manca il testo per sintetizzare la voce del cliente.',
    'Criterio de decisión: la muestra de opiniones aún es menor que 5; no uses su proporción para escalar. Amplía la observación hasta reunir una base más estable y vuelve a evaluar el driver disponible.':
      'Criterio decisionale: sono disponibili meno di cinque opinioni; non usare la proporzione per ampliare. Raccogli altre osservazioni e rivaluta il driver disponibile.'
  }
};
Object.entries(missingAnalysisTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const comparisonDecisionTranslations = {
  en: {
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}, pero no uses la proporción crítica con menos de 5 opiniones; valida el cambio con una mejora mínima de 5 puntos en {driver} al día 14.':
      '{company}: prioritize closing the {metric} gap versus {opponent}, but do not use critical-comment rates with fewer than five opinions; validate change through a minimum 5-point improvement in {driver} by day 14.',
    'Criterio de decisión: con menos de 5 opiniones, no uses la proporción crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      'Decision criterion: with fewer than five opinions, do not scale based on the critical rate; validate a minimum 5-point improvement in {driver} by day 14 while keeping the available rating within 2 points.',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin perder más de 2 puntos de calificación cuando esté disponible.':
      '{company}: prioritize closing the {metric} gap versus {opponent}; after 14 days, scale only if the critical rate drops by at least 5 percentage points or {driver} improves by 5 points, without losing more than 2 rating points when available.',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; escala tras 14 días solo si la tasa crítica cae al menos 5 puntos porcentuales, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company}: prioritize closing the {metric} gap versus {opponent}; after 14 days, scale only if the critical rate drops by at least 5 percentage points and the rating stays within 2 points when available.',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía la táctica únicamente si la tasa crítica baja 5 puntos porcentuales o {driver} mejora 5 puntos, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company}: protect the advantage in {metric} versus {opponent}; expand only if the critical rate drops by 5 percentage points or {driver} improves by 5 points, keeping the rating within 2 points when available.',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía solo si la tasa crítica baja al menos 5 puntos porcentuales y la calificación se mantiene dentro de 2 puntos cuando esté disponible.':
      '{company}: protect the advantage in {metric} versus {opponent}; expand only if the critical rate drops by at least 5 percentage points and the rating stays within 2 points when available.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Decision criterion: after 14 days, scale only if the critical rate drops by at least 5 percentage points or {driver} improves by 5 points, without a rating drop greater than 2 points when available. Otherwise, adjust and measure again.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica y la calificación se mantiene dentro de 2 puntos. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Decision criterion: after 14 days, scale only if the critical rate drops by at least 5 percentage points and the rating stays within 2 points. Otherwise, adjust and measure again.'
  },
  'zh-CN': {
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}, pero no uses la proporción crítica con menos de 5 opiniones; valida el cambio con una mejora mínima de 5 puntos en {driver} al día 14.':
      '{company}：优先缩小与{opponent}在{metric}上的差距；少于5条意见时不要使用负面比例，14天内验证{driver}至少提升5分。',
    'Criterio de decisión: con menos de 5 opiniones, no uses la proporción crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      '决策标准：少于5条意见时不要依据负面比例扩大投入；14天内验证{driver}至少提升5分，并将可用评分控制在2分变化以内。',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin perder más de 2 puntos de calificación cuando esté disponible.':
      '{company}：优先缩小与{opponent}在{metric}上的差距；14天后，只有负面比例至少下降5个百分点或{driver}提升5分，且可用评分下降不超过2分时才扩大投入。',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; escala tras 14 días solo si la tasa crítica cae al menos 5 puntos porcentuales, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company}：优先缩小与{opponent}在{metric}上的差距；14天后，只有负面比例至少下降5个百分点且可用评分变化不超过2分时才扩大投入。',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía la táctica únicamente si la tasa crítica baja 5 puntos porcentuales o {driver} mejora 5 puntos, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company}：保持相对{opponent}在{metric}上的优势；只有负面比例下降5个百分点或{driver}提升5分，且评分变化不超过2分时才扩大策略。',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía solo si la tasa crítica baja al menos 5 puntos porcentuales y la calificación se mantiene dentro de 2 puntos cuando esté disponible.':
      '{company}：保持相对{opponent}在{metric}上的优势；只有负面比例至少下降5个百分点且可用评分变化不超过2分时才扩大策略。',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      '决策标准：14天后，只有负面比例至少下降5个百分点或{driver}提升5分，且可用评分下降不超过2分时才扩大投入；否则调整方案并重新衡量。',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica y la calificación se mantiene dentro de 2 puntos. Si no se cumple, ajustar la intervención y repetir la medición.':
      '决策标准：14天后，只有负面比例至少下降5个百分点且评分变化不超过2分时才扩大投入；否则调整方案并重新衡量。'
  },
  fr: {
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}, pero no uses la proporción crítica con menos de 5 opiniones; valida el cambio con una mejora mínima de 5 puntos en {driver} al día 14.':
      '{company} : réduisez d’abord l’écart de {metric} face à {opponent} ; avec moins de cinq avis, ignorez la proportion critique et vérifiez une progression d’au moins 5 points de {driver} au 14e jour.',
    'Criterio de decisión: con menos de 5 opiniones, no uses la proporción crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      'Critère de décision : avec moins de cinq avis, ne vous appuyez pas sur la proportion critique ; vérifiez une progression de 5 points de {driver} au 14e jour et une note stable à 2 points près.',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin perder más de 2 puntos de calificación cuando esté disponible.':
      '{company} : réduisez l’écart de {metric} face à {opponent} ; au 14e jour, élargissez uniquement si le taux critique baisse d’au moins 5 points ou si {driver} progresse de 5 points, sans baisse de note supérieure à 2 points.',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; escala tras 14 días solo si la tasa crítica cae al menos 5 puntos porcentuales, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company} : réduisez l’écart de {metric} face à {opponent} ; après 14 jours, élargissez uniquement si le taux critique baisse d’au moins 5 points et si la note reste stable à 2 points près.',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía la táctica únicamente si la tasa crítica baja 5 puntos porcentuales o {driver} mejora 5 puntos, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company} : préservez l’avantage de {metric} face à {opponent} ; élargissez uniquement si le taux critique baisse de 5 points ou si {driver} progresse de 5 points, avec une note stable à 2 points près.',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía solo si la tasa crítica baja al menos 5 puntos porcentuales y la calificación se mantiene dentro de 2 puntos cuando esté disponible.':
      '{company} : préservez l’avantage de {metric} face à {opponent} ; élargissez uniquement si le taux critique baisse d’au moins 5 points et si la note reste stable à 2 points près.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Critère de décision : au 14e jour, élargissez si le taux critique baisse d’au moins 5 points ou si {driver} progresse de 5 points, sans baisse de note supérieure à 2 points. Sinon, ajustez et mesurez à nouveau.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica y la calificación se mantiene dentro de 2 puntos. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Critère de décision : au 14e jour, élargissez uniquement si le taux critique baisse d’au moins 5 points et si la note reste stable à 2 points près. Sinon, ajustez puis mesurez à nouveau.'
  },
  it: {
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}, pero no uses la proporción crítica con menos de 5 opiniones; valida el cambio con una mejora mínima de 5 puntos en {driver} al día 14.':
      '{company}: riduci prima il divario in {metric} rispetto a {opponent}; con meno di cinque opinioni non usare la quota critica e verifica un miglioramento di almeno 5 punti in {driver} entro 14 giorni.',
    'Criterio de decisión: con menos de 5 opiniones, no uses la proporción crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      'Criterio decisionale: con meno di cinque opinioni non usare la quota critica per ampliare; verifica un miglioramento di 5 punti in {driver} entro 14 giorni e mantieni la valutazione entro 2 punti.',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin perder más de 2 puntos de calificación cuando esté disponible.':
      '{company}: riduci il divario in {metric} rispetto a {opponent}; dopo 14 giorni amplia solo se il tasso critico scende di almeno 5 punti o {driver} migliora di 5 punti, senza perdere più di 2 punti di valutazione.',
    '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; escala tras 14 días solo si la tasa crítica cae al menos 5 puntos porcentuales, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company}: riduci il divario in {metric} rispetto a {opponent}; dopo 14 giorni amplia solo se il tasso critico scende di almeno 5 punti e la valutazione resta entro 2 punti.',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía la táctica únicamente si la tasa crítica baja 5 puntos porcentuales o {driver} mejora 5 puntos, manteniendo la calificación dentro de 2 puntos cuando esté disponible.':
      '{company}: proteggi il vantaggio in {metric} rispetto a {opponent}; amplia solo se il tasso critico scende di 5 punti o {driver} migliora di 5 punti, mantenendo la valutazione entro 2 punti.',
    '{company}: protege la ventaja en {metric} frente a {opponent}; amplía solo si la tasa crítica baja al menos 5 puntos porcentuales y la calificación se mantiene dentro de 2 puntos cuando esté disponible.':
      '{company}: proteggi il vantaggio in {metric} rispetto a {opponent}; amplia solo se il tasso critico scende di almeno 5 punti e la valutazione resta entro 2 punti.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Criterio decisionale: dopo 14 giorni amplia solo se il tasso critico scende di almeno 5 punti o {driver} migliora di 5 punti, senza perdere più di 2 punti di valutazione. Altrimenti modifica e misura di nuovo.',
    'Criterio de decisión: al día 14, escalar solo si baja al menos 5 puntos porcentuales la tasa crítica y la calificación se mantiene dentro de 2 puntos. Si no se cumple, ajustar la intervención y repetir la medición.':
      'Criterio decisionale: dopo 14 giorni amplia solo se il tasso critico scende di almeno 5 punti e la valutazione resta entro 2 punti. Altrimenti modifica e misura di nuovo.'
  }
};
Object.entries(comparisonDecisionTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const finalCompanyAnalysisTranslations = {
  en: {
    'Diagnóstico estructurado por empresa': 'Structured diagnosis by company',
    '{company} · {topic} — menciones: {count}; con tono crítico: {criticalCount}/{sampleCount}.{example}':
      '{company} · {topic} — mentions: {count}; critical: {criticalCount}/{sampleCount}.{example}',
    'En {company}, la recurrencia de estas objeciones puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      'For {company}, recurring objections may increase friction and affect trust, conversion, or repeat purchase; validate commercial impact before inferring causality.',
    'En {company}, riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      'For {company}, critical risk: {topic} accounts for {count} of {sample} critical opinions; if persistent, it may erode satisfaction and repeat purchase.',
    'En {company}, riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      'For {company}, critical risk: {driver} is at {score}/100, the profile’s lowest score; monitor it as it could become a source of friction if it worsens.',
    'En {company}, el riesgo crítico no es cuantificable: faltan comentarios o drivers; no interpretes la ausencia de señales como ausencia de riesgo.':
      'For {company}, critical risk cannot be quantified: comments or drivers are missing. Do not treat missing signals as proof of no risk.',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100), reforzado por menciones favorables de {topic}; conviértelo en prueba concreta en el punto de decisión.':
      'For {company}, activate {driver} ({score}/100), reinforced by positive mentions of {topic}, as concrete proof at the decision point.',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      'For {company}, activate {driver} ({score}/100) as concrete proof at the decision point.',
    'Para {company}, la palanca por ahora es usar la calificación ({score}/100) como señal inicial y validarla con más reseñas y consultas.':
      'For {company}, use the rating ({score}/100) as an initial signal and validate it with more reviews and inquiries.',
    'Para {company}, la palanca está por validar: recopila evidencia comparable; aún no hay una fortaleza cuantificada para amplificar.':
      'For {company}, the lever still needs validation: collect comparable evidence before amplifying an unquantified strength.',
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      '{company} · 14-day measurement: compare the critical-comment rate ({criticalRate}; n={sample}) and weakest driver, {driver} ({driverBaseline}/100; operational target {driverTarget}/100); also track ratings and inquiries or repeat purchases outside StudioMCD.',
    'Para {company}, recopila reseñas, drivers y métricas de conversión antes de fijar una meta; aún no existe una línea base de mejora.':
      'For {company}, collect reviews, drivers, and conversion metrics before setting a target; no improvement baseline exists yet.',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'For {company}, critical risk: {metric} is {difference} points below {opponent} and coincides with critical mentions of {topic}; this gap may weaken preference versus alternatives.',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'For {company}, critical risk: {metric} is {difference} points below {opponent}; this gap may weaken preference versus alternatives.',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      'For {company}, defend {metric} ({score}/100), with a {difference}-point lead over {opponent}; positive comments also mention {topic}.',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      'For {company}, defend {metric} ({score}/100), with a {difference}-point lead over {opponent}.'
  },
  'zh-CN': {
    'Diagnóstico estructurado por empresa': '各企业结构化诊断',
    '{company} · {topic} — menciones: {count}; con tono crítico: {criticalCount}/{sampleCount}.{example}':
      '{company} · {topic} — 提及{count}次；负面意见{criticalCount}/{sampleCount}.{example}',
    'En {company}, la recurrencia de estas objeciones puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      '对于{company}，反复出现的异议可能增加决策阻力并影响信任、转化或复购；推断因果前请用商业指标验证。',
    'En {company}, riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      '对于{company}，关键风险是{topic}占{sample}条负面意见中的{count}条；若持续存在，可能损害满意度与复购。',
    'En {company}, riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      '对于{company}，关键风险是{driver}仅为{score}/100，为当前最低项；若恶化可能形成体验阻力。',
    'En {company}, el riesgo crítico no es cuantificable: faltan comentarios o drivers; no interpretes la ausencia de señales como ausencia de riesgo.':
      '对于{company}，关键风险无法量化：缺少评论或驱动因素；没有信号不代表没有风险。',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100), reforzado por menciones favorables de {topic}; conviértelo en prueba concreta en el punto de decisión.':
      '对于{company}，应在决策环节将{driver}（{score}/100）及{topic}的正面提及转化为具体证据。',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      '对于{company}，应在决策环节将{driver}（{score}/100）转化为具体证据。',
    'Para {company}, la palanca por ahora es usar la calificación ({score}/100) como señal inicial y validarla con más reseñas y consultas.':
      '对于{company}，可暂以评分（{score}/100）作为初始信号，并通过更多评价和咨询验证。',
    'Para {company}, la palanca está por validar: recopila evidencia comparable; aún no hay una fortaleza cuantificada para amplificar.':
      '对于{company}，杠杆仍待验证：先收集可比较证据，目前没有可放大的量化优势。',
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      '{company} · 14天衡量：比较负面意见比例（{criticalRate}；n={sample}）及最弱驱动因素{driver}（{driverBaseline}/100；目标{driverTarget}/100）；并在StudioMCD之外记录评分、咨询或复购。',
    'Para {company}, recopila reseñas, drivers y métricas de conversión antes de fijar una meta; aún no existe una línea base de mejora.':
      '对于{company}，设定目标前先收集评价、驱动因素和转化指标；目前尚无改进基线。',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      '对于{company}，关键风险是{metric}比{opponent}低{difference}分，并伴随{topic}负面提及；该差距可能削弱竞争偏好。',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      '对于{company}，关键风险是{metric}比{opponent}低{difference}分；该差距可能削弱竞争偏好。',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      '对于{company}，应保持{metric}（{score}/100），领先{opponent}{difference}分；正面评论也提到{topic}。',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      '对于{company}，应保持{metric}（{score}/100），领先{opponent}{difference}分。'
  },
  fr: {
    'Diagnóstico estructurado por empresa': 'Diagnostic structuré par entreprise',
    '{company} · {topic} — menciones: {count}; con tono crítico: {criticalCount}/{sampleCount}.{example}':
      '{company} · {topic} — mentions : {count} ; avis critiques : {criticalCount}/{sampleCount}.{example}',
    'En {company}, la recurrencia de estas objeciones puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      'Pour {company}, ces objections récurrentes peuvent accroître les frictions et affecter confiance, conversion ou réachat ; vérifiez l’effet commercial avant d’en déduire une causalité.',
    'En {company}, riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      'Pour {company}, le risque critique est {topic} : {count} avis critiques sur {sample} ; s’il persiste, il peut nuire à la satisfaction et au réachat.',
    'En {company}, riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      'Pour {company}, le risque critique est {driver} ({score}/100), le score le plus faible ; surveillez-le car il peut devenir un frein s’il baisse.',
    'En {company}, el riesgo crítico no es cuantificable: faltan comentarios o drivers; no interpretes la ausencia de señales como ausencia de riesgo.':
      'Pour {company}, le risque critique n’est pas quantifiable : avis ou leviers insuffisants. L’absence de signaux ne signifie pas l’absence de risque.',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100), reforzado por menciones favorables de {topic}; conviértelo en prueba concreta en el punto de decisión.':
      'Pour {company}, activez {driver} ({score}/100), renforcé par les avis positifs sur {topic}, comme preuve concrète au moment de la décision.',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      'Pour {company}, valorisez {driver} ({score}/100) avec une preuve concrète au moment de la décision.',
    'Para {company}, la palanca por ahora es usar la calificación ({score}/100) como señal inicial y validarla con más reseñas y consultas.':
      'Pour {company}, utilisez provisoirement la note ({score}/100) comme signal initial et vérifiez-la avec davantage d’avis et de demandes.',
    'Para {company}, la palanca está por validar: recopila evidencia comparable; aún no hay una fortaleza cuantificada para amplificar.':
      'Pour {company}, le levier reste à valider : recueillez des données comparables avant d’amplifier un point fort non quantifié.',
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      '{company} · mesure à 14 jours : comparez le taux d’avis critiques ({criticalRate} ; n={sample}) et le levier le plus faible, {driver} ({driverBaseline}/100 ; objectif {driverTarget}/100) ; suivez aussi notes, demandes ou réachats hors StudioMCD.',
    'Para {company}, recopila reseñas, drivers y métricas de conversión antes de fijar una meta; aún no existe una línea base de mejora.':
      'Pour {company}, recueillez avis, leviers et indicateurs de conversion avant de fixer un objectif ; aucune référence d’amélioration n’existe encore.',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Pour {company}, le risque critique est {metric}, inférieur de {difference} points à {opponent}, avec des avis critiques sur {topic} ; cet écart peut affaiblir la préférence.',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Pour {company}, le risque critique est {metric}, inférieur de {difference} points à {opponent} ; cet écart peut affaiblir la préférence.',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      'Pour {company}, défendez {metric} ({score}/100), avec {difference} points d’avance sur {opponent} ; les avis positifs mentionnent aussi {topic}.',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      'Pour {company}, défendez {metric} ({score}/100), avec {difference} points d’avance sur {opponent}.'
  },
  it: {
    'Diagnóstico estructurado por empresa': 'Diagnosi strutturata per azienda',
    '{company} · {topic} — menciones: {count}; con tono crítico: {criticalCount}/{sampleCount}.{example}':
      '{company} · {topic} — menzioni: {count}; commenti critici: {criticalCount}/{sampleCount}.{example}',
    'En {company}, la recurrencia de estas objeciones puede elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      'Per {company}, queste obiezioni ricorrenti possono aumentare gli ostacoli e influire su fiducia, conversioni o riacquisti; verifica l’impatto commerciale prima di dedurre un nesso causale.',
    'En {company}, riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.':
      'Per {company}, il rischio critico è {topic}: {count} commenti critici su {sample}; se persiste può ridurre soddisfazione e riacquisti.',
    'En {company}, riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.':
      'Per {company}, il rischio critico è {driver} ({score}/100), il valore più basso; monitoralo perché può diventare un ostacolo se peggiora.',
    'En {company}, el riesgo crítico no es cuantificable: faltan comentarios o drivers; no interpretes la ausencia de señales como ausencia de riesgo.':
      'Per {company}, il rischio critico non è quantificabile: mancano commenti o driver. L’assenza di segnali non indica assenza di rischio.',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100), reforzado por menciones favorables de {topic}; conviértelo en prueba concreta en el punto de decisión.':
      'Per {company}, valorizza {driver} ({score}/100), sostenuto dai commenti positivi su {topic}, come prova concreta nel punto decisionale.',
    'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100) como prueba concreta en el punto de decisión.':
      'Per {company}, valorizza {driver} ({score}/100) con una prova concreta nel punto decisionale.',
    'Para {company}, la palanca por ahora es usar la calificación ({score}/100) como señal inicial y validarla con más reseñas y consultas.':
      'Per {company}, usa per ora la valutazione ({score}/100) come segnale iniziale e verificala con altre recensioni e richieste.',
    'Para {company}, la palanca está por validar: recopila evidencia comparable; aún no hay una fortaleza cuantificada para amplificar.':
      'Per {company}, la leva è da verificare: raccogli evidenze comparabili prima di amplificare un punto di forza non quantificato.',
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.':
      '{company} · misurazione a 14 giorni: confronta il tasso di commenti critici ({criticalRate}; n={sample}) e il driver più debole, {driver} ({driverBaseline}/100; obiettivo {driverTarget}/100); registra anche valutazioni, richieste o riacquisti fuori da StudioMCD.',
    'Para {company}, recopila reseñas, drivers y métricas de conversión antes de fijar una meta; aún no existe una línea base de mejora.':
      'Per {company}, raccogli recensioni, driver e metriche di conversione prima di fissare un obiettivo; manca una base di miglioramento.',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Per {company}, il rischio critico è {metric}, inferiore di {difference} punti a {opponent}, con commenti critici su {topic}; il divario può indebolire la preferenza.',
    'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.':
      'Per {company}, il rischio critico è {metric}, inferiore di {difference} punti a {opponent}; il divario può indebolire la preferenza.',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.':
      'Per {company}, difendi {metric} ({score}/100), con {difference} punti di vantaggio su {opponent}; i commenti positivi citano anche {topic}.',
    'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.':
      'Per {company}, difendi {metric} ({score}/100), con {difference} punti di vantaggio su {opponent}.'
  }
};
Object.entries(finalCompanyAnalysisTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const measurementGateTranslations = {
  en: {
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD. {sampleCaveat}':
      '{company} · 14-day measurement: compare the critical-comment rate ({criticalRate}; n={sample}) and weakest driver, {driver} ({driverBaseline}/100; operational target {driverTarget}/100); also track ratings and inquiries or repeat purchases outside StudioMCD. {sampleCaveat}',
    'Para {company}, con menos de 5 opiniones no uses la tasa crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      'For {company}, do not scale using the critical rate with fewer than five opinions; validate a minimum 5-point improvement in {driver} by day 14 while keeping the available rating within 2 points.',
    'Para {company}, establece una línea base antes de escalar; sin datos observables cualquier cambio sería especulativo.':
      'For {company}, establish a baseline before scaling; without observable data, any change would be speculative.'
  },
  'zh-CN': {
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD. {sampleCaveat}':
      '{company} · 14天衡量：比较负面意见比例（{criticalRate}；n={sample}）及最弱驱动因素{driver}（{driverBaseline}/100；目标{driverTarget}/100）；并在StudioMCD之外记录评分、咨询或复购。{sampleCaveat}',
    'Para {company}, con menos de 5 opiniones no uses la tasa crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      '对于{company}，少于5条意见时不要依据负面比例扩大投入；14天内验证{driver}至少提升5分，并将可用评分控制在2分变化以内。',
    'Para {company}, establece una línea base antes de escalar; sin datos observables cualquier cambio sería especulativo.':
      '对于{company}，扩大投入前先建立基线；缺少可观察数据时，任何变化都只是推测。',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. No hay opiniones clasificables para calcular proporciones de tono.':
      '总体评分：{score}/100；已记录{reviewCount}条评价。没有可分类意见，无法计算态度比例。',
    'No hay calificación ni opiniones analizables; se registran {reviewCount} reseñas sin datos suficientes para medir el tono.':
      '没有可分析的评分或意见；已记录{reviewCount}条评价，但数据不足以判断态度。',
    'Síntesis causal: {driver} es el rezago medible ({score}/100), pero no hay objeciones recurrentes en el texto para explicar su origen; trátalo como hipótesis por validar.':
      '因果分析：{driver}为可量化的低项（{score}/100），但文字中没有反复出现的异议来解释原因；请将其视为待验证假设。'
  },
  fr: {
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD. {sampleCaveat}':
      '{company} · mesure à 14 jours : comparez le taux d’avis critiques ({criticalRate} ; n={sample}) et le levier le plus faible, {driver} ({driverBaseline}/100 ; objectif {driverTarget}/100) ; suivez aussi notes, demandes ou réachats hors StudioMCD. {sampleCaveat}',
    'Para {company}, con menos de 5 opiniones no uses la tasa crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      'Pour {company}, n’utilisez pas le taux critique avec moins de cinq avis ; vérifiez une progression de 5 points de {driver} au 14e jour et une note stable à 2 points près.',
    'Para {company}, establece una línea base antes de escalar; sin datos observables cualquier cambio sería especulativo.':
      'Pour {company}, établissez une référence avant d’élargir ; sans données observables, toute évolution serait spéculative.',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. No hay opiniones clasificables para calcular proporciones de tono.':
      'Note globale : {score}/100 ; {reviewCount} avis enregistrés. Aucun avis classifiable ne permet de calculer les proportions de tonalité.',
    'No hay calificación ni opiniones analizables; se registran {reviewCount} reseñas sin datos suficientes para medir el tono.':
      'Aucune note ni opinion analysable ; {reviewCount} avis sont enregistrés, sans données suffisantes pour mesurer le ton.',
    'Síntesis causal: {driver} es el rezago medible ({score}/100), pero no hay objeciones recurrentes en el texto para explicar su origen; trátalo como hipótesis por validar.':
      'Synthèse causale : {driver} est le score faible mesurable ({score}/100), mais aucun avis récurrent n’en explique l’origine ; considérez-le comme une hypothèse à vérifier.'
  },
  it: {
    '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD. {sampleCaveat}':
      '{company} · misurazione a 14 giorni: confronta il tasso di commenti critici ({criticalRate}; n={sample}) e il driver più debole, {driver} ({driverBaseline}/100; obiettivo {driverTarget}/100); registra valutazioni, richieste o riacquisti fuori da StudioMCD. {sampleCaveat}',
    'Para {company}, con menos de 5 opiniones no uses la tasa crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.':
      'Per {company}, con meno di cinque opinioni non usare il tasso critico per ampliare; verifica un miglioramento di 5 punti in {driver} entro 14 giorni e mantieni la valutazione entro 2 punti.',
    'Para {company}, establece una línea base antes de escalar; sin datos observables cualquier cambio sería especulativo.':
      'Per {company}, definisci una base prima di ampliare; senza dati osservabili ogni cambiamento sarebbe speculativo.',
    'Calificación general: {score}/100; {reviewCount} reseñas registradas. No hay opiniones clasificables para calcular proporciones de tono.':
      'Valutazione complessiva: {score}/100; {reviewCount} recensioni registrate. Non ci sono opinioni classificabili per calcolare le proporzioni del tono.',
    'No hay calificación ni opiniones analizables; se registran {reviewCount} reseñas sin datos suficientes para medir el tono.':
      'Non sono disponibili valutazioni o opinioni analizzabili; risultano {reviewCount} recensioni, ma i dati non bastano a misurare il tono.',
    'Síntesis causal: {driver} es el rezago medible ({score}/100), pero no hay objeciones recurrentes en el texto para explicar su origen; trátalo como hipótesis por validar.':
      'Sintesi causale: {driver} è il valore basso misurabile ({score}/100), ma il testo non contiene obiezioni ricorrenti che ne spieghino l’origine; consideralo un’ipotesi da verificare.'
  }
};
Object.entries(measurementGateTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const historyTrendTranslations = {
  'zh-CN': {
    'Entre {previous} y {latest}, la puntuación cambió {delta} puntos.':
      '{previous}至{latest}期间，评分变化了{delta}分。',
    'Entre {previous} y {latest}, el volumen cambió {delta} reseñas.':
      '{previous}至{latest}期间，评价数量变化了{delta}条。'
  },
  fr: {
    'Entre {previous} y {latest}, la puntuación cambió {delta} puntos.':
      'Entre {previous} et {latest}, la note a évolué de {delta} points.',
    'Entre {previous} y {latest}, el volumen cambió {delta} reseñas.':
      'Entre {previous} et {latest}, le volume a évolué de {delta} avis.'
  },
  it: {
    'Entre {previous} y {latest}, la puntuación cambió {delta} puntos.':
      'Tra {previous} e {latest}, la valutazione è variata di {delta} punti.',
    'Entre {previous} y {latest}, el volumen cambió {delta} reseñas.':
      'Tra {previous} e {latest}, il volume è variato di {delta} recensioni.'
  }
};
Object.entries(historyTrendTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const voiceImpactTranslations = {
  en: {
    'En {company}, estos temas críticos pueden elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      'For {company}, these critical themes may increase friction and affect trust, conversion, or repeat purchase; validate commercial impact before inferring causality.',
    'En {company}, las menciones favorables pueden servir como prueba social; valida si generan consultas o recompra y no extrapoles a ventas sin medirlas.':
      'For {company}, favorable mentions may serve as social proof; validate whether they generate inquiries or repeat purchases rather than extrapolating to sales.',
    'En {company}, los temas no muestran un tono claro; úsalos como preguntas para seguimiento, no como explicación probada del desempeño.':
      'For {company}, themes have no clear tone; use them as follow-up questions, not as a proven explanation of performance.'
  },
  'zh-CN': {
    'En {company}, estos temas críticos pueden elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      '对于{company}，这些负面主题可能增加决策阻力并影响信任、转化或复购；推断因果前请用商业指标验证。',
    'En {company}, las menciones favorables pueden servir como prueba social; valida si generan consultas o recompra y no extrapoles a ventas sin medirlas.':
      '对于{company}，正面提及可作为社会认同；请验证其是否带来咨询或复购，不要未经测量就推断销售增长。',
    'En {company}, los temas no muestran un tono claro; úsalos como preguntas para seguimiento, no como explicación probada del desempeño.':
      '对于{company}，这些主题没有明确倾向；可作为后续访谈问题，而非已证实的业绩解释。'
  },
  fr: {
    'En {company}, estos temas críticos pueden elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      'Pour {company}, ces thèmes critiques peuvent accroître les frictions et affecter confiance, conversion ou réachat ; vérifiez leur impact commercial avant d’en déduire une causalité.',
    'En {company}, las menciones favorables pueden servir como prueba social; valida si generan consultas o recompra y no extrapoles a ventas sin medirlas.':
      'Pour {company}, les avis favorables peuvent servir de preuve sociale ; vérifiez s’ils génèrent des demandes ou des réachats sans extrapoler aux ventes.',
    'En {company}, los temas no muestran un tono claro; úsalos como preguntas para seguimiento, no como explicación probada del desempeño.':
      'Pour {company}, ces thèmes n’ont pas de tonalité claire ; utilisez-les comme questions de suivi, pas comme explication prouvée des résultats.'
  },
  it: {
    'En {company}, estos temas críticos pueden elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.':
      'Per {company}, questi temi critici possono aumentare gli ostacoli e influire su fiducia, conversioni o riacquisti; verifica l’impatto commerciale prima di dedurre un nesso causale.',
    'En {company}, las menciones favorables pueden servir como prueba social; valida si generan consultas o recompra y no extrapoles a ventas sin medirlas.':
      'Per {company}, le menzioni positive possono fungere da prova sociale; verifica se generano richieste o riacquisti senza dedurre un aumento delle vendite.',
    'En {company}, los temas no muestran un tono claro; úsalos como preguntas para seguimiento, no como explicación probada del desempeño.':
      'Per {company}, i temi non mostrano un tono chiaro; usali come domande di approfondimento, non come spiegazione dimostrata dei risultati.'
  }
};
Object.entries(voiceImpactTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const secondaryComplementTranslations = {
  en: {
    'Estrategia de mercadeo a ejecutar': 'Marketing strategy to apply',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. La voz del cliente señala {topic}: {count} menciones, {criticalCount} críticas entre {sampleCount} comentarios; {driver} está en {driverScore}/100.':
      '{strategy} ({secondaryScore}/100) complements {primaryStrategy} ({primaryScore}/100) because the gap is {difference} points. Customer feedback flags {topic}: {count} mentions, {criticalCount} critical among {sampleCount} comments; {driver} scores {driverScore}/100.',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. No hay un patrón textual recurrente; se apoya en {driver} ({driverScore}/100) y {reviewCount} reseñas.':
      '{strategy} ({secondaryScore}/100) complements {primaryStrategy} ({primaryScore}/100) because the gap is {difference} points. No recurring text theme was found, so it is based on {driver} ({driverScore}/100) and {reviewCount} reviews.',
    'Psicología del consumidor: ante {topic}, reduce la fricción en {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      'Consumer psychology: address {topic} by reducing friction around {driver} ({score}/100) with clear terms and verifiable proof; check whether doubts decrease in the next review period.',
    'Psicología del consumidor: refuerza {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      'Consumer psychology: reinforce {driver} ({score}/100) with clear terms and verifiable proof; check whether doubts decrease in the next review period.',
    'Inbound marketing: crea una página de captación que responda a {topic}, destaque {driver} ({score}/100) y cierre con una llamada a la acción; mide consultas durante 14 días.':
      'Inbound marketing: create a lead page that addresses {topic}, highlights {driver} ({score}/100), and ends with a clear call to action; track inquiries for 14 days.',
    'Inbound marketing: usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción; mide consultas durante 14 días.':
      'Inbound marketing: use {driver} ({score}/100) as proof on a lead page with a clear call to action; track inquiries for 14 days.',
    'Marketing de contenidos: convierte {topic} ({count} menciones) en una respuesta útil —FAQ, guía breve o demostración— y revisa si baja su recurrencia en nuevas reseñas.':
      'Content marketing: turn {topic} ({count} mentions) into a useful answer—a FAQ, short guide, or demo—and check whether it recurs less in new reviews.',
    'Marketing de contenidos: publica una guía breve que responda dudas frecuentes de compra y mide consultas y menciones en las nuevas reseñas.':
      'Content marketing: publish a short guide answering common purchase questions and track inquiries and mentions in new reviews.',
    'Estrategia de nicho: prueba un mensaje para el segmento que valora {strong} ({score}/100) y responde a {topic}; compara consultas y conversión con una oferta amplia.':
      'Niche strategy: test a message for the segment that values {strong} ({score}/100) and addresses {topic}; compare inquiries and conversion with a broad offer.',
    'Estrategia de nicho: contrasta un mensaje para clientes que valoren {strong} ({score}/100) con una oferta amplia y compara consultas y conversión.':
      'Niche strategy: compare a message for customers who value {strong} ({score}/100) with a broad offer, tracking inquiries and conversion.'
  },
  'zh-CN': {
    'Estrategia de mercadeo a ejecutar': '要执行的营销策略',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. La voz del cliente señala {topic}: {count} menciones, {criticalCount} críticas entre {sampleCount} comentarios; {driver} está en {driverScore}/100.':
      '{strategy}（{secondaryScore}/100）作为{primaryStrategy}（{primaryScore}/100）的补充，因为两者相差{difference}分。客户反馈指出{topic}：共{count}次提及，{sampleCount}条评论中有{criticalCount}条为负面；{driver}得分为{driverScore}/100。',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. No hay un patrón textual recurrente; se apoya en {driver} ({driverScore}/100) y {reviewCount} reseñas.':
      '{strategy}（{secondaryScore}/100）作为{primaryStrategy}（{primaryScore}/100）的补充，因为两者相差{difference}分。暂未发现重复的评论主题，因此该建议依据{driver}（{driverScore}/100）和{reviewCount}条评价。',
    'Psicología del consumidor: ante {topic}, reduce la fricción en {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      '消费者心理：针对{topic}，通过明确条款和可验证证据改善{driver}（{score}/100）的决策阻力，并在下一周期观察疑虑是否减少。',
    'Psicología del consumidor: refuerza {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      '消费者心理：通过明确条款和可验证证据强化{driver}（{score}/100），并在下一周期观察疑虑是否减少。',
    'Inbound marketing: crea una página de captación que responda a {topic}, destaque {driver} ({score}/100) y cierre con una llamada a la acción; mide consultas durante 14 días.':
      '集客营销：创建回应{topic}的获客页面，突出{driver}（{score}/100）并设置明确行动号召，连续14天跟踪咨询。',
    'Inbound marketing: usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción; mide consultas durante 14 días.':
      '集客营销：在获客页面展示{driver}（{score}/100）作为证据并设置行动号召，连续14天跟踪咨询。',
    'Marketing de contenidos: convierte {topic} ({count} menciones) en una respuesta útil —FAQ, guía breve o demostración— y revisa si baja su recurrencia en nuevas reseñas.':
      '内容营销：将{topic}（提及{count}次）转化为实用答复，例如常见问题、简短指南或演示，并观察新评价中该主题是否减少。',
    'Marketing de contenidos: publica una guía breve que responda dudas frecuentes de compra y mide consultas y menciones en las nuevas reseñas.':
      '内容营销：发布简短指南解答常见购买疑问，并跟踪咨询及新评价中的相关提及。',
    'Estrategia de nicho: prueba un mensaje para el segmento que valora {strong} ({score}/100) y responde a {topic}; compara consultas y conversión con una oferta amplia.':
      '细分市场策略：面向重视{strong}（{score}/100）的客群测试回应{topic}的信息，并与广泛优惠比较咨询和转化。',
    'Estrategia de nicho: contrasta un mensaje para clientes que valoren {strong} ({score}/100) con una oferta amplia y compara consultas y conversión.':
      '细分市场策略：比较面向重视{strong}（{score}/100）客户的信息与广泛优惠，跟踪咨询和转化。'
  },
  fr: {
    'Estrategia de mercadeo a ejecutar': 'Stratégie marketing à appliquer',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. La voz del cliente señala {topic}: {count} menciones, {criticalCount} críticas entre {sampleCount} comentarios; {driver} está en {driverScore}/100.':
      '{strategy} ({secondaryScore}/100) complète {primaryStrategy} ({primaryScore}/100) car l’écart est de {difference} points. Les avis signalent {topic} : {count} mentions, dont {criticalCount} critiques sur {sampleCount} commentaires ; {driver} atteint {driverScore}/100.',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. No hay un patrón textual recurrente; se apoya en {driver} ({driverScore}/100) y {reviewCount} reseñas.':
      '{strategy} ({secondaryScore}/100) complète {primaryStrategy} ({primaryScore}/100) car l’écart est de {difference} points. Aucun thème récurrent n’apparaît ; cette recommandation s’appuie sur {driver} ({driverScore}/100) et {reviewCount} avis.',
    'Psicología del consumidor: ante {topic}, reduce la fricción en {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      'Psychologie du consommateur : face à {topic}, réduisez les frictions liées à {driver} ({score}/100) avec des conditions claires et une preuve vérifiable ; vérifiez si les doutes diminuent au prochain relevé.',
    'Psicología del consumidor: refuerza {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      'Psychologie du consommateur : renforcez {driver} ({score}/100) avec des conditions claires et une preuve vérifiable ; vérifiez si les doutes diminuent au prochain relevé.',
    'Inbound marketing: crea una página de captación que responda a {topic}, destaque {driver} ({score}/100) y cierre con una llamada a la acción; mide consultas durante 14 días.':
      'Inbound marketing : créez une page de conversion qui répond à {topic}, met en avant {driver} ({score}/100) et propose un appel à l’action ; suivez les demandes pendant 14 jours.',
    'Inbound marketing: usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción; mide consultas durante 14 días.':
      'Inbound marketing : utilisez {driver} ({score}/100) comme preuve sur une page de conversion avec un appel à l’action ; suivez les demandes pendant 14 jours.',
    'Marketing de contenidos: convierte {topic} ({count} menciones) en una respuesta útil —FAQ, guía breve o demostración— y revisa si baja su recurrencia en nuevas reseñas.':
      'Marketing de contenu : transformez {topic} ({count} mentions) en réponse utile —FAQ, guide ou démonstration— et vérifiez si le thème revient moins dans les nouveaux avis.',
    'Marketing de contenidos: publica una guía breve que responda dudas frecuentes de compra y mide consultas y menciones en las nuevas reseñas.':
      'Marketing de contenu : publiez un guide bref répondant aux questions d’achat fréquentes et suivez les demandes et les mentions dans les nouveaux avis.',
    'Estrategia de nicho: prueba un mensaje para el segmento que valora {strong} ({score}/100) y responde a {topic}; compara consultas y conversión con una oferta amplia.':
      'Stratégie de niche : testez un message destiné au segment qui valorise {strong} ({score}/100) et répond à {topic} ; comparez demandes et conversions à une offre large.',
    'Estrategia de nicho: contrasta un mensaje para clientes que valoren {strong} ({score}/100) con una oferta amplia y compara consultas y conversión.':
      'Stratégie de niche : comparez un message destiné aux clients qui valorisent {strong} ({score}/100) à une offre large, en mesurant demandes et conversions.'
  },
  it: {
    'Estrategia de mercadeo a ejecutar': 'Strategia di marketing da applicare',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. La voz del cliente señala {topic}: {count} menciones, {criticalCount} críticas entre {sampleCount} comentarios; {driver} está en {driverScore}/100.':
      '{strategy} ({secondaryScore}/100) integra {primaryStrategy} ({primaryScore}/100) come complemento perché la differenza è di {difference} punti. Le recensioni segnalano {topic}: {count} menzioni, di cui {criticalCount} critiche su {sampleCount}; {driver} è a {driverScore}/100.',
    '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. No hay un patrón textual recurrente; se apoya en {driver} ({driverScore}/100) y {reviewCount} reseñas.':
      '{strategy} ({secondaryScore}/100) integra {primaryStrategy} ({primaryScore}/100) come complemento perché la differenza è di {difference} punti. Non emerge un tema testuale ricorrente; la raccomandazione si basa su {driver} ({driverScore}/100) e {reviewCount} recensioni.',
    'Psicología del consumidor: ante {topic}, reduce la fricción en {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      'Psicologia del consumatore: per {topic}, riduci gli attriti su {driver} ({score}/100) con condizioni chiare e prove verificabili; controlla se i dubbi diminuiscono al prossimo rilevamento.',
    'Psicología del consumidor: refuerza {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.':
      'Psicologia del consumatore: rafforza {driver} ({score}/100) con condizioni chiare e prove verificabili; controlla se i dubbi diminuiscono al prossimo rilevamento.',
    'Inbound marketing: crea una página de captación que responda a {topic}, destaque {driver} ({score}/100) y cierre con una llamada a la acción; mide consultas durante 14 días.':
      'Inbound marketing: crea una pagina di acquisizione che risponda a {topic}, valorizzi {driver} ({score}/100) e includa una call to action; monitora le richieste per 14 giorni.',
    'Inbound marketing: usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción; mide consultas durante 14 días.':
      'Inbound marketing: usa {driver} ({score}/100) come prova in una pagina di acquisizione con una call to action; monitora le richieste per 14 giorni.',
    'Marketing de contenidos: convierte {topic} ({count} menciones) en una respuesta útil —FAQ, guía breve o demostración— y revisa si baja su recurrencia en nuevas reseñas.':
      'Content marketing: trasforma {topic} ({count} menzioni) in una risposta utile —FAQ, guida o dimostrazione— e verifica se ricorre meno nelle nuove recensioni.',
    'Marketing de contenidos: publica una guía breve que responda dudas frecuentes de compra y mide consultas y menciones en las nuevas reseñas.':
      'Content marketing: pubblica una guida breve sui dubbi d’acquisto frequenti e monitora richieste e menzioni nelle nuove recensioni.',
    'Estrategia de nicho: prueba un mensaje para el segmento que valora {strong} ({score}/100) y responde a {topic}; compara consultas y conversión con una oferta amplia.':
      'Strategia di nicchia: prova un messaggio per il segmento che apprezza {strong} ({score}/100) e risponde a {topic}; confronta richieste e conversioni con un’offerta ampia.',
    'Estrategia de nicho: contrasta un mensaje para clientes que valoren {strong} ({score}/100) con una oferta amplia y compara consultas y conversión.':
      'Strategia di nicchia: confronta un messaggio per clienti che apprezzano {strong} ({score}/100) con un’offerta ampia e misura richieste e conversioni.'
  }
};
Object.entries(secondaryComplementTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

const interfaceCompletionTranslations = {
  en: {
    '¿Cómo funciona StudioMCD?': 'How does StudioMCD work?',
    '¿Cómo funciona?': 'How does it work?',
    '¿De dónde surgió?': 'Where did it come from?',
    '1. Objetivo de campaña': '1. Campaign objective',
    '2. Canal / enfoque': '2. Channel / approach',
    'Además, la plataforma permite registrar nuevos comentarios y valoraciones, participar o crear encuestas para recopilar información directa del público, comparar el rendimiento entre varias marcas lado a lado, gestionar la información propia desde el apartado de Mi empresa y ajustar las preferencias de uso en Configuración. De esta manera, el usuario puede sacarle provecho tanto para evaluar la reputación de su propio negocio como para estudiar a la competencia, detectar oportunidades de mejora y monitorear la evolución del mercado de forma organizada y sencilla.':
      'The platform also lets users submit reviews, take part in or create surveys to gather direct feedback, compare brands side by side, manage company details in My Company, and adjust preferences in Settings. Use it to assess your business reputation, study competitors, find ways to improve, and track market changes in an organized way.',
    'Al ingresar, el usuario cuenta con un acceso rápido mediante el buscador superior para localizar marcas o comentarios específicos de forma inmediata, así como una navegación centralizada desde la tarjeta interactiva principal que despliega los distintos módulos de trabajo. A través de sus secciones, cualquier usuario puede explorar el desempeño general de cada empresa, visualizar el total de reseñas registradas, revisar el promedio de calificación y analizar la distribución entre opiniones positivas, neutrales y negativas para entender qué mueve realmente la percepción del público.':
      'Users can quickly find brands or comments with the search bar, or open work modules from the main interactive card. Each section shows company performance, review totals, average ratings, and the distribution of positive, neutral, and negative feedback to reveal what shapes public perception.',
    'Alimentos': 'Food',
    'Análisis de mercado': 'Market analysis',
    'Anuncios y captación': 'Ads and acquisition',
    'Atención y experiencia': 'Service and experience',
    'Cada elemento visual de la interfaz tiene una razón estratégica dentro del mercadeo:':
      'Every visual element in the interface has a strategic purpose in marketing:',
    'Café': 'Coffee',
    'Color de fondo del logo': 'Logo background color',
    'Compara el desempeño y los drivers de compra de dos empresas':
      'Compare the performance and purchase drivers of two companies',
    'Construye una estrategia guiada a partir del objetivo, los drivers y las reseñas de esta marca.':
      'Build a guided strategy using this brand’s objective, drivers, and reviews.',
    'Consulta alertas dentro de StudioMCD y recibe avisos del navegador si autorizas las notificaciones.':
      'View alerts in StudioMCD and receive browser notifications if you allow them.',
    'Consulta el desempeño, la reputacion y las opiniones de cada empresa':
      'Explore each company’s performance, reputation, and reviews',
    'Consulta métricas clave, registra opiniones reales, compara el desempeño entre marcas y explora lo que dicen tus clientes para tomar mejores decisiones.':
      'View key metrics, collect real feedback, compare brand performance, and learn what customers are saying to make better decisions.',
    'Consulta reseñas y comparte tus opiniones sobre las empresas':
      'Browse reviews and share your feedback about companies',
    'Copiar diagnóstico': 'Copy diagnosis',
    'Debe ser único. Se guarda en minúsculas y sin espacios; puedes escribirlo con o sin @.':
      'Must be unique. It is saved in lowercase without spaces; enter it with or without @.',
    'El significado detrás de su diseño:': 'The meaning behind its design:',
    'Elige una ilustración individual por categoría o personaliza su color de fondo.':
      'Choose a separate illustration for each category or customize its background color.',
    'Color de fondo del logo': 'Logo background color',
    'Guardando el logo y su color…': 'Saving the logo and its color…',
    'Logo y color guardados.': 'Logo and color saved.',
    'Email, fidelización y referidos': 'Email, retention, and referrals',
    'En el mercadeo estratégico, la etiqueta funciona como un ancla de posicionamiento y una palanca de diferenciación. Es el punto de contacto que identifica, describe y materializa la promesa de una marca frente a la competencia. En la web, las etiquetas organizan la identidad y el estado de cada análisis de forma inmediata.':
      'In strategic marketing, a tag anchors positioning and drives differentiation. It identifies and describes a brand’s promise in relation to competitors. On the site, tags make each analysis’s identity and status clear at a glance.',
    'ENCUESTAS': 'SURVEYS',
    'Escucha a tus clientes y descubre que necesita mejorar cada empresa':
      'Listen to customers and find out what each company can improve',
    'Esta plataforma nació con el propósito de modernizar y facilitar el estudio de mercado, dejando atrás los análisis lentos y manuales de la forma tradicional. StudioMCD centraliza los datos clave, interpreta el pulso de las marcas y recomienda estrategias accionables para hacer el trabajo más ágil, claro y fundamentado.':
      'This platform was created to modernize and simplify market research, replacing slow, manual traditional analysis. StudioMCD centralizes key data, interprets brand momentum, and recommends actionable strategies to make research faster, clearer, and evidence-based.',
    'Exploración, métricas y lectura de marcas': 'Brand exploration, metrics, and insights',
    'Gráfica y diseño': 'Graphic design',
    'Guardar logo y color': 'Save logo and color',
    'Historial de alertas': 'Alert history',
    'Indicadores clave y diagnóstico listo para compartir con tu equipo.':
      'Key indicators and a diagnosis ready to share with your team.',
    'Joyería': 'Jewelry',
    'Las alertas se conservan aquí aunque el navegador no tenga permiso.':
      'Alerts are kept here even if browser notifications are not allowed.',
    'Las burbujas:': 'The bubbles:',
    'Las etiquetas (Tags):': 'The tags:',
    'Limpiar historial': 'Clear history',
    'Metricas generales y desempeño de cada empresa': 'General metrics and company performance',
    'Nombre comercial': 'Business name',
    'Página de venta y educación': 'Sales and educational page',
    'Participación, comparación y gestión estratégica': 'Participation, comparison, and strategic management',
    'Personaliza la apariencia de la aplicación.': 'Customize the app’s appearance.',
    'Perspectiva clara para marcas que quieren crecer': 'Clear insights for growing brands',
    'Propósito y visión': 'Purpose and vision',
    'Recomendación automática': 'Automatic recommendation',
    'Redes sociales y testimonios': 'Social media and testimonials',
    'Representan el concepto de las burbujas de mercado —esos fenómenos donde el interés, la euforia o la especulación inflan el valor o la atención sobre un producto por encima de lo habitual. Visualmente, las burbujas en la plataforma encapsulan cada módulo y métrica para ayudarte a detectar rápidamente dónde se concentra el movimiento y evitar que las decisiones se basen en ruido pasajero.':
      'They represent market bubbles: situations where interest, excitement, or speculation pushes a product’s value or attention beyond usual levels. In the interface, bubbles contain each module and metric, helping you spot activity quickly and avoid decisions based on passing noise.',
    'Resumen Ejecutivo': 'Executive summary',
    'STUDIOMCD · ANÁLISIS DE MERCADO': 'STUDIOMCD · MARKET ANALYSIS',
    'StudioMCD es una plataforma web enfocada en el análisis de mercado, la medición del pulso de marca y la gestión de la percepción de los clientes en un solo lugar. Su objetivo principal es ayudar a emprendedores, empresas y analistas a consultar métricas clave, registrar opiniones reales y entender qué dicen los consumidores sobre distintas marcas para tomar decisiones basadas en datos claros, ágiles y respaldados por evidencia real.':
      'StudioMCD is a web platform for market analysis, brand tracking, and customer perception management. It helps entrepreneurs, companies, and analysts review key metrics, collect real feedback, and understand what consumers say about brands so they can make clear, agile, evidence-based decisions.',
    'Usuario (@usuario)': 'Username (@handle)',
    'Abrir empresa {brand}, calificación {score} de 100': 'Open {brand}, rated {score} out of 100',
    'Acceso correcto. Cargando tu perfil…': 'Signed in. Loading your profile…',
    'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.':
      'Add 2 to 5 unique options, separated by commas. Options cannot be empty.',
    'Comprobando @{username}…': 'Checking @{username}…',
    'Cuenta creada. Iniciando sesión…': 'Account created. Signing in…',
    'Diagnóstico copiado al portapapeles.': 'Diagnosis copied to the clipboard.',
    'El @{username} ya está en uso. Elige otro.': '@{username} is already taken. Choose another.',
    'Eliminar encuesta: {question}': 'Delete survey: {question}',
    'Eliminar tu opinión de {brand}': 'Delete your review of {brand}',
    'Escribe una pregunta de hasta 160 caracteres.': 'Enter a question of up to 160 characters.',
    'Gráfico radar comparativo de {companyA} y {companyB}': 'Radar chart comparing {companyA} and {companyB}',
    'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.':
      'The account was created, but Supabase did not sign in. Disable email confirmation in Auth to enable immediate access.',
    'Logo de {company}': '{company} logo',
    'Logo de la empresa': 'Company logo',
    'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.':
      'Your company profile was not found. Sign in again or contact support.',
    'No se pudo conectar a las actualizaciones en tiempo real. Revisa la publicación Realtime de Supabase.':
      'Could not connect to real-time updates. Check the Supabase Realtime publication.',
    'No se pudo guardar el historial de alertas en este navegador.':
      'Could not save alert history in this browser.',
    'Selecciona una categoría para publicar la encuesta.': 'Select a category before publishing the survey.',
    'Solo las cuentas con perfil de Usuario, Comunidad o Empresa pueden crear encuestas.':
      'Only User, Community, or Company accounts can create surveys.',
    '{sentiment}: {count}': '{sentiment}: {count}',
    '{driver}: {score}/100': '{driver}: {score}/100',
    '{answers} respuestas en {surveys} encuestas': '{answers} responses across {surveys} surveys',
    '{rating} de 5 estrellas': '{rating} out of 5 stars',
    'Buscar marcas o comentarios': 'Search brands or comments',
    'Buscar comentarios': 'Search comments',
    'Buscar en las reseñas de esta empresa': 'Search this company’s reviews',
    'Cerrar panel informativo': 'Close information panel',
    'Colores de fondo predefinidos': 'Preset background colors',
    'Filtrar por empresa': 'Filter by company',
    'Filtrar por puntuación': 'Filter by rating',
    'Información sobre StudioMCD': 'About StudioMCD',
    'Lista de comentarios': 'Comment list',
    'Módulos principales': 'Main modules',
    'Navegación del espacio de trabajo': 'Workspace navigation',
    'Opciones de configuración': 'Settings options',
    'Panel de configuración': 'Settings panel',
    'Puntuación del 1 al 5': 'Rating from 1 to 5',
    '1 estrella': '1 star',
    '2 estrellas': '2 stars',
    '4 estrellas': '4 stars',
    '5 estrellas': '5 stars',
    'Positive': 'Positive',
    'Neutral': 'Neutral',
    'Negative': 'Negative',
    'Escribe ELIMINAR para confirmar': 'Type DELETE to confirm',
    'Escribe ELIMINAR exactamente para continuar.': 'Type DELETE exactly to continue.',
    'Elige una ilustración individual por categoría o personaliza su color de fondo.':
      'Choose a separate illustration for each category or customize its background color.',
    '@usuario': '@username',
    'https://ejemplo.com': 'https://example.com'
  },
  fr: {
    '¿Cómo funciona StudioMCD?': 'Comment fonctionne StudioMCD ?',
    '¿Cómo funciona?': 'Comment ça fonctionne ?',
    '¿De dónde surgió?': 'D’où vient le projet ?',
    '1. Objetivo de campaña': '1. Objectif de campagne',
    '2. Canal / enfoque': '2. Canal / approche',
    'Además, la plataforma permite registrar nuevos comentarios y valoraciones, participar o crear encuestas para recopilar información directa del público, comparar el rendimiento entre varias marcas lado a lado, gestionar la información propia desde el apartado de Mi empresa y ajustar las preferencias de uso en Configuración. De esta manera, el usuario puede sacarle provecho tanto para evaluar la reputación de su propio negocio como para estudiar a la competencia, detectar oportunidades de mejora y monitorear la evolución del mercado de forma organizada y sencilla.':
      'La plateforme permet aussi de publier des avis, de participer à des sondages ou d’en créer pour recueillir des retours directs, de comparer plusieurs marques, de gérer son entreprise dans la rubrique « Mon entreprise » et de régler ses préférences. Elle aide à évaluer sa réputation, étudier la concurrence, repérer des pistes d’amélioration et suivre l’évolution du marché.',
    'Al ingresar, el usuario cuenta con un acceso rápido mediante el buscador superior para localizar marcas o comentarios específicos de forma inmediata, así como una navegación centralizada desde la tarjeta interactiva principal que despliega los distintos módulos de trabajo. A través de sus secciones, cualquier usuario puede explorar el desempeño general de cada empresa, visualizar el total de reseñas registradas, revisar el promedio de calificación y analizar la distribución entre opiniones positivas, neutrales y negativas para entender qué mueve realmente la percepción del público.':
      'La barre de recherche permet de trouver rapidement des marques ou des avis, tandis que la carte interactive principale donne accès aux modules. Les rubriques présentent les performances, le nombre d’avis, les notes moyennes et la répartition des avis positifs, neutres et négatifs afin de mieux comprendre la perception du public.',
    'Alimentos': 'Alimentation',
    'Análisis de mercado': 'Analyse de marché',
    'Anuncios y captación': 'Publicité et acquisition',
    'Atención y experiencia': 'Service et expérience',
    'Cada elemento visual de la interfaz tiene una razón estratégica dentro del mercadeo:':
      'Chaque élément visuel de l’interface répond à un objectif stratégique en marketing :',
    'Café': 'Café',
    'Color de fondo del logo': 'Couleur d’arrière-plan du logo',
    'Compara el desempeño y los drivers de compra de dos empresas':
      'Comparez les performances et les leviers d’achat de deux entreprises',
    'Construye una estrategia guiada a partir del objetivo, los drivers y las reseñas de esta marca.':
      'Élaborez une stratégie guidée à partir de l’objectif, des leviers et des avis de cette marque.',
    'Consulta alertas dentro de StudioMCD y recibe avisos del navegador si autorizas las notificaciones.':
      'Consultez les alertes dans StudioMCD et recevez des notifications du navigateur si vous les autorisez.',
    'Consulta el desempeño, la reputacion y las opiniones de cada empresa':
      'Consultez les performances, la réputation et les avis de chaque entreprise',
    'Consulta métricas clave, registra opiniones reales, compara el desempeño entre marcas y explora lo que dicen tus clientes para tomar mejores decisiones.':
      'Consultez les indicateurs clés, recueillez des avis, comparez les marques et découvrez les retours de vos clients pour mieux décider.',
    'Consulta reseñas y comparte tus opiniones sobre las empresas':
      'Consultez les avis et partagez votre opinion sur les entreprises',
    'Copiar diagnóstico': 'Copier le diagnostic',
    'Debe ser único. Se guarda en minúsculas y sin espacios; puedes escribirlo con o sin @.':
      'Il doit être unique. Il est enregistré en minuscules et sans espaces ; saisissez-le avec ou sans @.',
    'El significado detrás de su diseño:': 'La signification de son design :',
    'Elige una ilustración individual por categoría o personaliza su color de fondo.':
      'Choisissez une illustration par catégorie ou personnalisez sa couleur d’arrière-plan.',
    'Color de fondo del logo': 'Couleur d’arrière-plan du logo',
    'Guardando el logo y su color…': 'Enregistrement du logo et de sa couleur…',
    'Logo y color guardados.': 'Logo et couleur enregistrés.',
    'Email, fidelización y referidos': 'E-mail, fidélisation et recommandations',
    'En el mercadeo estratégico, la etiqueta funciona como un ancla de posicionamiento y una palanca de diferenciación. Es el punto de contacto que identifica, describe y materializa la promesa de una marca frente a la competencia. En la web, las etiquetas organizan la identidad y el estado de cada análisis de forma inmediata.':
      'En marketing stratégique, une étiquette ancre le positionnement et favorise la différenciation. Elle identifie et décrit la promesse d’une marque face à ses concurrents. Sur le site, les étiquettes indiquent immédiatement l’identité et l’état de chaque analyse.',
    'ENCUESTAS': 'SONDAGES',
    'Escucha a tus clientes y descubre que necesita mejorar cada empresa':
      'Écoutez vos clients et découvrez ce que chaque entreprise peut améliorer',
    'Esta plataforma nació con el propósito de modernizar y facilitar el estudio de mercado, dejando atrás los análisis lentos y manuales de la forma tradicional. StudioMCD centraliza los datos clave, interpreta el pulso de las marcas y recomienda estrategias accionables para hacer el trabajo más ágil, claro y fundamentado.':
      'Cette plateforme vise à moderniser et simplifier les études de marché en remplaçant les analyses traditionnelles, lentes et manuelles. StudioMCD centralise les données clés, interprète la dynamique des marques et recommande des stratégies concrètes pour un travail plus agile, clair et documenté.',
    'Exploración, métricas y lectura de marcas': 'Exploration, indicateurs et analyse des marques',
    'Gráfica y diseño': 'Graphisme et design',
    'Guardar logo y color': 'Enregistrer le logo et la couleur',
    'Historial de alertas': 'Historique des alertes',
    'Indicadores clave y diagnóstico listo para compartir con tu equipo.':
      'Indicateurs clés et diagnostic prêts à être partagés avec votre équipe.',
    'Joyería': 'Bijouterie',
    'Las alertas se conservan aquí aunque el navegador no tenga permiso.':
      'Les alertes restent disponibles ici même si le navigateur n’a pas l’autorisation.',
    'Las burbujas:': 'Les bulles :',
    'Las etiquetas (Tags):': 'Les étiquettes (Tags) :',
    'Limpiar historial': 'Effacer l’historique',
    'Metricas generales y desempeño de cada empresa': 'Indicateurs généraux et performances de chaque entreprise',
    'Nombre comercial': 'Nom commercial',
    'Página de venta y educación': 'Page de vente et d’information',
    'Participación, comparación y gestión estratégica': 'Participation, comparaison et gestion stratégique',
    'Personaliza la apariencia de la aplicación.': 'Personnalisez l’apparence de l’application.',
    'Perspectiva clara para marcas que quieren crecer': 'Une vision claire pour les marques qui veulent grandir',
    'Propósito y visión': 'Objectif et vision',
    'Recomendación automática': 'Recommandation automatique',
    'Redes sociales y testimonios': 'Réseaux sociaux et témoignages',
    'Representan el concepto de las burbujas de mercado —esos fenómenos donde el interés, la euforia o la especulación inflan el valor o la atención sobre un producto por encima de lo habitual. Visualmente, las burbujas en la plataforma encapsulan cada módulo y métrica para ayudarte a detectar rápidamente dónde se concentra el movimiento y evitar que las decisiones se basen en ruido pasajero.':
      'Elles représentent les bulles de marché, lorsque l’intérêt, l’euphorie ou la spéculation font monter la valeur ou l’attention au-delà de la normale. Dans l’interface, elles regroupent les modules et les indicateurs pour repérer les tendances sans se laisser guider par un bruit passager.',
    'Resumen Ejecutivo': 'Synthèse exécutive',
    'STUDIOMCD · ANÁLISIS DE MERCADO': 'STUDIOMCD · ANALYSE DE MARCHÉ',
    'StudioMCD es una plataforma web enfocada en el análisis de mercado, la medición del pulso de marca y la gestión de la percepción de los clientes en un solo lugar. Su objetivo principal es ayudar a emprendedores, empresas y analistas a consultar métricas clave, registrar opiniones reales y entender qué dicen los consumidores sobre distintas marcas para tomar decisiones basadas en datos claros, ágiles y respaldados por evidencia real.':
      'StudioMCD est une plateforme web dédiée à l’analyse de marché, au suivi des marques et à la perception client. Elle aide les entrepreneurs, les entreprises et les analystes à consulter les indicateurs clés, recueillir des avis réels et comprendre les consommateurs afin de prendre des décisions claires, agiles et fondées sur des données probantes.',
    'Usuario (@usuario)': 'Identifiant (@pseudo)',
    'Abrir empresa {brand}, calificación {score} de 100': 'Ouvrir {brand}, note de {score} sur 100',
    'Acceso correcto. Cargando tu perfil…': 'Connexion réussie. Chargement de votre profil…',
    'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.':
      'Ajoutez 2 à 5 options différentes, séparées par des virgules. Aucune option ne peut être vide.',
    'Comprobando @{username}…': 'Vérification de @{username}…',
    'Cuenta creada. Iniciando sesión…': 'Compte créé. Connexion en cours…',
    'Diagnóstico copiado al portapapeles.': 'Diagnostic copié dans le presse-papiers.',
    'El @{username} ya está en uso. Elige otro.': '@{username} est déjà utilisé. Choisissez-en un autre.',
    'Eliminar encuesta: {question}': 'Supprimer le sondage : {question}',
    'Eliminar tu opinión de {brand}': 'Supprimer votre avis sur {brand}',
    'Escribe una pregunta de hasta 160 caracteres.': 'Saisissez une question de 160 caractères maximum.',
    'Gráfico radar comparativo de {companyA} y {companyB}': 'Graphique radar comparant {companyA} et {companyB}',
    'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.':
      'Le compte a été créé, mais Supabase ne vous a pas connecté. Désactivez la confirmation par e-mail dans Auth pour autoriser l’accès immédiat.',
    'Logo de {company}': 'Logo de {company}',
    'Logo de la empresa': 'Logo de l’entreprise',
    'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.':
      'Le profil de votre entreprise est introuvable. Reconnectez-vous ou contactez l’assistance.',
    'No se pudo conectar a las actualizaciones en tiempo real. Revisa la publicación Realtime de Supabase.':
      'Connexion aux mises à jour en temps réel impossible. Vérifiez la publication Realtime de Supabase.',
    'No se pudo guardar el historial de alertas en este navegador.':
      'Impossible d’enregistrer l’historique des alertes dans ce navigateur.',
    'Selecciona una categoría para publicar la encuesta.': 'Sélectionnez une catégorie avant de publier le sondage.',
    'Solo las cuentas con perfil de Usuario, Comunidad o Empresa pueden crear encuestas.':
      'Seuls les comptes Utilisateur, Communauté ou Entreprise peuvent créer des sondages.',
    '{sentiment}: {count}': '{sentiment} : {count}',
    '{driver}: {score}/100': '{driver} : {score}/100',
    '{answers} respuestas en {surveys} encuestas': '{answers} réponses dans {surveys} sondages',
    '{rating} de 5 estrellas': '{rating} sur 5 étoiles',
    'Buscar marcas o comentarios': 'Rechercher des marques ou des avis',
    'Buscar comentarios': 'Rechercher des avis',
    'Buscar en las reseñas de esta empresa': 'Rechercher dans les avis de cette entreprise',
    'Cerrar panel informativo': 'Fermer le panneau d’information',
    'Colores de fondo predefinidos': 'Couleurs d’arrière-plan prédéfinies',
    'Filtrar por empresa': 'Filtrer par entreprise',
    'Filtrar por puntuación': 'Filtrer par note',
    'Información sobre StudioMCD': 'À propos de StudioMCD',
    'Lista de comentarios': 'Liste des avis',
    'Módulos principales': 'Modules principaux',
    'Navegación del espacio de trabajo': 'Navigation de l’espace de travail',
    'Opciones de configuración': 'Options des paramètres',
    'Panel de configuración': 'Panneau des paramètres',
    'Puntuación del 1 al 5': 'Note de 1 à 5',
    '1 estrella': '1 étoile',
    '2 estrellas': '2 étoiles',
    '4 estrellas': '4 étoiles',
    '5 estrellas': '5 étoiles',
    'Positive': 'Positif',
    'Neutral': 'Neutre',
    'Negative': 'Négatif',
    'Escribe ELIMINAR para confirmar': 'Saisissez SUPPRIMER pour confirmer',
    'Escribe ELIMINAR exactamente para continuar.': 'Saisissez exactement SUPPRIMER pour continuer.',
    'Elige una ilustración individual por categoría o personaliza su color de fondo.':
      'Choisissez une illustration par catégorie ou personnalisez sa couleur d’arrière-plan.',
    '@usuario': '@pseudo',
    'https://ejemplo.com': 'https://exemple.fr'
  },
  it: {
    '¿Cómo funciona StudioMCD?': 'Come funziona StudioMCD?',
    '¿Cómo funciona?': 'Come funziona?',
    '¿De dónde surgió?': 'Qual è la sua origine?',
    'Además, la plataforma permite registrar nuevos comentarios y valoraciones, participar o crear encuestas para recopilar información directa del público, comparar el rendimiento entre varias marcas lado a lado, gestionar la información propia desde el apartado de Mi empresa y ajustar las preferencias de uso en Configuración. De esta manera, el usuario puede sacarle provecho tanto para evaluar la reputación de su propio negocio como para estudiar a la competencia, detectar oportunidades de mejora y monitorear la evolución del mercado de forma organizada y sencilla.':
      'La piattaforma consente anche di pubblicare recensioni, partecipare o creare sondaggi, confrontare i marchi, gestire i dati aziendali in La mia azienda e modificare le preferenze in Impostazioni. Aiuta a valutare la propria reputazione, studiare la concorrenza, trovare opportunità di miglioramento e monitorare il mercato.',
    'Al ingresar, el usuario cuenta con un acceso rápido mediante el buscador superior para localizar marcas o comentarios específicos de forma inmediata, así como una navegación centralizada desde la tarjeta interactiva principal que despliega los distintos módulos de trabajo. A través de sus secciones, cualquier usuario puede explorar el desempeño general de cada empresa, visualizar el total de reseñas registradas, revisar el promedio de calificación y analizar la distribución entre opiniones positivas, neutrales y negativas para entender qué mueve realmente la percepción del público.':
      'La barra di ricerca consente di trovare rapidamente marchi o commenti, mentre la scheda interattiva principale dà accesso ai moduli. Le sezioni mostrano le prestazioni aziendali, il numero di recensioni, la valutazione media e la distribuzione dei commenti positivi, neutri e negativi.',
    'Análisis de mercado': 'Analisi di mercato',
    'Cada elemento visual de la interfaz tiene una razón estratégica dentro del mercadeo:':
      'Ogni elemento visivo dell’interfaccia ha una funzione strategica nel marketing:',
    'Compara el desempeño y los drivers de compra de dos empresas':
      'Confronta le prestazioni e i fattori d’acquisto di due aziende',
    'Consulta el desempeño, la reputacion y las opiniones de cada empresa':
      'Consulta prestazioni, reputazione e recensioni di ogni azienda',
    'Consulta métricas clave, registra opiniones reales, compara el desempeño entre marcas y explora lo que dicen tus clientes para tomar mejores decisiones.':
      'Consulta le metriche chiave, raccogli opinioni, confronta i marchi e scopri cosa dicono i clienti per prendere decisioni migliori.',
    'Consulta reseñas y comparte tus opiniones sobre las empresas':
      'Consulta le recensioni e condividi la tua opinione sulle aziende',
    'El significado detrás de su diseño:': 'Il significato del design:',
    'En el mercadeo estratégico, la etiqueta funciona como un ancla de posicionamiento y una palanca de diferenciación. Es el punto de contacto que identifica, describe y materializa la promesa de una marca frente a la competencia. En la web, las etiquetas organizan la identidad y el estado de cada análisis de forma inmediata.':
      'Nel marketing strategico, l’etichetta definisce il posizionamento e favorisce la differenziazione. Identifica e descrive la promessa del marchio rispetto alla concorrenza. Sul sito, le etichette mostrano subito l’identità e lo stato di ogni analisi.',
    'Escucha a tus clientes y descubre que necesita mejorar cada empresa':
      'Ascolta i clienti e scopri cosa può migliorare ogni azienda',
    'Esta plataforma nació con el propósito de modernizar y facilitar el estudio de mercado, dejando atrás los análisis lentos y manuales de la forma tradicional. StudioMCD centraliza los datos clave, interpreta el pulso de las marcas y recomienda estrategias accionables para hacer el trabajo más ágil, claro y fundamentado.':
      'La piattaforma nasce per modernizzare e semplificare le ricerche di mercato, superando le analisi tradizionali lente e manuali. StudioMCD centralizza i dati chiave, interpreta l’andamento dei marchi e propone strategie concrete per un lavoro più rapido, chiaro e documentato.',
    'Exploración, métricas y lectura de marcas': 'Esplorazione, metriche e analisi dei marchi',
    'Las burbujas:': 'Le bolle:',
    'Las etiquetas (Tags):': 'Le etichette (Tag):',
    'Metricas generales y desempeño de cada empresa': 'Metriche generali e prestazioni di ogni azienda',
    'Participación, comparación y gestión estratégica': 'Partecipazione, confronto e gestione strategica',
    'Perspectiva clara para marcas que quieren crecer': 'Una visione chiara per i marchi che vogliono crescere',
    'Propósito y visión': 'Scopo e visione',
    'Representan el concepto de las burbujas de mercado —esos fenómenos donde el interés, la euforia o la especulación inflan el valor o la atención sobre un producto por encima de lo habitual. Visualmente, las burbujas en la plataforma encapsulan cada módulo y métrica para ayudarte a detectar rápidamente dónde se concentra el movimiento y evitar que las decisiones se basen en ruido pasajero.':
      'Rappresentano le bolle di mercato, fenomeni in cui interesse, euforia o speculazione aumentano il valore o l’attenzione oltre il normale. Nell’interfaccia racchiudono moduli e metriche, aiutandoti a individuare i movimenti e a non basare le decisioni su rumori passeggeri.',
    'STUDIOMCD · ANÁLISIS DE MERCADO': 'STUDIOMCD · ANALISI DI MERCATO',
    'StudioMCD es una plataforma web enfocada en el análisis de mercado, la medición del pulso de marca y la gestión de la percepción de los clientes en un solo lugar. Su objetivo principal es ayudar a emprendedores, empresas y analistas a consultar métricas clave, registrar opiniones reales y entender qué dicen los consumidores sobre distintas marcas para tomar decisiones basadas en datos claros, ágiles y respaldados por evidencia real.':
      'StudioMCD è una piattaforma web dedicata all’analisi di mercato, al monitoraggio dei marchi e alla percezione dei clienti. Aiuta imprenditori, aziende e analisti a consultare metriche chiave, raccogliere opinioni reali e comprendere i consumatori per prendere decisioni chiare, rapide e basate su dati verificabili.',
    '{driver}: {score}/100': '{driver}: {score}/100',
    'Buscar marcas o comentarios': 'Cerca marchi o commenti',
    'Buscar comentarios': 'Cerca commenti',
    'Buscar en las reseñas de esta empresa': 'Cerca nelle recensioni di questa azienda',
    'Cerrar panel informativo': 'Chiudi il pannello informativo',
    'Información sobre StudioMCD': 'Informazioni su StudioMCD',
    'Navegación del espacio de trabajo': 'Navigazione dell’area di lavoro',
    'Accesos principales': 'Accessi principali',
    'Positive': 'Positivo',
    'Neutral': 'Neutrale',
    'Negative': 'Negativo',
    'Escribe ELIMINAR para confirmar': 'Scrivi ELIMINA per confermare',
    'Escribe ELIMINAR exactamente para continuar.': 'Scrivi esattamente ELIMINA per continuare.',
    'Elige una ilustración individual por categoría o personaliza su color de fondo.':
      'Scegli un’illustrazione per categoria o personalizza il colore di sfondo.',
    'Color de fondo del logo': 'Colore di sfondo del logo',
    'Guardando el logo y su color…': 'Salvataggio del logo e del colore…',
    'Logo y color guardados.': 'Logo e colore salvati.',
    '@usuario': '@utente',
    'https://ejemplo.com': 'https://esempio.it'
  }
};
const companyNotesTranslations = {
  en: {
    'BITÁCORA DE MEJORAS': 'IMPROVEMENT JOURNAL',
    'Notas y apuntes': 'Notes & ideas',
    'Registra ideas, pendientes y mejoras para tu empresa.': 'Keep track of ideas, to-dos, and improvements for your company.',
    '+ Nueva nota': '+ New note',
    'Buscar notas': 'Search notes',
    'Buscar notas…': 'Search notes…',
    'NOTA DE EMPRESA': 'COMPANY NOTE',
    'Nueva nota': 'New note',
    'Editar nota': 'Edit note',
    'Cerrar editor de nota': 'Close note editor',
    'Título': 'Title',
    'Escribe un título breve': 'Add a short title',
    'Contenido': 'Content',
    'Escribe tus ideas, decisiones o próximos pasos…': 'Write down ideas, decisions, or next steps…',
    'Lista de tareas': 'Checklist',
    'Agrega tareas para dar seguimiento a los cambios.': 'Add tasks to keep track of changes.',
    'Tarea pendiente': 'Add a task',
    'Agregar': 'Add',
    'Etiqueta': 'Label',
    'Categoría de la nota': 'Note category',
    'General': 'General',
    'Ideas': 'Ideas',
    'Cambios pendientes': 'Changes to make',
    'Urgente': 'Urgent',
    'Fijar arriba': 'Pin to top',
    'Desfijar nota': 'Unpin note',
    'Fijar nota': 'Pin note',
    'Abrir nota': 'Open note',
    'Fijada': 'Pinned',
    'Eliminar nota': 'Delete note',
    'Eliminar': 'Delete',
    'Cancelar': 'Cancel',
    'Guardar nota': 'Save note',
    'Confirmar acción': 'Confirm action',
    'Descartar cambios': 'Discard changes',
    'Descartar': 'Discard',
    'Confirmar': 'Confirm',
    'Sin título': 'Untitled note',
    'Sin contenido todavía.': 'No content yet.',
    'Tareas: {done}/{total}': 'Tasks: {done}/{total}',
    'Editada {date}': 'Edited {date}',
    'Abrir nota: {title}': 'Open note: {title}',
    'Completar tarea: {task}': 'Complete task: {task}',
    'Reabrir tarea: {task}': 'Reopen task: {task}',
    'Eliminar tarea: {task}': 'Delete task: {task}',
    'No hay notas todavía. Crea una para registrar la primera mejora de tu empresa.':
      'No notes yet. Create one to capture your company’s first improvement.',
    'No hay notas que coincidan con la búsqueda.': 'No notes match your search.',
    '¿Eliminar esta nota? Esta acción no se puede deshacer.': 'Delete this note? This action cannot be undone.',
    '¿Descartar los cambios de esta nota?': 'Discard changes to this note?',
    'Escribe una tarea antes de agregarla.': 'Enter a task before adding it.',
    'Nota guardada.': 'Note saved.',
    'Nota eliminada.': 'Note deleted.',
    'No se pudieron guardar las notas. Revisa el almacenamiento del navegador e inténtalo de nuevo.':
      'Could not save notes. Check browser storage and try again.',
    'No se pudieron cargar las notas guardadas.': 'Could not load saved notes.'
  },
  'zh-CN': {
    'BITÁCORA DE MEJORAS': '改进记录',
    'Notas y apuntes': '笔记与备忘',
    'Registra ideas, pendientes y mejoras para tu empresa.': '记录公司的想法、待办事项和改进计划。',
    '+ Nueva nota': '+ 新建笔记',
    'Buscar notas': '搜索笔记',
    'Buscar notas…': '搜索笔记…',
    'NOTA DE EMPRESA': '企业笔记',
    'Nueva nota': '新建笔记',
    'Editar nota': '编辑笔记',
    'Cerrar editor de nota': '关闭笔记编辑器',
    'Título': '标题',
    'Escribe un título breve': '输入简短标题',
    'Contenido': '内容',
    'Escribe tus ideas, decisiones o próximos pasos…': '记录想法、决定或后续步骤…',
    'Lista de tareas': '待办清单',
    'Agrega tareas para dar seguimiento a los cambios.': '添加任务以跟进改进。',
    'Tarea pendiente': '待办事项',
    'Agregar': '添加',
    'Etiqueta': '标签',
    'Categoría de la nota': '笔记类别',
    'General': '常规',
    'Ideas': '想法',
    'Cambios pendientes': '待改进',
    'Urgente': '紧急',
    'Fijar arriba': '置顶',
    'Desfijar nota': '取消置顶',
    'Fijar nota': '置顶笔记',
    'Abrir nota': '打开笔记',
    'Fijada': '已置顶',
    'Eliminar nota': '删除笔记',
    'Eliminar': '删除',
    'Cancelar': '取消',
    'Guardar nota': '保存笔记',
    'Confirmar acción': '确认操作',
    'Descartar cambios': '放弃更改',
    'Descartar': '放弃',
    'Confirmar': '确认',
    'Sin título': '无标题笔记',
    'Sin contenido todavía.': '暂无内容。',
    'Tareas: {done}/{total}': '任务：{done}/{total}',
    'Editada {date}': '编辑于 {date}',
    'Abrir nota: {title}': '打开笔记：{title}',
    'Completar tarea: {task}': '完成任务：{task}',
    'Reabrir tarea: {task}': '重新打开任务：{task}',
    'Eliminar tarea: {task}': '删除任务：{task}',
    'No hay notas todavía. Crea una para registrar la primera mejora de tu empresa.':
      '还没有笔记。创建一条笔记，记录企业的第一项改进。',
    'No hay notas que coincidan con la búsqueda.': '没有找到匹配的笔记。',
    '¿Eliminar esta nota? Esta acción no se puede deshacer.': '确定删除这条笔记吗？此操作无法撤销。',
    '¿Descartar los cambios de esta nota?': '要放弃对此笔记的更改吗？',
    'Escribe una tarea antes de agregarla.': '请先输入待办事项。',
    'Nota guardada.': '笔记已保存。',
    'Nota eliminada.': '笔记已删除。',
    'No se pudieron guardar las notas. Revisa el almacenamiento del navegador e inténtalo de nuevo.':
      '无法保存笔记。请检查浏览器存储空间后重试。',
    'No se pudieron cargar las notas guardadas.': '无法加载已保存的笔记。'
  },
  fr: {
    'BITÁCORA DE MEJORAS': 'JOURNAL DES AMÉLIORATIONS',
    'Notas y apuntes': 'Notes et idées',
    'Registra ideas, pendientes y mejoras para tu empresa.': 'Notez les idées, tâches et améliorations de votre entreprise.',
    '+ Nueva nota': '+ Nouvelle note',
    'Buscar notas': 'Rechercher des notes',
    'Buscar notas…': 'Rechercher des notes…',
    'NOTA DE EMPRESA': 'NOTE D’ENTREPRISE',
    'Nueva nota': 'Nouvelle note',
    'Editar nota': 'Modifier la note',
    'Cerrar editor de nota': 'Fermer l’éditeur de note',
    'Título': 'Titre',
    'Escribe un título breve': 'Saisissez un titre court',
    'Contenido': 'Contenu',
    'Escribe tus ideas, decisiones o próximos pasos…': 'Notez vos idées, décisions ou prochaines étapes…',
    'Lista de tareas': 'Liste de tâches',
    'Agrega tareas para dar seguimiento a los cambios.': 'Ajoutez des tâches pour suivre les changements.',
    'Tarea pendiente': 'Tâche à faire',
    'Agregar': 'Ajouter',
    'Etiqueta': 'Étiquette',
    'Categoría de la nota': 'Catégorie de la note',
    'General': 'Général',
    'Ideas': 'Idées',
    'Cambios pendientes': 'Améliorations à prévoir',
    'Urgente': 'Urgent',
    'Fijar arriba': 'Épingler en haut',
    'Desfijar nota': 'Désépingler la note',
    'Fijar nota': 'Épingler la note',
    'Abrir nota': 'Ouvrir la note',
    'Fijada': 'Épinglée',
    'Eliminar nota': 'Supprimer la note',
    'Eliminar': 'Supprimer',
    'Cancelar': 'Annuler',
    'Guardar nota': 'Enregistrer la note',
    'Confirmar acción': 'Confirmer l’action',
    'Descartar cambios': 'Ignorer les modifications',
    'Descartar': 'Ignorer',
    'Confirmar': 'Confirmer',
    'Sin título': 'Note sans titre',
    'Sin contenido todavía.': 'Aucun contenu pour le moment.',
    'Tareas: {done}/{total}': 'Tâches : {done}/{total}',
    'Editada {date}': 'Modifiée le {date}',
    'Abrir nota: {title}': 'Ouvrir la note : {title}',
    'Completar tarea: {task}': 'Terminer la tâche : {task}',
    'Reabrir tarea: {task}': 'Rouvrir la tâche : {task}',
    'Eliminar tarea: {task}': 'Supprimer la tâche : {task}',
    'No hay notas todavía. Crea una para registrar la primera mejora de tu empresa.':
      'Aucune note pour le moment. Créez-en une pour noter la première amélioration de votre entreprise.',
    'No hay notas que coincidan con la búsqueda.': 'Aucune note ne correspond à la recherche.',
    '¿Eliminar esta nota? Esta acción no se puede deshacer.': 'Supprimer cette note ? Cette action est irréversible.',
    '¿Descartar los cambios de esta nota?': 'Ignorer les modifications de cette note ?',
    'Escribe una tarea antes de agregarla.': 'Saisissez une tâche avant de l’ajouter.',
    'Nota guardada.': 'Note enregistrée.',
    'Nota eliminada.': 'Note supprimée.',
    'No se pudieron guardar las notas. Revisa el almacenamiento del navegador e inténtalo de nuevo.':
      'Impossible d’enregistrer les notes. Vérifiez le stockage du navigateur et réessayez.',
    'No se pudieron cargar las notas guardadas.': 'Impossible de charger les notes enregistrées.'
  },
  it: {
    'BITÁCORA DE MEJORAS': 'DIARIO DEI MIGLIORAMENTI',
    'Notas y apuntes': 'Note e appunti',
    'Registra ideas, pendientes y mejoras para tu empresa.': 'Annota idee, attività e miglioramenti per la tua azienda.',
    '+ Nueva nota': '+ Nuova nota',
    'Buscar notas': 'Cerca note',
    'Buscar notas…': 'Cerca note…',
    'NOTA DE EMPRESA': 'NOTA AZIENDALE',
    'Nueva nota': 'Nuova nota',
    'Editar nota': 'Modifica nota',
    'Cerrar editor de nota': 'Chiudi editor della nota',
    'Título': 'Titolo',
    'Escribe un título breve': 'Inserisci un titolo breve',
    'Contenido': 'Contenuto',
    'Escribe tus ideas, decisiones o próximos pasos…': 'Annota idee, decisioni o prossimi passi…',
    'Lista de tareas': 'Elenco attività',
    'Agrega tareas para dar seguimiento a los cambios.': 'Aggiungi attività per tenere traccia delle modifiche.',
    'Tarea pendiente': 'Attività da svolgere',
    'Agregar': 'Aggiungi',
    'Etiqueta': 'Etichetta',
    'Categoría de la nota': 'Categoria della nota',
    'General': 'Generale',
    'Ideas': 'Idee',
    'Cambios pendientes': 'Modifiche da fare',
    'Urgente': 'Urgente',
    'Fijar arriba': 'Fissa in alto',
    'Desfijar nota': 'Rimuovi dai fissati',
    'Fijar nota': 'Fissa nota',
    'Abrir nota': 'Apri nota',
    'Fijada': 'Fissata',
    'Eliminar nota': 'Elimina nota',
    'Eliminar': 'Elimina',
    'Cancelar': 'Annulla',
    'Guardar nota': 'Salva nota',
    'Confirmar acción': 'Conferma azione',
    'Descartar cambios': 'Annulla modifiche',
    'Descartar': 'Annulla',
    'Confirmar': 'Conferma',
    'Sin título': 'Nota senza titolo',
    'Sin contenido todavía.': 'Nessun contenuto per ora.',
    'Tareas: {done}/{total}': 'Attività: {done}/{total}',
    'Editada {date}': 'Modificata il {date}',
    'Abrir nota: {title}': 'Apri nota: {title}',
    'Completar tarea: {task}': 'Completa attività: {task}',
    'Reabrir tarea: {task}': 'Riapri attività: {task}',
    'Eliminar tarea: {task}': 'Elimina attività: {task}',
    'No hay notas todavía. Crea una para registrar la primera mejora de tu empresa.':
      'Non ci sono ancora note. Creane una per annotare il primo miglioramento dell’azienda.',
    'No hay notas que coincidan con la búsqueda.': 'Nessuna nota corrisponde alla ricerca.',
    '¿Eliminar esta nota? Esta acción no se puede deshacer.': 'Eliminare questa nota? L’azione non può essere annullata.',
    '¿Descartar los cambios de esta nota?': 'Annullare le modifiche a questa nota?',
    'Escribe una tarea antes de agregarla.': 'Inserisci un’attività prima di aggiungerla.',
    'Nota guardada.': 'Nota salvata.',
    'Nota eliminada.': 'Nota eliminata.',
    'No se pudieron guardar las notas. Revisa el almacenamiento del navegador e inténtalo de nuevo.':
      'Impossibile salvare le note. Controlla lo spazio di archiviazione del browser e riprova.',
    'No se pudieron cargar las notas guardadas.': 'Impossibile caricare le note salvate.'
  }
};
Object.entries(companyNotesTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});
Object.entries(interfaceCompletionTranslations).forEach(([language, translations]) => {
  Object.assign(uiTranslations[language], translations);
});

function getLocalizedText(key, values = {}) {
  const dictionary = uiTranslations[currentLanguage] || {};
  const companyDescriptionName = key.startsWith('company-description:')
    ? key.slice('company-description:'.length)
    : '';
  const template = companyDescriptionName
    ? companyDescriptionTranslations[currentLanguage]?.[companyDescriptionName] ||
      companyDescriptions[companyDescriptionName] ||
      key
    : dictionary[key] || key;
  return template.replace(/\{(\w+)\}/g, (match, name) => {
    const value = values[name];
    if (value && typeof value === 'object' && typeof value.translationKey === 'string') {
      return dictionary[value.translationKey] || value.translationKey;
    }
    if (value instanceof Date) {
      return new Intl.DateTimeFormat(currentLanguage, { dateStyle: 'medium' }).format(value);
    }
    return value ?? match;
  });
}

function getLocalizedErrorKey(error, fallbackKey) {
  const message = error && typeof error.message === 'string' ? error.message : '';
  return Object.prototype.hasOwnProperty.call(uiTranslations.en, message) ? message : fallbackKey;
}

function createLocalizedTextNode(key, values = {}) {
  const node = document.createTextNode(key);
  originalTextByNode.set(node, key);
  originalTextValuesByNode.set(node, values);
  node.nodeValue = getLocalizedText(key, values);
  return node;
}

function setLocalizedNodeText(element, key, values = {}) {
  element.replaceChildren(createLocalizedTextNode(key, values));
}

function setLocalizedAttribute(element, attribute, key, values = {}) {
  const attributes = originalAttributesByElement.get(element) || {};
  const translated = getLocalizedText(key, values);
  attributes[attribute] = { source: key, values, translated };
  originalAttributesByElement.set(element, attributes);
  if (element.getAttribute(attribute) !== translated) element.setAttribute(attribute, translated);
}

function applyAppLanguage() {
  const dictionary = uiTranslations[currentLanguage] || {};
  document.documentElement.lang = currentLanguage === 'zh-CN' ? 'zh-Hans' : currentLanguage;
  document.title = dictionary['StudioMCD - Análisis de Mercado'] || 'StudioMCD - Análisis de Mercado';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('[data-user-content="true"]')) continue;
    if (!originalTextByNode.has(node)) originalTextByNode.set(node, node.nodeValue);
    const original = originalTextByNode.get(node);
    const key = original.trim();
    const replacement = dictionary[key] || key;
    if (replacement !== key || originalTextValuesByNode.has(node)) {
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      const values = originalTextValuesByNode.get(node) || {};
      const translatedBody = getLocalizedText(key, values);
      const translated = `${leading}${translatedBody}${trailing}`;
      if (node.nodeValue !== translated) node.nodeValue = translated;
    } else if (node.nodeValue !== original) {
      node.nodeValue = original;
    }
  }
  document.querySelectorAll('.settings-language-pill').forEach(button => {
    button.setAttribute('aria-checked', String(button.dataset.language === currentLanguage));
  });
  document.querySelectorAll('[placeholder], [aria-label], [title], [alt]').forEach(element => {
    const attributes = originalAttributesByElement.get(element) || {};
    ['placeholder', 'aria-label', 'title', 'alt'].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const current = element.getAttribute(attribute);
      let entry = attributes[attribute];
      if (!entry || typeof entry !== 'object') {
        entry = { source: entry || current, values: {}, translated: current };
      } else if (current !== entry.translated) {
        entry = { source: current, values: {}, translated: current };
      }
      const localized = getLocalizedText(entry.source, entry.values);
      if (element.getAttribute(attribute) !== localized) element.setAttribute(attribute, localized);
      entry.translated = localized;
      attributes[attribute] = entry;
    });
    originalAttributesByElement.set(element, attributes);
  });
}

function changeAppLanguage(language) {
  if (!SUPPORTED_LANGUAGES.includes(language)) {
    console.error(`No se puede activar un idioma no configurado: ${language}`);
    return;
  }
  if (language === pendingLanguage || (!pendingLanguage && language === currentLanguage)) return;
  pendingLanguage = language;
  if (!languageTransition) startPendingLanguageChange();
}

function startPendingLanguageChange() {
  const language = pendingLanguage;
  if (!language || language === currentLanguage) {
    pendingLanguage = null;
    return;
  }

  const applyLanguage = () => {
    currentLanguage = language;
    if (pendingLanguage === language) pendingLanguage = null;
    applyAppLanguage();
    renderCompanyNotes();
    updateSurveyCountdowns();
    updateNavigationIndicators();
  };
  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (
    prefersReducedMotion ||
    document.visibilityState !== 'visible' ||
    typeof document.startViewTransition !== 'function'
  ) {
    applyLanguage();
    return;
  }

  const finishTransition = transition => {
    if (languageTransition === transition) languageTransition = null;
    if (pendingLanguage === currentLanguage) pendingLanguage = null;
    if (pendingLanguage && pendingLanguage !== currentLanguage) startPendingLanguageChange();
  };
  try {
    const transition = document.startViewTransition(applyLanguage);
    languageTransition = transition;
    transition.finished.then(
      () => finishTransition(transition),
      error => {
        if (error && error.name === 'InvalidStateError' && currentLanguage !== language) {
          applyLanguage();
        }
        finishTransition(transition);
        if (error && !['AbortError', 'InvalidStateError'].includes(error.name)) {
          console.error('No se pudo completar la transición del idioma.', error);
        }
      }
    );
  } catch (error) {
    pendingLanguage = null;
    console.error('No se pudo iniciar la transición del idioma.', error);
    applyLanguage();
  }
}

function setLocalizedText(element, key, values = {}) {
  setLocalizedNodeText(element, key, values);
  applyAppLanguage();
}

function scheduleAppLanguage() {
  if (translationScheduled) return;
  translationScheduled = true;
  window.setTimeout(() => {
    translationScheduled = false;
    applyAppLanguage();
  }, 0);
}

window.addEventListener('studio-supabase-ready', initializeApp, { once: true });

async function initializeApp() {
  enforceMaximumBrightness();
  if (appInitialized) return;
  appInitialized = true;
  setupAppLanguage();
  supabaseClient = window.studioSupabase;
  if (!supabaseClient) {
    console.error('No se pudo inicializar el cliente de Supabase.', window.studioSupabaseError);
    const failure = getAuthFailureDetails(window.studioSupabaseError, 'config');
    showAuthStatus(failure.key, failure.values);
    document.querySelectorAll('#authForm input, #authForm select, #authForm textarea, #authForm button[type="submit"]')
      .forEach(control => { control.disabled = true; });
    return;
  }

  setupAuthUI();
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.slice(1));
  passwordRecoveryPending = searchParams.get('type') === 'recovery' ||
    hashParams.get('type') === 'recovery' ||
    searchParams.has('code');
  try {
    supabaseClient.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        deactivateSession();
      } else if (session && event === 'PASSWORD_RECOVERY') {
        passwordRecoveryPending = true;
        if (activeUserId === session.user.id) {
          showPasswordRecoverySettings();
        } else {
          window.setTimeout(() => activateSession(session), 0);
        }
      } else if (session && event === 'SIGNED_IN') {
        const shouldAnimateEntry = pendingLoginTransition;
        window.setTimeout(() => activateSession(session, shouldAnimateEntry), 0);
      }
    });
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (data.session) await activateSession(data.session);
  } catch (error) {
    console.error('No se pudo recuperar la sesión de Supabase.', error);
    const failure = getAuthFailureDetails(error, 'session');
    showAuthStatus(failure.key, failure.values);
  }
}

function setupAuthUI() {
  const form = document.getElementById('authForm');
  const accountType = document.getElementById('accountType');
  const signupFields = document.getElementById('signupFields');
  const companyFields = document.getElementById('companySignupFields');
  const fullName = document.getElementById('fullName');
  const fullNameLabel = document.getElementById('fullNameLabel');
  const usernameInput = document.getElementById('username');
  const companyName = document.getElementById('signupCompanyName');
  const companyCategory = document.getElementById('signupCompanyCategory');
  const companyDescription = document.getElementById('signupCompanyDescription');
  const challengeQuestion = document.getElementById('signupChallengeQuestion');
  const challengeAnswer = document.getElementById('signupChallengeAnswer');
  const submitButton = document.getElementById('authSubmitButton');
  const status = document.getElementById('authStatus');
  const normalizeUsername = value => value.trim().toLowerCase().replace(/\s+/g, '').replace(/^@+/, '');

  form.addEventListener('invalid', event => {
    const field = event.target;
    const message = field.validity.valueMissing
      ? 'Completa los campos obligatorios para continuar.'
      : field.validity.typeMismatch && field.type === 'email'
        ? 'El formato del correo electrónico no es válido.'
        : field.validity.tooShort && ['authPassword', 'authPasswordConfirm'].includes(field.id)
          ? 'La contraseña debe tener al menos 8 caracteres.'
          : 'Revisa el formato del campo e inténtalo de nuevo.';
    setLocalizedText(status, message);
  }, true);
  form.querySelectorAll('input, select, textarea').forEach(field => {
    const clearStatus = () => {
      field.setCustomValidity('');
      if (status.textContent) setLocalizedText(status, '');
    };
    field.addEventListener('input', clearStatus);
    field.addEventListener('change', clearStatus);
  });

  const updateFormMode = () => {
    const isSignup = authMode === 'signup';
    const isCompany = isSignup && accountType.value === 'company';
    const isCommunity = isSignup && accountType.value === 'community';
    signupFields.hidden = !isSignup;
    signupFields.disabled = !isSignup;
    companyFields.hidden = !isCompany;
    companyFields.disabled = !isCompany;
    fullName.required = isSignup;
    setLocalizedText(fullNameLabel, isCommunity ? 'Nombre de la comunidad' : 'Nombre completo');
    usernameInput.required = isSignup;
    challengeQuestion.required = isSignup;
    challengeAnswer.required = isSignup;
    companyName.required = isCompany;
    companyCategory.required = isCompany;
    companyDescription.required = isCompany;
    document.getElementById('showLoginButton').classList.toggle('active', !isSignup);
    document.getElementById('showSignupButton').classList.toggle('active', isSignup);
    document.getElementById('showLoginButton').setAttribute('aria-selected', String(!isSignup));
    document.getElementById('showSignupButton').setAttribute('aria-selected', String(isSignup));
    updateSlidingIndicator(
      document.querySelector('.auth-mode-switch'),
      '.auth-mode-button.active'
    );
    const authTitle = isSignup
      ? (isCompany
        ? 'Registra el perfil de tu empresa'
        : isCommunity ? 'Crea tu perfil de Comunidad' : 'Crea tu perfil de usuario')
      : 'Tu perfil, tu perspectiva';
    setLocalizedText(document.getElementById('authTitle'), authTitle);
    setLocalizedText(submitButton, isSignup ? 'Crear perfil' : 'Iniciar sesión');
    document.getElementById('forgotPasswordButton').hidden = isSignup;
    document.getElementById('passwordHint').hidden = !isSignup;
    const passwordInput = document.getElementById('authPassword');
    passwordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
    if (isSignup) passwordInput.minLength = 8;
    else passwordInput.removeAttribute('minlength');
    const confirmationGroup = document.getElementById('passwordConfirmationGroup');
    confirmationGroup.hidden = !isSignup;
    const passwordConfirmation = document.getElementById('authPasswordConfirm');
    passwordConfirmation.required = isSignup;
    if (isSignup) passwordConfirmation.minLength = 8;
    else passwordConfirmation.removeAttribute('minlength');
  };

  usernameInput.addEventListener('blur', () => {
    const username = normalizeUsername(usernameInput.value);
    usernameInput.value = username ? `@${username}` : '';
  });

  document.getElementById('showLoginButton').addEventListener('click', () => {
    authMode = 'login';
    setLocalizedText(document.getElementById('authStatus'), '');
    updateFormMode();
    animateUiEntry(form);
  });
  document.getElementById('showSignupButton').addEventListener('click', () => {
    authMode = 'signup';
    setLocalizedText(document.getElementById('authStatus'), '');
    updateFormMode();
    animateUiEntry(form);
  });
  accountType.addEventListener('change', () => {
    updateFormMode();
    if (!companyFields.hidden) animateUiEntry(companyFields);
  });
  document.getElementById('forgotPasswordButton').addEventListener('click', async event => {
    const emailInput = document.getElementById('authEmail');
    const status = document.getElementById('authStatus');
    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    const button = event.currentTarget;
    button.disabled = true;
    status.textContent = '';
    try {
      const redirectTo = new URL(window.location.pathname, window.location.origin).toString();
      const { error } = await supabaseClient.auth.resetPasswordForEmail(
        emailInput.value.trim().toLowerCase(),
        { redirectTo }
      );
      if (error) throw error;
      setLocalizedText(status, 'Si el correo está asociado a una cuenta, recibirás un enlace para restablecer la contraseña.');
    } catch (error) {
      console.error('No se pudo enviar el enlace de recuperación.', error);
      setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo enviar el enlace de recuperación.'));
    } finally {
      button.disabled = false;
    }
  });
  document.getElementById('signOutButton').addEventListener('click', async () => {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      console.error('No se pudo cerrar sesión.', error);
      showAuthStatus('No se pudo completar la solicitud.');
    }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const email = document.getElementById('authEmail').value.trim().toLowerCase();
    const password = document.getElementById('authPassword').value;
    const status = document.getElementById('authStatus');
    let username = '';
    submitButton.disabled = true;
    status.textContent = '';
    try {
      if (authMode === 'login') {
        pendingLoginTransition = true;
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setLocalizedText(status, 'Acceso correcto. Cargando tu perfil…');
        if (!data.session) {
          throw new Error('Supabase autenticó la cuenta, pero no devolvió una sesión válida.');
        }
        await activateSession(data.session, true);
        return;
      }

      if (password !== document.getElementById('authPasswordConfirm').value) {
        throw new Error('Las contraseñas no coinciden.');
      }
      username = normalizeUsername(usernameInput.value);
      if (!/^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/.test(username)) {
        throw new Error('El @usuario debe tener entre 3 y 30 caracteres: letras a-z, números, punto, guion o guion bajo.');
      }
      usernameInput.value = `@${username}`;
      setLocalizedText(status, 'Comprobando @{username}…', { username });
      const { data: usernameAvailable, error: usernameError } = await supabaseClient.rpc(
        'is_username_available',
        { candidate_username: username }
      );
      if (usernameError) {
        const missingUsernameRpc = usernameError.code === 'PGRST202' ||
          usernameError.code === '42883' ||
          usernameError.message?.includes('Could not find the function public.is_username_available');
        if (missingUsernameRpc) {
          console.error('No se encontró la función RPC de disponibilidad de @usuario.', usernameError);
          throw new Error('Supabase no encuentra is_username_available. Ejecuta completo supabase/schema.sql en SQL Editor y vuelve a intentarlo.');
        }
        throw usernameError;
      }
      if (!usernameAvailable) {
        setLocalizedText(status, 'El @{username} ya está en uso. Elige otro.', { username });
        return;
      }

      const selectedAccountType = accountType.value;
      const isCompany = selectedAccountType === 'company';
      const normalizedChallengeAnswer = normalizeSecurityAnswer(challengeAnswer.value);
      if (!challengeQuestion.value || normalizedChallengeAnswer.length < 2) {
        throw new Error('Elige y responde una pregunta de desafío.');
      }
      setLocalizedText(status, 'Preparando pregunta de desafío…');
      const challengeHash = await hashSecurityAnswer(normalizedChallengeAnswer);
      const userMetadata = {
        account_type: selectedAccountType,
        full_name: fullName.value.trim(),
        phone: document.getElementById('personalPhone').value.trim(),
        city: document.getElementById('personalCity').value.trim(),
        security_question_id: challengeQuestion.value,
        security_answer_salt: challengeHash.salt,
        security_answer_hash: challengeHash.hash
      };
      if (isCompany) {
        userMetadata.company_name = companyName.value.trim();
        userMetadata.company_category = companyCategory.value;
        userMetadata.company_description = companyDescription.value.trim();
        userMetadata.company_website = document.getElementById('signupCompanyWebsite').value.trim();
        userMetadata.company_contact_email = document.getElementById('signupCompanyContactEmail').value.trim();
        userMetadata.company_phone = document.getElementById('signupCompanyPhone').value.trim();
        userMetadata.company_city = document.getElementById('signupCompanyCity').value.trim();
      }
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            ...userMetadata,
            username
          }
        }
      });
      if (error && isDuplicateEmailError(error)) {
        setLocalizedText(status, 'Este correo ya está registrado. Inicia sesión o usa otro correo.');
        return;
      }
      if (error) throw error;
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setLocalizedText(status, 'Este correo ya está registrado. Inicia sesión o usa otro correo.');
        return;
      }
      if (!data.session) {
        setLocalizedText(status, 'La cuenta se creó, pero Supabase no inició sesión. Desactiva la confirmación de correo en Auth para habilitar el acceso inmediato.');
        return;
      }
      setLocalizedText(status, 'Cuenta creada. Iniciando sesión…');
      await activateSession(data.session);
    } catch (error) {
      if (error instanceof Error && error.message === 'Elige y responde una pregunta de desafío.') {
        setLocalizedText(status, error.message);
        return;
      }
      console.error('No se pudo completar el acceso o registro.', error);
      if (authMode === 'login') {
        const failure = getAuthFailureDetails(error, 'auth');
        setLocalizedText(status, failure.key, failure.values);
      } else {
        setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo completar la solicitud.'));
      }
    } finally {
      pendingLoginTransition = false;
      submitButton.disabled = false;
    }
  });
  updateFormMode();
}

function getAuthFailureDetails(error, stage) {
  const code = String(error && (error.code || error.status || error.name) || 'sin código');
  const message = error && typeof error.message === 'string' && error.message
    ? error.message
    : String(error || 'Error desconocido');
  const normalizedCode = code.toLowerCase();
  const normalizedMessage = message.toLowerCase();
  const details = { code, message };
  const isConnectionError = ['typeerror', 'networkerror'].includes(normalizedCode) ||
    /failed to fetch|fetch failed|network error|network request failed|timed out/.test(normalizedMessage);

  if (isConnectionError) {
    return { key: 'No tienes acceso a internet. Comprueba tu conexión e inténtalo de nuevo.', values: {} };
  }
  if (stage === 'auth') {
    if (['invalid_credentials', 'invalid_grant', 'user_not_found'].includes(normalizedCode) ||
        /invalid login credentials|invalid credentials|wrong password|user not found/.test(normalizedMessage)) {
      return {
        key: 'Correo electrónico o contraseña incorrectos. Verifica los datos; el correo podría no estar registrado.',
        values: {}
      };
    }
    if (normalizedCode === 'email_not_confirmed' || normalizedMessage.includes('email not confirmed')) {
      return { key: 'Confirma el correo electrónico antes de iniciar sesión.', values: {} };
    }
    if (isDuplicateEmailError(error)) {
      return { key: 'Este correo ya está registrado. Inicia sesión o usa otro correo.', values: {} };
    }
    return { key: 'No se pudo iniciar sesión. Error {code}: {message}', values: details };
  }
  if (stage === 'profile') {
    if (normalizedCode === 'profile_missing' || /0 rows|no rows/.test(normalizedMessage)) {
      return {
        key: 'Las credenciales son válidas, pero no se encontró un perfil para esta cuenta en public.profiles.',
        values: {}
      };
    }
    if (normalizedCode === '42501' || /row-level security|permission denied/.test(normalizedMessage)) {
      return {
        key: 'Supabase no permitió leer el perfil. Revisa las políticas RLS de public.profiles.',
        values: {}
      };
    }
    return { key: 'Supabase no pudo leer el perfil. Error {code}: {message}', values: details };
  }
  if (stage === 'company') {
    return { key: 'La cuenta se autenticó, pero no se pudo cargar la empresa. Error {code}: {message}', values: details };
  }
  if (stage === 'data') {
    return { key: 'La cuenta se autenticó, pero no se pudieron cargar sus datos. Error {code}: {message}', values: details };
  }
  if (stage === 'interface') {
    return { key: 'La sesión es válida, pero no se pudo preparar la interfaz. Error {code}: {message}', values: details };
  }
  if (stage === 'config') {
    return { key: 'No se pudo configurar la conexión con Supabase: {message}', values: details };
  }
  return { key: 'No se pudo recuperar la sesión existente. Error {code}: {message}', values: details };
}

function showAuthStatus(message, values = {}) {
  const status = document.getElementById('authStatus');
  if (status) setLocalizedText(status, message, values);
}

let sessionTransitionAnimations = [];
let sessionTransitionToken = 0;
const SESSION_FADE_DURATION = 440;

function cancelSessionTransition() {
  sessionTransitionToken += 1;
  const animations = sessionTransitionAnimations;
  sessionTransitionAnimations = [];
  animations.forEach(animation => animation.cancel());
}

function finishSessionTransition(animations, onComplete) {
  const token = sessionTransitionToken;
  sessionTransitionAnimations = animations;
  Promise.all(animations.map(animation =>
    animation.finished.then(() => undefined, () => undefined)
  )).then(() => {
    if (token !== sessionTransitionToken) return;
    sessionTransitionAnimations = [];
    animations.forEach(animation => animation.cancel());
    onComplete();
  });
}

function clearSessionTransitionState(appShell, authGate) {
  if (appShell) {
    appShell.classList.remove('is-bubble-revealing');
    appShell.style.clipPath = '';
    appShell.style.willChange = '';
    appShell.style.animation = '';
    appShell.inert = false;
  }
  if (authGate) {
    authGate.classList.remove('is-leaving');
    authGate.inert = false;
    authGate.removeAttribute('aria-busy');
  }
}

function moveAmbientFieldTo(host) {
  const field = document.getElementById('ambientBubbleField');
  if (!field || !host) return;
  if (host === document.body) {
    document.body.insertBefore(field, document.getElementById('appShell') || null);
  } else {
    host.appendChild(field);
  }
  field.classList.toggle('is-banner-field', host.id === 'mainHero');
  measureAmbientField();
  placeAmbientBubbles(0);
}

function transitionSessionToApp(shouldAnimateEntry = false) {
  cancelSessionTransition();
  stopAmbientBubbles();
  const appShell = document.getElementById('appShell');
  const authGate = document.getElementById('authGate');
  const hero = document.getElementById('mainHero') || document.querySelector('.hero');
  moveAmbientFieldTo(hero);
  clearSessionTransitionState(appShell, authGate);

  if (!authGate) {
    startAmbientBubbles();
    return;
  }

  const canAnimate = shouldAnimateEntry && !prefersReducedMotion() &&
    appShell && !authGate.hidden &&
    typeof authGate.animate === 'function' &&
    typeof appShell.animate === 'function';
  if (!canAnimate) {
    authGate.hidden = true;
    startAmbientBubbles();
    return;
  }

  authGate.inert = true;
  authGate.setAttribute('aria-busy', 'true');
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const animations = [
    authGate.animate([
      { opacity: getComputedStyle(authGate).opacity, transform: 'translate3d(0, 0, 0)' },
      { opacity: 0, transform: 'translate3d(0, -0.45rem, 0)' }
    ], { duration: SESSION_FADE_DURATION, easing, fill: 'forwards' }),
    appShell.animate([
      { opacity: 0, transform: 'translate3d(0, 0.65rem, 0) scale(0.99)' },
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
    ], { duration: SESSION_FADE_DURATION, easing, fill: 'both' })
  ];

  finishSessionTransition(animations, () => {
    authGate.hidden = true;
    clearSessionTransitionState(appShell, authGate);
    startAmbientBubbles();
  });
}

function resetSessionToLogin() {
  cancelSessionTransition();
  stopAmbientBubbles();
  clearCompanyNotesSessionState();
  const appShell = document.getElementById('appShell');
  const authGate = document.getElementById('authGate');
  const field = document.getElementById('ambientBubbleField');
  clearSessionTransitionState(appShell, authGate);
  if (field) {
    field.classList.remove('is-banner-field');
    document.body.insertBefore(field, appShell || null);
    measureAmbientField();
    placeAmbientBubbles(0);
  }
  if (appShell) appShell.hidden = true;
  if (authGate) authGate.hidden = false;
  startAmbientBubbles();
}

function transitionSessionToLogin(onComplete = null) {
  cancelSessionTransition();
  stopAmbientBubbles();
  const appShell = document.getElementById('appShell');
  const authGate = document.getElementById('authGate');
  const field = document.getElementById('ambientBubbleField');
  if (field) {
    field.classList.remove('is-banner-field');
    document.body.insertBefore(field, appShell || null);
    measureAmbientField();
    placeAmbientBubbles(0);
  }
  startAmbientBubbles();
  clearSessionTransitionState(appShell, authGate);

  const canAnimate = !prefersReducedMotion() && appShell && authGate &&
    !appShell.hidden &&
    typeof appShell.animate === 'function' &&
    typeof authGate.animate === 'function';
  if (!canAnimate) {
    if (appShell) appShell.hidden = true;
    if (authGate) authGate.hidden = false;
    if (typeof onComplete === 'function') onComplete();
    return;
  }

  authGate.hidden = false;
  authGate.inert = true;
  authGate.setAttribute('aria-busy', 'true');
  appShell.inert = true;
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const animations = [
    appShell.animate([
      { opacity: getComputedStyle(appShell).opacity, transform: 'translate3d(0, 0, 0)' },
      { opacity: 0, transform: 'translate3d(0, -0.45rem, 0) scale(0.99)' }
    ], { duration: SESSION_FADE_DURATION, easing, fill: 'forwards' }),
    authGate.animate([
      { opacity: 0, transform: 'translate3d(0, 0.65rem, 0) scale(0.99)' },
      { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
    ], { duration: SESSION_FADE_DURATION, easing, fill: 'both' })
  ];

  finishSessionTransition(animations, () => {
    appShell.hidden = true;
    clearSessionTransitionState(appShell, authGate);
    if (typeof onComplete === 'function') onComplete();
  });
}

async function activateSession(session, shouldAnimateEntry = false) {
  enforceMaximumBrightness();
  const user = session && session.user;
  if (!user) return;
  if (activeUserId === user.id) return;
  if (activatingUserId === user.id) return;
  activatingUserId = user.id;
  let activationStage = 'profile';
  try {
    const { data: profile, error: profileError } = await supabaseClient
      .from('profiles')
      .select('id, account_type, full_name, username, security_question_id, phone, city, username_updated_at')
      .eq('id', user.id)
      .maybeSingle();
    if (profileError) throw profileError;
    if (!profile) {
      const missingProfileError = new Error('No existe una fila para el usuario autenticado.');
      missingProfileError.code = 'profile_missing';
      throw missingProfileError;
    }
    if (!['user', 'community', 'company'].includes(profile.account_type)) {
      const invalidProfileError = new Error('El perfil no contiene un tipo de cuenta reconocido.');
      invalidProfileError.code = 'invalid_account_type';
      throw invalidProfileError;
    }
    authUser = user;
    accountProfile = profile;
    currentUserId = user.id;
    activeCompany = null;
    if (profile.account_type === 'company') {
      activationStage = 'company';
      const { data: companyId, error: registrationError } = await supabaseClient.rpc('register_company');
      if (registrationError) throw registrationError;
      const { data: company, error: companyError } = await supabaseClient
        .from('companies')
        .select('*')
        .eq('id', companyId)
        .single();
      if (companyError) throw companyError;
      activeCompany = company;
    }
    activationStage = 'data';
    await loadCloudData();
    if (isCompanyAccount() && activeCompany) selectedCompany = activeCompany.name;
    else if (!selectedCompany && evaluations.length) selectedCompany = evaluations[0].brand;
    if (!appHandlersInitialized) {
      setupStarRating();
      setupForm();
      setupSearchAndFilters();
      setupModuleNavigation();
      setupThemeToggle();
      setupSettingsPanel();
      setupCompanyLogoEditor();
      setupCompanySearch();
      setupCompanyCampaign();
      setupBenchmark();
      setupSurveys();
      setupCompanyNotes();
      document.getElementById('copyCompanyDiagnosisButton')
        .addEventListener('click', copyCompanyExecutiveDiagnosis);
      document.getElementById('clearNotificationHistoryButton')
        .addEventListener('click', clearNotificationHistory);
      appHandlersInitialized = true;
    }
    activationStage = 'interface';
    notificationHistory = readNotificationHistory();
    applyAccountInterface();
    activeUserId = user.id;
    setSurveyCountdownsActive(true);
    setWorkspaceClockActive(true);
    updateSettingsAccountDetails();
    document.getElementById('appShell').hidden = false;
    if (passwordRecoveryPending) showPasswordRecoverySettings();
    renderAll();
    transitionSessionToApp(shouldAnimateEntry);
    startRealtimeNotifications().catch(error => {
      console.error('No se pudieron iniciar las actualizaciones en tiempo real.', error);
      updateNotificationControls('No se pudieron iniciar las actualizaciones en tiempo real.');
    });
  } catch (error) {
    console.error(`Falló la activación de la sesión durante la etapa "${activationStage}".`, error);
    setSurveyCountdownsActive(false);
    setWorkspaceClockActive(false);
    resetSessionToLogin();
    activeUserId = '';
    authUser = null;
    accountProfile = null;
    currentUserId = '';
    activeCompany = null;
    document.getElementById('accountControls').hidden = true;
    document.getElementById('companyDashboardTab').hidden = true;
    document.getElementById('appShell').hidden = true;
    document.getElementById('authGate').hidden = false;
    const failure = getAuthFailureDetails(error, activationStage);
    showAuthStatus(failure.key, failure.values);
  } finally {
    activatingUserId = '';
  }
}

function showPasswordRecoverySettings() {
  const drawer = document.getElementById('settingsDrawer');
  const toggle = document.getElementById('settingsToggle');
  if (!drawer || !toggle || !accountProfile) return;

  passwordRecoveryPending = false;
  passwordRecoveryMode = true;
  document.getElementById('settingsEmail').disabled = true;
  document.querySelectorAll('.settings-nav-item').forEach(button => {
    const selected = button.dataset.settingsSection === 'account';
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll('.settings-section').forEach(section => {
    section.hidden = section.id !== 'settingsAccountSection';
  });
  drawer.hidden = false;
  window.requestAnimationFrame(() => drawer.classList.add('is-open'));
  toggle.setAttribute('aria-expanded', 'true');
  setLocalizedText(
    document.getElementById('settingsCredentialsStatus'),
    'Para restablecer la contraseña, ingresa una nueva y responde la pregunta de desafío.'
  );
  document.getElementById('settingsNewPassword').focus({ preventScroll: true });
}

async function loadCloudData() {
  const [companyResult, reviewResult, surveyResult, voteResult] = await Promise.all([
    supabaseClient.from('companies').select('*').eq('is_active', true).order('name'),
    supabaseClient.from('reviews').select('*').order('created_at', { ascending: false }),
    supabaseClient.from('surveys')
      .select('id, creator_id, company_id, category, question, options, vote_counts, is_seed, created_at, expires_at, companies(name)')
      .order('created_at', { ascending: false }),
    supabaseClient.from('survey_votes').select('survey_id, option_index').eq('user_id', authUser.id)
  ]);
  [companyResult, reviewResult, surveyResult, voteResult].forEach(result => {
    if (result.error) throw result.error;
  });
  companies = companyResult.data || [];
  evaluations = [
    ...initialEvaluations,
    ...(reviewResult.data || []).map(review => ({
      id: review.id,
      user: review.author_name,
      ownerId: review.author_id,
      companyId: review.company_id,
      brand: review.company_name,
      category: review.category,
      sentiment: review.rating >= 4 ? 'Positivo' : review.rating === 3 ? 'Neutral' : 'Negativo',
      score: review.rating * 20,
      feedback: review.feedback,
      createdAt: review.created_at,
      consumer_drivers: review.consumer_drivers,
      drivers: review.drivers
    }))
  ];
  surveys = (surveyResult.data || []).map(survey => {
    const company = Array.isArray(survey.companies) ? survey.companies[0] : survey.companies;
    return {
      id: survey.id,
      ownerId: survey.creator_id,
      companyId: survey.company_id,
      category: survey.category,
      brand: company ? company.name : '',
      question: survey.question,
      options: survey.options,
      votes: survey.vote_counts,
      isSeed: survey.is_seed,
      createdAt: survey.created_at,
      expiresAt: survey.expires_at
    };
  });
  surveyUserVotes = (voteResult.data || []).reduce((votes, vote) => {
    votes[String(vote.survey_id)] = vote.option_index;
    return votes;
  }, {});
}

function applyAccountInterface() {
  const isCompany = isCompanyAccount();
  const isCommunity = isCommunityAccount();
  const isUser = isUserAccount();
  const hasSurveyCreation = canCreateSurveys();
  document.getElementById('accountControls').hidden = false;
  const accountWelcome = document.getElementById('accountWelcome');
  accountWelcome.textContent = `${accountProfile.full_name} · ${authUser.email}`;
  accountWelcome.title = accountWelcome.textContent;
  updateSettingsAccountDetails();
  document.getElementById('comparatorTab').hidden = !isCompany;
  document.getElementById('companyDashboardTab').hidden = !isCompany;
  document.getElementById('comparatorModule').hidden = true;
  document.getElementById('companyDrivers').hidden = !isCompany;
  document.getElementById('companyCampaign').hidden = !isCompany;
  document.getElementById('companyExecutiveSummary').hidden = !isCompany;
  document.getElementById('surveyCreatePanel').hidden = !hasSurveyCreation;
  document.getElementById('surveyPublisherSelector').hidden = !isCompany;
  document.getElementById('surveyPublisherHint').hidden = !isUser;
  document.getElementById('surveysModule').classList.toggle('user-view', isUser);
  document.getElementById('surveysModule').classList.toggle('community-view', isCommunity);
  document.getElementById('surveysModule').classList.toggle('company-view', isCompany);
  const publisherType = document.getElementById('surveyPublisherType');
  publisherType.value = isCompany ? 'company' : 'community';
  publisherType.hidden = isCompany;
  publisherType.disabled = isCompany;
  const publisherFixed = document.getElementById('surveyPublisherFixed');
  publisherFixed.hidden = !isCompany;
  setLocalizedText(publisherFixed, 'Mi empresa');
  const communityOption = publisherType.querySelector('option[value="community"]');
  if (communityOption) {
    communityOption.hidden = isCompany;
    communityOption.disabled = isCompany;
  }
  document.getElementById('companyDashboardTitle').textContent = activeCompany ? activeCompany.name : 'Mi empresa';
  document.getElementById('companyDashboardModule').hidden = true;
  document.getElementById('companyDashboardTab').setAttribute('aria-selected', 'false');
  document.getElementById('evaluationFormSection').hidden = isCompany;
  document.getElementById('reviewTopGrid').classList.toggle('company-view', isCompany);
  document.getElementById('reviewsTab').hidden = false;
  renderNotificationHistory();
  updateNotificationControls();
  showModule('pulse');
}

function deactivateSession() {
  setSurveyCountdownsActive(false);
  setWorkspaceClockActive(false);
  transitionSessionToLogin(() => {
    stopRealtimeNotifications().catch(error => {
      console.error('No se pudo cerrar el canal de notificaciones.', error);
    });
    const drawer = document.getElementById('settingsDrawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.hidden = true;
    }
    const settingsToggle = document.getElementById('settingsToggle');
    if (settingsToggle) settingsToggle.setAttribute('aria-expanded', 'false');
    activeUserId = '';
    authUser = null;
    accountProfile = null;
    passwordRecoveryPending = false;
    passwordRecoveryMode = false;
    pendingAccountEmail = '';
    activeCompany = null;
    currentUserId = '';
    clearCompanyNotesSessionState();
    companies = [];
    surveys = [];
    surveyUserVotes = {};
    notificationHistory = [];
    evaluations = [...initialEvaluations];
    restoreHeroControls();
    document.body.classList.remove('module-view-active', 'main-hero-active');
    const appShell = document.getElementById('appShell');
    appShell.hidden = true;
    moveAmbientFieldTo(document.body);
    startAmbientBubbles();
    document.getElementById('authGate').hidden = false;
    document.getElementById('accountControls').hidden = true;
    document.getElementById('companyDashboardTab').hidden = true;
    document.getElementById('signOutButton').disabled = false;
    document.getElementById('evaluationForm').reset();
    document.getElementById('surveyForm').reset();
    document.getElementById('tableSearch').value = '';
    document.getElementById('companySearch').value = '';
    authMode = 'login';
    document.getElementById('showLoginButton').click();
    document.getElementById('authPassword').value = '';
  });
}

function setupStarRating() {
  const rating = document.getElementById('reviewStarRating');
  if (!rating) return;
  rating.addEventListener('click', event => {
    const star = event.target.closest('[data-rating]');
    if (!star) return;
    selectedRating = Number(star.dataset.rating);
    updateStarRating();
  });
  updateStarRating();
}

function updateStarRating() {
  document.querySelectorAll('#reviewStarRating [data-rating]').forEach(button => {
    const value = Number(button.dataset.rating);
    const isSelected = value === selectedRating;
    button.classList.toggle('active', value <= selectedRating);
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-checked', String(isSelected));
  });
}

const MIN_BRIGHTNESS_LEVEL = 0;
const MAX_BRIGHTNESS_LEVEL = 100;
const MAX_BRIGHTNESS_OVERLAY_OPACITY = 0.42;
let brightnessLevel = MAX_BRIGHTNESS_LEVEL;

function enforceMaximumBrightness() {
  brightnessLevel = MAX_BRIGHTNESS_LEVEL;
  document.documentElement.style.setProperty('--brightness-overlay-color', '#ffffff');
  document.documentElement.style.setProperty('--brightness-overlay-opacity', '0');
  const brightness = document.getElementById('settingsBrightness');
  const brightnessValue = document.getElementById('settingsBrightnessValue');
  if (brightness) brightness.value = String(MAX_BRIGHTNESS_LEVEL);
  if (brightnessValue) {
    brightnessValue.value = `${MAX_BRIGHTNESS_LEVEL}%`;
    brightnessValue.textContent = `${MAX_BRIGHTNESS_LEVEL}%`;
  }
  try {
    localStorage.setItem('studiomcd_brightness', String(MAX_BRIGHTNESS_LEVEL));
  } catch (error) {
    console.warn('No se pudo guardar el brillo máximo al iniciar la aplicación.', error);
  }
}

function setupThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const label = document.getElementById('themeToggleLabel');
  const brightness = document.getElementById('settingsBrightness');
  const brightnessValue = document.getElementById('settingsBrightnessValue');
  enforceMaximumBrightness();
  if (!toggle || !label) return;

  let theme = 'dark';
  try {
    const savedTheme = localStorage.getItem('studiomcd_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
  } catch (error) {
    console.warn('No se pudieron leer las preferencias de apariencia guardadas.', error);
  }

  const applyTheme = () => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    label.textContent = theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
  };

  const applyBrightness = () => {
    brightnessLevel = Number.isFinite(brightnessLevel)
      ? Math.min(MAX_BRIGHTNESS_LEVEL, Math.max(MIN_BRIGHTNESS_LEVEL, brightnessLevel))
      : MAX_BRIGHTNESS_LEVEL;
    if (brightness) brightness.value = String(brightnessLevel);
    if (brightnessValue) {
      brightnessValue.value = `${brightnessLevel}%`;
      brightnessValue.textContent = `${brightnessLevel}%`;
    }
    document.documentElement.style.setProperty(
      '--brightness-overlay-color',
      brightnessLevel < 100 ? '#000000' : '#ffffff'
    );
    document.documentElement.style.setProperty(
      '--brightness-overlay-opacity',
      String(((MAX_BRIGHTNESS_LEVEL - brightnessLevel) / MAX_BRIGHTNESS_LEVEL) * MAX_BRIGHTNESS_OVERLAY_OPACITY)
    );
  };

  applyTheme();
  applyBrightness();
  toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try {
      localStorage.setItem('studiomcd_theme', theme);
    } catch (error) {
      console.warn('No se pudo guardar la preferencia de tema.', error);
    }
  });
  if (brightness) {
    brightness.addEventListener('input', () => {
      brightnessLevel = Number(brightness.value);
      applyBrightness();
      try {
        localStorage.setItem('studiomcd_brightness', String(brightnessLevel));
      } catch (error) {
        console.warn('No se pudo guardar el nivel de brillo.', error);
      }
    });
  }
}

enforceMaximumBrightness();

function setupSettingsPanel() {
  const drawer = document.getElementById('settingsDrawer');
  const toggle = document.getElementById('settingsToggle');
  const languageOptions = document.querySelectorAll('.settings-language-pill');
  if (!drawer || !toggle) return;

  const closeDrawer = () => {
    if (drawer.hidden) return;
    drawer.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    window.setTimeout(() => {
      if (!drawer.classList.contains('is-open')) drawer.hidden = true;
    }, 240);
  };
  const openDrawer = () => {
    drawer.hidden = false;
    window.requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      updateSlidingIndicator(
        document.querySelector('.settings-nav'),
        '.settings-nav-item.active'
      );
    });
    toggle.setAttribute('aria-expanded', 'true');
    document.querySelector('.settings-nav-item.active')?.focus({ preventScroll: true });
  };

  toggle.addEventListener('click', () => {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });
  document.getElementById('settingsCloseButton').addEventListener('click', closeDrawer);
  document.querySelectorAll('.settings-nav-item').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.settings-nav-item').forEach(item => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      updateSlidingIndicator(document.querySelector('.settings-nav'), '.settings-nav-item.active');
      let activeSection = null;
      document.querySelectorAll('.settings-section').forEach(section => {
        const selected = section.id === `settings${button.dataset.settingsSection[0].toUpperCase()}${button.dataset.settingsSection.slice(1)}Section`;
        section.hidden = !selected;
        if (selected) activeSection = section;
      });
      updateNavigationIndicators();
      animateUiEntry(activeSection);
    });
  });
  document.addEventListener('click', event => {
    if (!drawer.hidden && !drawer.contains(event.target) && !toggle.contains(event.target)) closeDrawer();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeDrawer();
  });
  languageOptions.forEach((button, index) => {
    button.addEventListener('click', () => {
      const selectedLanguage = button.dataset.language;
      changeAppLanguage(selectedLanguage);
      try {
        localStorage.setItem('studiomcd_language', selectedLanguage);
      } catch (error) {
        console.error('No se pudo guardar el idioma seleccionado.', error);
      }
    });
    button.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = (index + direction + languageOptions.length) % languageOptions.length;
      languageOptions[nextIndex].focus();
      languageOptions[nextIndex].click();
    });
  });
  document.getElementById('settingsProfileForm').addEventListener('submit', saveSettingsProfile);
  document.getElementById('settingsCredentialsForm').addEventListener('submit', saveSettingsCredentials);
  document.getElementById('settingsChallengeSetupForm').addEventListener('submit', saveSettingsChallenge);
  document.getElementById('settingsNewPassword').addEventListener('input', updateSettingsChallengeVisibility);
  document.getElementById('accountDeletionForm').addEventListener('submit', deleteCurrentAccount);
  document.getElementById('saveSettingsUsername').addEventListener('click', saveSettingsUsername);
  document.getElementById('notificationPermissionButton').addEventListener('click', toggleBrowserNotifications);
  updateNotificationControls();
}

function setupAppLanguage() {
  try {
    const savedLanguage = localStorage.getItem('studiomcd_language');
    if (SUPPORTED_LANGUAGES.includes(savedLanguage)) currentLanguage = savedLanguage;
  } catch (error) {
    console.error('No se pudo leer el idioma guardado.', error);
  }
  applyAppLanguage();
  if (!translationObserver) {
    translationObserver = new MutationObserver(scheduleAppLanguage);
    translationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['placeholder', 'aria-label', 'title', 'alt']
    });
  }
}

window.addEventListener('storage', event => {
  if (event.key !== 'studiomcd_language' || !SUPPORTED_LANGUAGES.includes(event.newValue)) return;
  changeAppLanguage(event.newValue);
});

function updateSettingsAccountDetails() {
  if (!accountProfile || !authUser) return;
  document.getElementById('settingsAccountType').textContent =
    isCompanyAccount() ? 'Empresa' : isCommunityAccount() ? 'Comunidad' : 'Usuario';
  setLocalizedText(
    document.getElementById('settingsFullNameLabel'),
    isCommunityAccount() ? 'Nombre de la comunidad' : 'Nombre completo'
  );
  document.getElementById('settingsFullName').value = accountProfile.full_name || '';
  document.getElementById('settingsPhone').value = accountProfile.phone || '';
  document.getElementById('settingsCity').value = accountProfile.city || '';
  document.getElementById('settingsEmail').value = pendingAccountEmail || authUser.email || '';
  document.getElementById('settingsEmail').disabled = passwordRecoveryMode;
  document.getElementById('settingsUsername').value = accountProfile.username
    ? `@${accountProfile.username.replace(/^@+/, '')}`
    : '';
  const questionId = accountProfile.security_question_id;
  const question = securityChallengeQuestions[questionId];
  document.getElementById('settingsChallengeSetupForm').hidden = Boolean(question);
  if (question) {
    setLocalizedNodeText(
      document.getElementById('settingsPasswordChallengeQuestion'),
      'Pregunta de desafío registrada: {question}',
      { question: { translationKey: question } }
    );
    setLocalizedNodeText(
      document.getElementById('accountDeletionChallengePrompt'),
      'Pregunta de desafío registrada: {question}',
      { question: { translationKey: question } }
    );
  } else {
    setLocalizedText(document.getElementById('settingsPasswordChallengeQuestion'),
      'Configura primero una pregunta de desafío en la sección Cuenta.');
    setLocalizedText(document.getElementById('accountDeletionChallengePrompt'),
      'Configura primero una pregunta de desafío en la sección Cuenta.');
  }
  updateSettingsChallengeVisibility();

  const usernameInput = document.getElementById('settingsUsername');
  const usernameButton = document.getElementById('saveSettingsUsername');
  const usernameStatus = document.getElementById('settingsUsernameStatus');
  const changedAt = accountProfile.username_updated_at;
  if (!changedAt) {
    usernameInput.disabled = true;
    usernameButton.disabled = true;
    setLocalizedText(usernameStatus,
      'La disponibilidad para cambiar el @usuario no está configurada. Ejecuta supabase/schema.sql.'
    );
    return;
  }

  const nextChange = new Date(new Date(changedAt).getTime() + 30 * 24 * 60 * 60 * 1000);
  const canChange = Date.now() >= nextChange.getTime();
  usernameInput.disabled = !canChange;
  usernameButton.disabled = !canChange;
  if (canChange) {
    setLocalizedText(usernameStatus, 'Puedes cambiarlo ahora.');
  } else {
    setLocalizedText(usernameStatus,
      'El @usuario solo se puede cambiar cada 30 días. Podrás cambiarlo de nuevo a partir del {date}.',
      { date: nextChange }
    );
  }
}

function updateSettingsChallengeVisibility() {
  const passwordInput = document.getElementById('settingsNewPassword');
  const challengeContainer = document.getElementById('settingsChallengeVerification');
  const answerInput = document.getElementById('settingsChallengeAnswer');
  const required = Boolean(passwordInput && passwordInput.value);
  challengeContainer.hidden = !required;
  answerInput.required = required;
}

async function callAccountSecurity(payload) {
  const { data, error } = await supabaseClient.functions.invoke('account-security', { body: payload });
  let response = data;
  if (error) {
    if (error.context && typeof error.context.json === 'function') {
      try {
        response = await error.context.json();
      } catch (parseError) {
        console.error('No se pudo interpretar la respuesta de account-security.', parseError);
      }
    }
    const errorsByCode = {
      challenge_incorrect: 'La respuesta de desafío no es correcta.',
      challenge_not_configured: 'Configura primero una pregunta de desafío en la sección Cuenta.',
      challenge_already_configured: 'La pregunta de desafío ya está configurada.',
      invalid_confirmation: 'Escribe ELIMINAR exactamente para continuar.',
      invalid_feedback: 'Completa el motivo y la sugerencia de mejora para continuar.',
      invalid_challenge: 'Elige y responde una pregunta de desafío.',
      profile_missing: 'No se encontró el perfil de la cuenta.',
      request_failed: 'No se pudo completar la solicitud.'
    };
    if (response && errorsByCode[response.code]) throw new Error(errorsByCode[response.code]);
    throw new Error('No se pudo contactar el servicio de seguridad de cuenta. Verifica que la función account-security esté desplegada.');
  }
  if (!response || response.ok !== true) {
    const code = response && response.code;
    if (code === 'challenge_incorrect') throw new Error('La respuesta de desafío no es correcta.');
    if (code === 'challenge_not_configured') {
      throw new Error('Configura primero una pregunta de desafío en la sección Cuenta.');
    }
    throw new Error('No se pudo contactar el servicio de seguridad de cuenta. Verifica que la función account-security esté desplegada.');
  }
  return response;
}

async function saveSettingsChallenge(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById('settingsChallengeSetupStatus');
  const questionId = document.getElementById('settingsChallengeQuestion').value;
  const answer = document.getElementById('settingsChallengeSetupAnswer').value;
  if (!securityChallengeQuestions[questionId] || normalizeSecurityAnswer(answer).length < 2) {
    setLocalizedText(status, 'Elige y responde una pregunta de desafío.');
    return;
  }
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  status.textContent = '';
  try {
    const challenge = await hashSecurityAnswer(answer);
    await callAccountSecurity({
      action: 'set_challenge',
      questionId,
      salt: challenge.salt,
      hash: challenge.hash
    });
    accountProfile.security_question_id = questionId;
    form.reset();
    updateSettingsAccountDetails();
    setLocalizedText(status, 'La pregunta de desafío se guardó correctamente.');
  } catch (error) {
    console.error('No se pudo guardar la pregunta de desafío.', error);
    setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo guardar la pregunta de desafío.'));
  } finally {
    button.disabled = false;
  }
}

async function saveSettingsProfile(event) {
  event.preventDefault();
  const status = document.getElementById('settingsProfileStatus');
  const fullName = document.getElementById('settingsFullName').value.trim();
  if (fullName.length < 2) {
    setLocalizedText(status, 'El nombre debe tener al menos 2 caracteres.');
    return;
  }

  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  status.textContent = '';
  try {
    const { data, error } = await supabaseClient.from('profiles')
      .update({
        full_name: fullName,
        phone: document.getElementById('settingsPhone').value.trim() || null,
        city: document.getElementById('settingsCity').value.trim() || null
      })
      .eq('id', authUser.id)
      .select('id, account_type, full_name, username, security_question_id, phone, city, username_updated_at')
      .single();
    if (error) throw error;
    accountProfile = data;
    const accountWelcome = document.getElementById('accountWelcome');
    accountWelcome.textContent = `${accountProfile.full_name} · ${authUser.email}`;
    accountWelcome.title = accountWelcome.textContent;
    updateSettingsAccountDetails();
    setLocalizedText(status, 'El perfil se guardó correctamente.');
  } catch (error) {
    console.error('No se pudo actualizar el perfil.', error);
    setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo guardar el perfil.'));
  } finally {
    submitButton.disabled = false;
  }
}

async function saveSettingsCredentials(event) {
  event.preventDefault();
  const status = document.getElementById('settingsCredentialsStatus');
  const email = document.getElementById('settingsEmail').value.trim().toLowerCase();
  const password = document.getElementById('settingsNewPassword').value;
  const confirmPassword = document.getElementById('settingsConfirmPassword').value;
  if ((password || confirmPassword) && !confirmPassword) {
    setLocalizedText(status, 'Confirma la nueva contraseña para cambiarla.');
    return;
  }
  if (password !== confirmPassword) {
    setLocalizedText(status, 'Las contraseñas no coinciden.');
    return;
  }
  if (password && password.length < 8) {
    setLocalizedText(status, 'La contraseña debe tener al menos 8 caracteres.');
    return;
  }

  const emailChanged = email !== (authUser.email || '').toLowerCase();
  const passwordChanged = Boolean(password);
  if (passwordChanged && !accountProfile.security_question_id) {
    setLocalizedText(status, 'Configura primero una pregunta de desafío en la sección Cuenta.');
    return;
  }
  if (passwordChanged && normalizeSecurityAnswer(
    document.getElementById('settingsChallengeAnswer').value
  ).length < 2) {
    setLocalizedText(status, 'Responde la pregunta de desafío para cambiar tu contraseña.');
    return;
  }
  if (!emailChanged && !passwordChanged) {
    setLocalizedText(status, 'No hay cambios de acceso para guardar.');
    return;
  }

  const updates = {};
  if (emailChanged) updates.email = email;
  if (passwordChanged) updates.password = password;
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  status.textContent = '';
  try {
    if (passwordChanged) {
      await callAccountSecurity({
        action: 'verify',
        answer: document.getElementById('settingsChallengeAnswer').value
      });
    }
    const { data, error } = await supabaseClient.auth.updateUser(updates);
    if (error) throw error;
    if (data.user) authUser = data.user;
    pendingAccountEmail = emailChanged && authUser.email !== email ? email : '';
    const recoveryCompleted = passwordRecoveryMode && passwordChanged;
    passwordRecoveryMode = false;
    document.getElementById('settingsEmail').disabled = false;
    const accountWelcome = document.getElementById('accountWelcome');
    accountWelcome.textContent = `${accountProfile.full_name} · ${authUser.email}`;
    accountWelcome.title = accountWelcome.textContent;
    document.getElementById('settingsNewPassword').value = '';
    document.getElementById('settingsConfirmPassword').value = '';
    document.getElementById('settingsChallengeAnswer').value = '';
    updateSettingsChallengeVisibility();
    document.getElementById('settingsEmail').value = email;
    const message = recoveryCompleted
      ? 'La contraseña se restableció correctamente. Ya puedes usarla para iniciar sesión.'
      : emailChanged && passwordChanged
      ? 'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión. La contraseña se actualizó correctamente.'
      : emailChanged
        ? 'El correo se actualizó. Confirma la nueva dirección antes de usarla para iniciar sesión.'
        : 'La contraseña se actualizó correctamente.';
    setLocalizedText(status, message);
  } catch (error) {
    console.error('No se pudieron actualizar las credenciales.', error);
    setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudieron actualizar las credenciales.'));
  } finally {
    submitButton.disabled = false;
  }
}

async function deleteCurrentAccount(event) {
  event.preventDefault();
  if (!window.confirm(getLocalizedText('¿Estás seguro de eliminar tu cuenta permanentemente?'))) return;
  const form = event.currentTarget;
  const status = document.getElementById('accountDeletionStatus');
  const confirmation = document.getElementById('accountDeletionConfirmation').value.trim();
  const reason = document.getElementById('accountDeletionReason').value;
  const improvement = document.getElementById('accountDeletionImprovement').value.trim();
  const answer = document.getElementById('accountDeletionChallengeAnswer').value;

  if (confirmation !== accountDeletionConfirmationTokens[currentLanguage]) {
    setLocalizedText(status, 'Escribe ELIMINAR exactamente para continuar.');
    return;
  }
  if (!reason || !improvement || normalizeSecurityAnswer(answer).length < 2) {
    setLocalizedText(status, 'Completa el motivo y la sugerencia de mejora para continuar.');
    return;
  }
  if (!accountProfile?.security_question_id) {
    setLocalizedText(status, 'Configura primero una pregunta de desafío en la sección Cuenta.');
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  status.textContent = '';
  try {
    const deletionResult = await callAccountSecurity({
      action: 'delete_account',
      confirmation,
      reason,
      improvement,
      answer
    });
    const { error } = await supabaseClient.auth.signOut({ scope: 'local' });
    if (error) console.error('La cuenta se eliminó, pero no se pudo cerrar la sesión local.', error);
    if (!document.getElementById('appShell').hidden) deactivateSession();
    if (deletionResult.cleanupWarnings?.length) {
      console.error('La cuenta se eliminó con recursos asociados pendientes.', deletionResult.cleanupWarnings);
      showAuthStatus('La cuenta se eliminó, pero algunos recursos asociados no pudieron limpiarse.');
    } else {
      showAuthStatus('Tu cuenta se eliminó correctamente.');
    }
  } catch (error) {
    console.error('No se pudo eliminar la cuenta.', error);
    setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo eliminar la cuenta.'));
  } finally {
    submitButton.disabled = false;
  }
}

async function saveSettingsUsername() {
  const input = document.getElementById('settingsUsername');
  const status = document.getElementById('settingsUsernameStatus');
  const username = input.value.trim().toLowerCase().replace(/\s+/g, '').replace(/^@+/, '');
  if (!/^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/.test(username)) {
    setLocalizedText(status, 'El @usuario debe tener entre 3 y 30 caracteres: letras a-z, números, punto, guion o guion bajo.');
    return;
  }
  if (username === accountProfile.username) {
    setLocalizedText(status, 'Ese ya es tu @usuario actual.');
    return;
  }

  const button = document.getElementById('saveSettingsUsername');
  button.disabled = true;
  setLocalizedText(status, 'Comprobando disponibilidad…');
  let successDate = '';
  let usernameWindowBlocked = false;
  try {
    const { data: available, error: availabilityError } = await supabaseClient.rpc(
      'is_username_available',
      { candidate_username: username }
    );
    if (availabilityError) throw availabilityError;
    if (!available) {
      setLocalizedText(status, 'El @usuario ya está en uso. Elige otro.');
      return;
    }

    const { data: nextChange, error } = await supabaseClient.rpc(
      'update_profile_username',
      { candidate_username: username }
    );
    if (error) throw error;
    accountProfile.username = username;
    accountProfile.username_updated_at = nextChange || new Date().toISOString();
    successDate = new Date(
      new Date(accountProfile.username_updated_at).getTime() + 30 * 24 * 60 * 60 * 1000
    );
  } catch (error) {
    console.error('No se pudo actualizar el @usuario.', error);
    const unavailableRpc = error.code === 'PGRST202' || error.code === '42883';
    if (error.code === 'P0001') {
      usernameWindowBlocked = true;
    } else {
      if (unavailableRpc) {
        setLocalizedText(status,
          'La disponibilidad para cambiar el @usuario no está configurada. Ejecuta supabase/schema.sql.'
        );
      } else {
        setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo actualizar el @usuario.'));
      }
    }
  } finally {
    if (successDate || usernameWindowBlocked) updateSettingsAccountDetails();
    else button.disabled = false;
    if (successDate) setLocalizedText(status,
      'El @usuario se actualizó correctamente. Podrás cambiarlo de nuevo a partir del {date}.',
      { date: successDate }
    );
  }
}

function getNotificationsEnabled() {
  try {
    return localStorage.getItem('studiomcd_notifications') === 'true';
  } catch (error) {
    console.error('No se pudo leer la preferencia de notificaciones.', error);
    return false;
  }
}

function setNotificationsEnabled(enabled) {
  try {
    localStorage.setItem('studiomcd_notifications', String(enabled));
  } catch (error) {
    console.error('No se pudo guardar la preferencia de notificaciones.', error);
    throw new Error('No se pudo guardar esta preferencia en el navegador.');
  }
}

function updateNotificationControls(message = '') {
  const button = document.getElementById('notificationPermissionButton');
  const status = document.getElementById('notificationStatus');
  if (!button || !status) return;
  const supported = 'Notification' in window;
  const enabled = getNotificationsEnabled() && supported && Notification.permission === 'granted';
  setLocalizedText(button, enabled ? 'Desactivar notificaciones' : 'Activar notificaciones');
  const permissionMessage = !supported
    ? 'Este navegador no admite notificaciones.'
    : Notification.permission === 'denied'
      ? 'El permiso está bloqueado. El historial de alertas sigue disponible aquí.'
      : Notification.permission === 'default'
        ? 'El permiso está pendiente. El historial de alertas sigue disponible aquí.'
        : enabled
          ? 'Notificaciones activas mientras la aplicación esté abierta.'
          : 'Las alertas se guardan en la aplicación; activa el permiso para recibir avisos del navegador.';
  setLocalizedText(status, message || permissionMessage);
}

async function toggleBrowserNotifications() {
  try {
    if (getNotificationsEnabled()) {
      setNotificationsEnabled(false);
      updateNotificationControls('Notificaciones desactivadas.');
      return;
    }
    if (!('Notification' in window)) {
      updateNotificationControls('Este navegador no admite notificaciones.');
      return;
    }
    const permission = Notification.permission === 'default'
      ? await Notification.requestPermission()
      : Notification.permission;
    if (permission !== 'granted') {
      updateNotificationControls(permission === 'denied'
        ? 'El permiso está bloqueado. El historial de alertas sigue disponible aquí.'
        : 'No se concedió permiso para mostrar notificaciones. El historial sigue disponible aquí.');
      return;
    }
    setNotificationsEnabled(true);
    updateNotificationControls('Permiso concedido. Las alertas del historial también podrán mostrarse en el navegador.');
  } catch (error) {
    console.error('No se pudo actualizar la configuración de notificaciones.', error);
    updateNotificationControls(getLocalizedErrorKey(error, 'No se pudo activar la configuración.'));
  }
}

function getNotificationHistoryStorageKey() {
  return authUser ? `studiomcd_notification_history_${authUser.id}` : '';
}

function readNotificationHistory() {
  const key = getNotificationHistoryStorageKey();
  if (!key) return [];
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(saved)
      ? saved.filter(item => item && typeof item.title === 'string' &&
        typeof item.body === 'string' && typeof item.createdAt === 'string').slice(0, 50)
      : [];
  } catch (error) {
    console.error('No se pudo leer el historial de alertas.', error);
    return [];
  }
}

function persistNotificationHistory() {
  const key = getNotificationHistoryStorageKey();
  if (!key) return;
  try {
    localStorage.setItem(key, JSON.stringify(notificationHistory.slice(0, 50)));
  } catch (error) {
    console.error('No se pudo guardar el historial de alertas.', error);
    const status = document.getElementById('notificationHistoryStatus');
    setLocalizedText(status, 'No se pudo guardar el historial de alertas en este navegador.');
  }
}

function renderNotificationHistory() {
  const lists = [
    document.getElementById('notificationHistoryList'),
    document.getElementById('notificationPopoverList')
  ].filter(Boolean);
  const count = document.getElementById('notificationCount');
  if (count) {
    count.textContent = notificationHistory.length > 99 ? '99+' : String(notificationHistory.length);
    const popover = document.getElementById('notificationPopover');
    count.hidden = notificationHistory.length === 0 || Boolean(popover && !popover.hidden);
  }
  lists.forEach(list => list.replaceChildren());
  if (!notificationHistory.length) {
    lists.forEach(list => {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      setLocalizedNodeText(empty, 'Aún no hay alertas registradas.');
      list.appendChild(empty);
    });
    return;
  }
  const locale = { es: 'es', en: 'en', 'zh-CN': 'zh-CN', fr: 'fr', it: 'it' }[currentLanguage];
  notificationHistory.forEach(alert => {
    lists.forEach(list => {
      const item = document.createElement('article');
      item.className = `notification-history-item${alert.type === 'critical' ? ' is-critical' : ''}`;
      const heading = document.createElement('div');
      heading.className = 'notification-history-item-heading';
      const title = document.createElement('strong');
      setLocalizedNodeText(title, alert.title, alert.values || {});
      const time = document.createElement('time');
      const date = new Date(alert.createdAt);
      time.dateTime = alert.createdAt;
      time.textContent = Number.isNaN(date.getTime())
        ? ''
        : new Intl.DateTimeFormat(locale, {
          dateStyle: 'short',
          timeStyle: 'short',
          hour12: true
        }).format(date);
      const body = document.createElement('p');
      setLocalizedNodeText(body, alert.body, alert.values || {});
      heading.append(title, time);
      item.append(heading, body);
      list.appendChild(item);
    });
  });
}

function clearNotificationHistory() {
  notificationHistory = [];
  persistNotificationHistory();
  renderNotificationHistory();
}

function recordAppAlert(title, body, options = {}) {
  if (!authUser) return;
  if (options.dedupeKey && notificationHistory.some(alert => alert.dedupeKey === options.dedupeKey)) return;
  const alert = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    body,
    values: options.values || {},
    type: options.type === 'critical' ? 'critical' : 'info',
    dedupeKey: options.dedupeKey || '',
    createdAt: new Date().toISOString()
  };
  notificationHistory.unshift(alert);
  notificationHistory = notificationHistory.slice(0, 50);
  persistNotificationHistory();
  renderNotificationHistory();
  if (document.visibilityState === 'visible') {
    showNotificationToast(title, body, alert.values);
    return;
  }
  if (!getNotificationsEnabled() || !('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    new Notification(getLocalizedText(title), {
      body: getLocalizedText(body, alert.values),
      icon: activeCompany && activeCompany.logo_url || undefined
    });
  } catch (error) {
    console.error('El navegador no pudo mostrar la notificación.', error);
    updateNotificationControls('El navegador no pudo mostrar la notificación; el historial sigue disponible aquí.');
  }
}

function syncRealtimeSurvey(row, eventType) {
  const surveyId = String(row.id);
  const index = surveys.findIndex(survey => String(survey.id) === surveyId);
  if (eventType === 'DELETE') {
    if (index >= 0) surveys.splice(index, 1);
    delete surveyUserVotes[surveyId];
  } else {
    const company = companies.find(item => item.id === row.company_id);
    const survey = {
      id: row.id,
      ownerId: row.creator_id,
      companyId: row.company_id,
      category: row.category,
      brand: company ? company.name : '',
      question: row.question,
      options: row.options,
      votes: row.vote_counts,
      isSeed: row.is_seed,
      createdAt: row.created_at,
      expiresAt: row.expires_at
    };
    if (index >= 0) Object.assign(surveys[index], survey);
    else surveys.unshift(survey);
    if (eventType === 'UPDATE' && index >= 0 && !isSurveyExpired(surveys[index])) {
      updateSurveyCards(surveys[index]);
      renderSurveyInsights();
      updateCompanyDashboardVoteCount();
      return;
    }
  }
  renderSurveys();
  renderCompanyDashboard();
}

function companyRatingReputation(score) {
  return score >= 80 ? 3 : score >= 60 ? 2 : score >= 40 ? 1 : 0;
}

function handleRealtimeReview(row) {
  if (evaluations.some(review => String(review.id) === String(row.id))) return;
  const companyReviewsBefore = activeCompany && row.company_id === activeCompany.id
    ? evaluations.filter(review => review.companyId === activeCompany.id ||
      review.brand.toLocaleLowerCase() === activeCompany.name.toLocaleLowerCase())
    : [];
  const previousAverage = companyReviewsBefore.length
    ? companyReviewsBefore.reduce((total, review) => total + review.score, 0) / companyReviewsBefore.length
    : 0;
  const review = {
    id: row.id,
    user: row.author_name,
    ownerId: row.author_id,
    companyId: row.company_id,
    brand: row.company_name,
    category: row.category,
    sentiment: row.rating >= 4 ? 'Positivo' : row.rating === 3 ? 'Neutral' : 'Negativo',
    score: row.rating * 20,
    feedback: row.feedback,
    createdAt: row.created_at,
    consumer_drivers: row.consumer_drivers,
    drivers: row.drivers
  };
  evaluations.unshift(review);
  renderAll();

  if (!isCompanyAccount() || !activeCompany || row.company_id !== activeCompany.id) return;
  if (row.rating <= 2) {
    recordAppAlert(
      'Reseña negativa recibida',
      '{company} recibió una opinión de {rating}/5: “{feedback}”',
      {
        type: 'critical',
        dedupeKey: `review-negative:${row.id}`,
        values: {
          company: activeCompany.name,
          rating: row.rating,
          feedback: row.feedback
        }
      }
    );
  }
  if (companyReviewsBefore.length) {
    const nextAverage = (previousAverage * companyReviewsBefore.length + review.score) /
      (companyReviewsBefore.length + 1);
    const scoreDrop = Math.round(previousAverage - nextAverage);
    const reputationDropped = companyRatingReputation(nextAverage) <
      companyRatingReputation(previousAverage);
    if (scoreDrop >= 5 || reputationDropped) {
      recordAppAlert(
        'Caída de reputación o puntaje',
        'El puntaje promedio de {company} bajó de {previous}/100 a {current}/100 tras una nueva opinión.',
        {
          type: 'critical',
          dedupeKey: `review-score-drop:${row.id}`,
          values: {
            company: activeCompany.name,
            previous: Math.round(previousAverage),
            current: Math.round(nextAverage)
          }
        }
      );
    }
  }
}

async function startRealtimeNotifications() {
  if (!supabaseClient || !authUser || notificationChannel) return;
  notificationChannel = supabaseClient
    .channel(`studiomcd-notifications-${authUser.id}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'surveys' }, payload => {
      syncRealtimeSurvey(payload.new, 'INSERT');
      if (payload.new.creator_id !== authUser.id) recordAppAlert(
        'Nueva encuesta en StudioMCD',
        payload.new.question || 'Hay una nueva encuesta disponible.',
        { dedupeKey: `survey:${payload.new.id}` }
      );
    })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'surveys' }, payload => {
      syncRealtimeSurvey(payload.new, 'UPDATE');
    })
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'surveys' }, payload => {
      syncRealtimeSurvey(payload.old, 'DELETE');
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'reviews' }, payload => {
      handleRealtimeReview(payload.new);
    })
    .subscribe(status => {
      if (status === 'SUBSCRIBED') {
        updateNotificationControls();
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        notificationChannel = null;
        console.error('No se pudo suscribir a las actualizaciones de notificaciones en tiempo real.', status);
        setLocalizedText(
          document.getElementById('notificationHistoryStatus'),
          navigator.onLine
            ? 'No se pudo conectar a las actualizaciones en tiempo real. Revisa la publicación Realtime de Supabase.'
            : 'No tienes acceso a internet. Comprueba tu conexión e inténtalo de nuevo.'
        );
      }
    });
}

function showNotificationToast(title, body, values = {}) {
  const toast = document.getElementById('notificationToast');
  if (!toast) return;
  setLocalizedText(document.getElementById('notificationToastTitle'), title, values);
  setLocalizedText(document.getElementById('notificationToastBody'), body, values);
  toast.hidden = false;
  window.clearTimeout(notificationToastTimer);
  notificationToastTimer = window.setTimeout(() => { toast.hidden = true; }, 6000);
}

async function stopRealtimeNotifications() {
  if (!notificationChannel || !supabaseClient) return;
  const channel = notificationChannel;
  notificationChannel = null;
  const result = await supabaseClient.removeChannel(channel);
  if (result !== 'ok') throw new Error('No se pudo cerrar el canal de notificaciones.');
}

function setupCompanyLogoEditor() {
  const profile = document.getElementById('companyDashboardProfile');
  const dialog = document.getElementById('companyLogoDialog');
  const fileInput = document.getElementById('companyLogoFile');
  if (!profile || !dialog || !fileInput) return;

  dialog.addEventListener('close', startAmbientBubbles);
  profile.addEventListener('click', event => {
    if (event.target.closest('[data-edit-company-logo]')) openCompanyLogoDialog();
  });
  document.getElementById('cancelLogoPermissionButton').addEventListener('click', () => {
    document.getElementById('companyLogoPermissionPrompt').hidden = true;
  });
  document.getElementById('allowLogoGalleryButton').addEventListener('click', () => {
    document.getElementById('companyLogoPermissionPrompt').hidden = true;
    fileInput.click();
  });
  document.getElementById('chooseCompanyLogoFileButton').addEventListener('click', () => {
    document.getElementById('companyLogoPermissionPrompt').hidden = false;
  });
  document.getElementById('closeCompanyLogoDialog').addEventListener('click', () => dialog.close());
  document.getElementById('companyLogoPresets').addEventListener('click', event => {
    const button = event.target.closest('[data-logo-icon]');
    if (button) {
      logoDialogDraftIcon = button.dataset.logoIcon || '';
      logoDialogUseCategory = true;
      renderCompanyLogoPresets();
    }
  });
  document.getElementById('companyLogoPalette').addEventListener('click', event => {
    const button = event.target.closest('[data-logo-variant]');
    if (!button) return;
    logoDialogDraftVariant = Number(button.dataset.logoVariant);
    renderCompanyLogoPresets();
  });
  document.getElementById('saveCompanyLogoPreferencesButton')
    .addEventListener('click', saveCompanyLogoPreferences);
  fileInput.addEventListener('change', () => {
    const [file] = fileInput.files || [];
    fileInput.value = '';
    if (file) uploadCompanyLogo(file);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

function openCompanyLogoDialog() {
  if (!activeCompany || !isCompanyAccount()) return;
  const dialog = document.getElementById('companyLogoDialog');
  if (dialog.open) return;
  document.getElementById('companyLogoPermissionPrompt').hidden = true;
  document.getElementById('companyLogoOptions').hidden = false;
  document.getElementById('companyLogoCategoryLabel').replaceChildren(
    document.createTextNode('Logo predeterminado para la categoría: '),
    document.createTextNode(activeCompany.category || 'Otra')
  );
  document.getElementById('companyLogoStatus').textContent = 'La foto debe ser JPG, PNG o WebP y no superar 5 MB.';
  document.getElementById('companyLogoFile').value = '';
  logoDialogDraftVariant = Number.isInteger(Number(activeCompany.logo_variant))
    ? Number(activeCompany.logo_variant)
    : 0;
  logoDialogDraftIcon = activeCompany.logo_icon || '';
  logoDialogUseCategory = !activeCompany.logo_url;
  renderCompanyLogoPresets();
  stopAmbientBubbles();
  dialog.showModal();
}

function renderCompanyLogoPresets() {
  const container = document.getElementById('companyLogoPresets');
  const palette = document.getElementById('companyLogoPalette');
  container.replaceChildren();
  companyLogoIconOptions.forEach(option => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'logo-preset';
    button.dataset.logoIcon = option.value;
    const selected = logoDialogUseCategory && logoDialogDraftIcon === option.value;
    button.setAttribute('aria-pressed', String(selected));
    const preview = createCompanyLogoElement({
      ...activeCompany,
      logo_url: null,
      logo_icon: option.value || null,
      logo_variant: logoDialogDraftVariant
    });
    const caption = document.createElement('span');
    setLocalizedNodeText(caption, option.label);
    button.append(preview, caption);
    container.appendChild(button);
  });
  palette.replaceChildren();
  logoBackgroundOptions.forEach(option => {
    const colorButton = document.createElement('button');
    colorButton.type = 'button';
    colorButton.className = `logo-color-swatch logo-variant-${option.value}`;
    colorButton.dataset.logoVariant = String(option.value);
    setLocalizedAttribute(colorButton, 'aria-label', option.label);
    colorButton.setAttribute('aria-pressed', String(logoDialogDraftVariant === option.value));
    setLocalizedAttribute(colorButton, 'title', option.label);
    palette.appendChild(colorButton);
  });
}

function getStoredCompanyLogoPath(company) {
  if (!company || !company.logo_url) return null;
  const marker = `/storage/v1/object/public/${companyLogoBucket}/${company.id}/`;
  if (!company.logo_url.includes(marker)) return null;
  const path = company.logo_url.split(marker)[1].split('?')[0];
  return path ? `${company.id}/${path}` : null;
}

async function removeStoredCompanyLogo(path) {
  if (!path) return;
  const { error } = await supabaseClient.storage.from(companyLogoBucket).remove([path]);
  if (error) throw error;
}

async function saveCompanyLogoPreferences() {
  if (!activeCompany) return;
  const status = document.getElementById('companyLogoStatus');
  const oldPath = logoDialogUseCategory ? getStoredCompanyLogoPath(activeCompany) : null;
  const button = document.getElementById('saveCompanyLogoPreferencesButton');
  button.disabled = true;
  status.textContent = 'Guardando el logo y su color…';
  try {
    const { data, error } = await supabaseClient.from('companies')
      .update({
        logo_url: logoDialogUseCategory ? null : activeCompany.logo_url,
        logo_icon: logoDialogUseCategory ? logoDialogDraftIcon || null : activeCompany.logo_icon,
        logo_variant: logoDialogDraftVariant
      })
      .eq('id', activeCompany.id)
      .select('*')
      .single();
    if (error) throw error;
    activeCompany = data;
    companies = companies.map(company => company.id === data.id ? data : company);
    logoDialogUseCategory = !data.logo_url;
    logoDialogDraftVariant = data.logo_variant || 0;
    logoDialogDraftIcon = data.logo_icon || '';
    renderCompanyDashboard();
    if (selectedCompany === data.name) renderCompanyProfile();
    renderCompanyLogoPresets();
    status.textContent = 'Logo y color guardados.';
    try {
      await removeStoredCompanyLogo(oldPath);
    } catch (cleanupError) {
      console.error('El logo se actualizó, pero no se pudo eliminar la foto anterior de Storage.', cleanupError);
      status.textContent = 'El logo se actualizó; la foto anterior no pudo eliminarse del almacenamiento.';
    }
  } catch (error) {
    console.error('No se pudo guardar el logo o su color.', error);
    setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo guardar el logo.'));
  } finally {
    button.disabled = false;
  }
}

async function uploadCompanyLogo(file) {
  const status = document.getElementById('companyLogoStatus');
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    status.textContent = 'Elige una imagen JPG, PNG o WebP.';
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    status.textContent = 'La imagen supera el límite de 5 MB.';
    return;
  }
  if (!activeCompany) {
    status.textContent = 'No se encontró el perfil de empresa activo.';
    return;
  }

  const oldPath = getStoredCompanyLogoPath(activeCompany);
  const extension = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1];
  const path = `${activeCompany.id}/${Date.now()}-logo.${extension}`;
  const storage = supabaseClient.storage.from(companyLogoBucket);
  status.textContent = 'Subiendo y guardando el logo…';
  try {
    const { error: uploadError } = await storage.upload(path, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false
    });
    if (uploadError) throw uploadError;
    const { data: publicUrlData } = storage.getPublicUrl(path);
    const { data, error } = await supabaseClient.from('companies')
      .update({ logo_url: publicUrlData.publicUrl, logo_variant: logoDialogDraftVariant })
      .eq('id', activeCompany.id)
      .select('*')
      .single();
    if (error) {
      const { error: cleanupError } = await storage.remove([path]);
      if (cleanupError) console.error('No se pudo limpiar la foto tras fallar el guardado del perfil.', cleanupError);
      throw error;
    }
    activeCompany = data;
    companies = companies.map(company => company.id === data.id ? data : company);
    logoDialogUseCategory = false;
    logoDialogDraftVariant = data.logo_variant || 0;
    renderCompanyDashboard();
    if (selectedCompany === data.name) renderCompanyProfile();
    renderCompanyLogoPresets();
    status.textContent = 'Logo actualizado y visible en el perfil público de la empresa.';
    try {
      await removeStoredCompanyLogo(oldPath);
    } catch (cleanupError) {
      console.error('El logo se actualizó, pero no se pudo eliminar la foto anterior de Storage.', cleanupError);
    }
  } catch (error) {
    console.error('No se pudo subir o guardar el logo de la empresa.', error);
    setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo subir el logo.'));
  }
}

function setupForm() {
  const form = document.getElementById('evaluationForm');
  if (!form) return;
  const feedbackInput = document.getElementById('feedback');
  const feedbackCounter = document.getElementById('feedbackCharacterCount');
  const updateFeedbackCounter = () => {
    if (!feedbackInput || !feedbackCounter) return;
    feedbackCounter.value = `${feedbackInput.value.length} / 500`;
    feedbackCounter.textContent = feedbackCounter.value;
  };
  if (feedbackInput) feedbackInput.addEventListener('input', updateFeedbackCounter);
  updateFeedbackCounter();

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const brand = document.getElementById('brandName').value.trim();
    const category = document.getElementById('category').value;
    const feedback = document.getElementById('feedback').value.trim();
    const status = document.getElementById('reviewFormStatus');
    if (!authUser || !accountProfile || isCompanyAccount()) {
      status.textContent = 'Solo un usuario con el correo confirmado puede publicar una opinión.';
      return;
    }
    if (feedback.length > 500) {
      setLocalizedText(status, 'Máximo 500 caracteres.');
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    status.textContent = '';
    const matchingCompany = companies.find(company =>
      company.name.toLocaleLowerCase() === brand.toLocaleLowerCase()
    );
    try {
      const { data, error } = await supabaseClient.from('reviews').insert({
        author_id: authUser.id,
        author_name: accountProfile.full_name,
        company_id: matchingCompany ? matchingCompany.id : null,
        company_name: brand,
        category,
        rating: selectedRating,
        feedback
      }).select('*').single();
      if (error) throw error;

      evaluations.unshift({
        id: data.id,
        user: data.author_name,
        ownerId: data.author_id,
        companyId: data.company_id,
        brand: data.company_name,
        category: data.category,
        sentiment: data.rating >= 4 ? 'Positivo' : data.rating === 3 ? 'Neutral' : 'Negativo',
        score: data.rating * 20,
        feedback: data.feedback,
        createdAt: data.created_at,
        consumer_drivers: data.consumer_drivers,
        drivers: data.drivers
      });
      currentBrandFilter = brand;
      currentFilter = 'Todos';
      const searchInput = document.getElementById('tableSearch');
      if (searchInput) searchInput.value = '';
      document.querySelectorAll('.filter-btn').forEach(button => {
        const isAll = button.dataset.filter === 'Todos';
        button.classList.toggle('active', isAll);
        button.setAttribute('aria-pressed', String(isAll));
      });
      updateSlidingIndicator(document.querySelector('.filter-tabs'), '.filter-btn.active');
      renderAll();
      const commentList = document.getElementById('evaluationList');
      if (commentList) commentList.scrollTop = 0;
      form.reset();
      updateFeedbackCounter();
      selectedRating = 5;
      updateStarRating();
      status.textContent = 'Tu opinión se publicó correctamente.';
    } catch (error) {
      console.error('No se pudo publicar la opinión.', error);
      setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo publicar tu opinión.'));
    } finally {
      submitButton.disabled = false;
    }
  });
}

function setupSearchAndFilters() {
  const searchInput = document.getElementById('tableSearch');
  if (searchInput) {
    searchInput.addEventListener('input', renderTable);
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      currentFilter = btn.getAttribute('data-filter');
      updateSlidingIndicator(document.querySelector('.filter-tabs'), '.filter-btn.active');
      renderTable();
    });
  });

  const evaluationList = document.getElementById('evaluationList');
  if (evaluationList) {
    evaluationList.addEventListener('click', event => {
      const deleteButton = event.target.closest('.btn-delete-review');
      if (deleteButton) deleteEvaluation(deleteButton.dataset.id);
    });
  }

  const brandFilters = document.getElementById('brandFilters');
  if (brandFilters) {
    brandFilters.addEventListener('click', event => {
      const brandButton = event.target.closest('[data-brand-filter]');
      if (!brandButton) return;
      currentBrandFilter = brandButton.dataset.brandFilter;
      updateBrandFilters();
      renderTable();
    });
  }

  const pulseContainer = document.getElementById('brandPulseContainer');
  if (pulseContainer && !touchTooltipContainers.has(pulseContainer)) {
    pulseContainer.addEventListener('click', event => {
      const touchTooltips = window.matchMedia &&
        window.matchMedia('(hover: none)').matches;
      const sentimentBar = event.target instanceof Element
        ? event.target.closest('.sentiment-bar')
        : null;
      if (sentimentBar && touchTooltips) {
        const wasOpen = sentimentBar.classList.contains('is-tooltip-open');
        pulseContainer.querySelectorAll('.sentiment-bar.is-tooltip-open').forEach(bar => {
          bar.classList.remove('is-tooltip-open');
          bar.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          sentimentBar.classList.add('is-tooltip-open');
          sentimentBar.setAttribute('aria-expanded', 'true');
        }
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      pulseContainer.querySelectorAll('.sentiment-bar.is-tooltip-open').forEach(bar => {
        bar.classList.remove('is-tooltip-open');
        bar.setAttribute('aria-expanded', 'false');
      });
      const brandButton = event.target.closest('.pulse-brand-button');
      if (!brandButton) return;
      openCompany(brandButton.dataset.brand);
    });
    document.addEventListener('click', event => {
      if (event.target instanceof Element && event.target.closest('.sentiment-bar')) return;
      pulseContainer.querySelectorAll('.sentiment-bar.is-tooltip-open').forEach(bar => {
        bar.classList.remove('is-tooltip-open');
        bar.setAttribute('aria-expanded', 'false');
      });
    });
    touchTooltipContainers.add(pulseContainer);
  }
}

function setupCompanySearch() {
  const search = document.getElementById('companySearch');
  if (search) search.addEventListener('input', renderCompanyReviews);
  const reviewList = document.getElementById('companyReviewList');
  if (reviewList) {
    reviewList.addEventListener('click', event => {
      const deleteButton = event.target.closest('.btn-delete-review');
      if (deleteButton) deleteEvaluation(deleteButton.dataset.id);
    });
  }
}

function setupCompanyCampaign() {
  const controls = [
    document.getElementById('campaignObjective'),
    document.getElementById('campaignChannel')
  ].filter(Boolean);
  controls.forEach(control => control.addEventListener('change', () => {
    if (selectedCompany) renderCompanyProfile();
  }));
}

function setupHeroInfoPanel() {
  const hero = document.getElementById('mainHero');
  const overlay = document.getElementById('heroInfoOverlay');
  const closeButton = document.getElementById('heroInfoCloseButton');
  const dialogTitle = document.getElementById('heroInfoDialogTitle');
  const ambientField = document.getElementById('ambientBubbleField');
  if (!hero || !overlay || !closeButton) return;

  const views = {
    how: {
      label: document.getElementById('heroInfoHowTab'),
      panel: document.getElementById('heroInfoHowPanel')
    },
    origin: {
      label: document.getElementById('heroInfoOriginTab'),
      panel: document.getElementById('heroInfoOriginPanel')
    }
  };
  if (Object.values(views).some(view => !view.label || !view.panel)) return;
  const openButtons = Array.from(hero.querySelectorAll('[data-hero-info-open]'));
  let activeTrigger = null;
  let closeTimer = 0;

  const selectView = viewName => {
    if (dialogTitle) {
      dialogTitle.textContent = viewName === 'how'
        ? '¿Cómo funciona StudioMCD?'
        : '¿De dónde surgió StudioMCD?';
    }
    Object.entries(views).forEach(([name, view]) => {
      const selected = name === viewName;
      view.panel.hidden = !selected;
    });
  };

  const showView = (viewName, trigger = null) => {
    const view = views[viewName];
    if (!view) return;
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = 0;
    if (trigger) activeTrigger = trigger;
    selectView(viewName);
    hero.classList.remove('hero-info-closing', 'hero-info-restoring');
    hero.classList.add('hero-info-open');
    openButtons.forEach(button => {
      button.setAttribute('aria-expanded', String(button.dataset.heroInfoOpen === viewName));
    });
    const wasHidden = overlay.hidden;
    const wasClosing = !overlay.classList.contains('is-open');
    overlay.hidden = false;
    if (ambientField && ambientField.parentElement !== overlay) {
      overlay.insertBefore(ambientField, overlay.firstChild);
      measureAmbientField();
    }
    overlay.setAttribute('aria-hidden', 'false');
    if (wasHidden) {
      window.requestAnimationFrame(() => {
        if (!overlay.hidden && overlay.getAttribute('aria-hidden') === 'false') {
          overlay.classList.add('is-open');
          startAmbientBubbles();
          closeButton.focus({ preventScroll: true });
        }
      });
    } else {
      overlay.classList.add('is-open');
      startAmbientBubbles();
      if (wasClosing) closeButton.focus({ preventScroll: true });
    }
  };

  const finishClose = () => {
    if (overlay.classList.contains('is-open')) return;
    hero.classList.remove('hero-info-open', 'hero-info-closing');
    hero.classList.add('hero-info-restoring');
    if (ambientField && ambientField.parentElement === overlay) {
      hero.insertBefore(ambientField, hero.firstChild);
      measureAmbientField();
    }
    overlay.hidden = true;
    startAmbientBubbles();
    window.requestAnimationFrame(() => hero.classList.remove('hero-info-restoring'));
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = 0;
    if (activeTrigger && activeTrigger.isConnected) {
      activeTrigger.focus({ preventScroll: true });
    }
  };

  const closePanel = () => {
    if (overlay.hidden) return;
    const wasOpen = overlay.classList.contains('is-open');
    hero.classList.add('hero-info-closing');
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    openButtons.forEach(button => button.setAttribute('aria-expanded', 'false'));
    if (prefersReducedMotion() || !wasOpen) {
      finishClose();
    } else {
      if (closeTimer) window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(finishClose, 320);
    }
  };

  openButtons.forEach(button => {
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => showView(button.dataset.heroInfoOpen, button));
  });
  closeButton.addEventListener('click', closePanel);
  overlay.addEventListener('transitionend', event => {
    if (event.target === overlay && event.propertyName === 'opacity') finishClose();
  });
  overlay.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusable = Array.from(overlay.querySelectorAll('button:not([disabled])'))
      .filter(element => !element.hidden && element.tabIndex >= 0);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener('keydown', event => {
    if (overlay.hidden || event.key !== 'Escape') return;
    event.preventDefault();
    closePanel();
  });
}

function setupModuleNavigation() {
  setupHeroInfoPanel();
  setupWorkspaceClock();
  const navbarActions = document.querySelector('.navbar-actions');
  const controls = document.querySelector('.hero-control-row');
  const notificationMenu = document.querySelector('.notification-menu');
  if (navbarActions && controls && controls.parentElement !== navbarActions) {
    navbarActions.insertBefore(controls, notificationMenu || null);
  }
  setupNotificationPopover();

  document.querySelectorAll('[data-view-target]').forEach(control => {
    control.addEventListener('click', event => {
      if (control.matches('a')) event.preventDefault();
      showModule(control.dataset.viewTarget, true);
      if (control.dataset.focusForm === 'true') {
        const brandInput = document.getElementById('brandName');
        if (brandInput) brandInput.focus({ preventScroll: true });
      }
    });
  });

  const homeButton = document.getElementById('moduleHomeButton');
  if (homeButton) {
    homeButton.addEventListener('click', () => {
      const openModule = Array.from(document.querySelectorAll('.module-page'))
        .find(module => !module.hidden);
      if (openModule) restoreMainHero(openModule);
    });
  }

  const heroSearch = document.getElementById('heroSearch');
  const tableSearch = document.getElementById('tableSearch');
  if (heroSearch && tableSearch) {
    const runHeroSearch = () => {
      tableSearch.value = heroSearch.value;
      tableSearch.dispatchEvent(new Event('input', { bubbles: true }));
      showModule('reviews', true);
    };
    heroSearch.addEventListener('input', () => {
      tableSearch.value = heroSearch.value;
      tableSearch.dispatchEvent(new Event('input', { bubbles: true }));
    });
    heroSearch.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        runHeroSearch();
      }
    });
  }

  updateNavigationIndicators();
  window.addEventListener('resize', updateNavigationIndicators, { passive: true });
}

function setupNotificationPopover() {
  const menu = document.querySelector('.notification-menu');
  const toggle = document.getElementById('notificationToggle');
  const popover = document.getElementById('notificationPopover');
  const closeButton = document.getElementById('notificationPopoverClose');
  const title = document.getElementById('notificationPopoverTitle');
  if (!menu || !toggle || !popover || !closeButton || !title ||
      menu.dataset.initialized === 'true') return;

  let closeTimer = 0;
  let openFrame = 0;
  const finishClose = () => {
    if (!popover.classList.contains('is-open')) popover.hidden = true;
  };
  const close = () => {
    if (popover.hidden) return;
    if (openFrame) window.cancelAnimationFrame(openFrame);
    openFrame = 0;
    window.clearTimeout(closeTimer);
    popover.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      popover.hidden = true;
      return;
    }
    closeTimer = window.setTimeout(finishClose, 240);
  };
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') {
      close();
      return;
    }
    window.clearTimeout(closeTimer);
    popover.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    const count = document.getElementById('notificationCount');
    if (count) count.hidden = true;
    const open = () => {
      openFrame = 0;
      if (toggle.getAttribute('aria-expanded') === 'true' && !popover.hidden) {
        popover.classList.add('is-open');
      }
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      open();
    } else {
      openFrame = window.requestAnimationFrame(open);
    }
  });
  popover.addEventListener('transitionend', event => {
    if (event.target === popover && event.propertyName === 'opacity' &&
        !popover.classList.contains('is-open')) {
      window.clearTimeout(closeTimer);
      finishClose();
    }
  });
  closeButton?.addEventListener('click', close);
  document.addEventListener('click', event => {
    if (!popover.hidden && !menu.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !popover.hidden) {
      close();
      toggle.focus({ preventScroll: true });
    }
  });
  setLocalizedAttribute(toggle, 'aria-label', 'Notificaciones');
  setLocalizedAttribute(popover, 'aria-label', 'Notificaciones');
  setLocalizedNodeText(title, 'Notificaciones');
  setLocalizedAttribute(closeButton, 'aria-label', 'Cerrar');
  menu.dataset.initialized = 'true';
}

function setupWorkspaceClock() {
  const clock = document.getElementById('workspaceDateTime');
  if (!clock || clock.dataset.initialized === 'true') return;

  const dateOptions = {
    day: '2-digit',
    month: 'short'
  };
  let locale = currentLanguage;
  let dateFormatter = new Intl.DateTimeFormat(locale, dateOptions);
  let timeFormatter = new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
  setLocalizedAttribute(clock, 'aria-label', 'Fecha y hora actual');
  const updateClock = () => {
    if (locale !== currentLanguage) {
      locale = currentLanguage;
      dateFormatter = new Intl.DateTimeFormat(locale, dateOptions);
      timeFormatter = new Intl.DateTimeFormat(locale, {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    }
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = `${dateFormatter.format(now)} · ${timeFormatter.format(now)}`;
  };

  clock.dataset.initialized = 'true';
  updateClock();
  workspaceClockRefresh = updateClock;
  new MutationObserver(updateClock).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });
}

function setupBenchmark() {
  const companyA = document.getElementById('benchmarkCompanyA');
  const companyB = document.getElementById('benchmarkCompanyB');
  if (!companyA || !companyB) return;
  companyA.addEventListener('change', renderBenchmark);
  companyB.addEventListener('change', renderBenchmark);
}

function restoreMainHero(activeModule) {
  const container = document.querySelector('.container');
  const hero = document.getElementById('mainHero');
  if (!container || !hero) return;

  if (prefersReducedMotion() || !activeModule.animate) {
    activeModule.hidden = true;
    activeModule.querySelector('.module-deck-dock')?.remove();
    restoreHeroControls();
    container.classList.remove('is-module-view');
    document.body.classList.remove('module-view-active');
    document.body.classList.add('main-hero-active');
    hero.hidden = false;
    hero.classList.remove('hero-is-restoring');
    void hero.offsetWidth;
    hero.classList.add('hero-is-restoring');
    return;
  }

  const closeAnimation = activeModule.animate([
    {
      opacity: 1,
      transform: 'perspective(1400px) translate3d(0, 0, 0) scale(1)'
    },
    {
      opacity: 0,
      transform: 'perspective(1400px) translate3d(0, 0, -56px) scale(.985)'
    }
  ], {
    duration: 480,
    easing: 'cubic-bezier(.45, 0, .55, 1)',
    fill: 'forwards'
  });

  closeAnimation.finished.then(() => {
    closeAnimation.cancel();
    activeModule.hidden = true;
    activeModule.querySelector('.module-deck-dock')?.remove();
    document.querySelectorAll('.module-deck-dock').forEach(dock => dock.remove());
    restoreHeroControls();
    container.classList.remove('is-module-view');
    document.body.classList.remove('module-view-active');
    document.body.classList.add('main-hero-active');
    hero.hidden = false;
    hero.classList.remove('hero-is-restoring');
    void hero.offsetWidth;
    hero.classList.add('hero-is-restoring');
  }, () => {});
}

function ensureModuleDeckDock(moduleName) {
  document.querySelectorAll('.module-deck-dock').forEach(dock => dock.remove());
  const activeModule = document.getElementById(`${moduleName}Module`);
  if (!activeModule) return;

  const dock = document.createElement('nav');
  dock.className = 'module-deck-dock';
  dock.setAttribute('aria-label', 'Cambiar módulo');

  const options = [
    ['pulse', 'Pulso'],
    ['reviews', 'Registro y comentarios'],
    ['companies', 'Empresas'],
    ['surveys', 'Encuestas'],
    ['comparator', 'Comparador'],
    ['companyDashboard', 'Mi empresa']
  ];

  options.forEach(([target, label]) => {
    if (target === 'comparator' && !isCompanyAccount()) return;
    if (target === 'companyDashboard' && !isCompanyAccount()) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `module-deck-dock-card${target === moduleName ? ' active' : ''}`;
    card.dataset.viewTarget = target;
    card.setAttribute('aria-pressed', String(target === moduleName));
    setLocalizedNodeText(card, label);
    card.addEventListener('click', () => showModule(target, true));
    dock.appendChild(card);
  });

  activeModule.appendChild(dock);
}

function ensureModuleTopPanel(moduleName) {
  const appShell = document.getElementById('appShell');
  const hero = document.getElementById('mainHero');
  const existingPanel = document.getElementById('moduleTopPanel');
  const heroControls = existingPanel?.querySelector('.hero-control-row') ||
    hero?.querySelector('.hero-control-row');
  existingPanel?.remove();
  if (!appShell || !heroControls) return;

  const panel = document.createElement('div');
  panel.id = 'moduleTopPanel';
  panel.className = 'module-top-panel';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Navegación de módulos');

  const homeButton = heroControls.querySelector('#moduleHomeButton');
  if (homeButton) homeButton.hidden = false;
  panel.appendChild(heroControls);

  const modules = [
    ['pulse', 'Pulso de marcas'],
    ['reviews', 'Registro y comentarios'],
    ['companies', 'Empresas'],
    ['surveys', 'Encuestas'],
    ['comparator', 'Comparador'],
    ['companyDashboard', 'Mi empresa']
  ];

  const nav = document.createElement('nav');
  nav.className = 'module-top-nav';
  nav.setAttribute('aria-label', 'Módulos principales');
  modules.forEach(([target, label], index) => {
    if (target === 'comparator' && !isCompanyAccount()) return;
    if (target === 'companyDashboard' && !isCompanyAccount()) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `module-top-tab${target === moduleName ? ' active' : ''}`;
    button.dataset.viewTarget = target;
    button.style.setProperty('--module-cascade-index', String(index));
    button.setAttribute('aria-current', target === moduleName ? 'page' : 'false');
    setLocalizedNodeText(button, label);
    button.addEventListener('click', () => showModule(target, true));
    nav.appendChild(button);
  });
  panel.appendChild(nav);

  appShell.appendChild(panel);
  window.requestAnimationFrame(() => panel.classList.add('is-open'));
}

function restoreHeroControls() {
  const hero = document.getElementById('mainHero');
  const heroControls = document.getElementById('moduleTopPanel')?.querySelector('.hero-control-row');
  const homeButton = heroControls?.querySelector('#moduleHomeButton');
  if (homeButton) homeButton.hidden = true;
  if (hero && heroControls) hero.insertBefore(heroControls, hero.querySelector('.hero-copy'));
  document.getElementById('moduleTopPanel')?.remove();
}

function showModule(moduleName, shouldScroll = false) {
  if (!['pulse', 'reviews', 'companies', 'surveys', 'comparator', 'companyDashboard'].includes(moduleName)) return;
  if ((moduleName === 'companyDashboard' || moduleName === 'comparator') && !isCompanyAccount()) return;
  const activeModule = document.getElementById(`${moduleName}Module`);
  if (!activeModule) return;
  const container = document.querySelector('.container');
  const openModule = container && container.classList.contains('is-module-view')
    ? Array.from(document.querySelectorAll('.module-page')).find(module => !module.hidden)
    : null;
  if (openModule === activeModule) return;
  setModuleRailActive(document.getElementById('moduleSideNav'), moduleName);
  activateModule(moduleName, shouldScroll);
}

function activateModule(moduleName, shouldScroll) {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  const activeModule = document.getElementById(`${moduleName}Module`);
  if (!activeModule) return;
  const container = document.querySelector('.container');
  const hero = document.getElementById('mainHero');
  const openModule = container && container.classList.contains('is-module-view')
    ? Array.from(document.querySelectorAll('.module-page')).find(module => !module.hidden)
    : null;
  const isInitialPulseView = moduleName === 'pulse' && shouldScroll === false &&
    container && !container.classList.contains('is-module-view') && !openModule;
  if (hero && container) {
    if (!isInitialPulseView) {
      container.classList.add('is-module-view');
      document.body.classList.remove('main-hero-active');
      document.body.classList.add('module-view-active');
      hero.hidden = true;
    } else {
      document.body.classList.add('main-hero-active');
      document.body.classList.remove('module-view-active');
    }
    setAmbientHost(!isInitialPulseView);
  }
  if (isInitialPulseView) {
    document.querySelectorAll('.module-page').forEach(module => {
      module.hidden = true;
    });
  } else {
    document.querySelectorAll('.module-page').forEach(module => {
      module.hidden = module.id !== `${moduleName}Module`;
    });
    ensureModuleTopPanel(moduleName);
    ensureModuleDeckDock(moduleName);
  }
  document.querySelectorAll('.module-tab').forEach(tab => {
    const isActive = tab.dataset.viewTarget === moduleName;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
  updateNavigationIndicators();
  if (moduleName === 'pulse') {
    renderKPIs();
    renderBrandPulse();
  }
  if (moduleName === 'companies' && selectedCompany) renderCompanyProfile();
  if (moduleName === 'surveys') renderSurveys();
  if (moduleName === 'comparator') renderBenchmark();
  if (moduleName === 'companyDashboard') renderCompanyDashboard();
  animateModuleMetrics(activeModule);
}

function updateBrandFilters() {
  const container = document.getElementById('brandFilters');
  if (!container) return;
  container.replaceChildren();

  const brands = [...new Set(evaluations.map(item => item.brand))]
    .sort((a, b) => a.localeCompare(b, 'es'));
  const filters = ['Todas', ...brands];

  filters.forEach(brand => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'brand-pill';
    button.dataset.brandFilter = brand;
    button.textContent = brand;
    const isActive = brand === currentBrandFilter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    container.appendChild(button);
  });
  updateSlidingIndicator(container, '.brand-pill.active');

  const title = document.getElementById('commentsTitle');
  if (title) title.textContent = currentBrandFilter === 'Todas' ? 'Todas las empresas' : currentBrandFilter;
}

function getBenchmarkCompanies() {
  const byName = new Map();
  companies.forEach(company => {
    if (company.name) byName.set(company.name.toLocaleLowerCase(), company);
  });
  evaluations.forEach(review => {
    const key = review.brand.toLocaleLowerCase();
    if (!byName.has(key)) {
      byName.set(key, { name: review.brand, category: review.category });
    }
  });
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name, currentLanguage));
}

function populateBenchmarkSelect(select, availableCompanies, selectedName, otherName) {
  select.replaceChildren();
  const placeholder = document.createElement('option');
  placeholder.value = '';
  setLocalizedNodeText(placeholder, 'Selecciona una empresa');
  select.appendChild(placeholder);
  availableCompanies.forEach(company => {
    const option = document.createElement('option');
    option.value = company.name;
    option.textContent = company.name;
    option.disabled = company.name === otherName;
    select.appendChild(option);
  });
  select.value = selectedName;
  select.disabled = availableCompanies.length < 2;
}

function renderBenchmark() {
  const companyASelect = document.getElementById('benchmarkCompanyA');
  const companyBSelect = document.getElementById('benchmarkCompanyB');
  if (!companyASelect || !companyBSelect) return;
  if (!isCompanyAccount()) {
    document.getElementById('benchmarkResults').replaceChildren();
    return;
  }
  const availableCompanies = getBenchmarkCompanies();
  const names = availableCompanies.map(company => company.name);
  const previousA = companyASelect.value;
  const previousB = companyBSelect.value;
  const companyA = names.includes(previousA) ? previousA : (names[0] || '');
  const companyB = names.includes(previousB) && previousB !== companyA
    ? previousB
    : (names.find(name => name !== companyA) || '');

  populateBenchmarkSelect(companyASelect, availableCompanies, companyA, companyB);
  populateBenchmarkSelect(companyBSelect, availableCompanies, companyB, companyA);
  renderBenchmarkComparison(companyA, companyB, availableCompanies);
}

function getBenchmarkSnapshot(companyName, availableCompanies) {
  const company = (Array.isArray(availableCompanies) ? availableCompanies : [])
    .find(item => item && item.name === companyName);
  const companyReviews = (Array.isArray(evaluations) ? evaluations : []).filter(review =>
    review && typeof review.brand === 'string' &&
    review.brand.toLocaleLowerCase() === String(companyName || '').toLocaleLowerCase()
  );
  const analysis = analyzeCompanyForView(
    company,
    companyName,
    company && company.category || companyReviews[0] && companyReviews[0].category,
    companyReviews
  );
  const { signals } = analysis;
  return {
    name: companyName,
    category: analysis.company.category,
    score: signals.averageScore,
    reviewCount: signals.reviewCount,
    drivers: Object.fromEntries(consumerDriverDefinitions.map(driver => [
      driver.key,
      signals.driverByKey[driver.key] ? signals.driverByKey[driver.key].score : null
    ])),
    normalizedData: analysis.company
  };
}

function createBenchmarkMetricRow(label, key, companyA, companyB, isReviewVolume = false) {
  const valueA = isReviewVolume ? companyA.reviewCount
    : key === 'score' ? companyA.score : companyA.drivers[key];
  const valueB = isReviewVolume ? companyB.reviewCount
    : key === 'score' ? companyB.score : companyB.drivers[key];
  const hasValues = Number.isFinite(valueA) && Number.isFinite(valueB);
  const difference = hasValues ? valueA - valueB : null;
  const winner = difference > 0 ? 'a' : difference < 0 ? 'b' : '';
  const unit = isReviewVolume
    ? (Math.abs(difference) === 1 ? 'reseña' : 'reseñas')
    : (Math.abs(difference) === 1 ? 'punto' : 'puntos');
  const row = document.createElement('article');
  row.className = 'benchmark-metric';

  const heading = document.createElement('div');
  heading.className = 'benchmark-metric-heading';
  const title = document.createElement('h3');
  setLocalizedNodeText(title, label);
  const result = document.createElement('span');
  result.className = `benchmark-result${winner ? ` winner-${winner}` : ' is-tied'}`;
  if (!hasValues) {
    setLocalizedNodeText(result, 'Datos insuficientes para comparar');
  } else if (winner) {
    setLocalizedNodeText(result, 'Ventaja de {company} · +{difference} {unit}', {
      company: winner === 'a' ? companyA.name : companyB.name,
      difference: Math.abs(difference),
      unit: { translationKey: unit }
    });
  } else {
    setLocalizedNodeText(result, 'Empate');
  }
  heading.append(title, result);

  const values = document.createElement('div');
  values.className = 'benchmark-metric-values';
  const volumeScale = Math.max(companyA.reviewCount, companyB.reviewCount, 1);
  [
    { company: companyA, value: valueA, side: 'a' },
    { company: companyB, value: valueB, side: 'b' }
  ].forEach(item => {
    const side = document.createElement('div');
    side.className = `benchmark-value-side${winner === item.side ? ` is-winner winner-${item.side}` : ''}`;
    const company = document.createElement('span');
    company.className = 'benchmark-value-company';
    company.textContent = item.company.name;
    const value = document.createElement('strong');
    if (Number.isFinite(item.value)) {
      value.textContent = isReviewVolume ? String(item.value) : `${item.value}/100`;
    } else {
      setLocalizedNodeText(value, 'Sin datos');
    }
    side.append(company, value);
    const track = document.createElement('div');
    track.className = 'benchmark-value-track';
    const fill = document.createElement('div');
    fill.className = 'benchmark-value-fill';
    const barValue = Number.isFinite(item.value) ? item.value : 0;
    setProgressScale(fill, isReviewVolume ? barValue / volumeScale * 100 : barValue);
    track.appendChild(fill);
    side.appendChild(track);
    values.appendChild(side);
  });
  row.append(heading, values);
  return row;
}

function createBenchmarkRadar(companyA, companyB) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('class', 'benchmark-radar');
  svg.setAttribute('viewBox', '0 0 380 300');
  svg.setAttribute('role', 'img');
  setLocalizedAttribute(svg, 'aria-label', 'Gráfico radar comparativo de {companyA} y {companyB}', {
    companyA: companyA.name,
    companyB: companyB.name
  });
  const center = { x: 190, y: 145 };
  const radius = 92;
  const axes = [
    { key: 'score', label: 'Puntuación' },
    ...consumerDriverDefinitions.map(driver => ({ key: driver.key, label: driver.radarLabel }))
  ];
  const pointAt = (index, scale) => {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / axes.length;
    return {
      x: center.x + Math.cos(angle) * radius * scale,
      y: center.y + Math.sin(angle) * radius * scale
    };
  };
  const createPolygon = (className, values) => {
    const polygon = document.createElementNS(namespace, 'polygon');
    polygon.setAttribute('class', className);
    polygon.setAttribute('points', values.map((value, index) => {
      const point = pointAt(index, (Number.isFinite(value) ? value : 0) / 100);
      return `${point.x},${point.y}`;
    }).join(' '));
    return polygon;
  };

  for (let level = 0.2; level <= 1; level += 0.2) {
    const grid = document.createElementNS(namespace, 'polygon');
    grid.setAttribute('class', 'benchmark-radar-grid');
    grid.setAttribute('points', axes.map((_, index) => {
      const point = pointAt(index, level);
      return `${point.x},${point.y}`;
    }).join(' '));
    svg.appendChild(grid);
  }
  axes.forEach((axis, index) => {
    const point = pointAt(index, 1);
    const line = document.createElementNS(namespace, 'line');
    line.setAttribute('class', 'benchmark-radar-axis');
    line.setAttribute('x1', String(center.x));
    line.setAttribute('y1', String(center.y));
    line.setAttribute('x2', String(point.x));
    line.setAttribute('y2', String(point.y));
    svg.appendChild(line);
    const label = document.createElementNS(namespace, 'text');
    const labelPoint = pointAt(index, 1.2);
    label.setAttribute('x', String(labelPoint.x));
    label.setAttribute('y', String(labelPoint.y));
    label.setAttribute('text-anchor', labelPoint.x < center.x - 8 ? 'end' :
      labelPoint.x > center.x + 8 ? 'start' : 'middle');
    setLocalizedNodeText(label, axis.label);
    svg.appendChild(label);
  });
  const valuesFor = company => [
    Number.isFinite(company.score) ? company.score : 0,
    ...consumerDriverDefinitions.map(driver =>
      Number.isFinite(company.drivers[driver.key]) ? company.drivers[driver.key] : 0
    )
  ];
  svg.append(
    createPolygon('benchmark-radar-area company-a', valuesFor(companyA)),
    createPolygon('benchmark-radar-area company-b', valuesFor(companyB))
  );
  const chart = document.createElement('section');
  chart.className = 'card-box benchmark-visual';
  const chartHeading = document.createElement('div');
  chartHeading.className = 'module-chart-heading';
  const headingCopy = document.createElement('div');
  headingCopy.className = 'module-chart-heading-copy';
  const title = document.createElement('h3');
  setLocalizedNodeText(title, 'Mapa comparativo de desempeño');
  headingCopy.appendChild(title);
  chartHeading.appendChild(headingCopy);
  const legend = document.createElement('div');
  legend.className = 'benchmark-chart-legend';
  [companyA, companyB].forEach((company, index) => {
    const item = document.createElement('span');
    item.className = `benchmark-chart-legend-item company-${index === 0 ? 'a' : 'b'}`;
    item.textContent = company.name;
    legend.appendChild(item);
  });
  chart.append(chartHeading, svg, legend);
  return chart;
}

function createBenchmarkStrengthBalance(companyA, companyB) {
  const getCompanyStrength = company => {
    const scoreValues = [];
    if (Number.isFinite(company.score)) {
      scoreValues.push(Math.max(0, Math.min(100, company.score)));
    }
    const driverValues = consumerDriverDefinitions
      .map(driver => company.drivers[driver.key])
      .map(value => Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : null)
      .filter(value => Number.isFinite(value));
    if (!scoreValues.length && !driverValues.length) return null;
    const score = scoreValues.length
      ? scoreValues.reduce((total, value) => total + value, 0) / scoreValues.length
      : 0;
    const driverAverage = driverValues.length
      ? driverValues.reduce((total, value) => total + value, 0) / driverValues.length
      : 0;
    if (!scoreValues.length) return driverAverage;
    if (!driverValues.length) return score;
    return score * 0.45 + driverAverage * 0.55;
  };

  const strengthA = getCompanyStrength(companyA);
  const strengthB = getCompanyStrength(companyB);
  let percentageA;
  let percentageB;
  if (strengthA === null && strengthB === null) {
    percentageA = 50;
    percentageB = 50;
  } else if (strengthA === null) {
    percentageA = 0;
    percentageB = 100;
  } else if (strengthB === null) {
    percentageA = 100;
    percentageB = 0;
  } else if (strengthA + strengthB === 0) {
    percentageA = 50;
    percentageB = 50;
  } else {
    percentageA = Math.round(strengthA / (strengthA + strengthB) * 100);
    percentageB = 100 - percentageA;
  }
  percentageA = Number.isFinite(percentageA)
    ? Math.max(0, Math.min(100, percentageA))
    : 50;
  percentageB = Number.isFinite(percentageB)
    ? Math.max(0, Math.min(100, percentageB))
    : 100 - percentageA;

  const card = document.createElement('section');
  card.className = 'card-box benchmark-strength-balance';

  const heading = document.createElement('div');
  heading.className = 'benchmark-strength-heading';
  const title = document.createElement('h3');
  setLocalizedNodeText(title, 'Balance de fortaleza comparativa');
  const leader = percentageA === percentageB
    ? 'Empate competitivo'
    : `Ventaja: ${percentageA > percentageB ? companyA.name : companyB.name}`;
  const status = document.createElement('span');
  status.className = percentageA === percentageB
    ? 'is-tied'
    : `winner-${percentageA > percentageB ? 'a' : 'b'}`;
  setLocalizedNodeText(status, leader);
  heading.append(title, status);

  const labels = document.createElement('div');
  labels.className = 'benchmark-strength-labels';
  [
    { company: companyA, percentage: percentageA, side: 'a' },
    { company: companyB, percentage: percentageB, side: 'b' }
  ].forEach(item => {
    const label = document.createElement('div');
    label.className = `benchmark-strength-label company-${item.side}`;
    const name = document.createElement('strong');
    name.textContent = item.company.name;
    label.append(name);
    const percentage = document.createElement('small');
    percentage.textContent = `${item.percentage}%`;
    label.append(percentage);
    labels.appendChild(label);
  });

  const track = document.createElement('div');
  track.className = 'benchmark-strength-track is-sinusoidal';
  track.setAttribute('role', 'img');
  track.setAttribute('aria-label',
    `${companyA.name}: ${percentageA}% frente a ${companyB.name}: ${percentageB}%`
  );

  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('class', 'benchmark-strength-wave');
  svg.setAttribute('viewBox', '0 0 600 56');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const splitX = 600 * percentageA / 100;
  const centerY = 28;
  const amplitude = 1.8;
  const wavelength = 112;

  const buildWavePath = (fromX, toX, phase) => {
    if (toX - fromX < 0.5) return '';
    const step = 8;
    const points = [];
    for (let x = fromX; x <= toX; x += step) {
      const y = centerY + Math.sin((x / wavelength) * Math.PI * 2 - phase) * amplitude;
      points.push(`${points.length ? 'L' : 'M'} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    if (points.length) {
      const y = centerY + Math.sin((toX / wavelength) * Math.PI * 2 - phase) * amplitude;
      points.push(`L ${toX.toFixed(2)} ${y.toFixed(2)}`);
    }
    return points.join(' ');
  };

  const defs = document.createElementNS(namespace, 'defs');
  const clipPrefix = `benchmark-wave-${++benchmarkWaveSequence}`;
  const clipA = document.createElementNS(namespace, 'clipPath');
  clipA.id = `${clipPrefix}-a`;
  clipA.setAttribute('clipPathUnits', 'userSpaceOnUse');
  const clipRectA = document.createElementNS(namespace, 'rect');
  clipRectA.setAttribute('width', String(splitX));
  clipRectA.setAttribute('height', '56');
  clipA.appendChild(clipRectA);

  const clipB = document.createElementNS(namespace, 'clipPath');
  clipB.id = `${clipPrefix}-b`;
  clipB.setAttribute('clipPathUnits', 'userSpaceOnUse');
  const clipRectB = document.createElementNS(namespace, 'rect');
  clipRectB.setAttribute('x', String(splitX));
  clipRectB.setAttribute('width', String(600 - splitX));
  clipRectB.setAttribute('height', '56');
  clipB.appendChild(clipRectB);
  defs.append(clipA, clipB);

  const groupA = document.createElementNS(namespace, 'g');
  groupA.setAttribute('clip-path', `url(#${clipA.id})`);
  const pathA = document.createElementNS(namespace, 'path');
  pathA.setAttribute('class', 'benchmark-strength-wave-a');
  pathA.setAttribute('vector-effect', 'non-scaling-stroke');
  pathA.setAttribute('fill', 'none');
  pathA.setAttribute('stroke-linecap', 'round');
  pathA.setAttribute('stroke-linejoin', 'round');
  pathA.setAttribute('d', buildWavePath(-wavelength, 600 + wavelength, 0));
  groupA.appendChild(pathA);

  const groupB = document.createElementNS(namespace, 'g');
  groupB.setAttribute('clip-path', `url(#${clipB.id})`);
  const pathB = document.createElementNS(namespace, 'path');
  pathB.setAttribute('class', 'benchmark-strength-wave-b');
  pathB.setAttribute('vector-effect', 'non-scaling-stroke');
  pathB.setAttribute('fill', 'none');
  pathB.setAttribute('stroke-linecap', 'round');
  pathB.setAttribute('stroke-linejoin', 'round');
  pathB.setAttribute('d', buildWavePath(-wavelength, 600 + wavelength, 0));
  groupB.appendChild(pathB);

  svg.append(defs, groupA, groupB);
  track.appendChild(svg);

  const scale = document.createElement('div');
  scale.className = 'benchmark-strength-scale';
  scale.innerHTML = '<span>0%</span><span>100%</span>';

  card.append(heading, labels, track, scale);
  return card;
}

function renderBenchmarkComparison(companyAName, companyBName, availableCompanies) {
  const results = document.getElementById('benchmarkResults');
  if (!results) return;
  results.replaceChildren();
  if (availableCompanies.length < 2) {
    const empty = document.createElement('p');
    empty.className = 'empty-state card-box';
    setLocalizedNodeText(empty, 'No hay empresas suficientes para compararlas.');
    results.appendChild(empty);
    return;
  }
  if (!companyAName || !companyBName || companyAName === companyBName) return;

  const companyA = getBenchmarkSnapshot(companyAName, availableCompanies);
  const companyB = getBenchmarkSnapshot(companyBName, availableCompanies);
  const usedInsights = new Set();
  const comparison = StudioMCDAI.compareCompanies([
    companyA.normalizedData,
    companyB.normalizedData
  ], usedInsights);
  const metrics = [
    { key: 'score', label: 'Puntuación general' },
    { key: 'reviewCount', label: 'Volumen de reseñas', reviewVolume: true },
    ...consumerDriverDefinitions.map(driver => ({ key: driver.key, label: driver.label }))
  ];

  const companiesHeading = document.createElement('div');
  companiesHeading.className = 'benchmark-company-headings';
  [companyA, companyB].forEach((company, index) => {
    const heading = document.createElement('div');
    heading.className = `benchmark-company-heading company-${index === 0 ? 'a' : 'b'}`;
    const role = document.createElement('span');
    setLocalizedNodeText(role, index === 0 ? 'Empresa A' : 'Empresa B');
    const name = document.createElement('h3');
    name.textContent = company.name;
    heading.append(role, name);
    if (company.category) {
      const category = document.createElement('span');
      setLocalizedNodeText(category, company.category);
      heading.appendChild(category);
    }
    companiesHeading.appendChild(heading);
  });
  results.appendChild(companiesHeading);

  results.appendChild(createBenchmarkRadar(companyA, companyB));
  results.appendChild(createBenchmarkStrengthBalance(companyA, companyB));

  const comparisons = document.createElement('div');
  comparisons.className = 'benchmark-comparisons';
  metrics.forEach(metric => {
    comparisons.appendChild(createBenchmarkMetricRow(
      metric.label,
      metric.key,
      companyA,
      companyB,
      Boolean(metric.reviewVolume)
    ));
  });
  results.appendChild(comparisons);

  const diagnosisSection = document.createElement('section');
  diagnosisSection.className = 'card-box benchmark-diagnosis benchmark-diagnostic-module';
  const diagnosisTitle = document.createElement('h3');
  setLocalizedNodeText(diagnosisTitle, 'Diagnóstico comparativo');
  const diagnosisGrid = document.createElement('div');
  diagnosisGrid.className = 'benchmark-diagnosis-grid';
  comparison.companies.forEach((item, index) => {
    const companyDiagnosis = document.createElement('article');
    companyDiagnosis.className = `benchmark-diagnosis-company company-${index === 0 ? 'a' : 'b'}`;
    const companyName = document.createElement('h4');
    companyName.textContent = item.company.name;
    companyDiagnosis.appendChild(companyName);
    appendStructuredDiagnosis(companyDiagnosis, item.structuredDiagnosis);
    diagnosisGrid.appendChild(companyDiagnosis);
  });
  diagnosisSection.append(diagnosisTitle, diagnosisGrid);

  const differentialSection = document.createElement('section');
  differentialSection.className = 'benchmark-diagnostic-subsection benchmark-conclusion';
  const differentialTitle = document.createElement('h3');
  setLocalizedNodeText(differentialTitle, 'Ventajas, desventajas y análisis por empresa');
  const differentialCards = document.createElement('div');
  differentialCards.className = 'benchmark-conclusion-grid';
  [companyA, companyB].forEach((company, index) => {
    const opponent = index === 0 ? companyB : companyA;
    const side = index === 0 ? 'a' : 'b';
    const companyComparison = comparison.companies[index];
    const card = document.createElement('article');
    card.className = `benchmark-conclusion-card company-${side}`;
    const name = document.createElement('strong');
    name.textContent = company.name;
    card.appendChild(name);

    const advantageHeading = document.createElement('h4');
    setLocalizedNodeText(advantageHeading, 'Ventajas');
    const advantage = document.createElement('p');
    const advantageInsight = companyComparison.advantageInsight;
    if (companyComparison.relativeAdvantage) {
      setLocalizedNodeText(advantage, 'Lidera {metric} con {score}/100, una ventaja de {difference} puntos frente a la empresa comparada.', {
        metric: { translationKey: advantageInsight.metric },
        score: advantageInsight.value,
        difference: advantageInsight.difference
      });
    } else if (Number.isFinite(advantageInsight.value)) {
      setLocalizedNodeText(advantage, 'Mejor señal propia: {metric} ({score}/100); no supera una brecha comparable de forma concluyente.', {
        metric: { translationKey: advantageInsight.metric },
        score: advantageInsight.value
      });
    } else {
      setLocalizedNodeText(advantage, 'No hay una ventaja cuantificable con los datos disponibles.');
    }
    card.append(advantageHeading, advantage);
    if (advantageInsight.evidence) {
      const evidence = document.createElement('p');
      setLocalizedNodeText(evidence, 'Evidencia favorable en comentarios ({topic}): “{quote}”.', {
        topic: { translationKey: advantageInsight.topic },
        quote: advantageInsight.evidence
      });
      card.appendChild(evidence);
    }

    const disadvantageHeading = document.createElement('h4');
    setLocalizedNodeText(disadvantageHeading, 'Desventajas');
    const disadvantage = document.createElement('p');
    const vulnerability = companyComparison.vulnerabilityInsight;
    if (companyComparison.relativeWeakness) {
      setLocalizedNodeText(disadvantage, '{company} marca {score}/100 en {metric}, {difference} puntos por debajo de {opponent}.', {
        company: company.name,
        score: vulnerability.value,
        metric: { translationKey: vulnerability.metric },
        difference: vulnerability.difference,
        opponent: vulnerability.opponent || opponent.name
      });
    } else if (vulnerability.count > 0) {
      setLocalizedNodeText(disadvantage, 'El freno observado es {topic}: {count} de {sample} comentarios con texto son críticos.', {
        topic: { translationKey: vulnerability.topic },
        count: vulnerability.count,
        sample: companyComparison.signals.commentAnalysis.textCount
      });
    } else if (companyComparison.signals.weakestDriver) {
      setLocalizedNodeText(disadvantage, 'Dentro de su propio perfil, {driver} es el driver más bajo ({score}/100), aunque no queda por debajo de la otra empresa en una métrica comparable.', {
        driver: { translationKey: companyComparison.signals.weakestDriver.label },
        score: companyComparison.signals.weakestDriver.score
      });
    } else {
      setLocalizedNodeText(disadvantage, 'No se identificó un freno cuantificable; faltan datos comparables.');
    }
    card.append(disadvantageHeading, disadvantage);
    if (vulnerability.evidence) {
      const evidence = document.createElement('p');
      setLocalizedNodeText(evidence, 'La reseña que concreta este riesgo dice: “{quote}”.', {
        quote: vulnerability.evidence
      });
      card.appendChild(evidence);
    }

    const potentialHeading = document.createElement('h4');
    setLocalizedNodeText(potentialHeading, 'Posibles desventajas');
    const potentialDisadvantage = document.createElement('p');
    if (!company.reviewCount) {
      setLocalizedNodeText(
        potentialDisadvantage,
        index === 0
          ? 'La ausencia de reseñas impide validar su reputación inicial; su principal limitación es no contar con prueba pública para sostener una promesa de compra.'
          : 'No existe evidencia suficiente para confiar en su reputación: debe usar opiniones verificadas y referidos como primer mecanismo, no una afirmación general de calidad.'
      );
    } else if (company.reviewCount < opponent.reviewCount) {
      setLocalizedNodeText(
        potentialDisadvantage,
        index === 0
          ? 'Su volumen de {count} reseñas es menor que las {opponentCount} de {opponent}; una ventaja aparente podría depender de una muestra limitada y requiere validación con opiniones recientes.'
          : 'Con {count} opiniones frente a las {opponentCount} de {opponent}, su lectura tiene más incertidumbre; debe ampliar evidencia y evitar decisiones comerciales basadas en el promedio aislado.',
        {
          count: company.reviewCount,
          opponentCount: opponent.reviewCount,
          opponent: opponent.name
        }
      );
    } else {
      setLocalizedNodeText(
        potentialDisadvantage,
        index === 0
          ? 'Aunque el volumen disponible es suficiente para detectar tendencias, sus reseñas no prueban ventas ni participación; una buena percepción puede no convertirse en conversión si falla la oferta.'
          : 'Su base de opiniones no mide cuota de mercado ni recompra directa; puede aparentar fortaleza reputacional mientras pierde clientes por precio, disponibilidad o fricción operativa.'
      );
    }
    card.append(potentialHeading, potentialDisadvantage);
    const actionHeading = document.createElement('h4');
    setLocalizedNodeText(actionHeading, 'Plan diferencial recomendado');
    const actionList = document.createElement('ul');
    actionList.className = 'benchmark-executive-plan';
    companyComparison.differentiatedPlan.forEach(action => {
      const item = document.createElement('li');
      setLocalizedNodeText(item, action.template, action.values);
      actionList.appendChild(item);
    });
    if (!companyComparison.differentiatedPlan.length) {
      const item = document.createElement('li');
      setLocalizedNodeText(item, 'Aún no hay datos suficientes para recomendar una intervención específica.');
      actionList.appendChild(item);
    }
    card.append(actionHeading, actionList);
    differentialCards.appendChild(card);
  });
  differentialSection.append(differentialTitle, differentialCards);
  diagnosisSection.appendChild(differentialSection);

  const analysisA = comparison.companies[0];
  const analysisB = comparison.companies[1];
  const executive = document.createElement('section');
  executive.className = 'benchmark-diagnostic-subsection benchmark-executive';
  const executiveTitle = document.createElement('h3');
  setLocalizedNodeText(executiveTitle, 'Conclusión ejecutiva · Cómo superar al competidor');
  const executiveText = document.createElement('p');
  if (comparison.overallLeader) {
    setLocalizedNodeText(executiveText, '{leader} lidera el promedio combinado con {score}/100; la cifra orienta la posición, pero no sustituye ventas ni cuota de mercado.', {
      leader: comparison.overallLeader.company,
      score: comparison.overallLeader.score
    });
  } else if (comparison.overallTie) {
    setLocalizedNodeText(executiveText, 'El promedio combinado está empatado; la decisión debe basarse en las brechas por driver y en la fricción concreta que revelan los comentarios.');
  } else if (!analysisA.signals.hasEvidence || !analysisB.signals.hasEvidence) {
    setLocalizedNodeText(executiveText, 'La comparación todavía tiene datos incompletos. No declares un liderazgo; reúne reseñas y drivers comparables antes de decidir inversión.');
  } else {
    setLocalizedNodeText(executiveText, 'No hay suficiente cobertura común para declarar un liderazgo. Completa las métricas faltantes y valida el resultado con conversión y recompra.');
  }
  const executiveContext = document.createElement('p');
  const scoreA = Number.isFinite(analysisA.signals.averageScore) ? analysisA.signals.averageScore : '—';
  const scoreB = Number.isFinite(analysisB.signals.averageScore) ? analysisB.signals.averageScore : '—';
  setLocalizedNodeText(executiveContext, 'La calificación observada es {scoreA}/100 para {companyA} y {scoreB}/100 para {companyB}; hay {reviewsA} y {reviewsB} reseñas, respectivamente. Son señales de reputación, no una medición de ventas.', {
    companyA: companyA.name,
    companyB: companyB.name,
    scoreA,
    scoreB,
    reviewsA: companyA.reviewCount,
    reviewsB: companyB.reviewCount
  });
  const decisionList = document.createElement('ul');
  decisionList.className = 'benchmark-executive-plan';
  comparison.companies.forEach((item, index) => {
    const line = document.createElement('li');
    const vulnerability = item.vulnerabilityInsight;
    if (item.relativeWeakness) {
      const template = index % 2 === 0
        ? 'Decisión para {company}: cerrar primero la brecha de {difference} puntos en {metric} ante {opponent}; prueba una mejora acotada en un punto del recorrido y amplía solo si mejora el indicador sin deteriorar conversión o calificación.'
        : 'La prioridad competitiva de {company} es recuperar {difference} puntos en {metric} frente a {opponent}; observa {topic} y valida una mejora antes de ampliar recursos.';
      setLocalizedNodeText(line, template, {
        company: item.company.name,
        difference: item.relativeWeakness.difference,
        metric: { translationKey: item.relativeWeakness.label },
        opponent: item.relativeWeakness.opponent,
        topic: { translationKey: vulnerability.topic || 'el recorrido de compra' }
      });
    } else if (item.relativeAdvantage) {
      const template = index % 2 === 0
        ? 'Decisión para {company}: defender {metric}, donde aventaja por {difference} puntos; enfoca la próxima prueba en {topic} y confirma su efecto en conversión. Mantén el mismo público y periodo para distinguir una ventaja sostenible de una variación de muestra.'
        : 'Para sostener su diferencial, {company} debe retener {metric} (+{difference} puntos) y comprobar si {topic} mejora conversión con el mismo público y periodo.';
      setLocalizedNodeText(line, template, {
        company: item.company.name,
        metric: { translationKey: item.relativeAdvantage.label },
        difference: item.relativeAdvantage.advantage,
        topic: { translationKey: vulnerability.topic || (item.signals.weakestDriver && item.signals.weakestDriver.label) || 'la experiencia' }
      });
    } else {
      const template = index % 2 === 0
        ? 'Decisión para {company}: no ampliar inversión hasta validar {topic} con una muestra comparable y un KPI comercial; fija ahora una línea base de conversión y recompra para decidir el siguiente ciclo.'
        : 'En {company}, congela la ampliación de gasto y establece una referencia comparable de {topic}; decide tras observar conversión y recompra en el próximo ciclo.';
      setLocalizedNodeText(line, template, {
        company: item.company.name,
        topic: { translationKey: vulnerability.topic || (item.signals.weakestDriver && item.signals.weakestDriver.label) || 'la experiencia' }
      });
    }
    decisionList.appendChild(line);
  });
  executive.append(executiveTitle, executiveText, executiveContext, decisionList);
  diagnosisSection.appendChild(executive);

  const strategicClose = document.createElement('section');
  strategicClose.className = 'benchmark-diagnostic-subsection benchmark-strategic-close';
  const strategicCloseTitle = document.createElement('h3');
  setLocalizedNodeText(strategicCloseTitle, 'Cierre estratégico');
  const strategicCloseGrid = document.createElement('div');
  strategicCloseGrid.className = 'benchmark-strategic-close-grid';
  const benchmarkCompanyItems = comparison.companies;
  benchmarkCompanyItems.forEach((item, index) => {
    const opponent = benchmarkCompanyItems[index === 0 ? 1 : 0];
    strategicCloseGrid.appendChild(
      createBenchmarkStrategicSummary(item, opponent, index)
    );
  });
  strategicClose.append(strategicCloseTitle, strategicCloseGrid);
  diagnosisSection.appendChild(strategicClose);
  results.appendChild(diagnosisSection);
  animateUiEntry(results);
}

function renderAll() {
  renderKPIs();
  renderBrandPulse();
  updateBrandFilters();
  renderTable();
  renderReviewRatingSummary();
  renderBenchmark();
  if (selectedCompany) renderCompanyProfile();
  renderSurveys();
  renderCompanyDashboard();
  const container = document.querySelector('.container');
  const activeModule = container && container.classList.contains('is-module-view')
    ? Array.from(document.querySelectorAll('.module-page')).find(module => !module.hidden)
    : null;
  if (activeModule) animateModuleMetrics(activeModule);
}

function collectBrandPulseMetrics() {
  const reviews = [];
  (Array.isArray(evaluations) ? evaluations : []).forEach(review => {
    if (!review || typeof review.brand !== 'string' || !review.brand.trim() ||
        review.score === null || review.score === undefined || review.score === '') {
      return;
    }
    const score = Number(review.score);
    if (!Number.isFinite(score) || score < 0 || score > 100) return;
    const sentiment = ['Positivo', 'Neutral', 'Negativo'].includes(review.sentiment)
      ? review.sentiment
      : score >= 80 ? 'Positivo' : score >= 60 ? 'Neutral' : 'Negativo';
    reviews.push({
      ...review,
      brand: review.brand.trim(),
      score,
      sentiment
    });
  });

  const brandMap = new Map();
  const ensureBrand = (brand, category) => {
    if (!brandMap.has(brand)) {
      brandMap.set(brand, {
        brand,
        category,
        scoreTotal: 0,
        count: 0,
        sentiments: { Positivo: 0, Neutral: 0, Negativo: 0 }
      });
    } else if (!brandMap.get(brand).category && category) {
      brandMap.get(brand).category = category;
    }
    return brandMap.get(brand);
  };

  (Array.isArray(companies) ? companies : []).forEach(company => {
    if (company && typeof company.name === 'string' && company.name.trim()) {
      ensureBrand(company.name.trim(), company.category);
    }
  });
  reviews.forEach(review => {
    const brand = ensureBrand(review.brand, review.category);
    brand.scoreTotal += review.score;
    brand.count += 1;
    brand.sentiments[review.sentiment] += 1;
  });

  const totalScore = reviews.reduce((total, review) => total + review.score, 0);
  const positiveCount = reviews.filter(review => review.sentiment === 'Positivo').length;
  let leader = '-';
  let leaderAverage = -1;
  brandMap.forEach(brand => {
    if (!brand.count) return;
    const average = brand.scoreTotal / brand.count;
    if (average > leaderAverage) {
      leader = brand.brand;
      leaderAverage = average;
    }
  });

  return {
    reviews,
    brandMap,
    total: reviews.length,
    averageScore: reviews.length ? Math.round(totalScore / reviews.length) : 0,
    positivePercent: reviews.length ? Math.round((positiveCount / reviews.length) * 100) : 0,
    leader,
    leaderScore: leaderAverage >= 0 ? Math.round(leaderAverage) : 0
  };
}

function renderKPIs() {
  const metrics = collectBrandPulseMetrics();
  const total = metrics.total;
  const totalEl = document.getElementById('kpi-total');
  if (totalEl) totalEl.textContent = total;

  if (total === 0) {
    document.getElementById('kpi-score').textContent = '0/100';
    document.getElementById('kpi-positive').textContent = '0%';
    document.getElementById('kpi-leader').textContent = '-';
    setLocalizedNodeText(document.getElementById('kpi-leader-score'), '{score}/100 promedio', { score: 0 });
    return;
  }

  document.getElementById('kpi-score').textContent = `${metrics.averageScore}/100`;
  document.getElementById('kpi-positive').textContent = `${metrics.positivePercent}%`;
  document.getElementById('kpi-leader').textContent = metrics.leader;
  setLocalizedNodeText(document.getElementById('kpi-leader-score'), '{score}/100 promedio', {
    score: metrics.leaderScore
  });
}

function renderBrandPulse() {
  const container = document.getElementById('brandPulseContainer');
  if (!container) return;
  container.innerHTML = '';
  const { brandMap } = collectBrandPulseMetrics();
  const brandList = Array.from(brandMap.values()).map(item => {
    const avg = item.count ? Math.round(item.scoreTotal / item.count) : 0;
    const posPct = item.count
      ? Math.round((item.sentiments.Positivo / item.count) * 100)
      : 0;
    return {
      brand: item.brand,
      category: item.category,
      avg,
      count: item.count,
      posPct,
      sentiments: item.sentiments
    };
  }).sort((a, b) => b.avg - a.avg);

  brandList.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'brand-pulse-item pulse-brand-button';
    card.dataset.brand = item.brand;
    setLocalizedAttribute(card, 'aria-label', 'Abrir empresa {brand}, calificación {score} de 100', {
      brand: item.brand,
      score: item.avg
    });
    const header = document.createElement('span');
    header.className = 'brand-pulse-header';
    const meta = document.createElement('span');
    meta.className = 'brand-meta-left';
    const name = document.createElement('strong');
    name.textContent = item.brand;
    const category = document.createElement('span');
    setLocalizedNodeText(category, item.category);
    meta.append(name, category);
    const identity = document.createElement('span');
    identity.className = 'brand-pulse-identity';
    identity.append(
      createCompanyLogoElement({ name: item.brand, category: item.category }, 'brand-pulse-logo'),
      meta
    );
    const stats = document.createElement('span');
    stats.className = 'brand-meta-right';
    const score = document.createElement('strong');
    score.className = `brand-score-badge ${item.avg >= 70 ? 'score-good' : item.avg >= 50 ? 'score-medium' : 'score-low'}`;
    score.textContent = `${item.avg}`;
    const summary = document.createElement('span');
    summary.className = 'brand-subtext';
    setLocalizedNodeText(
      summary,
      item.count === 1 ? '1 reseña · {percent}% positivas' : '{count} reseñas · {percent}% positivas',
      { count: item.count, percent: item.posPct }
    );
    stats.append(score, summary);
    header.append(identity, stats);
    const chart = document.createElement('span');
    chart.className = 'sentiment-chart';
    ['Positivo', 'Neutral', 'Negativo'].forEach(sentiment => {
      const count = item.sentiments[sentiment];
      const bar = document.createElement('span');
      bar.className = `sentiment-bar sentiment-${sentiment}`;
      bar.style.height = `${item.count ? Math.max(8, Math.round((count / item.count) * 100)) : 8}%`;
      setLocalizedAttribute(bar, 'aria-label', '{sentiment}: {count}', {
        sentiment: { translationKey: sentiment },
        count
      });
      chart.appendChild(bar);
    });
    const chartCaption = document.createElement('span');
    chartCaption.className = 'chart-caption';
    setLocalizedNodeText(
      chartCaption,
      item.count ? 'Sentimiento de clientes · {score}/100' : 'Aún no hay reseñas',
      { score: item.avg }
    );
    card.append(header, chart, chartCaption);
    container.appendChild(card);
  });
  animateUiEntry(container);
}

const companyLogos = {
  'Inversiones C&J': { icon: 'fashion', theme: 'logo-fashion' },
  'Andes Tech': { icon: 'technology', theme: 'logo-tech' },
  'Lumière Café': { icon: 'cafe', theme: 'logo-cafe' },
  'Nova Fit': { icon: 'fitness', theme: 'logo-fit' },
  'Verde Market': { icon: 'market', theme: 'logo-market' },
  'Aura Skin': { icon: 'beauty', theme: 'logo-beauty' },
  'Pulse Mobile': { icon: 'mobile', theme: 'logo-mobile' },
  'Servipallet': { icon: 'logistics', theme: 'logo-logistics' }
};

const companyLogoThemeByIcon = {
  fashion: 'logo-fashion',
  technology: 'logo-tech',
  cafe: 'logo-cafe',
  fitness: 'logo-fit',
  market: 'logo-market',
  beauty: 'logo-beauty',
  mobile: 'logo-mobile',
  logistics: 'logo-logistics',
  jewelry: 'logo-jewelry',
  design: 'logo-design',
  food: 'logo-food',
  company: 'logo-default'
};

const companyLogoIconOptions = [
  { value: '', label: 'Logo de mi categoría' },
  { value: 'cafe', label: 'Café' },
  { value: 'jewelry', label: 'Joyas' },
  { value: 'fitness', label: 'Deportes' },
  { value: 'design', label: 'Gráfica y diseño' },
  { value: 'food', label: 'Alimentos' },
  { value: 'market', label: 'Retail' },
  { value: 'fashion', label: 'Moda' },
  { value: 'technology', label: 'Tecnología' },
  { value: 'beauty', label: 'Belleza' },
  { value: 'mobile', label: 'Móviles' },
  { value: 'logistics', label: 'Logística' },
  { value: 'company', label: 'Otro negocio' }
];

const logoBackgroundOptions = [
  { value: 0, label: 'Color de marca' },
  { value: 1, label: 'Azul' },
  { value: 2, label: 'Marrón' },
  { value: 3, label: 'Rojo' },
  { value: 4, label: 'Rosa' },
  { value: 5, label: 'Morado' },
  { value: 6, label: 'Verde' },
  { value: 7, label: 'Gris' },
  { value: 8, label: 'Naranja' }
];

const categoryLogoStyles = {
  'Tecnología': { icon: 'technology', theme: 'logo-tech' },
  'Belleza': { icon: 'beauty', theme: 'logo-beauty' },
  'Moda': { icon: 'fashion', theme: 'logo-fashion' },
  'Alimentos y bebidas': { icon: 'cafe', theme: 'logo-cafe' },
  'Café': { icon: 'cafe', theme: 'logo-cafe' },
  'Joyería': { icon: 'jewelry', theme: 'logo-jewelry' },
  'Joyas': { icon: 'jewelry', theme: 'logo-jewelry' },
  'Gráfica y diseño': { icon: 'design', theme: 'logo-design' },
  'Alimentos': { icon: 'food', theme: 'logo-food' },
  'Deportes': { icon: 'fitness', theme: 'logo-fit' },
  'Retail': { icon: 'market', theme: 'logo-market' },
  'Logística': { icon: 'logistics', theme: 'logo-logistics' },
  'Otra': { icon: 'company', theme: 'logo-default' }
};

let logoIllustrationSequence = 0;

const logoIllustrationPalettes = {
  fashion: { light: '#fff5f9', mid: '#f6d4e1', deep: '#d786a1', accent: '#ffd8e6' },
  technology: { light: '#f1f8ff', mid: '#c8e2ff', deep: '#759bd5', accent: '#8ce8d2' },
  cafe: { light: '#fff7ed', mid: '#f2d7b4', deep: '#c18b5c', accent: '#e5b983' },
  fitness: { light: '#effff6', mid: '#c0eed5', deep: '#6db88a', accent: '#a8e8c1' },
  market: { light: '#f3fff2', mid: '#d5eec5', deep: '#73b47b', accent: '#bee89d' },
  beauty: { light: '#fff2fa', mid: '#f5d1e8', deep: '#d681b0', accent: '#f6badc' },
  mobile: { light: '#effcff', mid: '#c5f2fb', deep: '#58a6bb', accent: '#97e9f4' },
  logistics: { light: '#f5f0ff', mid: '#dacdfa', deep: '#a18ad4', accent: '#d0c0f7' },
  jewelry: { light: '#f7f3ff', mid: '#ddd2ff', deep: '#a18ad4', accent: '#ccb7ff' },
  design: { light: '#fff8e8', mid: '#f7dfa4', deep: '#c8983d', accent: '#f2c86e' },
  food: { light: '#fff8e9', mid: '#f4dfb2', deep: '#c9963f', accent: '#f1cd7a' },
  company: { light: '#f6f2ff', mid: '#ddd3fa', deep: '#916fe0', accent: '#c9b8ff' }
};

function createCompanyLogoIllustration(iconName) {
  const illustrationId = `${iconName}-${++logoIllustrationSequence}`;
  const palette = logoIllustrationPalettes[iconName] || logoIllustrationPalettes.company;
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', '0 0 64 64');
  svg.setAttribute('class', 'logo-illustration');
  svg.setAttribute('aria-hidden', 'true');

  const createNode = (name, attributes) => {
    const node = document.createElementNS(namespace, name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  };
  const defs = createNode('defs', {});
  const gradient = createNode('linearGradient', {
    id: `logo-object-${illustrationId}`,
    x1: '0',
    y1: '0',
    x2: '1',
    y2: '1'
  });
  gradient.append(
    createNode('stop', { offset: '0%', 'stop-color': palette.light }),
    createNode('stop', { offset: '58%', 'stop-color': palette.mid }),
    createNode('stop', { offset: '100%', 'stop-color': palette.deep })
  );
  const shadow = createNode('filter', {
    id: `logo-shadow-${illustrationId}`,
    x: '-30%',
    y: '-30%',
    width: '160%',
    height: '170%'
  });
  shadow.appendChild(createNode('feDropShadow', {
    dx: '0',
    dy: '2',
    stdDeviation: '1.6',
    'flood-color': '#16102a',
    'flood-opacity': '0.42'
  }));
  defs.append(gradient, shadow);
  svg.appendChild(defs);

  const drawing = createNode('g', {
    filter: `url(#logo-shadow-${illustrationId})`,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  const line = (x1, y1, x2, y2, color = '#fff', width = 2.5) => createNode('line', {
    x1, y1, x2, y2, stroke: color, 'stroke-width': width
  });
  const path = (d, fill = 'none', stroke = '#fff', width = 2.5) => createNode('path', {
    d, fill, stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  const rect = (x, y, width, height, rx = 3, fill = `url(#logo-object-${illustrationId})`, stroke = '#fff') => createNode('rect', {
    x, y, width, height, rx, fill, stroke, 'stroke-width': '2'
  });
  const circle = (cx, cy, r, fill = palette.accent, stroke = '#fff') => createNode('circle', {
    cx, cy, r, fill, stroke, 'stroke-width': '1.5'
  });

  if (iconName === 'fashion') {
    drawing.append(
      path('M30 22c-2-4 0-7 4-7 3 0 5 2 4 5-.3 1.4-1.4 2.5-3 3'),
      path('M33 23 14 34h38L33 23Z', 'url(#logo-object-fashion)'),
      path('m24 34-4 7 7 3 2 12h10l2-12 7-3-4-7-8 4h-4z', 'url(#logo-object-fashion)'),
      line(29, 43, 35, 43, '#d786a1', 1.8)
    );
  } else if (iconName === 'technology') {
    drawing.append(
      rect(14, 14, 36, 12, 3),
      rect(14, 29, 36, 12, 3),
      rect(14, 44, 36, 8, 2),
      circle(21, 20, 1.5, '#73e0c3'),
      circle(21, 35, 1.5, '#73e0c3'),
      line(28, 20, 43, 20, '#7895c6', 1.5),
      line(28, 35, 43, 35, '#7895c6', 1.5)
    );
  } else if (iconName === 'cafe') {
    drawing.append(
      path('M24 13c-4-4 3-5 0-9M34 13c-4-4 3-5 0-9', 'none', '#fff', 2),
      path('M15 22h31l-3 25a5 5 0 0 1-5 4H23a5 5 0 0 1-5-4z', 'url(#logo-object-cafe)'),
      path('M46 28h5a6 6 0 0 1 0 12h-9', 'none', '#fff', 3),
      path('M12 54h38', 'none', '#fff', 3),
      path('M23 30c5-4 12-4 17 0-5 4-12 4-17 0Z', '#c18b5c', '#fff', 1.5)
    );
  } else if (iconName === 'fitness') {
    drawing.append(
      rect(28, 28, 8, 8, 2, '#fff'),
      rect(18, 19, 8, 26, 3),
      rect(38, 19, 8, 26, 3),
      rect(11, 24, 6, 16, 2, palette.accent),
      rect(47, 24, 6, 16, 2, palette.accent),
      line(19, 22, 25, 22, '#d9e8ff', 1.2),
      line(39, 22, 45, 22, '#d9e8ff', 1.2)
    );
  } else if (iconName === 'market') {
    drawing.append(
      path('M17 25h30l-3 28H20z', 'url(#logo-object-market)'),
      path('M24 26v-5a8 8 0 0 1 16 0v5', 'none', '#fff', 3),
      path('M31 43c-1-8 4-15 13-17 0 9-4 16-13 17Z', '#a8e7ae', '#fff', 1.8),
      path('M31 44c-3-5-7-7-12-7 1 6 5 10 12 11', '#e4f6b9', '#fff', 1.8),
      line(31, 47, 39, 31, '#4d9b66', 1.5)
    );
  } else if (iconName === 'beauty') {
    drawing.append(
      rect(24, 23, 18, 29, 4),
      rect(28, 16, 10, 7, 2, '#ffd5ee'),
      rect(30, 11, 6, 5, 1, '#fff'),
      path('M20 31h26v12H20z', '#e8a9cf', '#fff', 1.5),
      circle(33, 37, 3, '#fff', '#d681b0')
    );
  } else if (iconName === 'mobile') {
    drawing.append(
      rect(19, 8, 26, 48, 6, '#182b48'),
      rect(22, 13, 20, 36, 3, 'url(#logo-object-mobile)', '#a9eaff'),
      path('M25 35 31 27l5 5 5-9v17H25z', '#d4f4ff', '#fff', 1.2),
      line(28, 11, 36, 11, '#d9e8ff', 1.2),
      circle(32, 52, 1.6, '#d9e8ff')
    );
  } else if (iconName === 'logistics') {
    drawing.append(
      path('M14 25 31 16l19 9-18 10z', 'url(#logo-object-logistics)'),
      path('M14 25v20l18 10V35z', '#e8dcff', '#fff', 2),
      path('M32 35v20l18-10V25z', '#b9a2e8', '#fff', 2),
      line(32, 35, 32, 54, '#8064b6', 1.5),
      line(21, 48, 43, 48, '#fff', 2),
      line(18, 53, 46, 53, palette.accent, 2.5)
    );
  } else if (iconName === 'jewelry') {
    drawing.append(
      path('M17 24 24 14h16l7 10-15 29z', '#c8b7ff', '#fff', 2.3),
      path('m17 24 15 29 15-29z', '#e9dcff', '#fff', 2),
      line(24, 14, 27, 24, '#fff', 1.5),
      line(40, 14, 37, 24, '#fff', 1.5),
      line(27, 24, 37, 24, '#fff', 1.5)
    );
  } else if (iconName === 'design') {
    drawing.append(
      path('M15 44 43 16a5 5 0 0 1 7 7L22 51l-9 2z', palette.accent, '#fff', 2),
      line(17, 43, 25, 51, '#fff', 1.8),
      path('M14 13h13M14 18h8M44 43v9M49 47h-9', 'none', '#fff', 2)
    );
  } else if (iconName === 'food') {
    drawing.append(
      circle(34, 34, 17, '#fff2d5'),
      circle(34, 34, 11, palette.accent, '#fff'),
      path('M14 16v18M10 16v8M18 16v8M14 34v18', 'none', '#fff', 2),
      path('M50 16v36M46 16c0 8 8 8 8 0', 'none', '#fff', 2)
    );
  } else {
    drawing.append(
      rect(15, 20, 34, 32, 4),
      path('M24 20v-4h16v4', 'none', '#fff', 2.5),
      line(15, 31, 49, 31, '#7b63bd', 2),
      circle(32, 36, 3, palette.accent)
    );
  }
  svg.appendChild(drawing);
  return svg;
}

function getCompanyLogoStyle(company) {
  const style = company && companyLogos[company.name]
    ? companyLogos[company.name]
    : company && categoryLogoStyles[company.category]
      ? categoryLogoStyles[company.category]
      : categoryLogoStyles.Otra;
  const variant = Number(company && company.logo_variant);
  const selectedIcon = company && companyLogoThemeByIcon[company.logo_icon]
    ? company.logo_icon
    : '';
  return {
    ...style,
    icon: selectedIcon || style.icon,
    theme: selectedIcon ? companyLogoThemeByIcon[selectedIcon] : style.theme,
    variant: Number.isInteger(variant) && variant >= 0 && variant <= 8 ? variant : 0
  };
}

function createCompanyLogoElement(company, extraClass = '') {
  const config = getCompanyLogoStyle(company);
  const logo = document.createElement('span');
  logo.className = `company-logo ${config.theme} logo-variant-${config.variant} ${extraClass}`.trim();
  logo.setAttribute('role', 'img');
  if (company && company.name) {
    setLocalizedAttribute(logo, 'aria-label', 'Logo de {company}', { company: company.name });
  } else {
    setLocalizedAttribute(logo, 'aria-label', 'Logo de la empresa');
  }
  if (company && company.logo_url) {
    logo.classList.add('has-uploaded-image');
    const image = document.createElement('img');
    image.src = company.logo_url;
    image.alt = '';
    image.loading = 'lazy';
    logo.appendChild(image);
  } else {
    logo.appendChild(createCompanyLogoIllustration(config.icon));
  }
  return logo;
}

const companyDescriptions = {
  'Inversiones C&J': 'Inversiones C&J participa en el sector de moda y comercio textil, con una propuesta centrada en prendas, variedad de estilos y disponibilidad de tallas. En las opiniones registradas, los clientes valoran la calidad de los materiales, la presentación de los pedidos y la puntualidad de algunas entregas. Como oportunidades de mejora se repiten la precisión de las guías de tallas, la reposición de referencias agotadas y la comunicación cuando ocurre un cambio o retraso en el envío. Su desempeño combina experiencias favorables con casos que muestran la importancia de hacer más ágil la atención posventa.',
  'Andes Tech': 'Andes Tech ofrece productos y soluciones de tecnología, incluidos servidores y componentes de red. Las reseñas disponibles resaltan el rendimiento de los equipos, la garantía y el acompañamiento para elegir componentes compatibles. También aparecen comentarios sobre cambios de precio, información técnica que podría ser más completa y tiempos de respuesta o seguimiento que no siempre cumplen las expectativas. La reputación observada es favorable en calidad y asesoría, con espacio para fortalecer la transparencia comercial y el soporte después de la compra.',
  'Lumière Café': 'Lumière Café es una cafetería orientada a café especial y repostería artesanal, donde el producto, la atención y el ambiente forman parte central de la visita. Los clientes destacan el sabor del café, la frescura de las tortas y la comodidad del espacio. Las reseñas también señalan oportunidades relacionadas con la rapidez del servicio, la precisión de los pedidos y la disponibilidad de mesas limpias durante las horas de mayor movimiento. Su experiencia resulta más consistente cuando el equipo puede mantener el mismo nivel de atención en los periodos de alta demanda.',
  'Nova Fit': 'Nova Fit ofrece servicios de gimnasio y entrenamiento con acceso a máquinas, clases y acompañamiento para distintos niveles. Las opiniones positivas valoran el estado de los equipos, la limpieza y la orientación inicial del personal. Entre los aspectos por mejorar figuran la ocupación de las instalaciones y las clases en horas pico, además de la claridad de los procesos para cancelar o modificar una membresía. La reputación se construye principalmente alrededor de la experiencia en el centro y la facilidad para gestionar los servicios.',
  'Verde Market': 'Verde Market es un comercio minorista centrado en productos de mercado, alimentos frescos y alternativas locales u orgánicas. Los comentarios favorables mencionan la variedad, la organización de algunas secciones y la posibilidad de encontrar productos frescos. Otras reseñas identifican faltantes al final del día, etiquetas poco visibles y filas lentas en caja. El desempeño percibido depende especialmente de mantener la disponibilidad de inventario y una atención fluida durante las horas de mayor afluencia.',
  'Aura Skin': 'Aura Skin es una marca de belleza enfocada en el cuidado de la piel y productos para incorporar a rutinas cotidianas. Entre los puntos mejor valorados aparecen la textura y absorción de las cremas, el empaque y la orientación para elegir productos. Algunas personas piden instrucciones de uso más completas, mayor claridad sobre ingredientes y alternativas para quienes prefieren productos sin fragancia. Las reseñas reflejan una buena recepción de la experiencia de producto, junto con oportunidades para ampliar la información y las opciones disponibles.',
  'Pulse Mobile': 'Pulse Mobile participa en el mercado de dispositivos móviles, con experiencias de cliente asociadas al uso diario, la pantalla, la cámara, la batería y el software. Las reseñas favorables valoran la autonomía durante la jornada, la facilidad de uso de la cámara y la comodidad del diseño. Entre las observaciones neutrales y negativas se mencionan demoras en algunas aplicaciones, opciones limitadas de almacenamiento y dudas de configuración o garantía que requieren mejor acompañamiento. Su reputación depende tanto del hardware como de la estabilidad del software y la calidad del soporte.',
  'Servipallet': 'Servipallet ofrece servicios logísticos y soluciones de pallets, como reparación, preparación de materiales y despacho para operaciones de almacenamiento y transporte. Los clientes destacan la uniformidad de los pallets, el cumplimiento de condiciones acordadas y la calidad de algunas reparaciones. Las oportunidades de mejora se relacionan con confirmar fechas y horarios con anticipación, acelerar la cotización y mantener informados a los clientes ante cambios en la entrega. La percepción general valora la calidad del trabajo y también la importancia de una coordinación logística predecible.'
};

const companyDescriptionTranslations = {
  en: {
    'Inversiones C&J': 'Inversiones C&J operates in fashion and textile retail, offering garments, a variety of styles, and a range of sizes. In the reviews on file, customers value material quality, order presentation, and the punctuality of some deliveries. Recurring areas for improvement include more accurate size guides, restocking sold-out items, and clearer communication when shipments change or are delayed. Its performance includes positive experiences as well as cases that highlight the need for faster after-sales service.',
    'Andes Tech': 'Andes Tech offers technology products and solutions, including servers and network components. Available reviews highlight equipment performance, warranty coverage, and guidance on selecting compatible components. They also mention price changes, technical information that could be more complete, and response or follow-up times that do not always meet expectations. Its reputation is positive for quality and advice, with room to improve commercial transparency and post-purchase support.',
    'Lumière Café': 'Lumière Café is a coffee shop focused on specialty coffee and artisan pastries, where the products, service, and atmosphere are central to the visit. Customers praise the coffee flavor, the freshness of the cakes, and the comfortable setting. Reviews also point to opportunities to improve service speed, order accuracy, and the availability of clean tables during busy periods. The experience is more consistent when the team can maintain the same level of service during peak hours.',
    'Nova Fit': 'Nova Fit offers gym and training services, with access to equipment, classes, and guidance for different fitness levels. Positive reviews value the condition of the equipment, cleanliness, and the staff’s initial guidance. Areas for improvement include crowding and peak-hour classes, as well as clearer processes for canceling or changing a membership. Its reputation is shaped mainly by the in-club experience and how easy it is to manage services.',
    'Verde Market': 'Verde Market is a retailer focused on groceries, fresh food, and local or organic options. Positive comments mention the variety, the organization of some sections, and the availability of fresh products. Other reviews point to items being out of stock late in the day, labels that are hard to see, and slow checkout lines. Perceived performance depends especially on keeping products in stock and providing smooth service during busy periods.',
    'Aura Skin': 'Aura Skin is a beauty brand focused on skincare and products for everyday routines. The texture and absorption of its creams, packaging, and guidance on choosing products are among the most highly rated aspects. Some customers ask for more complete directions, clearer ingredient information, and fragrance-free options. Reviews reflect a positive response to the product experience, along with opportunities to expand the information and options available.',
    'Pulse Mobile': 'Pulse Mobile operates in the mobile-device market, with customer experiences shaped by everyday use, the display, camera, battery, and software. Positive reviews value all-day battery life, the camera’s ease of use, and the comfortable design. Neutral and negative comments mention delays in some applications, limited storage options, and setup or warranty questions that need better support. Its reputation depends on both hardware and software stability, as well as support quality.',
    'Servipallet': 'Servipallet provides logistics services and pallet solutions, including repairs, material preparation, and dispatch for storage and transport operations. Customers value pallet consistency, adherence to agreed terms, and the quality of some repairs. Opportunities for improvement include confirming dates and times in advance, speeding up quotes, and keeping customers informed about delivery changes. Overall perception values the quality of the work as well as the importance of predictable logistics coordination.'
  },
  'zh-CN': {
    'Inversiones C&J': 'Inversiones C&J 从事时尚和纺织品零售，提供服装、多种风格和不同尺码。现有评价中，顾客认可材料质量、订单包装以及部分配送的准时性。反复出现的改进建议包括提高尺码指南的准确性、补充售罄商品，以及在发货变更或延误时加强沟通。整体表现既有良好体验，也反映出加快售后服务的重要性。',
    'Andes Tech': 'Andes Tech 提供科技产品和解决方案，包括服务器和网络组件。现有评价强调设备性能、保修服务，以及在选择兼容组件方面获得的指导。评价也提到价格变动、技术信息不够完整，以及响应或跟进时间有时未能达到预期。其口碑在产品质量和建议服务方面较好，但商业信息透明度和购买后的支持仍有提升空间。',
    'Lumière Café': 'Lumière Café 是一家主打精品咖啡和手工糕点的咖啡馆，产品、服务和环境都是顾客体验的重要部分。顾客称赞咖啡风味、蛋糕的新鲜度和舒适的空间。评价也指出了服务速度、订单准确性，以及客流高峰时段保持桌面整洁方面的改进机会。若团队能在繁忙时段保持稳定的服务水平，整体体验会更加一致。',
    'Nova Fit': 'Nova Fit 提供健身房和训练服务，配备器械、课程，并为不同水平的会员提供指导。好评认可器械状况、清洁程度和工作人员的初期指导。需要改进的方面包括场地拥挤、高峰时段课程安排，以及让会员取消或更改会籍的流程更加清晰。其口碑主要取决于健身场馆体验和服务管理的便利程度。',
    'Verde Market': 'Verde Market 是一家以日常食品、新鲜食材以及本地或有机商品为主的零售商。好评提到商品种类、部分区域的陈列，以及新鲜商品的供应情况。其他评价指出，临近收店时商品可能缺货，标签不够醒目，结账队伍也较慢。顾客感受到的服务表现尤其取决于库存充足，以及客流高峰时能否保持顺畅服务。',
    'Aura Skin': 'Aura Skin 是一个专注于护肤和日常护理产品的美容品牌。顾客较为认可面霜的质地和吸收效果、产品包装，以及选购产品时获得的建议。部分顾客希望使用说明更加完整、成分信息更加清晰，并提供无香型选择。评价反映了顾客对产品体验的良好反馈，同时也显示出扩充产品信息和选择的机会。',
    'Pulse Mobile': 'Pulse Mobile 从事移动设备业务，顾客体验与日常使用、屏幕、相机、电池和软件有关。好评认可电池能够满足一天的使用、相机容易操作，以及设计舒适。中性和负面评价提到部分应用运行缓慢、存储选项有限，以及设置或保修问题需要更好的协助。其口碑既取决于硬件，也取决于软件稳定性和支持服务质量。',
    'Servipallet': 'Servipallet 提供物流服务和托盘解决方案，包括维修、材料准备，以及用于仓储和运输作业的发货服务。顾客认可托盘规格的一致性、对约定条件的遵守，以及部分维修工作的质量。改进机会包括提前确认日期和时间、加快报价流程，并在交付变更时及时告知顾客。整体评价认可工作质量，也强调了物流协调应当可预测。'
  },
  fr: {
    'Inversiones C&J': 'Inversiones C&J exerce dans la mode et le commerce textile, avec une offre de vêtements, de styles variés et de différentes tailles. Dans les avis recueillis, les clients apprécient la qualité des matières, la présentation des commandes et la ponctualité de certaines livraisons. Les améliorations récurrentes concernent la précision des guides de tailles, le réassort des articles épuisés et une communication plus claire en cas de changement ou de retard d’expédition. Les expériences sont positives, mais certains cas soulignent l’importance d’un service après-vente plus réactif.',
    'Andes Tech': 'Andes Tech propose des produits et solutions technologiques, notamment des serveurs et des composants réseau. Les avis disponibles soulignent les performances des équipements, la garantie et les conseils pour choisir des composants compatibles. Ils mentionnent aussi des changements de prix, des informations techniques parfois insuffisantes et des délais de réponse ou de suivi qui ne répondent pas toujours aux attentes. Sa réputation est favorable en matière de qualité et de conseil, avec une marge de progrès concernant la transparence commerciale et l’assistance après achat.',
    'Lumière Café': 'Lumière Café est un café spécialisé dans le café de spécialité et la pâtisserie artisanale, où les produits, le service et l’ambiance contribuent pleinement à la visite. Les clients apprécient le goût du café, la fraîcheur des gâteaux et le confort des lieux. Les avis signalent également des possibilités d’amélioration concernant la rapidité du service, l’exactitude des commandes et la disponibilité de tables propres aux heures de forte affluence. L’expérience est plus régulière lorsque l’équipe maintient le même niveau de service pendant les périodes chargées.',
    'Nova Fit': 'Nova Fit propose des services de salle de sport et d’entraînement, avec des équipements, des cours et un accompagnement adapté à différents niveaux. Les avis positifs saluent l’état du matériel, la propreté et les conseils de l’équipe lors de l’accueil. Les points à améliorer comprennent l’affluence et les cours aux heures de pointe, ainsi que la clarté des démarches pour résilier ou modifier un abonnement. Sa réputation repose surtout sur l’expérience dans la salle et la facilité de gestion des services.',
    'Verde Market': 'Verde Market est un commerce de détail axé sur les produits du marché, les aliments frais et les options locales ou biologiques. Les commentaires positifs mentionnent la variété, l’organisation de certains rayons et la disponibilité de produits frais. D’autres avis signalent des ruptures de stock en fin de journée, des étiquettes peu visibles et des files d’attente lentes en caisse. La qualité perçue dépend notamment du maintien des stocks et de la fluidité du service pendant les périodes de forte affluence.',
    'Aura Skin': 'Aura Skin est une marque de beauté spécialisée dans les soins de la peau et les produits destinés aux routines quotidiennes. La texture et l’absorption des crèmes, l’emballage et les conseils pour choisir les produits figurent parmi les aspects les mieux notés. Certains clients souhaitent des instructions plus complètes, des informations plus claires sur les ingrédients et des options sans parfum. Les avis témoignent d’un bon accueil des produits, tout en révélant des possibilités d’élargir les informations et les choix proposés.',
    'Pulse Mobile': 'Pulse Mobile est présente sur le marché des appareils mobiles ; l’expérience client porte notamment sur l’usage quotidien, l’écran, l’appareil photo, la batterie et les logiciels. Les avis positifs apprécient l’autonomie pour une journée, la simplicité d’utilisation de l’appareil photo et le confort du design. Les commentaires neutres ou négatifs évoquent des lenteurs dans certaines applications, des options de stockage limitées et des questions de configuration ou de garantie qui nécessitent un meilleur accompagnement. Sa réputation dépend du matériel, de la stabilité logicielle et de la qualité de l’assistance.',
    'Servipallet': 'Servipallet fournit des services logistiques et des solutions de palettes, notamment la réparation, la préparation de matériaux et l’expédition pour le stockage et le transport. Les clients apprécient la régularité des palettes, le respect des conditions convenues et la qualité de certaines réparations. Les améliorations possibles concernent la confirmation anticipée des dates et horaires, la rapidité des devis et l’information des clients en cas de changement de livraison. L’appréciation générale reconnaît la qualité du travail et l’importance d’une coordination logistique prévisible.'
  },
  it: {
    'Inversiones C&J': 'Inversiones C&J opera nel settore della moda e del commercio tessile, con un’offerta di capi, stili diversi e varie taglie. Nelle recensioni raccolte, i clienti apprezzano la qualità dei materiali, la presentazione degli ordini e la puntualità di alcune consegne. Tra i miglioramenti ricorrenti figurano guide alle taglie più precise, il riassortimento degli articoli esauriti e comunicazioni più chiare in caso di modifiche o ritardi nelle spedizioni. Le esperienze sono positive, ma alcuni casi evidenziano l’importanza di rendere più tempestiva l’assistenza post-vendita.',
    'Andes Tech': 'Andes Tech offre prodotti e soluzioni tecnologiche, inclusi server e componenti di rete. Le recensioni disponibili sottolineano le prestazioni delle apparecchiature, la garanzia e il supporto nella scelta di componenti compatibili. Segnalano anche variazioni di prezzo, informazioni tecniche talvolta incomplete e tempi di risposta o di aggiornamento non sempre in linea con le aspettative. La reputazione è positiva per qualità e consulenza, con margini di miglioramento nella trasparenza commerciale e nel supporto dopo l’acquisto.',
    'Lumière Café': 'Lumière Café è una caffetteria specializzata in caffè di qualità e pasticceria artigianale, dove prodotti, servizio e atmosfera sono parte integrante della visita. I clienti apprezzano il gusto del caffè, la freschezza dei dolci e il comfort degli spazi. Le recensioni indicano anche possibili miglioramenti nella rapidità del servizio, nella precisione degli ordini e nella disponibilità di tavoli puliti nei momenti di maggiore affluenza. L’esperienza è più costante quando il team riesce a mantenere lo stesso livello di servizio anche nelle ore di punta.',
    'Nova Fit': 'Nova Fit offre servizi di palestra e allenamento, con accesso ad attrezzature, corsi e assistenza per diversi livelli di preparazione. Le recensioni positive apprezzano le condizioni delle attrezzature, la pulizia e l’orientamento iniziale del personale. Tra gli aspetti da migliorare figurano l’affollamento e i corsi nelle ore di punta, oltre alla chiarezza delle procedure per annullare o modificare un abbonamento. La reputazione si basa soprattutto sull’esperienza nel centro e sulla facilità di gestione dei servizi.',
    'Verde Market': 'Verde Market è un negozio al dettaglio specializzato in generi alimentari, prodotti freschi e alternative locali o biologiche. I commenti positivi menzionano la varietà, l’organizzazione di alcuni reparti e la disponibilità di prodotti freschi. Altre recensioni segnalano articoli esauriti a fine giornata, etichette poco visibili e code lente alle casse. La qualità percepita dipende soprattutto dalla disponibilità delle scorte e dalla fluidità del servizio nei momenti di maggiore affluenza.',
    'Aura Skin': 'Aura Skin è un marchio di bellezza specializzato nella cura della pelle e in prodotti da utilizzare nella routine quotidiana. Tra gli aspetti più apprezzati figurano la consistenza e l’assorbimento delle creme, il confezionamento e i consigli per scegliere i prodotti. Alcuni clienti chiedono istruzioni più complete, informazioni più chiare sugli ingredienti e alternative senza profumo. Le recensioni mostrano un’accoglienza positiva dei prodotti, insieme alla possibilità di ampliare le informazioni e le opzioni disponibili.',
    'Pulse Mobile': 'Pulse Mobile opera nel mercato dei dispositivi mobili e l’esperienza dei clienti riguarda l’uso quotidiano, lo schermo, la fotocamera, la batteria e il software. Le recensioni positive apprezzano l’autonomia per l’intera giornata, la facilità d’uso della fotocamera e il design confortevole. I commenti neutri e negativi menzionano rallentamenti in alcune applicazioni, opzioni di archiviazione limitate e dubbi su configurazione o garanzia che richiedono un’assistenza migliore. La reputazione dipende dall’hardware, dalla stabilità del software e dalla qualità del supporto.',
    'Servipallet': 'Servipallet offre servizi logistici e soluzioni per pallet, tra cui riparazione, preparazione dei materiali e spedizione per le attività di stoccaggio e trasporto. I clienti apprezzano l’uniformità dei pallet, il rispetto degli accordi e la qualità di alcune riparazioni. Tra i possibili miglioramenti figurano la conferma anticipata di date e orari, preventivi più rapidi e aggiornamenti ai clienti in caso di variazioni nella consegna. Il giudizio complessivo riconosce la qualità del lavoro e l’importanza di un coordinamento logistico prevedibile.'
  }
};

function openCompany(brand) {
  selectedCompany = brand;
  const search = document.getElementById('companySearch');
  if (search) search.value = '';
  renderCompanyProfile();
  showModule('companies');
  document.getElementById('companiesModule').scrollIntoView({ behavior: 'auto', block: 'start' });
}

function renderCompanyDashboard() {
  const module = document.getElementById('companyDashboardModule');
  if (!module || !activeCompany || !isCompanyAccount()) return;

  const companyReviews = evaluations.filter(item =>
    item.companyId === activeCompany.id ||
    item.brand.toLocaleLowerCase() === activeCompany.name.toLocaleLowerCase()
  );
  const companySurveys = surveys.filter(survey =>
    survey.companyId === activeCompany.id && !isSurveyExpired(survey)
  );
  const average = companyReviews.length
    ? companyReviews.reduce((total, review) => total + review.score / 20, 0) / companyReviews.length
    : 0;
  const responseCount = companySurveys.reduce(
    (total, survey) => total + survey.votes.reduce((sum, votes) => sum + votes, 0),
    0
  );

  document.getElementById('companyDashboardReviewCount').textContent = String(companyReviews.length);
  document.getElementById('companyDashboardAverage').textContent = `${average.toFixed(1)}/5`;
  document.getElementById('companyDashboardSurveyCount').textContent = String(companySurveys.length);
  document.getElementById('companyDashboardVoteCount').textContent = String(responseCount);

  const profile = document.getElementById('companyDashboardProfile');
  profile.replaceChildren();
  const identity = document.createElement('div');
  identity.className = 'company-dashboard-identity';
  const logo = createCompanyLogoElement(activeCompany);
  const nameDetails = document.createElement('div');
  const category = document.createElement('span');
  category.className = 'sub-tag';
  setLocalizedNodeText(category, activeCompany.category);
  const name = document.createElement('h3');
  name.textContent = activeCompany.name;
  nameDetails.append(category, name);
  identity.append(logo, nameDetails);
  const editLogoButton = document.createElement('button');
  editLogoButton.type = 'button';
  editLogoButton.className = 'btn-secondary company-logo-edit';
  editLogoButton.dataset.editCompanyLogo = 'true';
  setLocalizedNodeText(editLogoButton, 'Cambiar logo');
  const description = document.createElement('p');
  if (activeCompany.description) description.textContent = activeCompany.description;
  else setLocalizedNodeText(description, 'Agrega una descripción para completar el perfil público de tu empresa.');
  profile.append(identity, editLogoButton, description);
  const details = [
    activeCompany.city,
    activeCompany.contact_email,
    activeCompany.phone,
    activeCompany.website
  ].filter(Boolean);
  if (details.length) {
    const contact = document.createElement('p');
    contact.className = 'company-dashboard-contact';
    contact.textContent = details.join(' · ');
    profile.appendChild(contact);
  }

  const reviewList = document.getElementById('companyDashboardReviews');
  reviewList.replaceChildren();
  if (!companyReviews.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Aún no hay opiniones sobre tu empresa.';
    reviewList.appendChild(empty);
  } else {
    companyReviews.forEach(review => {
      const card = document.createElement('article');
      card.className = 'company-dashboard-review';
      const author = document.createElement('strong');
      author.textContent = review.user;
      const rating = createStarDisplay(review.score);
      const feedback = document.createElement('p');
      feedback.textContent = review.feedback;
      const sentiment = createSentimentTag(review.sentiment);
      card.append(author, rating, feedback, sentiment);
      reviewList.appendChild(card);
    });
  }

  const surveyList = document.getElementById('companyDashboardSurveys');
  surveyList.replaceChildren();
  if (!companySurveys.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Tu empresa aún no ha publicado encuestas.';
    surveyList.appendChild(empty);
  } else {
    companySurveys.forEach(survey => surveyList.appendChild(createSurveyCard(survey)));
  }
  animateUiEntry(profile);
  animateUiEntry(reviewList);
  animateUiEntry(surveyList);
  renderCompanyNotes();
}

const companyNoteCategoryLabels = Object.freeze({
  general: 'General',
  ideas: 'Ideas',
  pending: 'Cambios pendientes',
  urgent: 'Urgente'
});

function getCompanyNotesStorageKey() {
  if (!authUser?.id || !activeCompany?.id) return '';
  return `studiomcd_company_notes_${encodeURIComponent(authUser.id)}_${encodeURIComponent(activeCompany.id)}`;
}

function clearCompanyNotesSessionState() {
  const dialog = document.getElementById('companyNoteEditorDialog');
  if (dialog?.open) dialog.close();
  companyNotes = [];
  companyNotesStorageKey = '';
  companyNotesSearch = '';
  companyNoteDraft = null;
  companyNoteDraftIsExisting = false;
  companyNoteDraftIsDirty = false;
}

function createCompanyNoteId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isValidCompanyNote(note) {
  return Boolean(
    note &&
    typeof note.id === 'string' &&
    typeof note.title === 'string' &&
    typeof note.content === 'string' &&
    Object.prototype.hasOwnProperty.call(companyNoteCategoryLabels, note.category) &&
    typeof note.pinned === 'boolean' &&
    typeof note.editedAt === 'string' &&
    Number.isFinite(Date.parse(note.editedAt)) &&
    Array.isArray(note.tasks) &&
    note.tasks.every(task =>
      task &&
      typeof task.id === 'string' &&
      typeof task.text === 'string' &&
      typeof task.done === 'boolean'
    )
  );
}

function parseCompanyNotes(value) {
  if (!value) return [];
  const parsed = JSON.parse(value);
  if (!Array.isArray(parsed) || !parsed.every(isValidCompanyNote)) {
    throw new TypeError('El formato de las notas guardadas no es válido.');
  }
  return parsed;
}

function setCompanyNotesStatus(key = '') {
  const status = document.getElementById('companyNotesStatus');
  if (!status) return;
  if (key) setLocalizedNodeText(status, key);
  else status.replaceChildren();
}

function setCompanyNoteEditorStatus(key = '') {
  const status = document.getElementById('companyNoteEditorStatus');
  if (!status) return;
  if (key) setLocalizedNodeText(status, key);
  else status.replaceChildren();
}

function readCompanyNotes(storageKey) {
  try {
    return parseCompanyNotes(localStorage.getItem(storageKey));
  } catch (error) {
    console.error('No se pudieron leer las notas de la empresa.', error);
    setCompanyNotesStatus('No se pudieron cargar las notas guardadas.');
    return [];
  }
}

function ensureCompanyNotesLoaded() {
  const storageKey = getCompanyNotesStorageKey();
  if (storageKey === companyNotesStorageKey) return;
  companyNotesStorageKey = storageKey;
  companyNotesSearch = '';
  companyNotes = storageKey ? readCompanyNotes(storageKey) : [];
  const search = document.getElementById('companyNotesSearch');
  if (search) search.value = '';
}

function persistCompanyNotes(notes) {
  const storageKey = getCompanyNotesStorageKey();
  if (!storageKey || storageKey !== companyNotesStorageKey) {
    const errorKey = 'No se pudieron guardar las notas. Revisa el almacenamiento del navegador e inténtalo de nuevo.';
    setCompanyNotesStatus(errorKey);
    if (document.getElementById('companyNoteEditorDialog')?.open) {
      setCompanyNoteEditorStatus(errorKey);
    }
    return false;
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(notes));
    return true;
  } catch (error) {
    console.error('No se pudieron guardar las notas de la empresa.', error);
    const errorKey = 'No se pudieron guardar las notas. Revisa el almacenamiento del navegador e inténtalo de nuevo.';
    setCompanyNotesStatus(errorKey);
    if (document.getElementById('companyNoteEditorDialog')?.open) {
      setCompanyNoteEditorStatus(errorKey);
    }
    return false;
  }
}

function formatCompanyNoteDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(currentLanguage, {
    dateStyle: 'medium',
    timeStyle: 'short',
    hour12: true
  }).format(date);
}

function renderCompanyNotes() {
  const grid = document.getElementById('companyNotesGrid');
  if (!grid) return;
  ensureCompanyNotesLoaded();
  grid.replaceChildren();

  const query = companyNotesSearch.trim().toLocaleLowerCase(currentLanguage);
  const visibleNotes = [...companyNotes]
    .filter(note => {
      if (!query) return true;
      const searchableText = [
        note.title,
        note.content,
        ...note.tasks.map(task => task.text)
      ].join(' ').toLocaleLowerCase(currentLanguage);
      return searchableText.includes(query);
    })
    .sort((first, second) =>
      Number(second.pinned) - Number(first.pinned) ||
      Date.parse(second.editedAt) - Date.parse(first.editedAt)
    );

  if (!visibleNotes.length) {
    const emptyState = document.createElement('p');
    emptyState.className = 'company-notes-empty empty-state';
    setLocalizedNodeText(
      emptyState,
      query
        ? 'No hay notas que coincidan con la búsqueda.'
        : 'No hay notas todavía. Crea una para registrar la primera mejora de tu empresa.'
    );
    grid.appendChild(emptyState);
    return;
  }

  visibleNotes.forEach(note => {
    const card = document.createElement('article');
    card.className = 'company-note-card';
    card.dataset.noteCategory = note.category;

    const cardHeader = document.createElement('div');
    cardHeader.className = 'company-note-card-heading';
    const category = document.createElement('span');
    category.className = 'company-note-category';
    setLocalizedNodeText(category, companyNoteCategoryLabels[note.category]);
    cardHeader.appendChild(category);
    if (note.pinned) {
      const pinned = document.createElement('span');
      pinned.className = 'company-note-pinned';
      setLocalizedNodeText(pinned, 'Fijada');
      cardHeader.appendChild(pinned);
    }

    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'company-note-card-open';
    openButton.dataset.noteAction = 'edit';
    openButton.dataset.noteId = note.id;
    setLocalizedAttribute(openButton, 'aria-label', 'Abrir nota: {title}', {
      title: note.title || getLocalizedText('Sin título')
    });
    const title = document.createElement('span');
    title.className = 'company-note-card-title';
    title.setAttribute('role', 'heading');
    title.setAttribute('aria-level', '4');
    if (note.title) {
      title.dataset.userContent = 'true';
      title.textContent = note.title;
    }
    else setLocalizedNodeText(title, 'Sin título');
    const excerpt = document.createElement('p');
    excerpt.className = 'company-note-card-excerpt';
    const content = note.content.trim().replace(/\s+/g, ' ');
    if (content) {
      excerpt.dataset.userContent = 'true';
      excerpt.textContent = content;
    } else if (note.tasks.length) {
      const completed = note.tasks.filter(task => task.done).length;
      setLocalizedNodeText(excerpt, 'Tareas: {done}/{total}', {
        done: completed,
        total: note.tasks.length
      });
    } else {
      setLocalizedNodeText(excerpt, 'Sin contenido todavía.');
    }
    openButton.append(title, excerpt);

    const cardFooter = document.createElement('div');
    cardFooter.className = 'company-note-card-footer';
    const edited = document.createElement('time');
    edited.className = 'company-note-edited';
    edited.dateTime = note.editedAt;
    setLocalizedNodeText(edited, 'Editada {date}', {
      date: formatCompanyNoteDate(note.editedAt)
    });
    const actions = document.createElement('div');
    actions.className = 'company-note-card-actions';
    const pinButton = document.createElement('button');
    pinButton.type = 'button';
    pinButton.className = 'company-note-action';
    pinButton.dataset.noteAction = 'pin';
    pinButton.dataset.noteId = note.id;
    const pinLabel = note.pinned ? 'Desfijar nota' : 'Fijar arriba';
    setLocalizedNodeText(pinButton, pinLabel);
    setLocalizedAttribute(pinButton, 'aria-label', pinLabel);
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'company-note-action company-note-action-delete';
    deleteButton.dataset.noteAction = 'delete';
    deleteButton.dataset.noteId = note.id;
    setLocalizedNodeText(deleteButton, 'Eliminar');
    setLocalizedAttribute(deleteButton, 'aria-label', 'Eliminar nota');
    actions.append(pinButton, deleteButton);
    cardFooter.append(edited, actions);
    card.append(cardHeader, openButton, cardFooter);
    grid.appendChild(card);
  });
}

function setCompanyNotePinButton() {
  if (!companyNoteDraft) return;
  const button = document.getElementById('companyNotePinButton');
  const label = companyNoteDraft.pinned ? 'Desfijar nota' : 'Fijar arriba';
  setLocalizedNodeText(button, label);
  setLocalizedAttribute(button, 'aria-label', label);
}

function renderCompanyNoteTasks() {
  const list = document.getElementById('companyNoteTaskList');
  if (!list) return;
  list.replaceChildren();
  (companyNoteDraft?.tasks || []).forEach(task => {
    const item = document.createElement('li');
    item.className = 'company-note-task';
    item.classList.toggle('is-complete', task.done);
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.dataset.taskId = task.id;
    setLocalizedAttribute(
      checkbox,
      'aria-label',
      task.done ? 'Reabrir tarea: {task}' : 'Completar tarea: {task}',
      { task: task.text }
    );
    const text = document.createElement('span');
    text.className = 'company-note-task-text';
    text.dataset.userContent = 'true';
    text.textContent = task.text;
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'company-note-task-remove';
    removeButton.dataset.removeTaskId = task.id;
    removeButton.textContent = '×';
    setLocalizedAttribute(removeButton, 'aria-label', 'Eliminar tarea: {task}', {
      task: task.text
    });
    item.append(checkbox, text, removeButton);
    list.appendChild(item);
  });
}

function setCompanyNoteDraftDirty() {
  companyNoteDraftIsDirty = true;
  setCompanyNoteEditorStatus();
}

function showCompanyNoteConfirmation({
  titleKey,
  messageKey,
  cancelKey,
  confirmKey,
  danger = false
}) {
  const dialog = document.getElementById('companyNoteConfirmationDialog');
  if (!dialog) return Promise.resolve(false);

  const title = document.getElementById('companyNoteConfirmationTitle');
  const message = document.getElementById('companyNoteConfirmationMessage');
  const cancelButton = document.getElementById('companyNoteConfirmationCancel');
  const confirmButton = document.getElementById('companyNoteConfirmationConfirm');

  setLocalizedNodeText(title, titleKey);
  setLocalizedNodeText(message, messageKey);
  setLocalizedNodeText(cancelButton, cancelKey);
  setLocalizedNodeText(confirmButton, confirmKey);
  confirmButton.classList.toggle('company-note-confirmation-destructive', danger);
  setLocalizedAttribute(dialog, 'aria-label', titleKey);

  return new Promise(resolve => {
    let settled = false;
    const settle = result => {
      if (settled) return;
      settled = true;
      dialog.removeEventListener('cancel', handleCancel);
      cancelButton.removeEventListener('click', handleCancelButton);
      confirmButton.removeEventListener('click', handleConfirm);
      dialog.removeEventListener('click', handleBackdrop);
      if (dialog.open) dialog.close();
      resolve(result);
    };
    const handleCancel = event => {
      event.preventDefault();
      settle(false);
    };
    const handleCancelButton = () => settle(false);
    const handleConfirm = () => settle(true);
    const handleBackdrop = event => {
      if (event.target === dialog) settle(false);
    };

    dialog.addEventListener('cancel', handleCancel);
    cancelButton.addEventListener('click', handleCancelButton);
    confirmButton.addEventListener('click', handleConfirm);
    dialog.addEventListener('click', handleBackdrop);
    if (!dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => cancelButton.focus());
  });
}

function openCompanyNoteEditor(note = null) {
  ensureCompanyNotesLoaded();
  companyNoteDraftIsExisting = Boolean(note);
  companyNoteDraft = note
    ? { ...note, tasks: note.tasks.map(task => ({ ...task })) }
    : {
      id: createCompanyNoteId(),
      title: '',
      content: '',
      category: 'general',
      pinned: false,
      editedAt: new Date().toISOString(),
      tasks: []
    };
  companyNoteDraftIsDirty = false;
  document.getElementById('companyNoteTitleInput').value = companyNoteDraft.title;
  document.getElementById('companyNoteContentInput').value = companyNoteDraft.content;
  document.getElementById('companyNoteCategorySelect').value = companyNoteDraft.category;
  document.getElementById('companyNoteTaskInput').value = '';
  document.getElementById('companyNoteDeleteButton').hidden = !companyNoteDraftIsExisting;
  setLocalizedNodeText(
    document.getElementById('companyNoteDialogTitle'),
    companyNoteDraftIsExisting ? 'Editar nota' : 'Nueva nota'
  );
  setCompanyNotePinButton();
  renderCompanyNoteTasks();
  setCompanyNoteEditorStatus();
  const dialog = document.getElementById('companyNoteEditorDialog');
  if (!dialog.open) dialog.showModal();
  window.requestAnimationFrame(() => document.getElementById('companyNoteTitleInput').focus());
}

async function closeCompanyNoteEditor(force = false) {
  if (!force && companyNoteDraftIsDirty) {
    const confirmed = await showCompanyNoteConfirmation({
      titleKey: 'Descartar cambios',
      messageKey: '¿Descartar los cambios de esta nota?',
      cancelKey: 'Cancelar',
      confirmKey: 'Descartar',
      danger: true
    });
    if (!confirmed) return;
  }
  const dialog = document.getElementById('companyNoteEditorDialog');
  if (!dialog.open) return;
  dialog.classList.add('is-closing');
  const reducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => {
    if (dialog.open) dialog.close();
    dialog.classList.remove('is-closing');
  }, reducedMotion ? 0 : 180);
}

function addCompanyNoteTask() {
  if (!companyNoteDraft) return;
  const input = document.getElementById('companyNoteTaskInput');
  const text = input.value.trim();
  if (!text) {
    setCompanyNoteEditorStatus('Escribe una tarea antes de agregarla.');
    input.focus();
    return;
  }
  companyNoteDraft.tasks.push({
    id: createCompanyNoteId(),
    text,
    done: false
  });
  input.value = '';
  setCompanyNoteDraftDirty();
  renderCompanyNoteTasks();
  input.focus();
}

function toggleCompanyNotePinned(noteId) {
  const note = companyNotes.find(item => item.id === noteId);
  if (!note) return;
  const nextNotes = companyNotes.map(item =>
    item.id === noteId ? { ...item, pinned: !item.pinned } : item
  );
  if (!persistCompanyNotes(nextNotes)) return;
  companyNotes = nextNotes;
  renderCompanyNotes();
}

async function deleteCompanyNote(noteId) {
  const confirmed = await showCompanyNoteConfirmation({
    titleKey: 'Eliminar nota',
    messageKey: '¿Eliminar esta nota? Esta acción no se puede deshacer.',
    cancelKey: 'Cancelar',
    confirmKey: 'Eliminar',
    danger: true
  });
  if (!confirmed) return false;
  const nextNotes = companyNotes.filter(note => note.id !== noteId);
  if (nextNotes.length === companyNotes.length || !persistCompanyNotes(nextNotes)) return false;
  companyNotes = nextNotes;
  renderCompanyNotes();
  setCompanyNotesStatus('Nota eliminada.');
  return true;
}

function saveCompanyNote(event) {
  event.preventDefault();
  if (!companyNoteDraft) return;
  const updatedNote = {
    ...companyNoteDraft,
    title: document.getElementById('companyNoteTitleInput').value.trim(),
    content: document.getElementById('companyNoteContentInput').value,
    category: document.getElementById('companyNoteCategorySelect').value,
    editedAt: new Date().toISOString(),
    tasks: companyNoteDraft.tasks.map(task => ({ ...task }))
  };
  if (!Object.prototype.hasOwnProperty.call(companyNoteCategoryLabels, updatedNote.category)) {
    updatedNote.category = 'general';
  }
  const nextNotes = companyNoteDraftIsExisting
    ? companyNotes.map(note => note.id === updatedNote.id ? updatedNote : note)
    : [updatedNote, ...companyNotes];
  if (!persistCompanyNotes(nextNotes)) return;
  companyNotes = nextNotes;
  companyNoteDraft = updatedNote;
  companyNoteDraftIsDirty = false;
  renderCompanyNotes();
  setCompanyNotesStatus('Nota guardada.');
  closeCompanyNoteEditor(true);
}

async function handleCompanyNotesGridClick(event) {
  const button = event.target instanceof Element
    ? event.target.closest('button[data-note-action]')
    : null;
  if (!button) return;
  const noteId = button.dataset.noteId;
  if (button.dataset.noteAction === 'pin') {
    toggleCompanyNotePinned(noteId);
  } else if (button.dataset.noteAction === 'delete') {
    await deleteCompanyNote(noteId);
  } else if (button.dataset.noteAction === 'edit') {
    const note = companyNotes.find(item => item.id === noteId);
    if (note) openCompanyNoteEditor(note);
  }
}

function setupCompanyNotes() {
  if (companyNotesInitialized) return;
  const grid = document.getElementById('companyNotesGrid');
  const dialog = document.getElementById('companyNoteEditorDialog');
  if (!grid || !dialog) return;
  companyNotesInitialized = true;

  document.getElementById('newCompanyNoteButton').addEventListener('click', () => {
    openCompanyNoteEditor();
  });
  document.getElementById('companyNotesSearch').addEventListener('input', event => {
    companyNotesSearch = event.target.value;
    renderCompanyNotes();
  });
  grid.addEventListener('click', handleCompanyNotesGridClick);
  document.getElementById('companyNoteForm').addEventListener('input', event => {
    if (event.target.matches('#companyNoteTitleInput, #companyNoteContentInput, #companyNoteCategorySelect')) {
      setCompanyNoteDraftDirty();
    }
  });
  document.getElementById('companyNoteForm').addEventListener('submit', saveCompanyNote);
  document.getElementById('closeCompanyNoteEditor').addEventListener('click', () => {
    closeCompanyNoteEditor();
  });
  document.getElementById('cancelCompanyNoteEditor').addEventListener('click', () => {
    closeCompanyNoteEditor();
  });
  document.getElementById('companyNoteAddTaskButton').addEventListener('click', addCompanyNoteTask);
  document.getElementById('companyNoteTaskInput').addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addCompanyNoteTask();
    }
  });
  document.getElementById('companyNoteTaskList').addEventListener('change', event => {
    const checkbox = event.target instanceof Element
      ? event.target.closest('input[type="checkbox"][data-task-id]')
      : null;
    if (!checkbox || !companyNoteDraft) return;
    const task = companyNoteDraft.tasks.find(item => item.id === checkbox.dataset.taskId);
    if (!task) return;
    task.done = checkbox.checked;
    checkbox.closest('.company-note-task').classList.toggle('is-complete', task.done);
    setLocalizedAttribute(
      checkbox,
      'aria-label',
      task.done ? 'Reabrir tarea: {task}' : 'Completar tarea: {task}',
      { task: task.text }
    );
    setCompanyNoteDraftDirty();
  });
  document.getElementById('companyNoteTaskList').addEventListener('click', event => {
    const button = event.target instanceof Element
      ? event.target.closest('button[data-remove-task-id]')
      : null;
    if (!button || !companyNoteDraft) return;
    companyNoteDraft.tasks = companyNoteDraft.tasks.filter(task => task.id !== button.dataset.removeTaskId);
    setCompanyNoteDraftDirty();
    renderCompanyNoteTasks();
    document.getElementById('companyNoteTaskInput').focus();
  });
  document.getElementById('companyNotePinButton').addEventListener('click', () => {
    if (!companyNoteDraft) return;
    companyNoteDraft.pinned = !companyNoteDraft.pinned;
    setCompanyNoteDraftDirty();
    setCompanyNotePinButton();
  });
  document.getElementById('companyNoteDeleteButton').addEventListener('click', async () => {
    if (!companyNoteDraftIsExisting) return;
    const deleted = await deleteCompanyNote(companyNoteDraft.id);
    if (deleted) closeCompanyNoteEditor(true);
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeCompanyNoteEditor();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeCompanyNoteEditor();
  });
  dialog.addEventListener('close', () => {
    companyNoteDraft = null;
    companyNoteDraftIsExisting = false;
    companyNoteDraftIsDirty = false;
    setCompanyNoteEditorStatus();
  });
  window.addEventListener('storage', event => {
    if (!companyNotesStorageKey || event.key !== companyNotesStorageKey) return;
    try {
      companyNotes = parseCompanyNotes(event.newValue);
      renderCompanyNotes();
    } catch (error) {
      console.error('No se pudieron sincronizar las notas de la empresa.', error);
      setCompanyNotesStatus('No se pudieron cargar las notas guardadas.');
    }
  });
}

const consumerDriverDefinitions = [
  {
    key: 'trust',
    label: 'Confianza Percibida',
    radarLabel: 'Confianza',
    aliases: ['trust', 'perceivedTrust', 'perceived_trust', 'confianzaPercibida', 'confianza_percibida']
  },
  {
    key: 'socialProof',
    label: 'Prueba Social',
    radarLabel: 'Prueba social',
    aliases: ['socialProof', 'social_proof', 'pruebaSocial', 'prueba_social']
  },
  {
    key: 'rationalDecision',
    label: 'Decisión Racional vs. Impulsiva',
    radarLabel: 'Decisión racional',
    aliases: [
      'rationalDecision', 'rational_decision', 'rationalVsImpulse', 'rational_vs_impulsive',
      'decisionRationalImpulse', 'decision_racional_vs_impulsiva', 'decision_rational_vs_impulsive'
    ]
  },
  {
    key: 'emotionalLoyalty',
    label: 'Lealtad Emocional',
    radarLabel: 'Lealtad',
    aliases: ['emotionalLoyalty', 'emotional_loyalty', 'lealtadEmocional', 'lealtad_emocional']
  }
];

function normalizeExplicitDrivers(source) {
  if (!source || typeof source !== 'object') return null;
  const values = {};
  for (const driver of consumerDriverDefinitions) {
    const raw = driver.aliases.map(alias => source[alias]).find(value => value !== undefined && value !== null);
    const value = Number(raw);
    if (raw === undefined || (typeof raw === 'string' && !raw.trim()) ||
        !Number.isFinite(value) || value < 0 || value > 100) return null;
    values[driver.key] = Math.round(value);
  }
  return values;
}

function getConsumerDrivers(companyData, companyReviews) {
  const explicitCompanyDrivers = normalizeExplicitDrivers(
    companyData && (companyData.consumer_drivers || companyData.drivers || companyData)
  );
  if (explicitCompanyDrivers) return { values: explicitCompanyDrivers, explicit: true };

  const explicitReviewDrivers = companyReviews.map(review =>
    normalizeExplicitDrivers(review.consumer_drivers || review.drivers || review)
  );
  if (explicitReviewDrivers.length && explicitReviewDrivers.every(Boolean)) {
    const values = {};
    consumerDriverDefinitions.forEach(driver => {
      values[driver.key] = Math.round(
        explicitReviewDrivers.reduce((total, item) => total + item[driver.key], 0) / explicitReviewDrivers.length
      );
    });
    return { values, explicit: true };
  }

  if (!companyReviews.length) {
    return {
      values: Object.fromEntries(consumerDriverDefinitions.map(driver => [driver.key, 0])),
      explicit: false
    };
  }

  const averageRating = companyReviews.reduce((total, review) => total + review.score, 0) / companyReviews.length;
  const positiveShare = companyReviews.filter(review => review.score >= 80).length / companyReviews.length;
  const confidence = averageRating * 0.75 + positiveShare * 25;
  const socialProof = Math.min(60, Math.log2(companyReviews.length + 1) * 16) + positiveShare * 40;
  const rationalTerms = [
    'precio', 'comparar', 'comparacion', 'informacion', 'detalle', 'garantia', 'calidad',
    'especificacion', 'evidencia', 'rendimiento', 'durabilidad', 'ingrediente', 'analizar',
    'cotizacion', 'condiciones', 'planificar', 'medidas', 'presupuesto'
  ];
  const impulseTerms = [
    'impulso', 'impulsivo', 'sin pensar', 'inmediatamente', 'espontaneo', 'antojo',
    'me enamore', 'me encanto', 'no pude resistir'
  ];
  const emotionalTerms = [
    'me encanta', 'me encanto', 'recomiendo', 'volver', 'regresare', 'fiel', 'favorito',
    'me enamore', 'me hizo feliz', 'satisfecho', 'siempre compro', 'lealtad', 'maravilloso'
  ];
  const normalizeText = value => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();
  const rationalReviewScores = companyReviews.map(review => {
    const text = normalizeText(review.feedback);
    const rationalCount = rationalTerms.filter(term => text.includes(term)).length;
    const impulseCount = impulseTerms.filter(term => text.includes(term)).length;
    return Math.max(0, Math.min(100, 50 + (rationalCount - impulseCount) * 14));
  });
  const rationalDecision = rationalReviewScores.reduce((total, score) => total + score, 0) /
    rationalReviewScores.length;
  const emotionalShare = companyReviews.filter(review =>
    emotionalTerms.some(term => normalizeText(review.feedback).includes(term))
  ).length / companyReviews.length;
  const emotionalLoyalty = positiveShare * 65 + emotionalShare * 35;

  return {
    values: {
      trust: Math.round(confidence),
      socialProof: Math.round(socialProof),
      rationalDecision: Math.round(rationalDecision),
      emotionalLoyalty: Math.round(emotionalLoyalty)
    },
    explicit: false
  };
}

// Analítica determinística en el cliente; consume únicamente los datos ya cargados.
const StudioMCDAI = (() => {
  const objectionDefinitions = [
    { key: 'price', label: 'precio', terms: ['precio', 'precios', 'caro', 'costoso', 'costo', 'recargo', 'price', 'expensive', 'overpriced'] },
    { key: 'service', label: 'atención', terms: ['atencion', 'servicio', 'soporte', 'respuesta', 'personal', 'contactar', 'support', 'customer service', 'staff'] },
    { key: 'quality', label: 'calidad y durabilidad', terms: ['calidad', 'durable', 'durabilidad', 'defect', 'fall', 'roto', 'tibio', 'incompleto', 'rendimiento', 'quality', 'broken', 'poor'] },
    { key: 'delivery', label: 'demora o entrega', terms: ['demor', 'entreg', 'envio', 'despacho', 'fila', 'retraso', 'llego tarde', 'tarde en llegar', 'delay', 'late delivery', 'delivery', 'shipping', 'wait for order'] },
    { key: 'trust', label: 'confianza', terms: ['confianza', 'garantia', 'no cumple', 'no confio', 'desconfianza', 'estafa', 'fraud', 'security', 'scam', 'prueba social', 'testimonio'] },
    { key: 'clarity', label: 'información o claridad', terms: ['informacion', 'no aclara', 'no encontre', 'no explic', 'guia', 'instruccion', 'condicion', 'duda', 'confus', 'unclear', 'instructions'] },
    { key: 'software_stability', label: 'estabilidad del software', terms: ['estabilidad', 'inestable', 'se cuelga', 'se congela', 'reinicia', 'reinicio', 'bloqueo', 'bug', 'fallo del sistema', 'software', 'crash', 'freezes', 'restarts', 'system failure'] },
    { key: 'battery', label: 'duración de batería', terms: ['bateria', 'autonomia', 'se descarga', 'dura poco', 'battery', 'battery life', 'drains quickly'] },
    { key: 'app_performance', label: 'rendimiento de aplicaciones', terms: ['app lenta', 'apps lentas', 'aplicacion lenta', 'aplicaciones lentas', 'tarda en abrir', 'tardan en abrir', 'lentitud al abrir', 'lentitud de las apps', 'abre lento', 'abre muy lento', 'carga lenta', 'lenta al abrir', 'slow app', 'apps are slow', 'slow to open', 'application performance'] },
    { key: 'updates_guidance', label: 'actualizaciones y guía', terms: ['actualizacion', 'actualizaciones', 'despues de actualizar', 'tras actualizar', 'cambio tras', 'no hay guia', 'falta guia', 'sin instrucciones', 'update', 'after updating', 'release notes', 'documentation'] },
    { key: 'assortment', label: 'variedad o disponibilidad', terms: ['variedad', 'varios', 'stock', 'agotad', 'disponibilidad', 'inventario', 'talla', 'size', 'selection', 'out of stock'] },
    { key: 'experience', label: 'experiencia general', terms: ['experiencia', 'satisfaccion', 'satisfech', 'recomiendo', 'volver', 'regresare', 'agradable', 'comfortable', 'experience', 'recommend', 'overall'] }
  ];

  const clamp = (value, minimum = 0, maximum = 100) =>
    Math.min(maximum, Math.max(minimum, Number.isFinite(value) ? value : minimum));
  const readNumber = value => {
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (typeof value === 'string' && !value.trim()) return null;
    const number = typeof value === 'number'
      ? value
      : Number(value.trim().replace(',', '.').match(/-?\d+(?:\.\d+)?/)?.[0]);
    return Number.isFinite(number) ? number : null;
  };
  const firstValue = (source, keys) => {
    for (const key of keys) {
      if (source && source[key] !== undefined && source[key] !== null && source[key] !== '') {
        return source[key];
      }
    }
    return null;
  };
  const normalizeText = value => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();
  const toScore = value => {
    const number = readNumber(value);
    if (number === null) return null;
    const score = number >= 0 && number <= 5 ? number * 20 : number;
    return Math.round(clamp(score));
  };
  const toPercent = (amount, total) => total ? Math.round(amount / total * 100) : 0;

  function toCommentEntries(value, seen = new WeakSet()) {
    if (value && typeof value === 'object') {
      if (seen.has(value)) return [];
      seen.add(value);
    }
    if (Array.isArray(value)) {
      return value.flatMap(entry =>
        entry && typeof entry === 'object' &&
          !Array.isArray(entry) &&
          !(entry instanceof Map) &&
          !['text', 'texto', 'feedback', 'comment', 'comentario', 'content', 'body', 'review', 'message', 'mensaje', 'rating', 'score', 'calificacion', 'calificación', 'puntuacion', 'puntuación', 'puntaje', 'sentimiento']
            .some(key => entry[key] !== undefined && entry[key] !== null)
          ? toCommentEntries(entry, seen)
          : entry instanceof Map || Array.isArray(entry)
            ? toCommentEntries(entry, seen)
            : [entry]
      );
    }
    if (value instanceof Map) {
      return [...value.values()].flatMap(entry => toCommentEntries(entry, seen));
    }
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
        try {
          const parsed = JSON.parse(trimmed);
          if (parsed && typeof parsed === 'object') return toCommentEntries(parsed, seen);
        } catch {
          return [value];
        }
      }
      return [value];
    }
    if (typeof value === 'number') return [value];
    if (!value || typeof value !== 'object') return [];
    const commentFields = [
      'text', 'texto', 'feedback', 'comment', 'comentario', 'content', 'body',
      'review', 'message', 'mensaje', 'rating', 'score', 'calificacion', 'calificación',
      'puntuacion', 'puntuación', 'puntaje', 'sentimiento'
    ];
    if (commentFields.some(key => value[key] !== undefined && value[key] !== null)) return [value];
    return Object.values(value).flatMap(entry => toCommentEntries(entry, seen));
  }

  function normalizeSentiment(value, score, text = '') {
    const sentiment = normalizeText(value);
    if (/negative|negativo|desfavorable|critico|critical/.test(sentiment)) return 'negative';
    if (/positive|positivo|favorable/.test(sentiment)) return 'positive';
    if (/neutral/.test(sentiment)) return 'neutral';
    if (score !== null) return score >= 80 ? 'positive' : score <= 40 ? 'negative' : 'neutral';
    const normalizedText = normalizeText(text);
    const negativeWords = ['malo', 'mala', 'pesimo', 'defectuoso', 'tardo', 'demora', 'retraso', 'problema', 'fallo', 'caro', 'dificil', 'no funciona', 'se cuelga', 'se congela', 'inestable', 'se descarga', 'lenta', 'no explica', 'poor', 'bad', 'late', 'crash', 'unstable', 'slow'];
    const positiveWords = ['excelente', 'genial', 'bueno', 'buena', 'recomiendo', 'satisfecho', 'puntual', 'rapido', 'facil', 'estable', 'fluido', 'great', 'excellent', 'good', 'recommend', 'reliable'];
    const negativeCount = negativeWords.filter(word => normalizedText.includes(word)).length;
    const positiveCount = positiveWords.filter(word => normalizedText.includes(word)).length;
    if (negativeCount > positiveCount) return 'negative';
    if (positiveCount > negativeCount) return 'positive';
    return 'neutral';
  }

  function normalizeReview(rawReview = {}) {
    const source = rawReview && typeof rawReview === 'object'
      ? rawReview
      : typeof rawReview === 'number' ? { rating: rawReview } : { text: rawReview };
    const rawScore = firstValue(source, [
      'score', 'rating', 'ratingValue', 'rating_value', 'ratingScore', 'rating_score',
      'scoreValue', 'score_value', 'sentimentScore', 'value', 'calificacion',
      'calificación', 'puntuacion', 'puntuación', 'puntaje'
    ]);
    const score = toScore(rawScore && typeof rawScore === 'object'
      ? firstValue(rawScore, ['score', 'value', 'rating', 'puntaje'])
      : rawScore);
    const rawText = firstValue(source, [
      'feedback', 'comment', 'commentText', 'comment_text', 'text', 'texto',
      'comentario', 'content', 'body', 'review', 'reviewText', 'review_text',
      'message', 'mensaje'
    ]);
    const textValue = rawText && typeof rawText === 'object'
      ? firstValue(rawText, ['text', 'texto', 'content', 'value', 'mensaje'])
      : rawText;
    const text = typeof textValue === 'string' || typeof textValue === 'number'
      ? String(textValue).trim()
      : '';
    const rawAuthor = firstValue(source, ['author', 'author_name', 'user', 'autor', 'nombre']);
    return {
      id: firstValue(source, ['id', 'reviewId', 'review_id']),
      text,
      feedback: text,
      score,
      sentiment: normalizeSentiment(firstValue(source, ['sentiment', 'sentimiento', 'tone', 'polarity', 'tono']), score, text),
      author: typeof rawAuthor === 'string' || typeof rawAuthor === 'number'
        ? String(rawAuthor).trim()
        : '',
      createdAt: firstValue(source, ['createdAt', 'created_at', 'date', 'timestamp', 'month', 'period', 'fecha']),
      consumer_drivers: firstValue(source, ['consumer_drivers', 'consumerDrivers']),
      drivers: firstValue(source, ['drivers', 'purchase_drivers', 'purchaseDrivers'])
    };
  }

  function analyzeComments(comments) {
    const normalized = toCommentEntries(comments)
      .map(normalizeReview)
      .filter(comment => comment.text || comment.score !== null);
    const withText = normalized.filter(comment => comment.text);
    const tone = normalized.reduce((counts, comment) => {
      counts[comment.sentiment] += 1;
      return counts;
    }, { positive: 0, negative: 0, neutral: 0 });
    const topics = objectionDefinitions.map(definition => {
      const matches = withText.filter(comment => {
        const text = normalizeText(comment.text);
        const hasTerm = definition.terms.some(term => text.includes(normalizeText(term)));
        if (definition.key !== 'delivery' || !hasTerm) return hasTerm;
        const logisticsContext = /\b(entrega|envio|pedido|paquete|despacho|reparto|delivery|shipping|order|package)\b/.test(text);
        const explicitDelay = /\b(llego tarde|tarde en llegar|demora en llegar|tardo en llegar|tardaron en llegar|delay in arrival)\b/.test(text);
        const technicalContext = /\b(app|apps|aplicacion|software|sistema|abrir|actualizacion|bateria)\b/.test(text);
        const genericDeliveryIssue = /\b(demora|demoras|retraso|fila)\b/.test(text) && !technicalContext;
        return logisticsContext || explicitDelay || genericDeliveryIssue;
      });
      const critical = matches.filter(comment =>
        comment.sentiment === 'negative' ||
        /\b(no|pero|aunque|falta|problema|dificil|tarde|caro|incompleto|demora|retraso|inestable|bloqueo|reinicia|lenta|lento|actualizacion|se descarga|se congela|se cuelga|crash|slow|unstable)\b/.test(normalizeText(comment.text))
      );
      const positive = matches.filter(comment => comment.sentiment === 'positive');
      const exampleCandidates = [...critical, ...positive, ...matches]
        .filter((comment, index, list) =>
          list.findIndex(candidate => candidate.text === comment.text) === index
        )
        .slice(0, 3);
      const examples = exampleCandidates.map(comment => ({
        excerpt: comment.text.length > 150 ? `${comment.text.slice(0, 147).trimEnd()}…` : comment.text,
        sentiment: comment.sentiment,
        score: comment.score,
        author: comment.author,
        createdAt: comment.createdAt
      }));
      return {
        key: definition.key,
        label: definition.label,
        count: matches.length,
        criticalCount: critical.length,
        positiveCount: positive.length,
        share: toPercent(matches.length, withText.length),
        criticalShare: toPercent(critical.length, withText.length),
        examples
      };
    }).sort((left, right) =>
      right.criticalCount - left.criticalCount || right.count - left.count || left.key.localeCompare(right.key)
    );
    const criticalExcerpt = withText.find(comment => comment.sentiment === 'negative') || null;
    const representative = criticalExcerpt || withText[0] || null;
    return {
      total: normalized.length,
      textCount: withText.length,
      tone,
      positiveShare: normalized.length ? toPercent(tone.positive, normalized.length) : null,
      criticalShare: normalized.length ? toPercent(tone.negative, normalized.length) : null,
      neutralShare: normalized.length ? toPercent(tone.neutral, normalized.length) : null,
      topics,
      dominantTopic: topics.find(topic => topic.count > 0) || null,
      dominantConcern: topics.find(topic => topic.criticalCount > 0) || null,
      evidence: representative ? {
        excerpt: representative.text.length > 150
          ? `${representative.text.slice(0, 147).trimEnd()}…`
          : representative.text,
        sentiment: representative.sentiment,
        score: representative.score,
        author: representative.author,
        createdAt: representative.createdAt
      } : null
    };
  }

  function normalizeDriverName(value) {
    const normalized = normalizeText(value).replace(/[^a-z0-9]/g, '');
    return consumerDriverDefinitions.find(driver =>
      [driver.key, driver.label, driver.radarLabel, ...driver.aliases]
        .some(alias => normalizeText(alias).replace(/[^a-z0-9]/g, '') === normalized)
    ) || null;
  }

  function normalizeDrivers(source, reviews) {
    let rawDrivers = firstValue(source, [
      'consumer_drivers', 'consumerDrivers', 'drivers', 'purchase_drivers', 'purchaseDrivers',
      'driverScores', 'driver_scores', 'consumerDriverScores', 'purchase_driver_scores', 'drivers_data'
    ]);
    if (rawDrivers && !Array.isArray(rawDrivers) && rawDrivers.values &&
        typeof rawDrivers.values === 'object') rawDrivers = rawDrivers.values;

    const drivers = [];
    const addDriver = (name, rawValue, fallbackKey = '') => {
      const value = rawValue && typeof rawValue === 'object'
        ? firstValue(rawValue, ['score', 'value', 'rating', 'points', 'puntaje', 'puntuacion', 'puntuación', 'calificacion'])
        : rawValue;
      const score = toScore(value);
      if (score === null) return;
      const definition = normalizeDriverName(name || fallbackKey);
      const label = definition ? definition.label : String(name || fallbackKey || 'Driver');
      const key = definition ? definition.key :
        normalizeText(name || fallbackKey).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'driver';
      const existing = drivers.findIndex(driver => driver.key === key);
      const normalized = { key, label, score };
      if (existing < 0) drivers.push(normalized);
      else drivers[existing] = normalized;
    };

    if (Array.isArray(rawDrivers)) {
      rawDrivers.forEach(driver => {
        if (driver && typeof driver === 'object') {
          addDriver(
            firstValue(driver, ['key', 'id', 'name', 'label', 'title', 'nombre']),
            driver
          );
        }
      });
    } else if (rawDrivers && typeof rawDrivers === 'object') {
      Object.entries(rawDrivers).forEach(([key, value]) => addDriver(key, value, key));
    }

    if (drivers.length) return { drivers, estimated: false };
    if (reviews.length) {
      const reviewDriverTotals = new Map();
      reviews.forEach(review => {
        const reviewDrivers = normalizeDrivers({
          drivers: review.consumer_drivers || review.drivers
        }, []);
        reviewDrivers.drivers.forEach(driver => {
          const aggregate = reviewDriverTotals.get(driver.key) || { label: driver.label, total: 0, count: 0 };
          aggregate.total += driver.score;
          aggregate.count += 1;
          reviewDriverTotals.set(driver.key, aggregate);
        });
      });
      if (reviewDriverTotals.size) {
        return {
          drivers: [...reviewDriverTotals.entries()].map(([key, aggregate]) => ({
            key,
            label: aggregate.label,
            score: Math.round(aggregate.total / aggregate.count)
          })),
          estimated: false
        };
      }
    }
    if (reviews.length) {
      const legacyDrivers = getConsumerDrivers(source, reviews);
      return {
        drivers: consumerDriverDefinitions.map(driver => ({
          key: driver.key,
          label: driver.label,
          score: clamp(legacyDrivers.values[driver.key])
        })),
        estimated: !legacyDrivers.explicit
      };
    }
    return { drivers: [], estimated: false };
  }

  function normalizeHistory(rawHistory, reviews) {
    let records = rawHistory;
    if (typeof records === 'string') {
      try {
        records = JSON.parse(records);
      } catch {
        records = [];
      }
    }
    if (records && !Array.isArray(records) && typeof records === 'object') {
      records = Object.entries(records).map(([month, value]) =>
        value && typeof value === 'object' ? { month, ...value } : { month, value }
      );
    }
    if (Array.isArray(records) && records.length) {
      return records.map((record, index) => {
        const source = record && typeof record === 'object' ? record : { value: record };
        const date = firstValue(source, ['month', 'period', 'date', 'createdAt', 'created_at', 'timestamp']);
        const rawScore = firstValue(source, [
          'averageScore', 'average_score', 'avgScore', 'avg_score', 'score', 'rating',
          'average', 'value', 'calificacion', 'calificación', 'promedio'
        ]);
        const reviewCount = readNumber(firstValue(source, [
          'reviewCount', 'review_count', 'reviewsCount', 'reviews_count', 'volume', 'count'
        ]));
        return {
          month: date === null ? `corte-${index + 1}` : String(date),
          score: toScore(rawScore),
          reviewCount: reviewCount === null ? null : Math.max(0, Math.round(reviewCount)),
          order: Date.parse(String(date || '')) || index
        };
      }).sort((left, right) => left.order - right.order);
    }

    const byMonth = new Map();
    reviews.forEach(review => {
      if (!review.createdAt || review.score === null) return;
      const dateString = String(review.createdAt);
      let month = /^\d{4}-\d{2}/.test(dateString) ? dateString.slice(0, 7) : '';
      if (!month) {
        const date = new Date(dateString);
        if (!Number.isFinite(date.getTime())) return;
        month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      }
      const aggregate = byMonth.get(month) || { total: 0, count: 0 };
      aggregate.total += review.score;
      aggregate.count += 1;
      byMonth.set(month, aggregate);
    });
    return [...byMonth.entries()]
      .sort(([monthA], [monthB]) => monthA.localeCompare(monthB))
      .map(([month, aggregate], index) => ({
        month,
        score: Math.round(aggregate.total / aggregate.count),
        reviewCount: aggregate.count,
        order: index
      }));
  }

  function collectCompanyReviews(source) {
    const identity = [
      firstValue(source, ['id', 'companyId', 'company_id', 'brandId', 'brand_id']),
      firstValue(source, ['name', 'companyName', 'company_name', 'brand', 'brandName'])
    ].filter(value => value !== null).map(value => String(value).trim().toLowerCase());
    const reviewFields = [
      'reviews', 'comments', 'opinions', 'evaluations', 'reviewList', 'reviewsList',
      'reviewRecords', 'review_records', 'commentList', 'commentsList', 'ratings',
      'reseñas', 'resenas', 'comentarios', 'feedback', 'surveyComments', 'survey_comments',
      'surveyResponses', 'survey_responses', 'reviewResponses', 'review_responses'
    ];
    const reviews = reviewFields.flatMap(key => toCommentEntries(source[key]));
    const surveyCollection = source.surveys instanceof Map
      ? [...source.surveys.values()]
      : Array.isArray(source.surveys)
        ? source.surveys
        : source.surveys && typeof source.surveys === 'object'
          ? Object.values(source.surveys)
          : [];
    surveyCollection.forEach(survey => {
      if (!survey || typeof survey !== 'object') return;
      ['responses', 'comments', 'feedback', 'surveyComments', 'reviewComments', 'respuestas'].forEach(key => {
        reviews.push(...toCommentEntries(survey[key]));
      });
      if (['text', 'texto', 'feedback', 'comment', 'comentario'].some(key =>
        survey[key] !== undefined && survey[key] !== null
      )) reviews.push(survey);
    });
    [
      'reviewsByCompany', 'reviews_by_company', 'commentsByCompany', 'comments_by_company',
      'feedbackByCompany', 'feedback_by_company'
    ].forEach(key => {
      const collection = source[key];
      if (!collection || typeof collection !== 'object') return;
      const entries = collection instanceof Map ? [...collection.entries()] : Object.entries(collection);
      identity.forEach(value => {
        const found = entries.find(([key]) => String(key).trim().toLowerCase() === value);
        if (found) reviews.push(...toCommentEntries(found[1]));
      });
    });

    if (Array.isArray(evaluations)) {
      evaluations.forEach(review => {
        if (!review || typeof review !== 'object') return;
        const related = firstValue(review, ['companyId', 'company_id', 'brandId', 'brand_id']);
        const relatedCompany = firstValue(review, ['company', 'companies', 'brand']);
        const relatedName = relatedCompany && typeof relatedCompany === 'object'
          ? firstValue(relatedCompany, ['name', 'companyName', 'company_name', 'brand'])
          : relatedCompany;
        const matchesId = related !== null && identity.includes(String(related).trim().toLowerCase());
        const matchesName = relatedName !== null &&
          identity.includes(String(relatedName).trim().toLowerCase());
        if (matchesId || matchesName) reviews.push(review);
      });
    }

    const seen = new Set();
    return reviews.map(normalizeReview).filter(review => {
      if (!review.text && review.score === null) return false;
      const key = review.id !== null && review.id !== undefined
        ? `id:${String(review.id)}`
        : `data:${normalizeText(review.text)}|${review.score}|${String(review.createdAt || '')}|${normalizeText(review.author)}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function normalizeCompanyData(rawCompany) {
    const source = rawCompany && typeof rawCompany === 'object' ? rawCompany : {};
    const reviews = collectCompanyReviews(source);
    const reviewScores = reviews.map(review => review.score).filter(score => score !== null);
    const rawAverage = firstValue(source, [
      'averageScore', 'average_score', 'avgScore', 'avg_score', 'overallScore', 'overall_score',
      'scoreAverage', 'score', 'averageRating', 'average_rating', 'avgRating', 'avg_rating',
      'rating_average', 'reviewAverage', 'review_average', 'rating', 'calificacion',
      'calificación', 'promedio', 'promedio_calificacion', 'promedio_calificación'
    ]);
    const explicitAverage = toScore(rawAverage);
    const averageScore = explicitAverage !== null
      ? explicitAverage
      : reviewScores.length
        ? Math.round(reviewScores.reduce((total, score) => total + score, 0) / reviewScores.length)
        : null;
    const rawCount = readNumber(firstValue(source, [
      'reviewCount', 'review_count', 'reviewsCount', 'reviews_count', 'ratingCount',
      'rating_count', 'totalReviews', 'total_reviews', 'totalResenas', 'totalReseñas',
      'total_resenas', 'total_reseñas', 'cantidadResenas', 'cantidadReseñas', 'cantidad_resenas'
    ]));
    const reviewCount = Math.max(reviews.length, Math.max(0, Math.round(rawCount || 0)));
    const driverData = normalizeDrivers(source, reviews);
    const historySource = firstValue(source, [
      'monthlyHistory', 'monthly_history', 'monthlyRecords', 'monthly_records',
      'historyMonthly', 'historicalData', 'history', 'monthlyMetrics',
      'monthlyReviewHistory', 'monthly_review_history', 'monthlyScores', 'monthly_scores',
      'historialMensual', 'historial_mensual', 'registrosMensuales', 'registros_mensuales'
    ]);
    const monthlyHistory = normalizeHistory(historySource, reviews);
    const rawName = firstValue(source, ['name', 'companyName', 'company_name', 'brand', 'brandName', 'nombre']);
    const rawCategory = firstValue(source, ['category', 'industry', 'businessCategory', 'business_category', 'categoria', 'rubro']);
    const company = {
      __studioMCDANormalized: true,
      id: firstValue(source, ['id', 'companyId', 'company_id', 'brandId', 'brand_id']),
      name: typeof rawName === 'string' || typeof rawName === 'number'
        ? String(rawName).trim() || 'Empresa sin nombre'
        : 'Empresa sin nombre',
      category: typeof rawCategory === 'string' || typeof rawCategory === 'number'
        ? String(rawCategory).trim() || 'Sin categoría'
        : 'Sin categoría',
      reviewCount,
      averageScore,
      reviews,
      comments: reviews,
      drivers: driverData.drivers,
      driversEstimated: driverData.estimated,
      monthlyHistory
    };
    company.commentAnalysis = analyzeComments(reviews);
    return company;
  }

  const normalizeCompany = normalizeCompanyData;

  function computeCompanySignals(normalizedCompany) {
    const company = normalizeCompany(normalizedCompany);
    const reviews = company.reviews || [];
    const reviewCount = Number.isFinite(company.reviewCount) ? company.reviewCount : 0;
    const commentAnalysis = company.commentAnalysis || analyzeComments(reviews);
    const distribution = reviews.reduce((result, review) => {
      const sentiment = ['positive', 'neutral', 'negative'].includes(review.sentiment)
        ? review.sentiment
        : 'neutral';
      result[sentiment] += 1;
      return result;
    }, { positive: 0, neutral: 0, negative: 0 });
    const sortedDrivers = [...company.drivers].sort((left, right) => left.score - right.score);
    const weakestDriver = sortedDrivers[0] || null;
    const strongestDriver = sortedDrivers[sortedDrivers.length - 1] || null;
    const driverScores = sortedDrivers.map(driver => driver.score);
    const averageDrivers = driverScores.length
      ? Math.round(driverScores.reduce((total, score) => total + score, 0) / driverScores.length)
      : null;
    const driverGap = weakestDriver && strongestDriver
      ? strongestDriver.score - weakestDriver.score
      : null;
    const driverSpread = averageDrivers === null ? 0 : Math.sqrt(
      driverScores.reduce((total, score) => total + (score - averageDrivers) ** 2, 0) / driverScores.length
    );
    const objections = commentAnalysis.topics.map(topic => ({
      ...topic,
      share: topic.criticalShare,
      allMentionShare: topic.share
    }));
    const history = Array.isArray(company.monthlyHistory) ? company.monthlyHistory : [];
    const latest = history.length ? history[history.length - 1] : null;
    const previous = history.length > 1 ? history[history.length - 2] : null;
    const scoreDelta = latest && previous && latest.score !== null && previous.score !== null
      ? latest.score - previous.score
      : null;
    const reviewCountDelta = latest && previous &&
      latest.reviewCount !== null && previous.reviewCount !== null
      ? latest.reviewCount - previous.reviewCount
      : null;
    const historyDelta = latest && previous ? {
      latestMonth: latest.month,
      previousMonth: previous.month,
      latestScore: latest.score,
      previousScore: previous.score,
      scoreDelta,
      latestReviewCount: latest.reviewCount,
      previousReviewCount: previous.reviewCount,
      reviewCountDelta,
      value: scoreDelta !== null ? scoreDelta : reviewCountDelta,
      metric: scoreDelta !== null ? 'score' : reviewCountDelta !== null ? 'reviewCount' : null
    } : null;
    return {
      company,
      averageScore: company.averageScore,
      reviewCount,
      distribution: {
        ...distribution,
        positiveShare: reviews.length ? toPercent(distribution.positive, reviews.length) : null,
        neutralShare: reviews.length ? toPercent(distribution.neutral, reviews.length) : null,
        criticalShare: reviews.length ? toPercent(distribution.negative, reviews.length) : null,
        sampleCount: reviews.length
      },
      commentAnalysis,
      drivers: sortedDrivers,
      driverByKey: Object.fromEntries(sortedDrivers.map(driver => [driver.key, driver])),
      weakestDriver,
      strongestDriver,
      averageDrivers,
      driverGap,
      driverSpread: Math.round(driverSpread),
      objections,
      dominantObjection: commentAnalysis.dominantConcern
        ? objections.find(item => item.key === commentAnalysis.dominantConcern.key) || null
        : null,
      dominantTopic: commentAnalysis.dominantTopic
        ? objections.find(item => item.key === commentAnalysis.dominantTopic.key) || null
        : null,
      historyDelta,
      hasEvidence: reviewCount > 0 || sortedDrivers.length > 0 || history.length > 0 || company.averageScore !== null
    };
  }

  function evaluateWeaknesses(signals) {
    signals = signals && typeof signals === 'object' ? signals : computeCompanySignals({});
    const distribution = signals.distribution || { criticalShare: 0, sampleCount: 0 };
    const objections = Array.isArray(signals.objections) ? signals.objections : [];
    const count = signals.reviewCount;
    const average = signals.averageScore;
    const driverMap = signals.driverByKey || {};
    const trust = driverMap.trust ? driverMap.trust.score : null;
    const socialProof = driverMap.socialProof ? driverMap.socialProof.score : null;
    const trustObjection = objections.find(item => item.key === 'trust');
    const clarityObjection = objections.find(item => item.key === 'clarity');
    const deliveryObjection = objections.find(item => item.key === 'delivery');
    const serviceObjection = objections.find(item => item.key === 'service');
    const priceObjection = objections.find(item => item.key === 'price');
    const strongestObjection = signals.dominantObjection;
    const reviewScarcity = clamp((20 - (Number.isFinite(count) ? count : 0)) / 20 * 100);
    const lowTrust = trust === null ? 0 : 100 - trust;
    const lowSocialProof = socialProof === null ? reviewScarcity : 100 - socialProof;
    const criticalTrustDriver = trust !== null && trust < 45 ? (45 - trust) * 0.45 : 0;
    const psychology = signals.hasEvidence
      ? clamp(lowTrust * 0.3 + lowSocialProof * 0.22 +
        (distribution.criticalShare || 0) * 0.18 +
        (trustObjection ? trustObjection.share || 0 : 0) * 0.18 +
        reviewScarcity * 0.12 + criticalTrustDriver)
      : 0;

    const qualityPotential = average === null ? 0 : clamp((average - 60) / 40 * 100);
    const stagnantVolume = signals.historyDelta && signals.historyDelta.reviewCountDelta !== null &&
      signals.historyDelta.reviewCountDelta <= 0 ? 100 : 0;
    const inbound = signals.hasEvidence
      ? clamp(qualityPotential * 0.45 + reviewScarcity * 0.4 + stagnantVolume * 0.15)
      : 0;

    const dominantRate = strongestObjection ? strongestObjection.share : 0;
    const repetition = strongestObjection ? clamp((strongestObjection.count - 1) * 18) : 0;
    const contentTopicRate = Math.max(
      clarityObjection ? clarityObjection.share || 0 : 0,
      deliveryObjection ? deliveryObjection.share || 0 : 0,
      serviceObjection ? serviceObjection.share || 0 : 0,
      priceObjection ? priceObjection.share || 0 : 0
    );
    const content = signals.hasEvidence
      ? clamp(dominantRate * 0.32 + (distribution.criticalShare || 0) * 0.2 +
        contentTopicRate * 0.3 + repetition * 0.1)
      : 0;

    const niche = signals.driverGap === null
      ? 0
      : clamp(signals.driverGap * 0.68 + signals.driverSpread * 0.32);
    return [
      { key: 'consumerPsychology', label: 'Psicología del consumidor', score: Math.round(psychology), components: { lowTrust, lowSocialProof, criticalShare: distribution.criticalShare || 0, trustObjection: trustObjection ? trustObjection.share || 0 : 0, reviewScarcity, criticalTrustDriver } },
      { key: 'inboundMarketing', label: 'Inbound marketing', score: Math.round(inbound), components: { qualityPotential, reviewScarcity, stagnantVolume } },
      { key: 'contentMarketing', label: 'Marketing de contenidos', score: Math.round(content), components: { dominantObjection: dominantRate, criticalShare: distribution.criticalShare || 0, clarity: clarityObjection ? clarityObjection.share || 0 : 0, repetition } },
      { key: 'nicheStrategy', label: 'Estrategia de nicho', score: Math.round(niche), components: { driverGap: signals.driverGap || 0, driverSpread: signals.driverSpread } }
    ].sort((left, right) => right.score - left.score);
  }

  function interpolate(template, values) {
    return template.replace(/\{(\w+)\}/g, (match, key) =>
      values[key] === undefined || values[key] === null ? match : String(values[key])
    );
  }

  function localizeActionValues(values) {
    return Object.fromEntries(Object.entries(values).map(([key, value]) => [
      key,
      ['driver', 'strong', 'weak', 'metric', 'topic', 'weakDriver', 'strongDriver'].includes(key) &&
        typeof value === 'string'
        ? { translationKey: value }
        : value
    ]));
  }

  function buildActionPlan(company, signals, rankedWeaknesses) {
    const normalized = normalizeCompany(company);
    signals = signals && typeof signals === 'object' && signals.distribution &&
      signals.commentAnalysis && Array.isArray(signals.objections)
      ? signals
      : computeCompanySignals(normalized);
    rankedWeaknesses = Array.isArray(rankedWeaknesses) ? rankedWeaknesses : evaluateWeaknesses(signals);
    const primary = rankedWeaknesses[0] || null;
    const selectedPrimary = signals.hasEvidence && primary && primary.score > 0 ? primary : null;
    const secondary = selectedPrimary && rankedWeaknesses[1] && rankedWeaknesses[1].score > 0 &&
      selectedPrimary.score - rankedWeaknesses[1].score <= 8 ? rankedWeaknesses[1] : null;
    const dominant = signals.dominantObjection;
    const topic = dominant ? dominant.label : 'dudas del proceso de compra';
    const topicCount = dominant ? dominant.criticalCount : 0;
    const weakest = signals.weakestDriver ? signals.weakestDriver.label : 'confianza de compra';
    const strongest = signals.strongestDriver ? signals.strongestDriver.label : 'la fortaleza mejor valorada';
    const strategyKey = selectedPrimary ? selectedPrimary.key : signals.hasEvidence ? 'maintenance' : 'validation';
    const strategyLabel = selectedPrimary
      ? selectedPrimary.label
      : signals.hasEvidence ? 'Optimización continua' : 'Validación de datos';
    let actionTemplates;

    if (!signals.hasEvidence) {
      actionTemplates = [
        ['Durante 14 días, solicita de forma neutral una opinión a cada cliente con experiencia confirmada y registra calificación, texto y fecha para crear una línea base.', {}],
        ['Entrevista a cinco clientes potenciales de {category} sobre sus criterios de compra; conserva las objeciones textuales para orientar la primera prueba.', { category: normalized.category }],
        ['Antes de invertir en una campaña, carga reseñas reales y al menos dos cortes mensuales comparables.', {}]
      ];
    } else if (!selectedPrimary) {
      actionTemplates = [
        ['Mantén el nivel actual de {metric} ({score}/100) y revisa semanalmente nuevas reseñas para detectar una caída temprana.', {
          metric: signals.strongestDriver ? signals.strongestDriver.label : 'calificación general',
          score: signals.strongestDriver ? signals.strongestDriver.score : signals.averageScore
        }],
        ['Prueba una mejora acotada para {category} con una métrica de conversión y una línea base antes de ampliar inversión.', { category: normalized.category }],
        ['Compara puntuación, volumen y objeciones al siguiente corte mensual; cambia la prioridad solo si una señal empeora de forma consistente.', {}]
      ];
    } else if (strategyKey === 'consumerPsychology') {
      actionTemplates = [
        ['Reduce la fricción en {driver}: publica condiciones, respaldo o evidencia verificable junto al punto de decisión y mide consultas y conversiones durante 14 días.', { driver: weakest }],
        ['Responde la objeción de {topic} observada en {topicCount} de {sampleCount} comentarios analizados; compara la proporción de comentarios críticos después del cambio.', {
          topic,
          topicCount,
          sampleCount: signals.commentAnalysis.textCount
        }],
        ['Solicita una opinión neutral después de cada experiencia confirmada y compara el volumen mensual sin condicionar el tipo de valoración.', {}]
      ];
    } else if (strategyKey === 'inboundMarketing') {
      actionTemplates = [
        ['Usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción única; mide visitas y consultas durante 14 días.', { driver: strongest, score: signals.strongestDriver ? signals.strongestDriver.score : signals.averageScore }],
        ['Activa una solicitud de reseña poscompra para todos los clientes elegibles y compara el próximo corte con las {count} reseñas actuales.', { count: signals.reviewCount }],
        ['Publica una prueba de contenido por canal con enlace etiquetado y registra clics, consultas y conversión antes de ampliar inversión.', {}]
      ];
    } else if (strategyKey === 'contentMarketing') {
      actionTemplates = [
        ['Convierte la objeción de {topic} ({count} menciones) en una respuesta visible: FAQ, guía breve o demostración junto a la oferta.', { topic, count: topicCount }],
        ['Publica tres piezas que contesten preguntas reales de clientes de {category}; mide guardados, clics y consultas durante dos semanas.', { category: normalized.category }],
        ['Revisa las nuevas reseñas al cierre del periodo y confirma si disminuyen las menciones de {topic} antes de escalar el formato.', { topic }]
      ];
    } else {
      actionTemplates = [
        ['Prueba un segmento que valore {strong} ({high}/100), en vez de comunicar una oferta amplia; contrástalo con la brecha de {weak} ({low}/100).', {
          strong: strongest,
          high: signals.strongestDriver ? signals.strongestDriver.score : 0,
          weak: weakest,
          low: signals.weakestDriver ? signals.weakestDriver.score : 0
        }],
        ['Compara dos mensajes para {category} con el mismo canal, presupuesto y periodo; registra consultas y conversiones por variante.', { category: normalized.category }],
        ['Mantén la variante que mejore conversión sin reducir la puntuación de reseñas; valida el resultado antes de escalar.', {}]
      ];
    }

    const steps = actionTemplates.map(([template, values]) => {
      const rawValues = { company: normalized.name, ...values };
      return {
        template,
        values: localizeActionValues(rawValues),
        text: interpolate(template, rawValues)
      };
    });
    const secondaryTopic = signals.dominantObjection || signals.dominantTopic;
    const secondaryTopicCount = secondaryTopic ? secondaryTopic.count : 0;
    const secondaryTopicCriticalCount = secondaryTopic ? secondaryTopic.criticalCount : 0;
    const secondarySampleCount = signals.commentAnalysis.textCount;
    const secondaryDriver = signals.weakestDriver;
    const secondaryRationale = !secondary
      ? null
      : secondaryTopic
        ? {
          template: '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. La voz del cliente señala {topic}: {count} menciones, {criticalCount} críticas entre {sampleCount} comentarios; {driver} está en {driverScore}/100.',
          values: {
            strategy: { translationKey: secondary.label },
            secondaryScore: secondary.score,
            primaryStrategy: { translationKey: selectedPrimary.label },
            primaryScore: selectedPrimary.score,
            difference: selectedPrimary.score - secondary.score,
            topic: { translationKey: secondaryTopic.label },
            count: secondaryTopicCount,
            criticalCount: secondaryTopicCriticalCount,
            sampleCount: secondarySampleCount,
            driver: secondaryDriver ? { translationKey: secondaryDriver.label } : 'drivers',
            driverScore: secondaryDriver ? secondaryDriver.score : '—'
          }
        }
        : {
          template: '{strategy} ({secondaryScore}/100) entra como complemento de {primaryStrategy} ({primaryScore}/100) porque la diferencia es de {difference} puntos. No hay un patrón textual recurrente; se apoya en {driver} ({driverScore}/100) y {reviewCount} reseñas.',
          values: {
            strategy: { translationKey: secondary.label },
            secondaryScore: secondary.score,
            primaryStrategy: { translationKey: selectedPrimary.label },
            primaryScore: selectedPrimary.score,
            difference: selectedPrimary.score - secondary.score,
            driver: secondaryDriver ? { translationKey: secondaryDriver.label } : 'la calificación general',
            driverScore: secondaryDriver ? secondaryDriver.score : signals.averageScore ?? '—',
            reviewCount: signals.reviewCount
          }
        };
    const secondaryActionTemplates = {
      consumerPsychology: secondaryTopic
        ? ['Psicología del consumidor: ante {topic}, reduce la fricción en {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.', {
            topic: secondaryTopic.label,
            driver: weakest,
            score: secondaryDriver ? secondaryDriver.score : '—'
          }]
        : ['Psicología del consumidor: refuerza {driver} ({score}/100) con condiciones claras y una prueba verificable; mide si bajan las dudas en el siguiente corte.', {
            driver: weakest,
            score: secondaryDriver ? secondaryDriver.score : '—'
          }],
      inboundMarketing: secondaryTopic
        ? ['Inbound marketing: crea una página de captación que responda a {topic}, destaque {driver} ({score}/100) y cierre con una llamada a la acción; mide consultas durante 14 días.', {
            topic: secondaryTopic.label,
            driver: strongest,
            score: signals.strongestDriver ? signals.strongestDriver.score : signals.averageScore
          }]
        : ['Inbound marketing: usa {driver} ({score}/100) como evidencia en una página de captación con una llamada a la acción; mide consultas durante 14 días.', {
            driver: strongest,
            score: signals.strongestDriver ? signals.strongestDriver.score : signals.averageScore
          }],
      contentMarketing: secondaryTopic
        ? ['Marketing de contenidos: convierte {topic} ({count} menciones) en una respuesta útil —FAQ, guía breve o demostración— y revisa si baja su recurrencia en nuevas reseñas.', {
            topic: secondaryTopic.label,
            count: secondaryTopicCount
          }]
        : ['Marketing de contenidos: publica una guía breve que responda dudas frecuentes de compra y mide consultas y menciones en las nuevas reseñas.', {}],
      nicheStrategy: secondaryTopic
        ? ['Estrategia de nicho: prueba un mensaje para el segmento que valora {strong} ({score}/100) y responde a {topic}; compara consultas y conversión con una oferta amplia.', {
            strong: strongest,
            score: signals.strongestDriver ? signals.strongestDriver.score : signals.averageScore,
            topic: secondaryTopic.label
          }]
        : ['Estrategia de nicho: contrasta un mensaje para clientes que valoren {strong} ({score}/100) con una oferta amplia y compara consultas y conversión.', {
            strong: strongest,
            score: signals.strongestDriver ? signals.strongestDriver.score : signals.averageScore
          }]
    };
    const secondaryTemplate = secondary && secondaryActionTemplates[secondary.key];
    const secondaryValues = secondaryTemplate
      ? { company: normalized.name, ...secondaryTemplate[1] }
      : {};
    const complementaryStrategies = getComplementaryMarketingStrategies(signals);
    const complementaryText = complementaryStrategies.length === 0
      ? ''
      : complementaryStrategies.length > 1
        ? ` Estrategias complementarias recomendadas: ${complementaryStrategies.join(' + ')}.`
        : ` Estrategia complementaria recomendada: ${complementaryStrategies[0]}.`;
    const secondaryStep = secondary ? {
      label: secondary.label,
      score: secondary.score,
      difference: selectedPrimary.score - secondary.score,
      rationale: {
        template: secondaryRationale.template,
        values: localizeActionValues(secondaryRationale.values)
      },
      step: {
        template: `${secondaryTemplate[0]}${complementaryText}`,
        values: localizeActionValues(secondaryValues),
        text: interpolate(secondaryTemplate[0], secondaryValues)
      }
    } : null;
    const driverEvidence = signals.weakestDriver && signals.strongestDriver
      ? `Driver más débil: ${signals.weakestDriver.label} (${signals.weakestDriver.score}/100); más fuerte: ${signals.strongestDriver.label} (${signals.strongestDriver.score}/100); brecha: ${signals.driverGap} puntos.`
      : 'No hay drivers suficientes para calcular una brecha.';
    const trendEvidence = signals.historyDelta
      ? signals.historyDelta.scoreDelta !== null
        ? `Variación mensual de puntuación: ${signals.historyDelta.scoreDelta > 0 ? '+' : ''}${signals.historyDelta.scoreDelta} puntos (${signals.historyDelta.previousMonth} a ${signals.historyDelta.latestMonth}).`
        : signals.historyDelta.reviewCountDelta !== null
          ? `Variación mensual de reseñas: ${signals.historyDelta.reviewCountDelta > 0 ? '+' : ''}${signals.historyDelta.reviewCountDelta} (${signals.historyDelta.previousMonth} a ${signals.historyDelta.latestMonth}).`
          : 'Hay historial mensual, pero no dos valores comparables para calcular variación.'
      : 'Sin dos cortes mensuales comparables para estimar la tendencia.';
    const objectionEvidence = dominant
      ? `Objeción más repetida: ${dominant.label}, ${dominant.criticalCount} de ${signals.commentAnalysis.textCount} comentarios analizados.`
      : 'No se detectó una objeción recurrente en el texto disponible.';
    const commentEvidence = signals.commentAnalysis.evidence
      ? ` Evidencia textual: “${signals.commentAnalysis.evidence.excerpt}”.`
      : ' No hay fragmentos de comentarios disponibles para citar.';
    const rationale = !signals.hasEvidence
      ? `No hay reseñas, drivers ni historial suficientes para cuantificar el principal freno de ${normalized.name}.`
      : selectedPrimary
        ? `Con base en ${normalized.name}: ${signals.averageScore === null ? 'promedio no disponible' : `${signals.averageScore}/100`} y ${signals.reviewCount} reseñas. ${driverEvidence} ${objectionEvidence} ${trendEvidence}${commentEvidence}`
        : `No se detecta una debilidad con criticidad relevante para ${normalized.name}; conserva la línea base y monitorea cambios.`;
    return {
      strategyKey,
      strategy: strategyLabel,
      criticality: selectedPrimary ? selectedPrimary.score : null,
      primaryWeakness: selectedPrimary,
      secondaryWeakness: secondary,
      secondaryStep,
      rationale,
      evidence: {
        company: normalized.name,
        averageScore: signals.averageScore,
        reviewCount: signals.reviewCount,
        weakestDriver: signals.weakestDriver,
        strongestDriver: signals.strongestDriver,
        driverGap: signals.driverGap,
        historyDelta: signals.historyDelta,
        objections: signals.objections,
        commentAnalysis: signals.commentAnalysis,
        criticalShare: signals.distribution.criticalShare,
        positiveShare: signals.distribution.positiveShare
      },
      steps
    };
  }

  function buildStructuredDiagnosis(signals) {
    signals = signals && typeof signals === 'object' ? signals : computeCompanySignals({});
    const company = signals.company || normalizeCompany({});
    const distribution = signals.distribution || {};
    const comments = signals.commentAnalysis || analyzeComments([]);
    const sampleCount = Number.isFinite(distribution.sampleCount) ? distribution.sampleCount : 0;
    const reviewCount = Number.isFinite(signals.reviewCount) ? signals.reviewCount : 0;
    const panorama = sampleCount
      ? {
          template: signals.averageScore === null
            ? 'La calificación general no está disponible; hay {reviewCount} reseñas registradas. Distribución de {sampleCount} opiniones clasificables: {positive}% positivas, {neutral}% neutrales y {critical}% críticas.'
            : 'Calificación general: {score}/100; {reviewCount} reseñas registradas. Distribución de {sampleCount} opiniones clasificables: {positive}% positivas, {neutral}% neutrales y {critical}% críticas.',
          values: {
            score: signals.averageScore,
            reviewCount,
            sampleCount,
            positive: distribution.positiveShare,
            neutral: distribution.neutralShare,
            critical: distribution.criticalShare
          }
        }
      : {
          template: signals.averageScore === null
            ? 'No hay calificación ni opiniones analizables; se registran {reviewCount} reseñas sin datos suficientes para medir el tono.'
            : 'Calificación general: {score}/100; {reviewCount} reseñas registradas. No hay opiniones clasificables para calcular proporciones de tono.',
          values: { score: signals.averageScore, reviewCount }
        };
    const history = Array.isArray(company.monthlyHistory) ? company.monthlyHistory : [];
    const trend = signals.historyDelta;
    const trendSummary = trend && trend.scoreDelta !== null
      ? {
          template: 'Entre {previous} y {latest}, la puntuación cambió {delta} puntos.',
          values: {
            previous: trend.previousMonth,
            latest: trend.latestMonth,
            delta: `${trend.scoreDelta > 0 ? '+' : ''}${trend.scoreDelta}`
          }
        }
      : trend && trend.reviewCountDelta !== null
        ? {
            template: 'Entre {previous} y {latest}, el volumen cambió {delta} reseñas.',
            values: {
              previous: trend.previousMonth,
              latest: trend.latestMonth,
              delta: `${trend.reviewCountDelta > 0 ? '+' : ''}${trend.reviewCountDelta}`
            }
          }
        : {
            template: history.length
              ? 'Hay historial, pero no dos cortes comparables con el mismo indicador para calcular una tendencia.'
              : 'No hay historial mensual comparable; no se puede estimar una tendencia sin inventar una variación.',
            values: {}
          };
    const drivers = signals.strongestDriver && signals.weakestDriver
      ? {
          template: 'Promedio de drivers: {average}/100. Más fuerte: {strong} ({high}/100; {strongDeviation} frente al promedio) y más débil: {weak} ({low}/100; {weakDeviation} frente al promedio); brecha entre ambos: {gap} puntos. {interpretation}',
          values: {
            average: signals.averageDrivers,
            strong: { translationKey: signals.strongestDriver.label },
            high: signals.strongestDriver.score,
            strongDeviation: `${signals.strongestDriver.score - signals.averageDrivers > 0 ? '+' : ''}${signals.strongestDriver.score - signals.averageDrivers}`,
            weak: { translationKey: signals.weakestDriver.label },
            low: signals.weakestDriver.score,
            weakDeviation: `${signals.weakestDriver.score - signals.averageDrivers > 0 ? '+' : ''}${signals.weakestDriver.score - signals.averageDrivers}`,
            gap: signals.driverGap,
            interpretation: {
              translationKey: signals.driverGap >= 25
                ? 'Una brecha amplia sugiere una experiencia irregular entre atributos; es una señal de priorización, no una causa probada.'
                : signals.driverGap >= 12
                  ? 'La brecha es moderada; conviene proteger el atributo fuerte mientras se mejora el rezagado.'
                  : 'Los drivers están relativamente equilibrados; valida cambios con comentarios y próximos cortes.'
            }
          }
        }
      : {
          template: 'No hay suficientes drivers disponibles para calcular promedio, fortaleza ni brecha.',
          values: {}
        };
    const usedCommentEvidence = new Set();
    const topicEntries = (Array.isArray(comments.topics) ? comments.topics : [])
      .filter(topic => topic && topic.count > 0)
      .slice(0, 3)
      .map(topic => {
        const example = (topic.examples || [])
          .find(item => item.sentiment === 'negative' &&
            !usedCommentEvidence.has(normalizeText(item.excerpt))) ||
          (topic.examples || []).find(item => !usedCommentEvidence.has(normalizeText(item.excerpt)));
        if (example) usedCommentEvidence.add(normalizeText(example.excerpt));
        return {
          template: '{company} · {topic} — menciones: {count}; con tono crítico: {criticalCount}/{sampleCount}.{example}',
          values: {
            company: company.name,
            topic: { translationKey: topic.label },
            count: topic.count,
            criticalCount: topic.criticalCount,
            sampleCount: comments.textCount,
            example: example ? ` Ejemplo real: “${example.excerpt}”.` : ''
          }
        };
      });
    const voice = topicEntries.length
      ? topicEntries
      : [{
          template: comments.textCount
            ? 'Hay texto de clientes, pero no aparece un patrón temático recurrente entre las categorías analizadas.'
            : reviewCount
              ? 'Hay reseñas registradas, pero no texto disponible para sintetizar la voz del cliente.'
              : 'Aún no hay comentarios; no se atribuye una causa a partir de datos inexistentes.',
          values: {}
        }];
    const hasCriticalTheme = topicEntries.some(insight =>
      Number(insight.values.criticalCount) > 0
    );
    const hasPositiveTheme = (Array.isArray(comments.topics) ? comments.topics : [])
      .some(topic => topic && topic.count > 0 && topic.positiveCount > 0);
    const voiceImpact = topicEntries.length
      ? hasCriticalTheme
        ? {
            template: 'En {company}, estos temas críticos pueden elevar la fricción y afectar confianza, conversión o recompra; valida el efecto comercial antes de atribuir causalidad.',
            values: { company: company.name }
          }
        : hasPositiveTheme
          ? {
              template: 'En {company}, las menciones favorables pueden servir como prueba social; valida si generan consultas o recompra y no extrapoles a ventas sin medirlas.',
              values: { company: company.name }
            }
          : {
              template: 'En {company}, los temas no muestran un tono claro; úsalos como preguntas para seguimiento, no como explicación probada del desempeño.',
              values: { company: company.name }
            }
      : null;
    const concern = comments.dominantConcern;
    const weak = signals.weakestDriver;
    let causal;
    if (concern && weak) {
      causal = {
        template: 'Síntesis causal: el rezago en {driver} ({score}/100) coincide con {topic} en {count} de {sample} comentarios críticos. La combinación es consistente con fricción en la experiencia, pero no demuestra por sí sola causalidad.',
        values: {
          driver: { translationKey: weak.label },
          score: weak.score,
          topic: { translationKey: concern.label },
          count: concern.criticalCount,
          sample: comments.textCount
        }
      };
    } else if (concern) {
      causal = {
        template: 'Síntesis causal: {topic} aparece en {count} de {sample} comentarios críticos; sin drivers comparables, no se puede vincular el patrón a un atributo específico de la experiencia.',
        values: {
          topic: { translationKey: concern.label },
          count: concern.criticalCount,
          sample: comments.textCount
        }
      };
    } else if (weak) {
      causal = {
        template: 'Síntesis causal: {driver} es el rezago medible ({score}/100), pero no hay objeciones recurrentes en el texto para explicar su origen; trátalo como hipótesis por validar.',
        values: { driver: { translationKey: weak.label }, score: weak.score }
      };
    } else {
      causal = {
        template: 'Síntesis causal: faltan comentarios, drivers o cortes comparables suficientes para explicar el resultado; primero establece una línea base.',
        values: {}
      };
    }
    return { panorama, trend: trendSummary, drivers, voice, voiceImpact, causal };
  }

  function buildStrategicClose(signals, comparison = {}) {
    signals = signals && typeof signals === 'object' ? signals : computeCompanySignals({});
    const comments = signals.commentAnalysis || analyzeComments([]);
    const distribution = signals.distribution || {};
    const company = signals.company || normalizeCompany({});
    const concern = comments.dominantConcern;
    const weak = signals.weakestDriver;
    const strong = signals.strongestDriver;
    const sampleCount = Number.isFinite(comments.textCount) ? comments.textCount : 0;
    const sentimentSample = Number.isFinite(comments.total)
      ? comments.total
      : Number.isFinite(distribution.sampleCount) ? distribution.sampleCount : 0;
    const relativeWeakness = comparison.relativeWeakness || null;
    const relativeAdvantage = comparison.relativeAdvantage || null;

    const risk = relativeWeakness
      ? concern
        ? {
            template: 'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent} y coincide con menciones críticas sobre {topic}; esa brecha puede debilitar la preferencia frente a alternativas.',
            values: {
              company: company.name,
              metric: { translationKey: relativeWeakness.label },
              difference: relativeWeakness.difference,
              opponent: relativeWeakness.opponent,
              topic: { translationKey: concern.label }
            }
          }
        : {
            template: 'En {company}, riesgo crítico: {metric} queda {difference} puntos por debajo de {opponent}; esa brecha puede debilitar la preferencia frente a alternativas.',
            values: {
              company: company.name,
              metric: { translationKey: relativeWeakness.label },
              difference: relativeWeakness.difference,
              opponent: relativeWeakness.opponent
            }
          }
      : concern
        ? {
            template: 'En {company}, riesgo crítico: {topic} concentra {count} de {sample} opiniones críticas; si persiste, puede erosionar satisfacción y recompra.',
            values: { company: company.name, topic: { translationKey: concern.label }, count: concern.criticalCount, sample: sampleCount }
          }
        : weak
          ? {
              template: 'En {company}, riesgo crítico: {driver} está en {score}/100, el punto más bajo del perfil; vigílalo porque puede convertirse en fricción si empeora.',
              values: { company: company.name, driver: { translationKey: weak.label }, score: weak.score }
            }
          : {
              template: 'En {company}, el riesgo crítico no es cuantificable: faltan comentarios o drivers; no interpretes la ausencia de señales como ausencia de riesgo.',
              values: { company: company.name }
            };
    const positiveTopic = (Array.isArray(comments.topics) ? comments.topics : [])
      .find(topic => topic.positiveCount > 0);
    const lever = relativeAdvantage
      ? positiveTopic
        ? {
            template: 'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}; los comentarios favorables también mencionan {topic}.',
            values: {
              company: company.name,
              metric: { translationKey: relativeAdvantage.label },
              score: relativeAdvantage.value,
              difference: relativeAdvantage.advantage,
              opponent: relativeAdvantage.opponent,
              topic: { translationKey: positiveTopic.label }
            }
          }
        : {
            template: 'Para {company}, la palanca es defender {metric} ({score}/100), con {difference} puntos de ventaja sobre {opponent}.',
            values: {
              company: company.name,
              metric: { translationKey: relativeAdvantage.label },
              score: relativeAdvantage.value,
              difference: relativeAdvantage.advantage,
              opponent: relativeAdvantage.opponent
            }
          }
      : strong
        ? positiveTopic
          ? {
              template: 'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100), reforzado por menciones favorables de {topic}; conviértelo en prueba concreta en el punto de decisión.',
              values: {
                company: company.name,
                driver: { translationKey: strong.label },
                score: strong.score,
                topic: { translationKey: positiveTopic.label }
              }
            }
          : {
              template: 'Para {company}, la palanca de mayor impacto es activar {driver} ({score}/100) como prueba concreta en el punto de decisión.',
              values: { company: company.name, driver: { translationKey: strong.label }, score: strong.score }
            }
        : signals.averageScore !== null
          ? {
              template: 'Para {company}, la palanca por ahora es usar la calificación ({score}/100) como señal inicial y validarla con más reseñas y consultas.',
              values: { company: company.name, score: signals.averageScore }
            }
          : {
              template: 'Para {company}, la palanca está por validar: recopila evidencia comparable; aún no hay una fortaleza cuantificada para amplificar.',
              values: { company: company.name }
            };
    const criticalRateValue = Number.isFinite(distribution.criticalShare)
      ? distribution.criticalShare
      : Number.isFinite(comments.criticalShare) ? comments.criticalShare : null;
    const criticalRate = criticalRateValue !== null
      ? `${criticalRateValue}%`
      : 'sin línea base';
    const weakTarget = weak ? Math.min(100, weak.score + 5) : null;
    const measurement = {
      template: '{company} · medición a 14 días: comparar tasa de comentarios críticos ({criticalRate}; n={sample}) y el driver más débil, {driver} ({driverBaseline}/100; objetivo operativo {driverTarget}/100); registrar además calificación y consultas o recompra fuera de StudioMCD.',
      values: {
        company: company.name,
        criticalRate,
        sample: sentimentSample,
        driver: weak ? { translationKey: weak.label } : 'sin dato disponible',
        driverBaseline: weak ? weak.score : '—',
        driverTarget: weak ? weakTarget : '—'
      }
    };
    const hasDriverTarget = Boolean(weak && weak.score < 100);
    let decision;
    if (sentimentSample < 5) {
      if (hasDriverTarget && relativeWeakness) {
        decision = {
          template: '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}, pero no uses la proporción crítica con menos de 5 opiniones; valida el cambio con una mejora mínima de 5 puntos en {driver} al día 14.',
          values: {
            company: company.name,
            metric: { translationKey: relativeWeakness.label },
            opponent: relativeWeakness.opponent,
            driver: { translationKey: weak.label }
          }
        };
      } else if (hasDriverTarget) {
        decision = {
          template: 'Para {company}, con menos de 5 opiniones no uses la tasa crítica para escalar; valida una mejora mínima de 5 puntos en {driver} al día 14 y mantén la calificación disponible dentro de 2 puntos.',
          values: { company: company.name, driver: { translationKey: weak.label } }
        };
      } else if (sentimentSample > 0) {
        decision = {
          template: 'Para {company}, la muestra aún es menor que 5; no escales por esa proporción. Amplía la observación y vuelve a evaluar el driver disponible.',
          values: { company: company.name }
        };
      } else {
        decision = {
          template: 'Para {company}, establece una línea base antes de escalar; sin datos observables cualquier cambio sería especulativo.',
          values: { company: company.name }
        };
      }
    } else if (relativeWeakness) {
      decision = {
        template: hasDriverTarget
          ? '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin perder más de 2 puntos de calificación cuando esté disponible.'
          : '{company}: prioriza cerrar la brecha de {metric} frente a {opponent}; escala tras 14 días solo si la tasa crítica cae al menos 5 puntos porcentuales, manteniendo la calificación dentro de 2 puntos cuando esté disponible.',
        values: {
          company: company.name,
          metric: { translationKey: relativeWeakness.label },
          opponent: relativeWeakness.opponent,
          driver: hasDriverTarget ? { translationKey: weak.label } : ''
        }
      };
    } else if (relativeAdvantage) {
      decision = {
        template: hasDriverTarget
          ? '{company}: protege la ventaja en {metric} frente a {opponent}; amplía la táctica únicamente si la tasa crítica baja 5 puntos porcentuales o {driver} mejora 5 puntos, manteniendo la calificación dentro de 2 puntos cuando esté disponible.'
          : '{company}: protege la ventaja en {metric} frente a {opponent}; amplía solo si la tasa crítica baja al menos 5 puntos porcentuales y la calificación se mantiene dentro de 2 puntos cuando esté disponible.',
        values: {
          company: company.name,
          metric: { translationKey: relativeAdvantage.label },
          opponent: relativeAdvantage.opponent,
          driver: hasDriverTarget ? { translationKey: weak.label } : ''
        }
      };
    } else if (hasDriverTarget) {
      decision = {
        template: 'Para {company}, al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica o mejora 5 puntos {driver}, sin caer más de 2 puntos en calificación cuando esté disponible. Si no se cumple, ajusta y repite la medición.',
        values: { company: company.name, driver: { translationKey: weak.label } }
      };
    } else {
      decision = {
        template: 'Para {company}, al día 14 escala solo si baja al menos 5 puntos porcentuales la tasa crítica y la calificación se mantiene dentro de 2 puntos. Si no se cumple, ajusta y repite la medición.',
        values: { company: company.name }
      };
    }
    if (sentimentSample > 0 && sentimentSample < 5) {
      measurement.values.sampleCaveat = {
        translationKey: 'Muestra pequeña: interpreta la proporción como señal direccional, no como prueba concluyente.'
      };
      measurement.template += ' {sampleCaveat}';
    }
    if (company.reviewCount === 0 && !weak && !signals.averageScore) {
      measurement.template = 'Para {company}, recopila reseñas, drivers y métricas de conversión antes de fijar una meta; aún no existe una línea base de mejora.';
      measurement.values = { company: company.name };
    }
    return { risk, lever, measurement, decision };
  }

  function buildCampaignPlan(analysis, objective, channel, channelMode = 'Automático') {
    analysis = analysis && typeof analysis === 'object' ? analysis : analyzeCompany({});
    const company = normalizeCompany(analysis.company || {});
    const signals = analysis.signals && analysis.signals.commentAnalysis
      ? analysis.signals
      : computeCompanySignals(company);
    const actionPlan = analysis.actionPlan && Array.isArray(analysis.actionPlan.steps)
      ? analysis.actionPlan
      : buildActionPlan(company, signals, evaluateWeaknesses(signals));
    const objectiveDefinitions = {
      captacion: {
        label: campaignObjectiveLabels.captacion,
        kpi: 'consultas calificadas',
        template: 'Captación: enfoca {company} en un segmento de {category} que valore {strongDriver} ({strongScore}); usa las {reviewCount} reseñas como prueba social y corrige {weakDriver} ({weakScore}) antes de aumentar la inversión.'
      },
      conversion: {
        label: campaignObjectiveLabels.conversion,
        kpi: 'conversiones de compra',
        template: 'Conversión: elimina fricción en {weakDriver} ({weakScore}) para {company}; responde {objection} ({objectionCount} de {sampleCount} comentarios analizados) y prueba una llamada a la acción clara para {category}.'
      },
      fidelizacion: {
        label: campaignObjectiveLabels.fidelizacion,
        kpi: 'recompra y referidos',
        template: 'Fidelización: para {company}, protege {strongDriver} ({strongScore}) y mejora {weakDriver} ({weakScore}) con seguimiento poscompra y una solicitud de recomendación no condicionada.'
      },
      lanzamiento: {
        label: campaignObjectiveLabels.lanzamiento,
        kpi: 'pruebas iniciales',
        template: 'Lanzamiento: posiciona {company} en {category} alrededor de {strongDriver} ({strongScore}); presenta {averageScore} de valoración y {reviewCount} reseñas como evidencia disponible, y valida el mensaje con un segmento pequeño.'
      }
    };
    const channelDefinitions = {
      social: {
        label: campaignChannelLabels.social,
        kpi: 'clics, guardados y consultas',
        template: 'Redes sociales y testimonios: publica dos variantes que respondan {objection} y destaquen {strongDriver} ({strongScore}); compara guardados, clics y consultas por variante durante el mismo periodo.'
      },
      paid: {
        label: campaignChannelLabels.paid,
        kpi: 'costo por consulta calificada y conversión',
        template: 'Anuncios y captación: dirige dos anuncios a segmentos distintos de {category}; usa {strongDriver} ({strongScore}) como prueba, trata {weakDriver} ({weakScore}) en el mensaje y compara costo por consulta calificada.'
      },
      landing: {
        label: campaignChannelLabels.landing,
        kpi: 'visitas que llegan a consulta o compra',
        template: 'Página de venta y educación: coloca {averageScore} de valoración, {reviewCount} reseñas y una respuesta a {objection} junto a una sola llamada a la acción; mide qué proporción de visitas consulta o compra.'
      },
      crm: {
        label: campaignChannelLabels.crm,
        kpi: 'recompra, referidos y bajas',
        template: 'Email, fidelización y referidos: segmenta clientes con consentimiento; usa {strongDriver} ({strongScore}) para reforzar el vínculo y una acción concreta sobre {weakDriver} ({weakScore}); registra recompra y referidos por envío.'
      },
      service: {
        label: campaignChannelLabels.service,
        kpi: 'tiempo de respuesta y resolución',
        template: 'Atención y experiencia: ajusta el guion para resolver {objection} y mejorar {weakDriver} ({weakScore}); compara tiempo de respuesta, resolución y comentarios críticos ({criticalShare}) antes y después.'
      }
    };
    const selectedObjective = Object.prototype.hasOwnProperty.call(objectiveDefinitions, objective)
      ? objective
      : 'captacion';
    const selectedChannel = Object.prototype.hasOwnProperty.call(channelDefinitions, channel)
      ? channel
      : 'paid';
    const objectiveDefinition = objectiveDefinitions[selectedObjective];
    const channelDefinition = channelDefinitions[selectedChannel];
    const dominant = signals.dominantObjection;
    const valueForDriver = driver => driver
      ? `${driver.score}/100`
      : { translationKey: 'Sin datos' };
    const commonValues = {
      company: company.name,
      category: company.category,
      strategy: { translationKey: actionPlan.strategy },
      criticality: actionPlan.criticality === null
        ? { translationKey: 'Sin datos' }
        : `${actionPlan.criticality}/100`,
      weakDriver: signals.weakestDriver
        ? signals.weakestDriver.label
        : 'Sin datos',
      weakScore: valueForDriver(signals.weakestDriver),
      strongDriver: signals.strongestDriver
        ? signals.strongestDriver.label
        : 'Sin datos',
      strongScore: valueForDriver(signals.strongestDriver),
      objection: dominant ? dominant.label : 'dudas del proceso de compra',
      objectionCount: dominant ? dominant.criticalCount : 0,
      sampleCount: signals.distribution.sampleCount,
      reviewCount: signals.reviewCount,
      averageScore: signals.averageScore === null
        ? { translationKey: 'Sin datos' }
        : `${signals.averageScore}/100`,
      criticalShare: signals.distribution.criticalShare === null
        ? { translationKey: 'Sin datos' }
        : `${signals.distribution.criticalShare}%`,
      objective: { translationKey: objectiveDefinition.label },
      channel: { translationKey: channelDefinition.label },
      mode: { translationKey: channelMode },
      objectiveKpi: { translationKey: objectiveDefinition.kpi },
      channelKpi: { translationKey: channelDefinition.kpi }
    };
    const objectiveValues = localizeActionValues(commonValues);
    const channelValues = localizeActionValues(commonValues);
    const firstAction = actionPlan.steps[0] || {
      template: 'Reúne una línea base de reseñas y drivers antes de ejecutar una prueba de campaña.',
      values: {}
    };
    return {
      objective: selectedObjective,
      channel: selectedChannel,
      contextTemplate: 'Configuración elegida: {objective} con {channel} ({mode}); KPI objetivo: {objectiveKpi} y KPI del canal: {channelKpi}.',
      contextValues: localizeActionValues(commonValues),
      steps: [
        {
          title: 'Intervención sobre la debilidad prioritaria',
          template: firstAction.template,
          values: firstAction.values
        },
        {
          title: 'Táctica para el objetivo',
          template: objectiveDefinition.template,
          values: objectiveValues
        },
        {
          title: 'Ejecución para el canal elegido',
          template: channelDefinition.template,
          values: channelValues
        },
        {
          title: 'Medición de la combinación',
          template: actionPlan.criticality === null
            ? 'Primero registra una línea base durante 14 días: volumen de reseñas, calificación, {objectiveKpi} y {channelKpi}. No escales hasta reunir al menos 5 opiniones comparables y mantener trazabilidad de cada dato.'
            : 'Registra una línea base el día 1 y vuelve a medir al día 14: {objectiveKpi} y {channelKpi}. Escala solo si el indicador mejora al menos 5 puntos o 5 puntos porcentuales sin bajar más de 2 puntos la calificación; si no, ajusta la oferta o el canal y repite.',
          values: commonValues
        }
      ]
    };
  }

  function analyzeCompany(rawCompany) {
    const company = normalizeCompanyData(rawCompany);
    const signals = computeCompanySignals(company);
    const rankedWeaknesses = evaluateWeaknesses(signals);
    const actionPlan = buildActionPlan(company, signals, rankedWeaknesses);
    return {
      company,
      signals,
      rankedWeaknesses,
      actionPlan,
      structuredDiagnosis: buildStructuredDiagnosis(signals),
      strategicClose: buildStrategicClose(signals)
    };
  }

  function compareCompanies(companiesList, usedInsights = new Set()) {
    const companies = (Array.isArray(companiesList) ? companiesList : [])
      .filter(company => company && typeof company === 'object')
      .map(analyzeCompany);
    const metricDefinitions = [
      { key: 'averageScore', label: 'Puntuación general', unit: 'points', getValue: item => item.signals.averageScore },
      { key: 'reviewCount', label: 'Volumen de reseñas', unit: 'reviews', getValue: item => item.signals.reviewCount },
      { key: 'averageDrivers', label: 'Promedio de drivers', unit: 'points', getValue: item => item.signals.averageDrivers }
    ];
    const driverKeys = [...new Set(companies.flatMap(item =>
      (item.signals.drivers || []).map(driver => driver.key)
    ))];
    driverKeys.forEach(key => {
      const driver = companies.flatMap(item => item.signals.drivers || [])
        .find(item => item.key === key);
      metricDefinitions.push({
        key: `driver:${key}`,
        driverKey: key,
        label: driver ? driver.label : key,
        unit: 'points',
        getValue: item => {
          const value = item.signals.driverByKey[key];
          return value ? value.score : null;
        }
      });
    });
    const metricLeaders = metricDefinitions.map(metric => {
      const values = companies
        .map(item => ({ company: item.company.name, value: metric.getValue(item) }))
        .filter(item => Number.isFinite(item.value));
      const highest = values.length ? Math.max(...values.map(item => item.value)) : null;
      const lowest = values.length ? Math.min(...values.map(item => item.value)) : null;
      return {
        key: metric.key,
        driverKey: metric.driverKey || null,
        label: metric.label,
        unit: metric.unit,
        value: highest,
        gap: highest === null ? null : highest - lowest,
        leaders: highest === null ? [] : values.filter(item => item.value === highest).map(item => item.company),
        values
      };
    });

    companies.forEach(item => {
      const comparisons = metricDefinitions
        .filter(metric => metric.unit === 'points')
        .map(metric => {
          const own = metric.getValue(item);
          const otherValues = companies.filter(other => other !== item)
            .map(other => ({ company: other.company.name, value: metric.getValue(other) }))
            .filter(other => Number.isFinite(other.value));
          const bestOther = otherValues.length ? Math.max(...otherValues.map(other => other.value)) : null;
          const weakestOther = otherValues.length ? Math.min(...otherValues.map(other => other.value)) : null;
          return {
            key: metric.key,
            label: metric.label,
            own,
            bestOther,
            weakestOther,
            difference: own === null || bestOther === null ? null : bestOther - own,
            advantage: own === null || weakestOther === null ? null : own - weakestOther,
            opponent: bestOther === null ? '' :
              (otherValues.find(other => other.value === bestOther) || {}).company || ''
          };
        });
      const relativeWeakness = comparisons
        .filter(metric => metric.difference > 0)
        .sort((left, right) => right.difference - left.difference)[0] || null;
      const relativeAdvantage = comparisons
        .filter(metric => metric.advantage > 0)
        .sort((left, right) => right.advantage - left.advantage)[0] || null;
      const reviewCounts = companies.filter(other => other !== item)
        .map(other => ({ company: other.company.name, count: other.signals.reviewCount }));
      const reviewLeader = reviewCounts.sort((left, right) => right.count - left.count)[0] || null;
      const concern = item.signals.commentAnalysis.dominantConcern;
      const claimEvidence = examples => {
        for (const example of examples || []) {
          const signature = `quote:${normalizeText(example.excerpt)}`;
          if (!example.excerpt || (usedInsights instanceof Set && usedInsights.has(signature))) continue;
          if (usedInsights instanceof Set) usedInsights.add(signature);
          return example;
        }
        return null;
      };
      const concernEvidence = concern
        ? claimEvidence([
          ...concern.examples.filter(example => example.sentiment === 'negative'),
          ...concern.examples
        ])
        : null;
      const strengthTopic = [...item.signals.commentAnalysis.topics]
        .filter(topic => topic.positiveCount > 0)
        .sort((left, right) => right.positiveCount - left.positiveCount || right.count - left.count)[0] || null;
      const strengthEvidence = strengthTopic
        ? claimEvidence(strengthTopic.examples.filter(example => example.sentiment === 'positive'))
        : null;
      const ownDriver = item.signals.strongestDriver;
      const weakDriver = item.signals.weakestDriver;
      const relativeWeaknessWithOpponent = relativeWeakness
        ? companies.find(other => other !== item &&
          metricDefinitions.find(metric => metric.key === relativeWeakness.key)?.getValue(other) === relativeWeakness.bestOther)
        : null;
      item.relativeWeakness = relativeWeakness ? {
        ...relativeWeakness,
        opponent: relativeWeaknessWithOpponent ? relativeWeaknessWithOpponent.company.name : relativeWeakness.opponent
      } : null;
      item.relativeAdvantage = relativeAdvantage;
      item.advantageInsight = relativeAdvantage
        ? {
          metric: relativeAdvantage.label,
          value: relativeAdvantage.own,
          difference: relativeAdvantage.advantage,
          evidence: strengthEvidence ? strengthEvidence.excerpt : '',
          topic: strengthTopic ? strengthTopic.label : '',
          driver: ownDriver ? ownDriver.label : ''
        }
        : {
          metric: ownDriver ? ownDriver.label : 'reseñas positivas',
          value: ownDriver ? ownDriver.score : item.signals.averageScore,
          difference: null,
          evidence: strengthEvidence ? strengthEvidence.excerpt : '',
          topic: strengthTopic ? strengthTopic.label : '',
          driver: ownDriver ? ownDriver.label : ''
        };
      item.vulnerabilityInsight = relativeWeakness
        ? {
          metric: relativeWeakness.label,
          value: relativeWeakness.own,
          difference: relativeWeakness.difference,
          opponent: item.relativeWeakness.opponent,
          topic: concern ? concern.label : '',
          count: concern ? concern.criticalCount : 0,
          evidence: concernEvidence ? concernEvidence.excerpt : ''
        }
        : concern
          ? {
            metric: concern.label,
            value: null,
            difference: null,
            opponent: '',
            topic: concern.label,
            count: concern.criticalCount,
            evidence: concernEvidence ? concernEvidence.excerpt : ''
          }
          : reviewLeader && reviewLeader.count > item.signals.reviewCount
            ? {
              metric: 'Volumen de reseñas',
              value: item.signals.reviewCount,
              difference: reviewLeader.count - item.signals.reviewCount,
              opponent: reviewLeader.company,
              topic: '',
              count: 0,
              evidence: ''
            }
            : {
              metric: weakDriver ? weakDriver.label : 'datos de clientes',
              value: weakDriver ? weakDriver.score : null,
              difference: null,
              opponent: '',
              topic: '',
              count: 0,
              evidence: ''
            };

      const planActions = [];
      const wordingVariant = Math.max(0, companies.indexOf(item)) % 2;
      if (concern) {
        planActions.push({
          kind: 'comments',
          template: wordingVariant === 0
            ? 'Para {company}, aplica una corrección sobre {topic} en el punto de contacto correspondiente; compara su frecuencia con la línea base en el próximo corte.'
            : 'Diseña para {company} una prueba de mejora sobre {topic}; registra la frecuencia actual y verifica el cambio en la siguiente revisión.',
          values: {
            company: item.company.name,
            topic: { translationKey: concern.label }
          },
          topic: concern.label,
          count: concern.criticalCount,
          sample: item.signals.commentAnalysis.textCount,
          evidence: concernEvidence ? concernEvidence.excerpt : '',
          text: wordingVariant === 0
            ? `Aplica una corrección sobre ${concern.label} en el punto de contacto correspondiente y compara su frecuencia con la línea base en el próximo corte.`
            : `Prueba una mejora para ${concern.label}, registra la frecuencia actual y verifica el cambio en la siguiente revisión.`
        });
      } else if (item.relativeWeakness) {
        planActions.push({
          kind: 'metric',
          template: wordingVariant === 0
            ? 'Para {company}, cierra la brecha de {difference} puntos en {metric} frente a {opponent} con una prueba acotada; registra el mismo indicador antes y después.'
            : 'En {company}, enfoca el próximo ciclo en {metric}: la distancia frente a {opponent} es de {difference} puntos. Compara el indicador con una línea base.',
          values: {
            company: item.company.name,
            difference: item.relativeWeakness.difference,
            metric: { translationKey: item.relativeWeakness.label },
            opponent: item.relativeWeakness.opponent
          },
          metric: item.relativeWeakness.label,
          difference: item.relativeWeakness.difference,
          evidence: '',
          text: wordingVariant === 0
            ? `Cierra la brecha de ${item.relativeWeakness.difference} puntos en ${item.relativeWeakness.label} frente a ${item.relativeWeakness.opponent} con una prueba acotada; registra el mismo indicador antes y después.`
            : `Enfoca el próximo ciclo en ${item.relativeWeakness.label}: la distancia frente a ${item.relativeWeakness.opponent} es de ${item.relativeWeakness.difference} puntos. Compara con una línea base.`
        });
      } else if (item.signals.reviewCount < 10) {
        planActions.push({
          kind: 'volume',
          template: wordingVariant === 0
            ? 'Para {company}, aumenta la muestra de reseñas verificadas desde {count} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.'
            : 'En {company}, reúne más evidencia de clientes a partir de las {count} reseñas actuales; compara la próxima muestra antes de decidir un cambio de posicionamiento.',
          values: { company: item.company.name, count: item.signals.reviewCount },
          evidence: '',
          text: wordingVariant === 0
            ? `Aumenta la muestra de reseñas verificadas desde ${item.signals.reviewCount} antes de atribuir el resultado a una preferencia estable; solicita feedback neutral tras cada experiencia elegible.`
            : `Reúne más evidencia de clientes a partir de las ${item.signals.reviewCount} reseñas actuales; compara la próxima muestra antes de decidir un cambio de posicionamiento.`
        });
      } else {
        planActions.push({
          kind: 'driver',
          template: weakDriver
            ? wordingVariant === 0
              ? 'Para {company}, eleva {driver} ({score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.'
              : 'En {company}, intervén en el momento de decisión para mejorar {driver} ({score}/100) y verifica el resultado en el próximo corte.'
            : wordingVariant === 0
              ? 'Para {company}, compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.'
              : 'En {company}, contrasta calificación, conversión y recompra en el próximo corte para identificar qué medida anticipa mejor el desempeño.',
          values: weakDriver
            ? { company: item.company.name, driver: { translationKey: weakDriver.label }, score: weakDriver.score }
            : { company: item.company.name },
          driver: weakDriver ? weakDriver.label : '',
          evidence: '',
          text: weakDriver
            ? wordingVariant === 0
              ? `Eleva ${weakDriver.label} (${weakDriver.score}/100) con una intervención medible en el recorrido donde el cliente decide; vuelve a calcularlo en el próximo corte.`
              : `Intervén en el momento de decisión para mejorar ${weakDriver.label} (${weakDriver.score}/100) y verifica el resultado en el próximo corte.`
            : wordingVariant === 0
              ? `Compara la calificación con conversión y recompra en el próximo corte para confirmar qué señal predice resultados comerciales.`
              : `Contrasta calificación, conversión y recompra en el próximo corte para identificar qué medida anticipa mejor el desempeño.`
        });
      }
      const relativeGapIsWeakestDriver = Boolean(weakDriver && item.relativeWeakness &&
        item.relativeWeakness.key === `driver:${weakDriver.key}`);
      if (item.relativeWeakness && !relativeGapIsWeakestDriver) {
        planActions.push({
          kind: 'relative',
          template: wordingVariant === 0
            ? 'Para {company}, compara dos variantes de {metric} con el mismo público, periodo y canal; conserva la que reduzca la brecha relativa sin deteriorar la experiencia.'
            : 'En {company}, prueba dos mensajes orientados a {metric} bajo condiciones equivalentes y selecciona el que cierre más la distancia competitiva sin afectar la experiencia.',
          values: { company: item.company.name, metric: { translationKey: item.relativeWeakness.label } },
          metric: item.relativeWeakness.label,
          difference: item.relativeWeakness.difference,
          evidence: '',
          text: wordingVariant === 0
            ? `Compara dos variantes para ${item.relativeWeakness.label} con el mismo público, periodo y canal; conserva la variante que reduzca la brecha relativa sin deteriorar la experiencia.`
            : `Prueba dos mensajes de ${item.relativeWeakness.label} en condiciones equivalentes y selecciona el que cierre más la distancia sin afectar la experiencia.`
        });
      } else if (strengthTopic && strengthTopic.key !== (concern && concern.key)) {
        planActions.push({
          kind: 'strength',
          template: wordingVariant === 0
            ? 'Para {company}, convierte la valoración favorable de {topic} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.'
            : 'En {company}, amplifica la señal positiva de {topic} con una historia de cliente autorizada y verifica si genera consultas calificadas.',
          values: { company: item.company.name, topic: { translationKey: strengthTopic.label } },
          topic: strengthTopic.label,
          evidence: strengthEvidence ? strengthEvidence.excerpt : '',
          text: wordingVariant === 0
            ? `Convierte la valoración favorable de ${strengthTopic.label} en una pieza de prueba social, con permiso y sin prometer resultados que los comentarios no acreditan.`
            : `Amplifica la señal positiva de ${strengthTopic.label} con una historia de cliente autorizada y verifica si genera consultas calificadas.`
        });
      }
      item.differentiatedPlan = planActions.filter(action => {
        const signature = `${item.company.name}|${action.kind}|${action.topic || ''}|${action.metric || ''}|${action.driver || ''}|${action.evidence || ''}`;
        if (usedInsights instanceof Set && usedInsights.has(signature)) return false;
        if (usedInsights instanceof Set) usedInsights.add(signature);
        return true;
      }).slice(0, 2);
      item.relativeAction = item.relativeWeakness
        ? `Recortar ${item.relativeWeakness.difference} puntos en ${item.relativeWeakness.label} frente a ${item.relativeWeakness.opponent} es la palanca competitiva inmediata.`
        : concern
          ? `La prioridad diferencial es resolver ${concern.label}, el patrón crítico que emerge en sus propios comentarios.`
          : `La prioridad es validar la consistencia de ${item.company.name} con una muestra mayor y un KPI comercial.`;
      item.executiveDecision = item.relativeWeakness
        ? wordingVariant === 0
          ? `Para no ceder terreno a ${item.relativeWeakness.opponent}, ${item.company.name} debe cerrar primero la brecha de ${item.relativeWeakness.difference} puntos en ${item.relativeWeakness.label}${concern ? ` sin ignorar las menciones críticas de ${concern.label}` : ''}.`
          : `La prioridad competitiva de ${item.company.name} es recuperar ${item.relativeWeakness.difference} puntos en ${item.relativeWeakness.label} frente a ${item.relativeWeakness.opponent}${concern ? ` y seguir el patrón de ${concern.label}` : ''}.`
        : relativeAdvantage
          ? wordingVariant === 0
            ? `La posición defendible de ${item.company.name} es ${relativeAdvantage.label}, con ${relativeAdvantage.advantage} puntos sobre su competidor más cercano; sosténgala mientras vigila ${concern ? concern.label : (weakDriver ? weakDriver.label : 'la muestra de reseñas')}.`
            : `${item.company.name} debe sostener su diferencial de ${relativeAdvantage.advantage} puntos en ${relativeAdvantage.label} y validar que ${concern ? concern.label : (weakDriver ? weakDriver.label : 'la experiencia')} no erosione la conversión.`
          : wordingVariant === 0
            ? `No hay una brecha numérica concluyente para ${item.company.name}; la decisión prudente es validar ${concern ? concern.label : (weakDriver ? weakDriver.label : 'la experiencia')}, no ampliar inversión solo por el promedio.`
            : `Antes de escalar, ${item.company.name} necesita una muestra comparable que valide ${concern ? concern.label : (weakDriver ? weakDriver.label : 'la experiencia')} junto con un KPI comercial.`;
      const decisionKey = `${item.company.name}|decision|${item.relativeWeakness && item.relativeWeakness.key}|${concern && concern.key}|${relativeAdvantage && relativeAdvantage.key}`;
      if (usedInsights instanceof Set) usedInsights.add(decisionKey);
      item.structuredDiagnosis = buildStructuredDiagnosis(item.signals);
      item.strategicClose = buildStrategicClose(item.signals, {
        relativeWeakness: item.relativeWeakness,
        relativeAdvantage
      });
    });

    const compositeScores = companies.map(item => {
      const available = [item.signals.averageScore, item.signals.averageDrivers]
        .filter(value => Number.isFinite(value));
      return {
        company: item.company.name,
        score: available.length
          ? Math.round(available.reduce((total, value) => total + value, 0) / available.length)
          : null
      };
    });
    const rankedScores = compositeScores.filter(item => item.score !== null)
      .sort((left, right) => right.score - left.score);
    const topScore = rankedScores[0] || null;
    const overallTie = Boolean(topScore && rankedScores[1] && topScore.score === rankedScores[1].score);
    return {
      companies,
      metricLeaders,
      compositeScores,
      overallLeader: overallTie ? null : topScore,
      overallTie,
      usedInsights
    };
  }

  return Object.freeze({
    normalizeCompany,
    normalizeCompanyData,
    analyzeComments,
    computeCompanySignals,
    evaluateWeaknesses,
    buildActionPlan,
    buildStructuredDiagnosis,
    buildStrategicClose,
    buildCampaignPlan,
    compareCompanies,
    analyzeCompany
  });
})();

function analyzeCompanyForView(companyData, companyName, category, companyReviews) {
  const source = companyData && typeof companyData === 'object' ? { ...companyData } : {};
  if (companyName) source.name = companyName;
  if (category) source.category = category;
  const attachedReviews = StudioMCDAI.normalizeCompany(source).reviews;
  source.reviews = [
    ...attachedReviews,
    ...(Array.isArray(companyReviews) ? companyReviews : [])
  ];
  return StudioMCDAI.analyzeCompany(source);
}

function createConsumerDriverRadar(values) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('class', 'consumer-driver-radar');
  svg.setAttribute('viewBox', '0 0 340 270');
  svg.setAttribute('role', 'img');
  setLocalizedAttribute(svg, 'aria-label', 'Gráfico de radar de los cuatro drivers de compra');
  const center = { x: 170, y: 135 };
  const radius = 76;
  const positions = consumerDriverDefinitions.map((driver, index) => {
    const angle = -Math.PI / 2 + index * Math.PI / 2;
    return {
      driver,
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius
    };
  });
  const pointAt = (index, scale) => {
    const angle = -Math.PI / 2 + index * Math.PI / 2;
    return `${center.x + Math.cos(angle) * radius * scale},${center.y + Math.sin(angle) * radius * scale}`;
  };

  for (let level = 0.2; level <= 1; level += 0.2) {
    const polygon = document.createElementNS(namespace, 'polygon');
    polygon.setAttribute('class', 'radar-grid');
    polygon.setAttribute('points', positions.map((_, index) => pointAt(index, level)).join(' '));
    svg.appendChild(polygon);
  }
  positions.forEach(({ driver, x, y }, index) => {
    const axis = document.createElementNS(namespace, 'line');
    axis.setAttribute('class', 'radar-axis');
    axis.setAttribute('x1', String(center.x));
    axis.setAttribute('y1', String(center.y));
    axis.setAttribute('x2', String(x));
    axis.setAttribute('y2', String(y));
    svg.appendChild(axis);

    const label = document.createElementNS(namespace, 'text');
    label.textContent = driver.radarLabel;
    label.setAttribute('text-anchor', index === 1 ? 'start' : index === 3 ? 'end' : 'middle');
    label.setAttribute('x', String(index === 1 ? x + 12 : index === 3 ? x - 12 : x));
    label.setAttribute('y', String(index === 0 ? y - 10 : index === 2 ? y + 18 : y + 4));
    svg.appendChild(label);
  });

  const area = document.createElementNS(namespace, 'polygon');
  area.setAttribute('class', 'radar-area');
  area.setAttribute('points', positions.map(({ driver }, index) =>
    pointAt(index, (Number.isFinite(values[driver.key]) ? values[driver.key] : 0) / 100)
  ).join(' '));
  svg.appendChild(area);
  positions.forEach(({ driver }, index) => {
    const point = document.createElementNS(namespace, 'circle');
    point.setAttribute('class', 'radar-point');
    point.setAttribute('cx', String(center.x + Math.cos(-Math.PI / 2 + index * Math.PI / 2) *
      radius * (Number.isFinite(values[driver.key]) ? values[driver.key] : 0) / 100));
    point.setAttribute('cy', String(center.y + Math.sin(-Math.PI / 2 + index * Math.PI / 2) *
      radius * values[driver.key] / 100));
    point.setAttribute('r', '4');
    svg.appendChild(point);
  });
  return svg;
}

function renderCompanyDrivers(companyData, companyReviews) {
  const section = document.getElementById('companyDrivers');
  const content = document.getElementById('companyDriversContent');
  if (!section || !content) return;
  if (!isCompanyAccount()) {
    section.hidden = true;
    content.replaceChildren();
    return;
  }
  section.hidden = false;
  content.replaceChildren();

  companyReviews = Array.isArray(companyReviews) ? companyReviews : [];
  const analysis = analyzeCompanyForView(
    companyData,
    companyData && companyData.name || selectedCompany,
    companyData && companyData.category,
    companyReviews
  );
  const values = Object.fromEntries(consumerDriverDefinitions.map(driver => [
    driver.key,
    analysis.signals.driverByKey[driver.key]
      ? analysis.signals.driverByKey[driver.key].score
      : 0
  ]));
  const list = document.createElement('div');
  list.className = 'consumer-driver-list';
  const hasDrivers = analysis.signals.drivers.length > 0;
  const strongest = hasDrivers
    ? consumerDriverDefinitions.reduce((best, driver) => values[driver.key] > values[best.key] ? driver : best)
    : null;
  const weakest = hasDrivers
    ? consumerDriverDefinitions.reduce((lowest, driver) => values[driver.key] < values[lowest.key] ? driver : lowest)
    : null;
  const friction = weakest && strongest && weakest.key === strongest.key
    ? consumerDriverDefinitions.find(driver => driver.key !== strongest.key)
    : weakest;

  consumerDriverDefinitions.forEach(driver => {
    const row = document.createElement('div');
    row.className = 'consumer-driver';
    const isStrongest = strongest && strongest.key === driver.key;
    const isFriction = friction && friction.key === driver.key && !isStrongest;
    if (isStrongest) row.classList.add('is-strongest');
    if (isFriction) row.classList.add('is-friction');

    const header = document.createElement('div');
    header.className = 'consumer-driver-header';
    const label = document.createElement('span');
    label.className = 'consumer-driver-label';
    setLocalizedNodeText(label, driver.label);
    if (isStrongest || isFriction) {
      const badge = document.createElement('span');
      badge.className = 'driver-badge';
      setLocalizedNodeText(badge, isStrongest ? 'Driver más fuerte' : 'Principal freno de compra');
      label.appendChild(badge);
    }
    const value = document.createElement('span');
    value.className = 'consumer-driver-value';
    value.textContent = `${values[driver.key]}/100`;
    const track = document.createElement('div');
    track.className = 'consumer-driver-track';
    const fill = document.createElement('div');
    fill.className = 'consumer-driver-fill';
    setProgressScale(fill, values[driver.key]);
    fill.setAttribute('role', 'progressbar');
    fill.setAttribute('aria-valuemin', '0');
    fill.setAttribute('aria-valuemax', '100');
    fill.setAttribute('aria-valuenow', String(values[driver.key]));
    setLocalizedAttribute(fill, 'aria-label', '{driver}: {score}/100', {
      driver: { translationKey: driver.label },
      score: values[driver.key]
    });
    track.appendChild(fill);
    header.append(label, value);
    row.append(header, track);
    list.appendChild(row);
  });

  content.append(list, createConsumerDriverRadar(values));
  if (strongest && friction) {
    const insights = document.createElement('div');
    insights.className = 'consumer-driver-insights';
    [
      [strongest, 'Driver más fuerte'],
      [friction, 'Principal freno de compra']
    ].forEach(([driver, title]) => {
      const insight = document.createElement('div');
      insight.className = 'consumer-driver-insight';
      const caption = document.createElement('span');
      setLocalizedNodeText(caption, title);
      const name = document.createElement('strong');
      setLocalizedNodeText(name, driver.label);
      insight.append(caption, name);
      insights.appendChild(insight);
    });
    content.appendChild(insights);
  } else {
    const empty = document.createElement('p');
    empty.className = 'consumer-driver-empty';
    setLocalizedNodeText(empty, 'Sin reseñas para detectar drivers');
    content.appendChild(empty);
  }
  const note = document.createElement('p');
  note.className = 'consumer-driver-empty';
  setLocalizedNodeText(note, 'El puntaje se actualiza con las reseñas y calificaciones disponibles.');
  content.appendChild(note);
}

const campaignObjectiveLabels = {
  captacion: 'Captación',
  conversion: 'Conversión',
  fidelizacion: 'Fidelización',
  lanzamiento: 'Lanzamiento'
};

const campaignChannelLabels = {
  social: 'Redes sociales y testimonios',
  paid: 'Anuncios y captación',
  landing: 'Página de venta y educación',
  crm: 'Email, fidelización y referidos',
  service: 'Atención y experiencia'
};

const complementaryMarketingStrategyDatabase = {
  personalSelling: {
    name: 'Venta personal',
    useWhen: ['weakTrust', 'lowConversion', 'highConsideration', 'serviceObjection']
  },
  publicRelations: {
    name: 'Relaciones públicas',
    useWhen: ['lowTrust', 'brandAwareness', 'positiveEvidence', 'categoryCredibility']
  },
  contentMarketing: {
    name: 'Marketing de contenidos',
    useWhen: ['contentObjection', 'clarity', 'dominantObjection', 'education']
  },
  seo: {
    name: 'SEO (Search Engine Optimization)',
    useWhen: ['searchIntent', 'clarity', 'education', 'longTermDiscovery']
  },
  sem: {
    name: 'SEM (Search Engine Marketing)',
    useWhen: ['lowVolume', 'conversion', 'launch', 'qualifiedCaptation']
  },
  contentDriven: {
    name: 'Content-driven marketing',
    useWhen: ['positiveEvidence', 'engagement', 'dominantObjection', 'education']
  },
  collaborations: {
    name: 'Colaboraciones y alianzas',
    useWhen: ['brandAwareness', 'niche', 'trust', 'lowVolume', 'categoryCredibility']
  }
};

function getComplementaryMarketingStrategies(signals) {
  signals = signals && typeof signals === 'object' ? signals : {};
  const weak = signals.weakestDriver;
  const strong = signals.strongestDriver;
  const concern = signals.dominantObjection;
  const reviewCount = Number.isFinite(signals.reviewCount) ? signals.reviewCount : 0;
  const positiveShare = Number.isFinite(signals.distribution && signals.distribution.positiveShare)
    ? signals.distribution.positiveShare
    : null;
  const criticalShare = Number.isFinite(signals.distribution && signals.distribution.criticalShare)
    ? signals.distribution.criticalShare
    : null;
  const tags = new Set(['education', 'brandAwareness']);

  if (weak && /confianza|trust|garant|seguridad/i.test(`${weak.label} ${weak.key}`)) tags.add('weakTrust');
  if (weak && /informaci|claridad|precio/i.test(`${weak.label} ${weak.key}`)) tags.add('clarity');
  if (weak && /atenci|entrega|calidad|servicio/i.test(`${weak.label} ${weak.key}`)) tags.add('serviceObjection');
  if (reviewCount < 5 || reviewCount === 0) tags.add('lowVolume');
  if (reviewCount >= 5) tags.add('lowConversion');
  if (positiveShare !== null && positiveShare >= 60) tags.add('positiveEvidence');
  if (criticalShare !== null && criticalShare >= 40) tags.add('conversion');
  if (concern) {
    tags.add('dominantObjection');
    if (/clar|inform|precio|entend/i.test(`${concern.label} ${concern.topic || ''}`)) tags.add('clarity');
    if (/confianza|garant|seguridad/i.test(`${concern.label}`)) tags.add('trust');
  }
  if (strong && /calidad|atenci|confianza/i.test(`${strong.label} ${strong.key}`)) tags.add('niche');
  if (signals.driverGap !== null && Number.isFinite(signals.driverGap) && signals.driverGap >= 15) tags.add('niche');

  const candidates = [
    'personalSelling',
    'publicRelations',
    'contentMarketing',
    'seo',
    'sem',
    'contentDriven',
    'collaborations'
  ];
  const scored = candidates.map(key => {
    const strategy = complementaryMarketingStrategyDatabase[key];
    const matches = strategy.useWhen.reduce((total, tag) => total + (tags.has(tag) ? 1 : 0), 0);
    return { name: strategy.name, score: matches };
  });
  const selected = scored
    .filter(item => item.score > 0)
    .sort((left, right) => right.score - left.score);
  if (!selected.length) return [];

  const names = [...new Set(selected.map(item => item.name))];
  const highConfidenceMatches = selected.filter(item => item.score >= 2);
  if (highConfidenceMatches.length >= 2 && names.length >= 2) {
    return names.slice(0, 3);
  }
  if (highConfidenceMatches.length === 1) {
    return names.slice(0, 1);
  }
  return names.slice(0, 1);
}



const campaignAutoChannels = {
  captacion: {
    consumerPsychology: 'social',
    inboundMarketing: 'paid',
    contentMarketing: 'landing',
    nicheStrategy: 'social',
    validation: 'social',
    maintenance: 'paid'
  },
  conversion: {
    consumerPsychology: 'service',
    inboundMarketing: 'landing',
    contentMarketing: 'landing',
    nicheStrategy: 'landing',
    validation: 'landing',
    maintenance: 'landing'
  },
  fidelizacion: {
    consumerPsychology: 'service',
    inboundMarketing: 'crm',
    contentMarketing: 'crm',
    nicheStrategy: 'social',
    validation: 'crm',
    maintenance: 'crm'
  },
  lanzamiento: {
    consumerPsychology: 'social',
    inboundMarketing: 'paid',
    contentMarketing: 'social',
    nicheStrategy: 'social',
    validation: 'social',
    maintenance: 'paid'
  }
};

function getCampaignSelection(analysis) {
  const objectiveSelect = document.getElementById('campaignObjective');
  const channelSelect = document.getElementById('campaignChannel');
  const objective = campaignObjectiveLabels[objectiveSelect && objectiveSelect.value]
    ? objectiveSelect.value
    : 'captacion';
  const selectedChannel = channelSelect && channelSelect.value || 'auto';
  const recommendedChannel = campaignAutoChannels[objective][analysis.actionPlan.strategyKey] || 'paid';
  const channel = selectedChannel === 'auto' || !campaignChannelLabels[selectedChannel]
    ? recommendedChannel
    : selectedChannel;
  return {
    objective,
    channel,
    recommendedChannel,
    selectedChannel,
    mode: selectedChannel === 'auto' || !campaignChannelLabels[selectedChannel]
      ? 'Automático'
      : 'Manual'
  };
}

function createCampaignRecommendation(titleKey, descriptionKey, values = {}) {
  const item = document.createElement('li');
  item.className = 'campaign-recommendation';
  const title = document.createElement('h4');
  setLocalizedNodeText(title, titleKey, values);
  const description = document.createElement('p');
  setLocalizedNodeText(description, descriptionKey, values);
  item.append(title, description);
  return item;
}

function createStrategicCloseCard(companyName, strategicClose, className = '') {
  const card = document.createElement('article');
  card.className = `strategic-close-card${className ? ` ${className}` : ''}`;
  if (companyName) {
    const company = document.createElement('strong');
    company.className = 'strategic-close-company';
    company.textContent = companyName;
    card.appendChild(company);
  }
  [
    ['Riesgo crítico', strategicClose.risk],
    ['Palanca de mayor impacto', strategicClose.lever],
    ['Plan de medición y validación', strategicClose.measurement],
    ['Criterio de decisión', strategicClose.decision]
  ].forEach(([label, insight]) => {
    const block = document.createElement('section');
    block.className = 'strategic-close-field';
    const heading = document.createElement('h4');
    setLocalizedNodeText(heading, label);
    const text = document.createElement('p');
    setLocalizedNodeText(text, insight.template, insight.values);
    block.append(heading, text);
    card.appendChild(block);
  });
  return card;
}

function createBenchmarkStrategicSummary(item, opponent, index) {
  const card = document.createElement('article');
  card.className = `benchmark-strategic-summary-card company-${index === 0 ? 'a' : 'b'}`;

  const name = document.createElement('h4');
  name.textContent = item.company.name;
  card.appendChild(name);

  const signals = item.signals;
  const weak = signals.weakestDriver;
  const strong = signals.strongestDriver;
  const concern = signals.dominantObjection;
  const opponentWeak = opponent.signals.weakestDriver;

  let strategyNames;
  let strategyTitle;
  let strategyDetail;
  let expectedEffect;

  const weakText = weak ? weak.label : 'la experiencia disponible';
  const strongText = strong ? strong.label : 'la calificación disponible';
  const concernText = concern ? concern.label : 'las dudas del recorrido de compra';
  const sameWeakness = weak && opponentWeak && weak.key === opponentWeak.key;
  const weaknessSeverity = item.relativeWeakness
    ? item.relativeWeakness.difference
    : weak ? Math.max(0, (signals.averageScore || weak.score) - weak.score) : 0;
  const reviewLimit = Number.isFinite(signals.reviewCount) ? signals.reviewCount : 0;

  if (item.relativeWeakness) {
    strategyTitle = `Plan correctivo propio para recuperar ${item.relativeWeakness.label}`;
    if (weaknessSeverity >= 18 || weak && weak.score <= 45) {
      strategyNames = index === 0
        ? ['Venta personal', 'Marketing de contenidos', 'SEM (Search Engine Marketing)']
        : ['Relaciones públicas', 'SEO (Search Engine Optimization)', 'Colaboraciones y alianzas'];
      strategyDetail = index === 0
        ? `${item.company.name} requiere una intervención amplia porque su brecha de ${weaknessSeverity} puntos es relevante en ${weakText}. Venta personal resolverá objeciones individualmente, contenidos eliminarán dudas recurrentes sobre ${concernText} y SEM concentrará demanda calificada en una oferta corregida.`
        : `${item.company.name} necesita corregir ${weakText} desde tres frentes porque la brecha frente a ${opponent.company.name} supera un nivel tolerable. Relaciones públicas reconstruirán confianza, SEO hará visibles respuestas permanentes y una alianza verificable aportará respaldo externo.`;
      expectedEffect = index === 0
        ? `En 7 a 15 días deben disminuir las consultas repetidas sobre ${concernText}. Entre los días 25 y 40 se espera una mejora medible en ${weakText}; si no mejora 5 puntos al cierre del ciclo, se reducirá SEM y se priorizarán contenidos y conversación directa.`
        : `En los primeros 20 días deben aumentar las menciones positivas y disminuir dudas sobre ${concernText}. Desde el día 30 se medirá la recuperación de ${weakText}; una mejora sostenida en 30 días hará viable ampliar la alianza y el alcance orgánico.`;
    } else {
      strategyNames = index === 0
        ? ['Marketing de contenidos', 'Venta personal']
        : ['Content-driven marketing', 'Colaboraciones y alianzas'];
      strategyDetail = index === 0
        ? `${item.company.name} debe corregir ${weakText} con una respuesta más limitada: contenidos resolverán ${concernText} y Venta personal convertirá a los contactos más indecisos, evitando un gasto multicanal difícil de atribuir.`
        : `${item.company.name} puede recuperar la brecha sin una estructura extensa. Content-driven marketing mostrará casos sobre ${strongText}, mientras una alianza pertinente aportará credibilidad sin dispersar recursos.`;
      expectedEffect = index === 0
        ? `Las primeras señales deberán aparecer entre los días 10 y 20; al cierre de aproximadamente 30 días se evaluarán consultas y calificación antes de mantener o ampliar el alcance.`
        : `Los casos y la prueba de alianza pueden generar primeras señales entre los días 14 y 28. Antes del día 45 se confirmará si ${weakText} mejora sin sacrificar la fortaleza en ${strongText}.`;
    }
  } else if (item.relativeAdvantage) {
    strategyTitle = `Plan defensivo diferenciado para ${item.relativeAdvantage.label}`;
    if (weaknessSeverity === 0 && reviewLimit >= 10 && strong) {
      strategyNames = index === 0
        ? ['Content-driven marketing', 'Colaboraciones y alianzas']
        : ['Venta personal', 'Relaciones públicas'];
      strategyDetail = index === 0
        ? `${item.company.name} tiene una fortaleza suficiente para sostenerse sin una campaña compleja. Debe convertir ${strongText} en casos públicos y validar esos casos mediante una alianza de confianza.`
        : `${item.company.name} debe proteger ${strongText} mediante conversaciones comerciales personalizadas y una narrativa pública consistente, sin depender de promociones masivas.`;
      expectedEffect = 'Se esperan consultas más calificadas entre los días 14 y 30 y una mejora de conversión entre los días 30 y 45. La inversión se ampliará solo si la preferencia se mantiene sin reducir calificación.';
    } else {
      strategyNames = index === 0
        ? ['Content-driven marketing']
        : ['Venta personal'];
      strategyDetail = index === 0
        ? `Con una única palanca, ${item.company.name} defenderá ${strongText} mediante casos y demostraciones que expliquen por qué supera a ${opponent.company.name}.`
        : `Con una única táctica enfocada, ${item.company.name} reforzará ${strongText} en conversaciones directas y medirá si esa ventaja reduce dudas o aumenta la decisión de compra.`;
      expectedEffect = 'Las primeras señales deben aparecer entre los días 10 y 21. Antes del día 40 se decidirá conservar, fortalecer o retirar la táctica según consultas, conversión y calificación.';
    }
  } else if (sameWeakness && strong) {
    strategyTitle = `Ruta distinta ante la debilidad compartida en ${weakText}`;
    strategyNames = index === 0
      ? ['SEM (Search Engine Marketing)', 'Marketing de contenidos']
      : ['Colaboraciones y alianzas', 'Relaciones públicas'];
    strategyDetail = index === 0
      ? `${item.company.name} aprovechará ${strongText} para separarse de ${opponent.company.name}: SEM atraerá intención alta y contenidos resolverán la fricción compartida en ${weakText}.`
      : `${item.company.name} no repetirá la captación directa. Utilizará aliados y Relaciones públicas para validar ${strongText}, y así convertir la debilidad compartida en una prueba más creíble de diferenciación.`;
    expectedEffect = index === 0
      ? 'En 10 a 21 días se medirá calidad de consultas y comprensión de la oferta. Alrededor del día 35 se decidirá si mantener SEM o concentrar recursos en los contenidos.'
      : 'En 15 a 30 días deberían aparecer menciones externas y mayor confianza. La recompra y conversión observada antes del día 45 determinará si la alianza continúa.';
  } else if (weak) {
    strategyTitle = `Estrategia correctiva de alcance moderado en ${weakText}`;
    strategyNames = index === 0
      ? ['Marketing de contenidos', 'Venta personal']
      : ['SEO (Search Engine Optimization)', 'Relaciones públicas'];
    strategyDetail = index === 0
      ? `${item.company.name} corregirá ${weakText} explicando la oferta y atendiendo directamente a los contactos indecisos, sin asumir aún una debilidad competitiva concluida frente a ${opponent.company.name}.`
      : `${item.company.name} reducirá la fricción desde búsquedas relevantes y respaldo reputacional, de forma que cada canal confirme la mejora en ${weakText}.`;
    expectedEffect = 'Las primeras señales cualitativas pueden aparecer entre los días 14 y 21. Antes del día 45 se compararán consultas, conversión y calificación con la línea base.';
  } else {
    strategyTitle = 'Plan de validación con inversión mínima';
    strategyNames = ['Marketing de contenidos'];
    strategyDetail = `Los datos no permiten atribuir una debilidad confiable a ${item.company.name} frente a ${opponent.company.name}. Una única estrategia educativa permitirá recoger preguntas reales y confirmar si existe una causa accionable antes de ampliar canales.`;
    expectedEffect = 'La primera línea base podrá construirse entre los días 14 y 30. Antes del día 60 se decidirá qué estrategia, canal o inversión corresponde, evitando gasto basado en datos insuficientes.';
  }

  const strategyHeading = document.createElement('h5');
  setLocalizedNodeText(strategyHeading, 'Estrategia recomendada');
  const strategyName = document.createElement('p');
  setLocalizedNodeText(strategyName, `${strategyTitle}: ${strategyNames.join(' + ')}.`);
  card.append(strategyHeading, strategyName);

  const implementationHeading = document.createElement('h5');
  setLocalizedNodeText(implementationHeading, 'Cómo funciona');
  const implementation = document.createElement('p');
  setLocalizedNodeText(implementation, strategyDetail);
  card.append(implementationHeading, implementation);

  const timelineHeading = document.createElement('h5');
  setLocalizedNodeText(timelineHeading, 'Qué pasará y cuándo se verán resultados');
  const timeline = document.createElement('p');
  setLocalizedNodeText(timeline, expectedEffect);
  card.append(timelineHeading, timeline);

  const measurement = document.createElement('p');
  const criticalShare = Number.isFinite(signals.distribution.criticalShare)
    ? `${signals.distribution.criticalShare}%`
    : 'sin línea base';
  setLocalizedNodeText(
    measurement,
    index === 0
      ? 'Mida primero si la empresa reduce los comentarios críticos ({criticalShare}) y mejora {metric}; complete la validación con consultas y conversión, no solo con actividad en redes. Amplíe únicamente si el resultado supera la línea base en 5 puntos o 5 puntos porcentuales y mantiene la calificación.'
      : 'Controle {metric} y la proporción de comentarios críticos ({criticalShare}), pero contraste el resultado con recompra y recomendación. La ampliación procede solo si el cambio mejora al menos 5 puntos o 5 puntos porcentuales sin afectar la experiencia ni generar nuevas objeciones.',
    {
      criticalShare,
      metric: weak
        ? { translationKey: weak.label }
        : { translationKey: 'la calificación disponible' }
    }
  );
  card.appendChild(measurement);

  return card;
}

function appendStructuredDiagnosis(parent, structuredDiagnosis, includeVoiceAndCausal = true) {
  const grid = document.createElement('div');
  grid.className = 'campaign-diagnostic-grid';
  const panels = [
    {
      title: 'Panorama y desempeño numérico',
      insights: [structuredDiagnosis.panorama, structuredDiagnosis.trend]
    },
    {
      title: 'Estructura de drivers y brechas',
      insights: [structuredDiagnosis.drivers]
    }
  ];
  if (includeVoiceAndCausal) {
    panels.push(
      {
        title: 'Voz del cliente',
        insights: [
          ...structuredDiagnosis.voice,
          structuredDiagnosis.voiceImpact
        ].filter(Boolean)
      },
      {
        title: 'Síntesis causal',
        insights: [structuredDiagnosis.causal]
      }
    );
  }
  panels.forEach(panel => {
    const section = document.createElement('section');
    section.className = 'campaign-diagnostic-panel';
    const heading = document.createElement('h4');
    setLocalizedNodeText(heading, panel.title);
    section.appendChild(heading);
    panel.insights.filter(Boolean).forEach(insight => {
      const text = document.createElement('p');
      setLocalizedNodeText(text, insight.template, insight.values);
      section.appendChild(text);
    });
    grid.appendChild(section);
  });
  parent.appendChild(grid);
}

function appendCustomerVoicePanel(parent, structuredDiagnosis) {
  const evidence = structuredDiagnosis &&
    Array.isArray(structuredDiagnosis.voice) &&
    structuredDiagnosis.voice[0];
  if (!evidence || !evidence.template) return;
  const section = document.createElement('section');
  section.className = 'campaign-diagnostic-panel campaign-customer-voice';
  const heading = document.createElement('h4');
  setLocalizedNodeText(heading, 'Voz del cliente');
  const text = document.createElement('p');
  setLocalizedNodeText(text, evidence.template, evidence.values);
  section.append(heading, text);
  parent.appendChild(section);
}

function renderCompanyCampaign(companyData, companyReviews, existingAnalysis = null, usedInsights = new Set()) {
  const section = document.getElementById('companyCampaign');
  const content = document.getElementById('companyCampaignContent');
  const objectiveSelect = document.getElementById('campaignObjective');
  const channelSelect = document.getElementById('campaignChannel');
  if (!section || !content || !objectiveSelect || !channelSelect) return;
  if (!isCompanyAccount()) {
    section.hidden = true;
    content.replaceChildren();
    return;
  }
  section.hidden = false;
  content.replaceChildren();
  companyReviews = Array.isArray(companyReviews) ? companyReviews : [];

  const companyName = String(companyData && companyData.name || selectedCompany || 'Empresa sin nombre');
  const category = companyData && companyData.category
    ? companyData.category
    : companyReviews[0] ? companyReviews[0].category : 'Sin categoría';
  const analysis = existingAnalysis || analyzeCompanyForView(
    companyData,
    companyName,
    category,
    companyReviews
  );
  const { signals, actionPlan } = analysis;
  const selection = getCampaignSelection(analysis);
  const { objective, channel } = selection;
  const selectionSummary = document.getElementById('campaignSelectionSummary');
  if (selectionSummary) {
    const objectiveLabel = campaignObjectiveLabels[objective];
    const channelLabel = campaignChannelLabels[channel];
    const recommendation = selection.mode === 'Automático'
      ? `Canal recomendado: ${channelLabel}`
      : `Canal manual: ${channelLabel}`;
    selectionSummary.textContent =
      `${objectiveLabel} · ${recommendation} · Prioridad: ${actionPlan.strategy}`;
  }
  const campaignPlan = StudioMCDAI.buildCampaignPlan(
    analysis,
    objective,
    channel,
    selection.mode
  );
  if (usedInsights instanceof Set) {
    ['averageScore', 'reviewCount', 'strongestDriver', 'weakestDriver'].forEach(metric =>
      usedInsights.add(`metric:${metric}`)
    );
  }

  const diagnosis = document.createElement('div');
  diagnosis.className = 'campaign-diagnosis';
  const diagnosisTitle = document.createElement('h3');
  setLocalizedNodeText(diagnosisTitle, 'Diagnóstico estratégico');
  const strategyText = document.createElement('p');
  if (actionPlan.criticality === null) {
    setLocalizedNodeText(strategyText, 'Aún no hay datos suficientes para cuantificar una debilidad. La prioridad es construir una línea base verificable.');
  } else {
    setLocalizedNodeText(strategyText, 'La prioridad ponderada es {strategy} ({score}/100); las señales y cifras que la sustentan aparecen abajo.', {
      strategy: { translationKey: actionPlan.strategy },
      score: actionPlan.criticality
    });
  }
  diagnosis.append(diagnosisTitle, strategyText);
  const combination = document.createElement('p');
  setLocalizedNodeText(
    combination,
    campaignPlan.contextTemplate,
    campaignPlan.contextValues
  );
  diagnosis.appendChild(combination);
  appendStructuredDiagnosis(
    diagnosis,
    analysis.structuredDiagnosis || StudioMCDAI.buildStructuredDiagnosis(signals),
    false
  );
  content.appendChild(diagnosis);
  appendCustomerVoicePanel(
    content,
    analysis.structuredDiagnosis || StudioMCDAI.buildStructuredDiagnosis(signals)
  );
  if (usedInsights instanceof Set && !usedInsights.has('company-strategy')) {
    usedInsights.add('company-strategy');
  }

  const planHeading = document.createElement('h3');
  planHeading.className = 'campaign-plan-title';
  setLocalizedNodeText(planHeading, 'Plan de acción priorizado');
  const recommendations = document.createElement('ol');
  recommendations.className = 'campaign-recommendations';
  campaignPlan.steps.forEach((step, index) => {
    recommendations.appendChild(createCampaignRecommendation(
      step.title,
      step.template,
      { ...step.values, number: index + 1 }
    ));
  });
  content.append(planHeading, recommendations);

  let secondaryStep = actionPlan.secondaryStep;
  if (!secondaryStep) {
    const voiceTopic = signals.dominantObjection || signals.dominantTopic;
    const topicCount = voiceTopic && Number.isFinite(voiceTopic.count)
      ? voiceTopic.count
      : 0;
    const strongestDriver = signals.strongestDriver;
    if (voiceTopic && topicCount > 0) {
      secondaryStep = {
        rationale: {
          template: 'La voz del cliente concentra {count} menciones sobre {topic}; el complemento convierte ese patrón en contenido útil sin desplazar la prioridad principal.',
          values: {
            count: topicCount,
            topic: { translationKey: voiceTopic.label }
          }
        },
        step: {
          template: 'Marketing de contenidos: publica una FAQ o guía breve sobre {topic}, enlázala junto a la oferta y mide clics, consultas y recurrencia del tema durante 14 días.',
          values: { topic: { translationKey: voiceTopic.label } }
        }
      };
    } else if (strongestDriver) {
      secondaryStep = {
        rationale: {
          template: 'No hay un patrón textual dominante; inbound marketing puede aprovechar {driver} ({score}/100) como evidencia y medir consultas antes de escalar.',
          values: {
            driver: { translationKey: strongestDriver.label },
            score: strongestDriver.score
          }
        },
        step: {
          template: 'Inbound marketing: crea una página de captación que destaque {driver} ({score}/100) con una llamada a la acción única; mide visitas y consultas durante 14 días.',
          values: {
            driver: { translationKey: strongestDriver.label },
            score: strongestDriver.score
          }
        }
      };
    } else {
      secondaryStep = {
        rationale: {
          template: 'No hay comentarios suficientes para atribuir una objeción. Primero recopila opiniones verificables; no se recomienda asumir una necesidad de mercado.',
          values: {}
        },
        step: {
          template: 'Validación de datos: solicita opiniones neutrales a clientes con experiencia confirmada; registra tema, calificación y fecha durante 14 días antes de elegir una campaña.',
          values: {}
        }
      };
    }
  }
  if (secondaryStep) {
    const complementaryStrategies = getComplementaryMarketingStrategies(signals);
    const complementaryText = complementaryStrategies.length === 0
      ? ''
      : complementaryStrategies.length > 1
        ? ` Estrategias complementarias recomendadas: ${complementaryStrategies.join(' + ')}.`
        : ` Estrategia complementaria recomendada: ${complementaryStrategies[0]}.`;
    if (!secondaryStep.step.template.includes('Estrategia complementaria') &&
        !secondaryStep.step.template.includes('Estrategias complementarias')) {
      secondaryStep.step.template = `${secondaryStep.step.template}${complementaryText}`;
    }
    const secondaryCard = document.createElement('section');
    secondaryCard.className = 'campaign-secondary-priority';
    const secondaryHeading = document.createElement('h3');
    secondaryHeading.className = 'campaign-plan-title';
    setLocalizedNodeText(secondaryHeading, 'Complemento cercano a la prioridad');
    const secondary = document.createElement('p');
    setLocalizedNodeText(
      secondary,
      secondaryStep.rationale.template,
      secondaryStep.rationale.values
    );
    secondaryCard.append(
      secondaryHeading,
      secondary
    );
    content.appendChild(secondaryCard);
  }

  if (isCompanyAccount() && activeCompany &&
      activeCompany.name.toLocaleLowerCase() === companyName.toLocaleLowerCase()) {
    const alertStep = campaignPlan.steps[0];
    recordAppAlert(
      'Sugerencia estratégica para {company}',
      alertStep ? alertStep.template : 'Aún no hay datos suficientes para priorizar una acción.',
      {
        dedupeKey: `campaign:${activeCompany.id}:${objective}:${channel}:${actionPlan.strategyKey}:${signals.reviewCount}:${signals.averageScore}:${signals.weakestDriver && signals.weakestDriver.score}:${signals.dominantObjection && signals.dominantObjection.count}`,
        values: alertStep ? alertStep.values : { company: companyName }
      }
    );
  }
  animateUiEntry(content);
}

function getCompanyExecutiveDiagnosis(companyData, companyReviews, existingAnalysis = null) {
  companyReviews = Array.isArray(companyReviews) ? companyReviews : [];
  const companyName = String(companyData && companyData.name || selectedCompany || 'Empresa sin nombre');
  const category = companyData && companyData.category
    ? companyData.category
    : companyReviews[0] ? companyReviews[0].category : 'Sin categoría';
  const analysis = existingAnalysis || analyzeCompanyForView(
    companyData,
    companyName,
    category,
    companyReviews
  );
  const { signals, rankedWeaknesses, actionPlan } = analysis;
  const selection = getCampaignSelection(analysis);
  const campaignPlan = StudioMCDAI.buildCampaignPlan(
    analysis,
    selection.objective,
    selection.channel,
    selection.mode
  );
  const average = signals.averageScore;
  const positiveShare = signals.reviewCount ? signals.distribution.positiveShare : null;
  const strongest = signals.strongestDriver
    ? { key: signals.strongestDriver.key, label: signals.strongestDriver.label, value: signals.strongestDriver.score }
    : null;
  const bottleneck = signals.weakestDriver
    ? { key: signals.weakestDriver.key, label: signals.weakestDriver.label, value: signals.weakestDriver.score }
    : null;
  const structuredDiagnosis = analysis.structuredDiagnosis ||
    StudioMCDAI.buildStructuredDiagnosis(signals);
  const strategicClose = analysis.strategicClose ||
    StudioMCDAI.buildStrategicClose(signals);
  const lines = [
    getLocalizedText('Diagnóstico y cierre estratégico · {company}', { company: companyName }),
    getLocalizedText('Panorama y desempeño numérico'),
    getLocalizedText(structuredDiagnosis.panorama.template, structuredDiagnosis.panorama.values),
    getLocalizedText(structuredDiagnosis.trend.template, structuredDiagnosis.trend.values),
    getLocalizedText('Estructura de drivers y brechas'),
    getLocalizedText(structuredDiagnosis.drivers.template, structuredDiagnosis.drivers.values),
    getLocalizedText('Voz del cliente')
  ];
  structuredDiagnosis.voice.forEach(insight =>
    lines.push(getLocalizedText(insight.template, insight.values))
  );
  if (structuredDiagnosis.voiceImpact) {
    lines.push(getLocalizedText(
      structuredDiagnosis.voiceImpact.template,
      structuredDiagnosis.voiceImpact.values
    ));
  }
  lines.push(
    getLocalizedText('Síntesis causal'),
    getLocalizedText(structuredDiagnosis.causal.template, structuredDiagnosis.causal.values),
    getLocalizedText('Plan de acción según la selección actual')
  );
  if (actionPlan.criticality === null) {
    lines.push(getLocalizedText(
      'Aún no hay datos suficientes para cuantificar una debilidad; recopila una línea base antes de invertir.'
    ));
  } else {
    lines.push(getLocalizedText(
      'La prioridad ponderada es {strategy} ({score}/100); las señales específicas y sus cifras aparecen abajo.',
      { strategy: { translationKey: actionPlan.strategy }, score: actionPlan.criticality }
    ));
  }
  lines.push(getLocalizedText(campaignPlan.contextTemplate, campaignPlan.contextValues));
  campaignPlan.steps.forEach((step, index) => {
    lines.push(`${index + 1}. ${getLocalizedText(step.template, step.values)}`);
  });
  if (actionPlan.secondaryStep) {
    lines.push(getLocalizedText(
      actionPlan.secondaryStep.rationale.template,
      actionPlan.secondaryStep.rationale.values
    ));
    lines.push(getLocalizedText(
      actionPlan.secondaryStep.step.template,
      actionPlan.secondaryStep.step.values
    ));
  }
  lines.push(
    getLocalizedText('Cierre estratégico'),
    getLocalizedText(strategicClose.risk.template, strategicClose.risk.values),
    getLocalizedText(strategicClose.lever.template, strategicClose.lever.values),
    getLocalizedText(strategicClose.measurement.template, strategicClose.measurement.values),
    getLocalizedText(strategicClose.decision.template, strategicClose.decision.values)
  );
  const uniqueLines = [];
  const usedInsights = new Set();
  lines.forEach(line => {
    const key = String(line).replace(/\s+/g, ' ').trim().toLocaleLowerCase();
    if (!key || usedInsights.has(key)) return;
    usedInsights.add(key);
    uniqueLines.push(line);
  });
  return {
    text: uniqueLines.join('\n'),
    average,
    positiveShare,
    strongest,
    bottleneck,
    signals,
    rankedWeaknesses,
    actionPlan,
    campaignPlan,
    structuredDiagnosis,
    strategicClose
  };
}

function renderCompanyExecutiveSummary(companyData, companyReviews, analysis = null) {
  const section = document.getElementById('companyExecutiveSummary');
  const content = document.getElementById('companyExecutiveSummaryContent');
  if (!section || !content) return;
  if (!isCompanyAccount()) {
    section.hidden = true;
    content.replaceChildren();
    return;
  }
  section.hidden = false;
  content.replaceChildren();
  const diagnosis = getCompanyExecutiveDiagnosis(companyData, companyReviews, analysis);
  const trend = diagnosis.signals.historyDelta;
  const monthRange = trend
    ? [trend.previousMonth, trend.latestMonth]
      .filter(month => typeof month === 'string' && month.trim())
      .join(' → ')
    : '';
  const monthlyChange = trend && Number.isFinite(trend.scoreDelta)
    ? `${trend.scoreDelta > 0 ? '+' : ''}${trend.scoreDelta} puntos${monthRange ? ` · ${monthRange}` : ''}`
    : trend && Number.isFinite(trend.reviewCountDelta)
      ? `${trend.reviewCountDelta > 0 ? '+' : ''}${trend.reviewCountDelta} reseñas${monthRange ? ` · ${monthRange}` : ''}`
      : 'Sin dos cortes comparables';
  const dominantObjection = diagnosis.signals.dominantObjection;
  const hasRecurringObjection = dominantObjection &&
    Number.isFinite(dominantObjection.criticalCount) &&
    dominantObjection.criticalCount >= 2;
  let priorityFocus;
  let priorityFocusValues = {};
  if (!diagnosis.signals.hasEvidence) {
    priorityFocus = 'Validar datos';
  } else if (hasRecurringObjection) {
    priorityFocus = 'Atender: {topic}';
    priorityFocusValues = { topic: { translationKey: dominantObjection.label } };
  } else if (diagnosis.bottleneck && Number.isFinite(diagnosis.bottleneck.value)) {
    priorityFocus = 'Mejorar: {driver}';
    priorityFocusValues = { driver: { translationKey: diagnosis.bottleneck.label } };
  } else if (diagnosis.strongest && Number.isFinite(diagnosis.strongest.value)) {
    priorityFocus = 'Potenciar: {driver}';
    priorityFocusValues = { driver: { translationKey: diagnosis.strongest.label } };
  } else {
    priorityFocus = 'Revisar línea base';
  }
  const driverGap = diagnosis.signals.driverGap;
  const driverGapValue = !Number.isFinite(driverGap) ||
    !diagnosis.bottleneck || !Number.isFinite(diagnosis.bottleneck.value) ||
    !diagnosis.strongest || !Number.isFinite(diagnosis.strongest.value)
    ? 'Sin datos'
    : `${driverGap} puntos · ${diagnosis.bottleneck.value}–${diagnosis.strongest.value}`;
  const metrics = [
    { key: 'positiveShare', label: 'Opiniones positivas', value: Number.isFinite(diagnosis.positiveShare) ? `${diagnosis.positiveShare}%` : 'Sin datos' },
    { key: 'driverGap', label: 'Brecha entre drivers', value: driverGapValue },
    { key: 'historyDelta', label: 'Variación mensual', value: monthlyChange },
    { key: 'priorityFocus', label: 'Foco prioritario', value: priorityFocus, values: priorityFocusValues }
  ];
  const metricsGrid = document.createElement('div');
  metricsGrid.className = 'executive-summary-metrics';
  metrics.forEach(metric => {
    const item = document.createElement('article');
    item.className = 'executive-summary-metric';
    const label = document.createElement('span');
    setLocalizedNodeText(label, metric.label);
    const value = document.createElement('strong');
    setLocalizedNodeText(value, metric.value, metric.values || {});
    item.append(label, value);
    metricsGrid.appendChild(item);
  });
  content.appendChild(metricsGrid);
  const closeSection = document.createElement('section');
  closeSection.className = 'company-strategic-close';
  const closeTitle = document.createElement('h3');
  setLocalizedNodeText(closeTitle, 'Cierre estratégico');
  closeSection.append(
    closeTitle,
    createStrategicCloseCard('', diagnosis.strategicClose)
  );
  content.appendChild(closeSection);
  animateUiEntry(metricsGrid);
  animateUiEntry(closeSection);
}

async function copyCompanyExecutiveDiagnosis() {
  const status = document.getElementById('companyExecutiveSummaryStatus');
  const companyReviews = evaluations.filter(item => item.brand === selectedCompany);
  const companyData = companies.find(item =>
    item.name.toLocaleLowerCase() === selectedCompany.toLocaleLowerCase()
  );
  try {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      throw new Error('El navegador no ofrece acceso al portapapeles.');
    }
    await navigator.clipboard.writeText(getCompanyExecutiveDiagnosis(companyData, companyReviews).text);
    setLocalizedText(status, 'Diagnóstico copiado al portapapeles.');
  } catch (error) {
    setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo copiar el diagnóstico. Revisa los permisos del navegador.'));
  }
}

function renderCompanyProfile() {
  const profile = document.getElementById('companyProfile');
  if (!profile || !selectedCompany) return;
  const companyReviews = evaluations.filter(item => item && item.brand === selectedCompany);
  const companyData = companies.find(item =>
    item && typeof item.name === 'string' &&
    item.name.toLocaleLowerCase() === selectedCompany.toLocaleLowerCase()
  );
  const category = companyReviews[0]
    ? companyReviews[0].category
    : companyData ? companyData.category : 'Sin categoría';
  const analysis = analyzeCompanyForView(
    companyData,
    selectedCompany,
    category,
    companyReviews
  );
  const reviewCount = analysis.signals.reviewCount;
  const average = analysis.signals.averageScore === null ? 0 : analysis.signals.averageScore;
  const positive = analysis.signals.distribution.positiveShare === null
    ? 0
    : analysis.signals.distribution.positiveShare;
  const reputation = average >= 80 ? 'Muy buena' : average >= 60 ? 'Buena' : average >= 40 ? 'En desarrollo' : 'Necesita atención';
  profile.replaceChildren();
  const heading = document.createElement('div');
  heading.className = 'company-profile-heading';
  const identity = document.createElement('div');
  const tag = document.createElement('span');
  tag.className = 'sub-tag';
  setLocalizedNodeText(tag, category);
  const name = document.createElement('h1');
  name.textContent = selectedCompany;
  const logoCompany = companyData || { name: selectedCompany, category };
  const logo = createCompanyLogoElement(logoCompany);
  const nameDetails = document.createElement('div');
  nameDetails.className = 'company-name-details';
  nameDetails.append(tag, name);
  identity.className = 'company-identity';
  identity.append(logo, nameDetails);
  const score = document.createElement('div');
  score.className = 'company-score';
  score.innerHTML = `<strong>${average}</strong><span>/100</span>`;
  heading.append(identity, score);
  const description = document.createElement('p');
  description.className = 'company-description';
  if (companyDescriptions[selectedCompany]) {
    setLocalizedNodeText(description, `company-description:${selectedCompany}`);
  } else if (companyData && companyData.description) {
    description.textContent = companyData.description;
  } else {
    setLocalizedNodeText(
      description,
      '{brand} ofrece productos y servicios en la categoría {category}. Su desempeño se resume a partir de las experiencias compartidas por sus clientes.',
      { brand: selectedCompany, category: { translationKey: category } }
    );
  }
  const summary = document.createElement('div');
  summary.className = 'company-summary';
  [
    [`${reviewCount}`, reviewCount === 1 ? '1 reseña registrada' : '{count} reseñas registradas'],
    [`${positive}%`, 'opiniones positivas'],
    [reputation, 'reputación de clientes']
  ].forEach(([value, label]) => {
    const item = document.createElement('div');
    item.className = 'company-summary-item';
    const strong = document.createElement('strong');
    setLocalizedNodeText(strong, value);
    const text = document.createElement('span');
    setLocalizedNodeText(text, label, { count: reviewCount });
    item.append(strong, text);
    summary.appendChild(item);
  });
  profile.append(heading, description, summary);
  renderCompanyDrivers(companyData, companyReviews);
  const usedInsights = new Set();
  renderCompanyCampaign(companyData, companyReviews, analysis, usedInsights);
  renderCompanyExecutiveSummary(companyData, companyReviews, analysis);
  const title = document.getElementById('companyReviewsTitle');
  if (title) setLocalizedNodeText(title, 'Reseñas de {brand}', { brand: selectedCompany });
  renderCompanyReviews();
}

function renderCompanyReviews() {
  const list = document.getElementById('companyReviewList');
  if (!list || !selectedCompany) return;
  const searchInput = document.getElementById('companySearch');
  const search = (searchInput?.value || '').trim().toLocaleLowerCase();
  const matches = evaluations.filter(item => item.brand === selectedCompany &&
    [item.user, item.feedback, item.sentiment].some(value => value.toLocaleLowerCase().includes(search)));
  list.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No hay reseñas que coincidan con tu búsqueda.';
    list.appendChild(empty);
    if (document.activeElement !== searchInput) animateUiEntry(list);
    return;
  }
  matches.forEach(item => {
    const article = document.createElement('article');
    article.className = 'company-review';
    const header = document.createElement('div');
    header.className = 'company-review-header';
    const author = document.createElement('strong');
    author.textContent = item.user;
    const sentiment = createSentimentTag(item.sentiment);
    const headerDetails = document.createElement('div');
    headerDetails.className = 'company-review-actions';
    if (item.ownerId && item.ownerId === currentUserId) {
      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'btn-delete-review';
      deleteButton.dataset.id = item.id;
      deleteButton.textContent = 'Eliminar';
      setLocalizedAttribute(deleteButton, 'aria-label', 'Eliminar tu opinión de {brand}', { brand: item.brand });
      headerDetails.appendChild(deleteButton);
    }
    header.append(author, headerDetails);
    const quote = document.createElement('p');
    quote.textContent = `“${item.feedback}”`;
    const rating = document.createElement('span');
    rating.className = 'review-rating';
    rating.textContent = `${item.score}/100`;
    article.append(header, rating, quote, sentiment);
    list.appendChild(article);
  });
  if (document.activeElement !== searchInput) animateUiEntry(list);
}

function getSurveySaveErrorDetails(error) {
  const code = String(error && (error.code || error.status) || 'sin código');
  const reason = [
    error && error.message,
    error && error.details,
    error && error.hint
  ].filter(value => typeof value === 'string' && value.trim())
    .map(value => value.trim())
    .join(' · ')
    .slice(0, 360) || 'Supabase no proporcionó más detalles.';
  const message = `${error && error.message || ''} ${error && error.details || ''}`.toLowerCase();

  if (code === '42501' || /row.level security|permission denied|rls/.test(message)) {
    return {
      key: 'No se pudo guardar la encuesta: Supabase rechazó la operación por permisos (RLS). Código {code}: {reason}',
      values: { code, reason }
    };
  }
  if (['42703', '42P01', 'PGRST204', 'PGRST205'].includes(code) ||
      /schema cache|column.+does not exist|relation.+does not exist/.test(message)) {
    return {
      key: 'No se pudo guardar la encuesta: la tabla o una columna no coincide con el esquema actual. Código {code}: {reason}',
      values: { code, reason }
    };
  }
  if (/completa la url|no se pudo cargar el sdk|no se inicializ[oó] el cliente/.test(message)) {
    return {
      key: 'No se pudo inicializar Supabase al guardar la encuesta: {reason}',
      values: { reason }
    };
  }
  if ((error && error.name === 'TypeError') || /failed to fetch|network|connection|conexión/.test(message)) {
    return {
      key: 'No tienes acceso a internet. Comprueba tu conexión e inténtalo de nuevo.',
      values: {}
    };
  }
  return {
    key: 'No se pudo guardar la encuesta. Código {code}: {reason}',
    values: { code, reason }
  };
}

function setupSurveys() {
  const form = document.getElementById('surveyForm');
  const categoryFilter = document.getElementById('surveyCategoryFilter');
  const surveyContainers = [
    document.getElementById('surveyGroups'),
    document.getElementById('companyDashboardSurveys')
  ].filter(Boolean);
  const publisherType = document.getElementById('surveyPublisherType');
  setSurveyCountdownsActive(true);
  if (categoryFilter) categoryFilter.addEventListener('change', renderSurveys);
  surveyContainers.forEach(container => {
    container.addEventListener('click', event => {
      const deleteButton = event.target.closest('.btn-delete-survey');
      if (deleteButton) {
        deleteSurvey(deleteButton.dataset.surveyId);
        return;
      }
      const voteButton = event.target.closest('[data-survey-vote]');
      if (!voteButton) return;
      voteForSurvey(voteButton.dataset.surveyId, Number(voteButton.dataset.surveyVote));
    });
  });
  if (!form) return;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const status = document.getElementById('surveyFormStatus');
    if (!canCreateSurveys()) {
      setLocalizedText(status, isCompanyAccount()
        ? 'No se encontró el perfil de tu empresa. Vuelve a iniciar sesión o contacta al soporte.'
        : 'Solo las cuentas de Comunidad o Empresa pueden crear encuestas.');
      return;
    }
    const category = document.getElementById('surveyCategory').value.trim();
    const companySurvey = isCompanyAccount();
    if (!category) {
      setLocalizedText(status, 'Selecciona una categoría para publicar la encuesta.');
      return;
    }
    const question = document.getElementById('surveyQuestion').value.trim();
    if (!question || question.length > 160) {
      setLocalizedText(status, 'Escribe una pregunta de hasta 160 caracteres.');
      return;
    }
    const rawOptions = document.getElementById('surveyOptions').value.split(',').map(option => option.trim());
    const options = [...new Map(rawOptions
      .filter(Boolean)
      .map(option => [option.toLocaleLowerCase(), option])).values()];
    if (rawOptions.some(option => !option) || options.length < 2 || options.length > 5) {
      setLocalizedText(status, 'Agrega entre 2 y 5 opciones únicas separadas por comas; no dejes opciones vacías.');
      return;
    }
    if (!supabaseClient) {
      const failure = getSurveySaveErrorDetails(window.studioSupabaseError || new Error('No se inicializó el cliente de Supabase.'));
      setLocalizedText(status, failure.key, failure.values);
      return;
    }
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    status.textContent = '';
    try {
      const expiresAt = new Date(Date.now() + SURVEY_EXPIRATION_MS).toISOString();
      const { data, error } = await supabaseClient.from('surveys').insert({
        creator_id: authUser.id,
        company_id: companySurvey ? activeCompany.id : null,
        category,
        question,
        options,
        expires_at: expiresAt
      }).select('id, creator_id, company_id, category, question, options, vote_counts, is_seed, created_at, expires_at').single();
      if (error) throw error;
      if (!data) throw new Error('Supabase no devolvió la encuesta guardada.');
      surveys.unshift({
        id: data.id,
        ownerId: data.creator_id,
        companyId: data.company_id,
        category: data.category,
        brand: companySurvey ? activeCompany.name : '',
        question: data.question,
        options: data.options,
        votes: data.vote_counts,
        isSeed: data.is_seed,
        createdAt: data.created_at,
        expiresAt: data.expires_at
      });
      form.reset();
      publisherType.value = isCompanyAccount() ? 'company' : 'community';
      setLocalizedText(status, companySurvey
        ? 'Encuesta publicada en el bloque de tu empresa.'
        : 'Encuesta publicada para la comunidad.');
      renderSurveys();
      renderCompanyDashboard();
    } catch (error) {
      console.error('No se pudo guardar la nueva encuesta.', error);
      const failure = getSurveySaveErrorDetails(error);
      setLocalizedText(status, failure.key, failure.values);
    } finally {
      submitButton.disabled = false;
    }
  });
}

async function voteForSurvey(surveyId, optionIndex) {
  const survey = surveys.find(item => String(item.id) === String(surveyId));
  if (!survey || !Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= survey.votes.length) return;
  if (isSurveyExpired(survey)) {
    showSurveyActionStatus('El plazo para responder esta encuesta terminó.');
    return;
  }
  if (!authUser) {
    showSurveyActionStatus('Inicia sesión con un correo confirmado para responder.');
    return;
  }
  const key = String(survey.id);
  if (pendingSurveyVotes.has(key)) return;
  const previousOption = surveyUserVotes[key];
  if (previousOption === optionIndex) return;
  const previousVotes = survey.votes.slice();
  pendingSurveyVotes.add(key);
  const optimisticVotes = previousVotes.slice();
  if (Number.isInteger(previousOption) && previousOption >= 0 && previousOption < optimisticVotes.length) {
    optimisticVotes[previousOption] = Math.max(0, optimisticVotes[previousOption] - 1);
  }
  optimisticVotes[optionIndex] = (optimisticVotes[optionIndex] || 0) + 1;
  survey.votes = optimisticVotes;
  surveyUserVotes[key] = optionIndex;
  showSurveyActionStatus('');
  updateSurveyCards(survey);
  try {
    const { data, error } = await supabaseClient.rpc('cast_survey_vote', {
      target_survey_id: survey.id,
      selected_option: optionIndex
    });
    if (error) throw error;
    survey.votes = data;
    updateSurveyCards(survey);
    renderSurveyInsights();
    updateCompanyDashboardVoteCount();
  } catch (error) {
    survey.votes = previousVotes;
    if (Number.isInteger(previousOption)) surveyUserVotes[key] = previousOption;
    else delete surveyUserVotes[key];
    updateSurveyCards(survey);
    console.error('No se pudo guardar el voto de la encuesta.', error);
    showSurveyActionStatus(getLocalizedErrorKey(error, 'No se pudo guardar tu respuesta.'));
  } finally {
    pendingSurveyVotes.delete(key);
    updateSurveyCards(survey);
  }
}

function updateSurveyCards(survey) {
  const surveyId = String(survey.id);
  const selectedOption = surveyUserVotes[surveyId];
  const isPending = pendingSurveyVotes.has(surveyId);
  const total = survey.votes.reduce((sum, votes) => sum + votes, 0);

  document.querySelectorAll('.survey-card[data-survey-id]').forEach(card => {
    if (card.dataset.surveyId !== surveyId) return;
    card.classList.toggle('is-voting', isPending);
    card.setAttribute('aria-busy', String(isPending));

    card.querySelectorAll('[data-survey-vote]').forEach(optionButton => {
      const optionIndex = Number(optionButton.dataset.surveyVote);
      const isSelected = selectedOption === optionIndex;
      const count = survey.votes[optionIndex] || 0;
      const percentage = total ? Math.round(count / total * 100) : 0;
      optionButton.classList.toggle('selected', isSelected);
      optionButton.setAttribute('aria-pressed', String(isSelected));
      const result = optionButton.querySelector('.survey-option-result');
      const fill = optionButton.querySelector('.survey-option-progress span');
      if (result) result.textContent = `${percentage}% · ${count}`;
      if (fill) setProgressScale(fill, percentage);
    });

    const footer = card.querySelector('.survey-footer');
    if (footer) updateSurveyFooter(footer, total, Number.isInteger(selectedOption), isPending);
  });
}

function updateSurveyFooter(footer, total, hasVoted, isPending = false) {
  const singular = total === 1;
  setLocalizedNodeText(
    footer,
    isPending
      ? 'Guardando tu respuesta...'
      : hasVoted
      ? singular
        ? 'Tu respuesta está guardada; puedes cambiarla · {count} voto'
        : 'Tu respuesta está guardada; puedes cambiarla · {count} votos'
      : singular
        ? '{count} voto · Elige una opción'
        : '{count} votos · Elige una opción',
    { count: total }
  );
  footer.classList.toggle('is-confirmed', hasVoted && !isPending);
  footer.classList.toggle('is-saving', isPending);
}

function updateCompanyDashboardVoteCount() {
  const countElement = document.getElementById('companyDashboardVoteCount');
  if (!countElement || !activeCompany) return;
  const responseCount = surveys
    .filter(survey => survey.companyId === activeCompany.id && !isSurveyExpired(survey))
    .reduce((total, survey) => total + survey.votes.reduce((sum, votes) => sum + votes, 0), 0);
  countElement.textContent = String(responseCount);
}

function showSurveyActionStatus(message) {
  const status = document.getElementById('surveyActionStatus');
  if (status) setLocalizedText(status, message);
}

async function deleteSurvey(surveyId) {
  const surveyIndex = surveys.findIndex(item => String(item.id) === String(surveyId));
  if (surveyIndex < 0 || !canDeleteSurvey(surveys[surveyIndex])) return;
  try {
    const { error } = await supabaseClient.from('surveys')
      .delete()
      .eq('id', surveyId)
      .eq('creator_id', currentUserId);
    if (error) throw error;
    surveys.splice(surveyIndex, 1);
    delete surveyUserVotes[String(surveyId)];
    renderSurveys();
    renderCompanyDashboard();
  } catch (error) {
    console.error('No se pudo eliminar tu encuesta.', error);
    showSurveyActionStatus(getLocalizedErrorKey(error, 'No se pudo eliminar la encuesta.'));
  }
}

function canDeleteSurvey(survey) {
  return Boolean(survey && !survey.isSeed &&
    survey.ownerId === currentUserId &&
    (isCompanyAccount() || isCommunityAccount()));
}

function isSurveyExpired(survey, now = Date.now()) {
  if (!survey || survey.isSeed) return false;
  const expiresAt = Date.parse(survey.expiresAt || '');
  return !Number.isFinite(expiresAt) || expiresAt <= now;
}

function formatSurveyCountdown(expiresAt, now = Date.now()) {
  const expiryTime = Date.parse(expiresAt || '');
  if (!Number.isFinite(expiryTime)) return '';
  const remainingMs = Math.max(0, expiryTime - now);
  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const formatUnit = (value, unit) => new Intl.NumberFormat(currentLanguage, {
    style: 'unit',
    unit,
    unitDisplay: 'narrow'
  }).format(value);
  const time = remainingMs >= 24 * 60 * 60 * 1000
    ? `${formatUnit(days, 'day')} ${formatUnit(hours, 'hour')} ${formatUnit(minutes, 'minute')}`
    : `${formatUnit(hours, 'hour')} ${formatUnit(minutes, 'minute')} ${formatUnit(seconds, 'second')}`;
  return getLocalizedText('Finaliza en: {time}', { time });
}

function updateSurveyCountdowns() {
  const now = Date.now();
  let expiredSurveyVisible = false;
  document.querySelectorAll('[data-survey-expires-at]').forEach(element => {
    const expiresAt = element.dataset.surveyExpiresAt;
    const expiryTime = Date.parse(expiresAt);
    if (!Number.isFinite(expiryTime) || expiryTime <= now) {
      expiredSurveyVisible = true;
      return;
    }
    element.textContent = formatSurveyCountdown(expiresAt, now);
  });
  if (expiredSurveyVisible) {
    renderSurveys();
    renderCompanyDashboard();
  }
}

function renderSurveys() {
  renderSurveyInsights();
  const filter = document.getElementById('surveyCategoryFilter')?.value || 'Todas';
  const groups = [
    { id: 'communitySurveyList', isCompany: false, empty: 'Aún no hay encuestas de la comunidad en esta categoría.' },
    { id: 'companySurveyList', isCompany: true, empty: 'Aún no hay encuestas de empresas en esta categoría.' }
  ];

  groups.forEach(group => {
    const container = document.getElementById(group.id);
    if (!container) return;
    const visibleSurveys = surveys.filter(survey =>
      (filter === 'Todas' || survey.category === filter) &&
      Boolean(survey.brand) === group.isCompany &&
      !isSurveyExpired(survey)
    );
    container.replaceChildren();
    if (!visibleSurveys.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = group.empty;
      container.appendChild(empty);
      animateUiEntry(container);
      return;
    }
    visibleSurveys.forEach(survey => container.appendChild(createSurveyCard(survey)));
    animateUiEntry(container);
  });
}

function renderSurveyInsights() {
  const container = document.getElementById('surveyInsights');
  if (!container) return;
  container.replaceChildren();

  const activeSurveys = surveys.filter(survey => !isSurveyExpired(survey));
  const totalVotes = activeSurveys.reduce(
    (total, survey) => total + survey.votes.reduce((sum, votes) => sum + votes, 0),
    0
  );
  const companyCount = activeSurveys.filter(survey => Boolean(survey.brand)).length;
  const communityCount = activeSurveys.length - companyCount;
  const stats = document.createElement('div');
  stats.className = 'survey-insight-stats';
  [
    [activeSurveys.length, 'Encuestas activas'],
    [totalVotes, 'Respuestas'],
    [companyCount, 'De empresas']
  ].forEach(([value, label]) => {
    const item = document.createElement('div');
    item.className = 'survey-insight-stat';
    const count = document.createElement('strong');
    count.textContent = String(value);
    const caption = document.createElement('span');
    caption.textContent = label;
    item.append(count, caption);
    stats.appendChild(item);
  });
  container.appendChild(stats);

  const chartHeader = document.createElement('div');
  chartHeader.className = 'survey-chart-header';
  const chartTitle = document.createElement('h3');
  setLocalizedNodeText(chartTitle, 'Respuestas por categoría');
  const chartLegend = document.createElement('span');
  setLocalizedNodeText(chartLegend, '{communityCount} comunidad · {companyCount} empresas', {
    communityCount,
    companyCount
  });
  chartHeader.append(chartTitle, chartLegend);
  container.appendChild(chartHeader);

  const categoryNames = [
    'Belleza', 'Tecnología', 'Moda', 'Café', 'Joyería', 'Gráfica y diseño',
    'Alimentos', 'Alimentos y bebidas', 'Deportes', 'Retail', 'Logística', 'Otra'
  ];
  const categories = [...new Set([...categoryNames, ...activeSurveys.map(survey => survey.category)])]
    .map(category => ({
      name: category,
      surveyCount: activeSurveys.filter(survey => survey.category === category).length,
      voteCount: activeSurveys
        .filter(survey => survey.category === category)
        .reduce((sum, survey) => sum + survey.votes.reduce((votes, count) => votes + count, 0), 0)
    }))
    .sort((a, b) => b.voteCount - a.voteCount || b.surveyCount - a.surveyCount || a.name.localeCompare(b.name, 'es'));
  const maxVotes = categories.reduce((max, category) => Math.max(max, category.voteCount), 1);
  const chart = document.createElement('div');
  chart.className = 'survey-category-chart';
  categories.forEach(category => {
    const row = document.createElement('div');
    row.className = 'survey-chart-row';
    const label = document.createElement('span');
    label.className = 'survey-chart-label';
    setLocalizedNodeText(label, category.name);
    const track = document.createElement('span');
    track.className = 'survey-chart-track';
    const fill = document.createElement('span');
    setProgressScale(fill, category.voteCount ? Math.max(4, category.voteCount / maxVotes * 100) : 0);
    track.appendChild(fill);
    const count = document.createElement('span');
    count.className = 'survey-chart-count';
    count.textContent = String(category.voteCount);
    setLocalizedAttribute(row, 'title', '{answers} respuestas en {surveys} encuestas', {
      answers: category.voteCount,
      surveys: category.surveyCount
    });
    row.append(label, track, count);
    chart.appendChild(row);
  });
  container.appendChild(chart);
}

function createSurveyCard(survey) {
  const card = document.createElement('article');
  card.className = 'survey-card';
  card.dataset.surveyId = String(survey.id);
  const meta = document.createElement('div');
  meta.className = 'survey-meta';
  const category = document.createElement('span');
  category.className = 'survey-category';
  setLocalizedNodeText(category, survey.category);
  const ownerActions = document.createElement('div');
  ownerActions.className = 'survey-owner-actions';
  const brand = document.createElement('span');
  if (survey.brand) brand.textContent = survey.brand;
  else setLocalizedNodeText(brand, 'Comunidad');
  ownerActions.appendChild(brand);
  if (canDeleteSurvey(survey)) {
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'btn-delete-survey';
    deleteButton.dataset.surveyId = survey.id;
    deleteButton.textContent = 'Eliminar';
    setLocalizedAttribute(deleteButton, 'aria-label', 'Eliminar encuesta: {question}', {
      question: survey.question
    });
    ownerActions.appendChild(deleteButton);
  }
  meta.append(category, ownerActions);
  const question = document.createElement('h3');
  question.textContent = survey.question;
  const countdown = document.createElement('p');
  countdown.className = 'survey-countdown';
  if (!survey.isSeed && survey.expiresAt) {
    countdown.dataset.surveyExpiresAt = survey.expiresAt;
    countdown.textContent = formatSurveyCountdown(survey.expiresAt);
  }
  const total = survey.votes.reduce((sum, votes) => sum + votes, 0);
  const selectedOption = surveyUserVotes[String(survey.id)];
  const options = document.createElement('div');
  options.className = 'survey-options';
  survey.options.forEach((option, index) => {
    const optionButton = document.createElement('button');
    optionButton.type = 'button';
    optionButton.className = 'survey-option';
    optionButton.dataset.surveyId = survey.id;
    optionButton.dataset.surveyVote = index;
    const isSelected = selectedOption === index;
    optionButton.classList.toggle('selected', isSelected);
    optionButton.setAttribute('aria-pressed', String(isSelected));
    const text = document.createElement('span');
    text.className = 'survey-option-label';
    text.textContent = option;
    const count = survey.votes[index];
    const percentage = total ? Math.round(count / total * 100) : 0;
    const result = document.createElement('span');
    result.className = 'survey-option-result';
    result.textContent = `${percentage}% · ${count}`;
    const progress = document.createElement('span');
    progress.className = 'survey-option-progress';
    const fill = document.createElement('span');
    setProgressScale(fill, percentage);
    progress.appendChild(fill);
    optionButton.append(text, result, progress);
    options.appendChild(optionButton);
  });
  const footer = document.createElement('p');
  footer.className = 'survey-footer';
  updateSurveyFooter(footer, total, Number.isInteger(selectedOption));
  if (countdown.textContent) card.appendChild(countdown);
  card.append(meta, question);
  card.append(options, footer);
  return card;
}

function renderTable() {
  const list = document.getElementById('evaluationList');
  if (!list) return;
  list.replaceChildren();

  const searchInput = document.getElementById('tableSearch');
  const searchVal = searchInput ? searchInput.value.toLocaleLowerCase().trim() : '';
  const isSearching = document.activeElement === searchInput;

  const filtered = evaluations.filter(e => {
    const matchSearch = [e.brand, e.category, e.feedback, e.user]
      .some(value => value.toLocaleLowerCase().includes(searchVal));
    const starRating = Math.max(1, Math.min(5, Math.round(e.score / 20)));
    const matchFilter = currentFilter === 'Todos' ||
      (currentFilter === 'Positivo' && starRating >= 4) ||
      (currentFilter === 'Neutral' && starRating === 3) ||
      (currentFilter === 'Negativo' && starRating <= 2);
    const matchBrand = currentBrandFilter === 'Todas' ||
      e.brand.toLocaleLowerCase() === currentBrandFilter.toLocaleLowerCase();
    return matchSearch && matchFilter && matchBrand;
  });

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state comment-empty-state';
    empty.textContent = 'No se encontraron comentarios con estos filtros.';
    list.appendChild(empty);
    if (!isSearching) animateUiEntry(list);
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('article');
    card.className = 'comment-card';
    const header = document.createElement('div');
    header.className = 'comment-card-header';
    const userName = document.createElement('span');
    userName.className = 'user-name';
    userName.textContent = item.user;
    const userBrand = document.createElement('span');
    userBrand.className = 'user-brand';
    setLocalizedNodeText(userBrand, '{brand} ({category})', {
      brand: item.brand,
      category: { translationKey: item.category }
    });
    const identity = document.createElement('div');
    identity.className = 'comment-card-identity';
    identity.append(userName, userBrand);
    header.appendChild(identity);
    if (item.ownerId && item.ownerId === currentUserId) {
      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'btn-delete-review';
      deleteButton.dataset.id = item.id;
      setLocalizedAttribute(deleteButton, 'aria-label', 'Eliminar tu opinión de {brand}', { brand: item.brand });
      deleteButton.textContent = 'Eliminar';
      header.appendChild(deleteButton);
    }

    const rating = createStarDisplay(item.score);
    rating.classList.add('comment-card-rating');
    const feedback = document.createElement('p');
    feedback.className = 'comment-card-text';
    feedback.textContent = `“${item.feedback}”`;
    const sentiment = createSentimentTag(item.sentiment);
    card.append(header, rating, feedback, sentiment);
    list.appendChild(card);
  });
  if (!isSearching) animateUiEntry(list);
}

function createStarDisplay(score) {
  const rating = Math.max(1, Math.min(5, Math.round(score / 20)));
  const display = document.createElement('span');
  display.className = 'star-display';
  setLocalizedAttribute(display, 'aria-label', '{rating} de 5 estrellas', { rating });
  const stars = document.createElement('span');
  stars.setAttribute('aria-hidden', 'true');
  stars.textContent = `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}`;
  const label = document.createElement('strong');
  label.textContent = `${rating}/5`;
  display.append(stars, label);
  return display;
}

function createSentimentTag(sentiment) {
  const tag = document.createElement('span');
  tag.className = `tag-sentiment tag-${sentiment}`;
  tag.textContent = sentiment;
  return tag;
}

function renderReviewRatingSummary() {
  const summary = document.getElementById('reviewRatingSummary');
  if (!summary) return;
  summary.replaceChildren();
  const count = evaluations.length;
  const average = count ? evaluations.reduce((total, item) => total + item.score / 20, 0) / count : 0;
  const main = document.createElement('div');
  main.className = 'rating-summary-main';
  const value = document.createElement('strong');
  value.textContent = average.toFixed(1);
  const caption = document.createElement('span');
  setLocalizedNodeText(caption, 'de 5 estrellas');
  const stars = createStarDisplay(Math.round(average) * 20);
  stars.classList.add('summary-stars');
  const total = document.createElement('p');
  setLocalizedNodeText(
    total,
    count === 1 ? '1 opinión publicada' : '{count} opiniones publicadas',
    { count }
  );
  main.append(value, caption, stars, total);
  summary.appendChild(main);

  for (let starsCount = 5; starsCount >= 1; starsCount -= 1) {
    const row = document.createElement('div');
    row.className = 'rating-distribution-row';
    const label = document.createElement('span');
    label.textContent = `${starsCount} ★`;
    const bar = document.createElement('span');
    bar.className = 'rating-distribution-bar';
    const fill = document.createElement('span');
    const matching = evaluations.filter(item => Math.max(1, Math.min(5, Math.round(item.score / 20))) === starsCount).length;
    setProgressScale(fill, count ? matching / count * 100 : 0);
    bar.appendChild(fill);
    const amount = document.createElement('span');
    amount.textContent = String(matching);
    row.append(label, bar, amount);
    summary.appendChild(row);
  }
}

function showReviewDeleteConfirmation() {
  const dialog = document.getElementById('reviewDeleteConfirmationDialog');
  const title = document.getElementById('reviewDeleteConfirmationTitle');
  const message = document.getElementById('reviewDeleteConfirmationMessage');
  const cancelButton = document.getElementById('reviewDeleteConfirmationCancel');
  const confirmButton = document.getElementById('reviewDeleteConfirmationConfirm');
  if (!dialog || !title || !message || !cancelButton || !confirmButton) {
    console.error('No se pudo abrir el diálogo para confirmar la eliminación de la opinión.');
    return Promise.resolve(false);
  }

  setLocalizedNodeText(title, 'Eliminar opinión');
  setLocalizedNodeText(message, '¿Eliminar tu comentario? Esta acción no se puede deshacer.');
  setLocalizedNodeText(cancelButton, 'Cancelar');
  setLocalizedNodeText(confirmButton, 'Eliminar');

  return new Promise(resolve => {
    let settled = false;
    const settle = result => {
      if (settled) return;
      settled = true;
      dialog.removeEventListener('cancel', handleCancel);
      cancelButton.removeEventListener('click', handleCancelButton);
      confirmButton.removeEventListener('click', handleConfirm);
      dialog.removeEventListener('click', handleBackdrop);
      if (dialog.open) dialog.close();
      resolve(result);
    };
    const handleCancel = event => {
      event.preventDefault();
      settle(false);
    };
    const handleCancelButton = () => settle(false);
    const handleConfirm = () => settle(true);
    const handleBackdrop = event => {
      if (event.target === dialog) settle(false);
    };

    dialog.addEventListener('cancel', handleCancel);
    cancelButton.addEventListener('click', handleCancelButton);
    confirmButton.addEventListener('click', handleConfirm);
    dialog.addEventListener('click', handleBackdrop);
    if (!dialog.open) dialog.showModal();
    window.requestAnimationFrame(() => cancelButton.focus());
  });
}

async function deleteEvaluation(id) {
  const removedEvaluation = evaluations.find(e => String(e.id) === String(id));
  if (!removedEvaluation || removedEvaluation.ownerId !== currentUserId || !authUser) return;
  if (!await showReviewDeleteConfirmation()) return;
  try {
    const { error } = await supabaseClient.from('reviews')
      .delete()
      .eq('id', id)
      .eq('author_id', authUser.id);
    if (error) throw error;
    evaluations = evaluations.filter(e => String(e.id) !== String(id));
    if (!evaluations.some(e => e.brand === removedEvaluation.brand)) currentBrandFilter = 'Todas';
    renderAll();
  } catch (error) {
    console.error('No se pudo eliminar la opinión.', error);
    const status = document.getElementById('reviewFormStatus');
    if (status) setLocalizedText(status, getLocalizedErrorKey(error, 'No se pudo eliminar la opinión.'));
    return;
  }
}

const MODULE_TOP_TABS = [
  ['pulse', 'Pulso de marcas'],
  ['reviews', 'Registro y comentarios'],
  ['companies', 'Empresas'],
  ['surveys', 'Encuestas'],
  ['comparator', 'Comparador']
];

function syncShellMetrics() {
  const root = document.documentElement;
  const navbar = document.querySelector('.navbar');
  if (navbar) root.style.setProperty('--nav-h', `${navbar.offsetHeight}px`);
  const panel = document.getElementById('moduleTopPanel');
  const container = document.querySelector('.container');
  const inModule = Boolean(panel && container && container.classList.contains('is-module-view'));
  root.style.setProperty('--module-panel-h', `${inModule ? panel.offsetHeight : 0}px`);
}

function setAmbientHost(inModule) {
  const field = document.getElementById('ambientBubbleField');
  const hero = document.getElementById('mainHero');
  if (!field || !hero) return;
  if (inModule) {
    if (field.parentElement === hero) {
      field.classList.remove('is-banner-field');
      document.body.insertBefore(field, document.getElementById('appShell') || null);
      measureAmbientField();
    }
    startAmbientBubbles();
  } else if (field.parentElement !== hero) {
    hero.appendChild(field);
    field.classList.add('is-banner-field');
    measureAmbientField();
    startAmbientBubbles();
  }
}

const moduleRailInteractionNavs = new WeakSet();

function setModuleRailActive(nav, moduleName) {
  if (!nav) return;
  nav.dataset.activeTarget = moduleName;
  const buttons = Array.from(nav.querySelectorAll('[data-view-target]'));
  buttons.forEach(button => {
    const active = button.dataset.viewTarget === moduleName;
    button.classList.toggle('active', active);
    button.classList.toggle('is-current', active && button.id === 'companyDashboardTab');
    button.setAttribute('aria-current', active ? 'page' : 'false');
    if (button.id === 'companyDashboardTab') {
      button.setAttribute('aria-selected', String(active));
    }
  });
}

function setupModuleRailInteractions(nav) {
  if (!nav || moduleRailInteractionNavs.has(nav)) return;
  moduleRailInteractionNavs.add(nav);

  const railButton = target => {
    const element = target instanceof Element
      ? target.closest('.module-top-tab, .hero-company-control, .module-rail-settings')
      : null;
    return element && nav.contains(element) ? element : null;
  };
  const clearTooltipSuppression = () => nav.removeAttribute('data-tooltip-suppressed');

  nav.addEventListener('pointerover', event => {
    const button = railButton(event.target);
    if (!button || railButton(event.relatedTarget) === button) return;
    clearTooltipSuppression();
  });
  nav.addEventListener('pointerout', event => {
    if (!railButton(event.target) || railButton(event.relatedTarget)) return;
    clearTooltipSuppression();
  });
  nav.addEventListener('pointerleave', clearTooltipSuppression);
  nav.addEventListener('focusin', event => {
    if (railButton(event.target)) clearTooltipSuppression();
  });
  nav.addEventListener('focusout', event => {
    if (railButton(event.target) && !railButton(event.relatedTarget)) {
      clearTooltipSuppression();
    }
  });
  nav.addEventListener('click', event => {
    const button = railButton(event.target);
    if (!button) return;
    nav.dataset.tooltipSuppressed = 'true';
    if (button.dataset.viewTarget) setModuleRailActive(nav, button.dataset.viewTarget);
  }, true);

  const homeButton = document.getElementById('moduleHomeButton');
  const rail = nav.closest('.module-side-rail');
  if (homeButton && rail) {
    homeButton.addEventListener('click', () => {
      rail.dataset.tooltipSuppressed = 'true';
    }, true);
    homeButton.addEventListener('pointerleave', () => {
      rail.removeAttribute('data-tooltip-suppressed');
    });
  }
}
function createModuleRailIcon(target) {
  const iconPaths = {
    pulse: ['M3.5 17.5h4l3-7 3.5 8 3-5h3.5M4 21h16'],
    reviews: [
      'M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z',
      'M8 10h8M8 13.5h5'
    ],
    companies: [
      'M4.5 20V8l7.5-4 7.5 4v12M8 20v-4h8v4M8 10h2M14 10h2M8 13h2M14 13h2'
    ],
    surveys: [
      'M7 4.5h10a2 2 0 0 1 2 2v13H5v-13a2 2 0 0 1 2-2Z',
      'm8 10 1.5 1.5L12 9M14 10h2.5M8 15l1.5 1.5L12 14M14 15h2.5'
    ],
    comparator: [
      'M4 5.5h6v13H4zM14 5.5h6v13h-6zM10 9h4M10 15h4'
    ],
    companyDashboard: [
      'M4 10V20h16V10M3 9l2-5h14l2 5',
      'M3 9c0 2 3 2 4 0 1 2 4 2 5 0 1 2 4 2 5 0 1 2 4 2 4 0M9 20v-6h6v6'
    ]
  };
  const paths = iconPaths[target];
  if (!paths) throw new Error(`No hay un icono de riel para "${target}".`);

  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('focusable', 'false');
  paths.forEach(d => {
    const path = document.createElementNS(namespace, 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
  });
  return svg;
}

function ensureModuleTopPanel(moduleName) {
  const container = document.querySelector('.container');
  const hero = document.getElementById('mainHero');
  const rail = document.getElementById('moduleSideRail');
  const nav = document.getElementById('moduleSideNav');
  const navbarActions = document.querySelector('.navbar-actions');
  if (!container || !hero) return;

  let panel = document.getElementById('moduleTopPanel');
  const controls = (navbarActions && navbarActions.querySelector('.hero-control-row')) ||
    (panel && panel.querySelector('.hero-control-row')) ||
    hero.querySelector('.hero-control-row');
  if (!controls || !rail || !nav || !navbarActions) return;

  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'moduleTopPanel';
    panel.className = 'module-top-panel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Navegación de módulos');
    container.prepend(panel);
    if ('ResizeObserver' in window) new ResizeObserver(syncShellMetrics).observe(panel);
    window.addEventListener('resize', syncShellMetrics, { passive: true });
  }

  if (controls.parentElement !== navbarActions) {
    const notificationMenu = navbarActions.querySelector('.notification-menu');
    navbarActions.insertBefore(controls, notificationMenu || null);
  }

  const signature = isCompanyAccount() ? 'company' : 'basic';
  if (nav.dataset.signature !== signature) {
    nav.replaceChildren();
    MODULE_TOP_TABS.forEach(([target, label], index) => {
      if (target === 'comparator' && !isCompanyAccount()) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'module-top-tab module-rail-tab';
      button.dataset.viewTarget = target;
      button.style.setProperty('--module-cascade-index', String(index));
      button.setAttribute('aria-current', 'false');
      setLocalizedAttribute(button, 'aria-label', label);
      button.removeAttribute('title');
      const icon = document.createElement('span');
      icon.className = 'module-rail-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.appendChild(createModuleRailIcon(target));
      const text = document.createElement('span');
      text.className = 'module-rail-label';
      setLocalizedNodeText(text, label);
      button.append(icon, text);
      button.addEventListener('click', () => showModule(target, true));
      nav.appendChild(button);
    });
    nav.dataset.signature = signature;
  }

  const companyButton = document.getElementById('companyDashboardTab');
  if (companyButton) {
    companyButton.classList.add('module-top-tab', 'module-rail-tab');
    const icon = companyButton.querySelector('span[aria-hidden="true"]');
    if (icon) {
      if (!icon.dataset.moduleRailOriginalMarkup) {
        icon.dataset.moduleRailOriginalMarkup = icon.innerHTML;
      }
      icon.classList.add('module-rail-icon');
      icon.replaceChildren(createModuleRailIcon('companyDashboard'));
    }
    setLocalizedAttribute(companyButton, 'aria-label', 'Mi empresa');
    companyButton.removeAttribute('title');
    if (companyButton.parentElement !== nav) nav.appendChild(companyButton);
  }

  const settingsButton = document.getElementById('settingsToggle');
  if (settingsButton) {
    settingsButton.classList.add('module-rail-settings');
    const icon = settingsButton.querySelector('span[aria-hidden="true"]');
    if (icon) {
      icon.classList.add('module-rail-icon');
      if (icon.textContent !== '⚙') icon.textContent = '⚙';
    }
    setLocalizedAttribute(settingsButton, 'aria-label', 'Configuración');
    settingsButton.removeAttribute('title');
    if (settingsButton.parentElement !== nav) nav.appendChild(settingsButton);
  }

  setupModuleRailInteractions(nav);
  setModuleRailActive(nav, moduleName);

  const home = document.getElementById('moduleHomeButton');
  if (home) {
    home.hidden = false;
    setLocalizedAttribute(home, 'aria-label', 'Ir al inicio');
    home.removeAttribute('title');
    const homeHost = document.getElementById('moduleSideHome');
    if (homeHost && home.parentElement !== homeHost) homeHost.appendChild(home);
  }

  rail.setAttribute('aria-hidden', 'false');
  rail.classList.add('is-open');
  if (!panel.classList.contains('is-open')) {
    panel.classList.add('is-open');
  }
  syncShellMetrics();
}

function restoreHeroControls() {
  const panel = document.getElementById('moduleTopPanel');
  const navbarActions = document.querySelector('.navbar-actions');
  const controls = (navbarActions && navbarActions.querySelector('.hero-control-row')) ||
    (panel && panel.querySelector('.hero-control-row'));
  const notificationMenu = navbarActions?.querySelector('.notification-menu');
  const home = document.getElementById('moduleHomeButton');
  if (home) {
    home.hidden = true;
    if (controls) controls.insertBefore(home, controls.firstChild);
  }
  const companyButton = document.getElementById('companyDashboardTab');
  const settingsButton = document.getElementById('settingsToggle');
  if (settingsButton) {
    settingsButton.classList.remove('module-rail-settings');
    settingsButton.querySelector('span[aria-hidden="true"]')?.classList.remove('module-rail-icon');
    settingsButton.removeAttribute('aria-label');
    if (controls) controls.appendChild(settingsButton);
  }
  if (companyButton && controls) {
    companyButton.classList.remove('module-top-tab', 'module-rail-tab', 'is-current', 'active');
    companyButton.setAttribute('aria-selected', 'false');
    const icon = companyButton.querySelector('span[aria-hidden="true"]');
    if (icon) {
      icon.classList.remove('module-rail-icon');
      if (icon.dataset.moduleRailOriginalMarkup) {
        icon.innerHTML = icon.dataset.moduleRailOriginalMarkup;
        delete icon.dataset.moduleRailOriginalMarkup;
      }
    }
    companyButton.removeAttribute('title');
    companyButton.removeAttribute('aria-label');
    if (settingsButton) controls.insertBefore(companyButton, settingsButton);
    else controls.appendChild(companyButton);
  }
  if (navbarActions && controls && controls.parentElement !== navbarActions) {
    navbarActions.insertBefore(controls, notificationMenu || null);
  }
  if (panel) panel.classList.remove('is-open', 'is-opening');
  const rail = document.getElementById('moduleSideRail');
  if (rail) {
    rail.classList.remove('is-open');
    rail.setAttribute('aria-hidden', 'true');
  }
  const deck = document.querySelector('.hero-module-deck');
  if (deck) deck.removeAttribute('data-fan');
  document.documentElement.style.setProperty('--module-panel-h', '0px');
  setAmbientHost(false);
}(() => {
  const deck = document.querySelector('.hero-module-deck');
  if (!deck || !window.matchMedia) return;
  const touch = window.matchMedia('(hover: none)');
  deck.addEventListener('click', event => {
    if (deck.dataset.dragged === 'true') {
      delete deck.dataset.dragged;
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (!touch.matches || deck.dataset.fan === 'open') return;
    event.preventDefault();
    event.stopPropagation();           // captura: evita navegar en el primer toque
    deck.dataset.fan = 'open';
  }, true);
  document.addEventListener('click', event => {
    if (!deck.contains(event.target)) deck.removeAttribute('data-fan');
  });
})();

(() => {
  const deck = document.querySelector('.hero-module-deck');
  if (!deck) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const maxAngleLimit = 50 * Math.PI / 180;
  const gravity = 1500;
  const dragStiffness = 175;
  const dragDamping = 25;
  const swingDamping = 1.8;
  const stretchStiffness = 90;
  const stretchDamping = 18;
  let angle = 0;
  let velocity = 0;
  let targetAngle = 0;
  let pendulumLength = 180;
  let stretch = 0;
  let targetStretch = 0;
  let stretchVelocity = 0;
  let stretchPointerVelocity = 0;
  let maxStretch = 0;
  let pendulumScale = 1;
  let cordHeight = 1;
  let safeLeftTravel = 0;
  let safeRightTravel = 0;
  let tagHalfWidth = 0;
  let tagHalfHeight = 0;
  let activePointer = null;
  let activeDragFromCord = false;
  let startX = 0;
  let startY = 0;
  let startAngle = 0;
  let startStretch = 0;
  let lastDesiredAngle = 0;
  let lastDesiredStretch = 0;
  let lastMoveTime = 0;
  let pointerVelocity = 0;
  let moved = false;
  let draggedTab = null;
  let draggedResetTimer = 0;
  let frame = 0;
  let lastFrameTime = 0;

  function getPendulumLength() {
    const styles = getComputedStyle(deck);
    pendulumScale = Number.parseFloat(styles.scale) || 1;
    const primaryTab = deck.querySelector('.module-tab[data-view-target="pulse"]');
    const cardStyles = getComputedStyle(primaryTab);
    const anchorY = Number.parseFloat(styles.transformOrigin.split(/\s+/)[1]) || 0;
    const cardTop = Number.parseFloat(cardStyles.top) || 0;
    const renderedCordHeight = Number.parseFloat(getComputedStyle(deck, '::before').height);
    cordHeight = Math.max(1, renderedCordHeight * pendulumScale);
    return Math.max(100, (cardTop + primaryTab.offsetHeight / 2 - anchorY) * pendulumScale);
  }

  function updateTravelLimits() {
    const hero = document.getElementById('mainHero');
    if (!hero) {
      safeLeftTravel = window.innerWidth;
      safeRightTravel = window.innerWidth;
      return;
    }

    const heroRect = hero.getBoundingClientRect();
    const deckRect = deck.getBoundingClientRect();
    const primaryTab = deck.querySelector('.module-tab[data-view-target="pulse"]');
    tagHalfWidth = primaryTab.offsetWidth * pendulumScale / 2;
    tagHalfHeight = primaryTab.offsetHeight * pendulumScale / 2;
    const gutter = 16;
    let safeLeft = heroRect.left + gutter;
    if (window.innerWidth > 760) {
      const heading = hero.querySelector('h1');
      if (heading) safeLeft = Math.max(safeLeft, heading.getBoundingClientRect().right + gutter);
    }

    const anchorX = deckRect.left + deckRect.width / 2;
    safeLeftTravel = Math.max(0, anchorX - safeLeft);
    safeRightTravel = Math.max(0, heroRect.right - gutter - anchorX);
  }

  function getMaxAngle(length) {
    const available = Math.min(safeLeftTravel, safeRightTravel);
    if (available < tagHalfWidth) return 0;

    let low = 0;
    let high = maxAngleLimit;
    for (let index = 0; index < 14; index += 1) {
      const middle = (low + high) / 2;
      const horizontalExtent = tagHalfWidth * Math.cos(middle) +
        (length + tagHalfHeight) * Math.sin(middle);
      if (horizontalExtent <= available) low = middle;
      else high = middle;
    }
    return low;
  }

  function getMaxStretch() {
    const hero = document.getElementById('mainHero');
    const cardRect = draggedTab?.getBoundingClientRect();
    if (!hero || !cardRect) return 0;
    return clamp(hero.getBoundingClientRect().bottom - cardRect.bottom - 16, 0, 180);
  }

  function clearDraggedTab() {
    if (draggedTab) draggedTab.classList.remove('is-dragged-card');
    draggedTab = null;
  }

  function paintAngle() {
    const degrees = angle * 180 / Math.PI;
    deck.style.setProperty('--tag-drag-angle', `${degrees.toFixed(3)}deg`);
    deck.style.setProperty('--tag-drag-y', `${(stretch / pendulumScale).toFixed(2)}px`);
    deck.style.setProperty('--tag-cord-scale', `${(1 + stretch / cordHeight).toFixed(4)}`);
    if (reducedMotion.matches) {
      deck.style.rotate = `${angle}rad`;
    } else {
      deck.style.removeProperty('rotate');
    }
  }

  function animatePendulum(timestamp) {
    const elapsed = lastFrameTime ? Math.min((timestamp - lastFrameTime) / 1000, 0.032) : 1 / 60;
    lastFrameTime = timestamp;

    if (reducedMotion.matches) {
      angle = activePointer === null ? 0 : targetAngle;
      stretch = activePointer === null ? 0 : targetStretch;
      velocity = 0;
      stretchVelocity = 0;
    } else {
      const currentLength = pendulumLength + stretch;
      const angleLimit = getMaxAngle(currentLength);
      const acceleration = -(gravity / currentLength) * Math.sin(angle) -
        (2 * stretchVelocity / currentLength) * velocity -
        swingDamping * velocity +
        (activePointer === null
          ? 0
          : (targetAngle - angle) * dragStiffness - velocity * dragDamping);
      velocity += acceleration * elapsed;
      angle = clamp(angle + velocity * elapsed, -angleLimit, angleLimit);
      if ((angle === angleLimit && velocity > 0) || (angle === -angleLimit && velocity < 0)) {
        velocity = 0;
      }

      const stretchAcceleration = currentLength * velocity * velocity +
        gravity * (Math.cos(angle) - 1) -
        stretchStiffness * stretch -
        stretchDamping * stretchVelocity +
        (activePointer === null
          ? 0
          : (targetStretch - stretch) * dragStiffness - stretchVelocity * dragDamping);
      stretchVelocity += stretchAcceleration * elapsed;
      stretch = clamp(stretch + stretchVelocity * elapsed, 0, maxStretch);
      if ((stretch === 0 && stretchVelocity < 0) ||
          (stretch === maxStretch && stretchVelocity > 0)) {
        stretchVelocity = 0;
      }
    }

    paintAngle();
    if (activePointer !== null || Math.abs(angle) > 0.0015 || Math.abs(velocity) > 0.008 ||
        stretch > 0.5 || Math.abs(stretchVelocity) > 5) {
      return true;
    }

    angle = 0;
    velocity = 0;
    targetAngle = 0;
    stretch = 0;
    stretchVelocity = 0;
    targetStretch = 0;
    deck.classList.remove('is-swinging');
    clearDraggedTab();
    paintAngle();
    frame = 0;
    lastFrameTime = 0;
    return false;
  }

  function ensureAnimation() {
    if (frame) return;
    frame = 1;
    registerAnimationFrameTask(animatePendulum);
  }

  function finishDrag(pointerId) {
    if (activePointer !== pointerId) return;
    const didMove = moved;
    activePointer = null;
    activeDragFromCord = false;
    moved = false;
    deck.classList.remove('is-dragging');
    if (!didMove) {
      targetAngle = angle;
      targetStretch = stretch;
      clearDraggedTab();
      if (deck.hasPointerCapture(pointerId)) deck.releasePointerCapture(pointerId);
      return;
    }

    targetAngle = 0;
    targetStretch = 0;
    velocity = clamp(velocity + pointerVelocity * 0.15, -7, 7);
    stretchVelocity = clamp(stretchVelocity + stretchPointerVelocity * 0.12, -500, 500);
    if (reducedMotion.matches) {
      deck.classList.remove('is-swinging');
      clearDraggedTab();
      angle = 0;
      velocity = 0;
      stretch = 0;
      stretchVelocity = 0;
      paintAngle();
      deck.style.removeProperty('transform');
      unregisterAnimationFrameTask(animatePendulum);
      frame = 0;
      lastFrameTime = 0;
    } else {
      deck.classList.add('is-swinging');
      ensureAnimation();
    }
    if (deck.hasPointerCapture(pointerId)) deck.releasePointerCapture(pointerId);
  }

  deck.addEventListener('pointerdown', event => {
    if (activePointer !== null) return;
    if (event.button !== 0 && event.pointerType === 'mouse') return;

    const targetTab = event.target instanceof Element && event.target.closest('.module-tab');
    const primaryTab = deck.querySelector('[data-view-target="pulse"]');
    const isPrimaryTab = targetTab === primaryTab;
    const rect = deck.getBoundingClientRect();
    const localX = event.clientX - (rect.left + rect.width / 2);
    const localY = event.clientY - rect.top;
    const styles = getComputedStyle(deck);
    const tagTop = Number.parseFloat(styles.getPropertyValue('--tag-top')) || 99;
    const anchorOffset = Number.parseFloat(styles.getPropertyValue('--tag-anchor-offset')) || 0;
    const isCordZone = !targetTab && event.target === deck &&
      Math.abs(localX) <= 23 &&
      localY >= -anchorOffset - 4 && localY <= tagTop + 25;
    if ((!isPrimaryTab && !isCordZone) || deck.dataset.fan === 'open') return;

    window.clearTimeout(draggedResetTimer);
    draggedResetTimer = 0;
    delete deck.dataset.dragged;
    activePointer = event.pointerId;
    activeDragFromCord = isCordZone;
    startX = event.clientX;
    startY = event.clientY;
    startAngle = angle;
    pendulumLength = getPendulumLength();
    updateTravelLimits();
    targetAngle = angle;
    lastDesiredAngle = angle;
    lastMoveTime = event.timeStamp;
    pointerVelocity = 0;
    stretchPointerVelocity = 0;
    moved = false;
    clearDraggedTab();
    draggedTab = deck.querySelector('[data-view-target="pulse"]');
    if (draggedTab) draggedTab.classList.add('is-dragged-card');
    startStretch = stretch;
    maxStretch = getMaxStretch();
    targetStretch = stretch;
    lastDesiredStretch = stretch;
    deck.classList.remove('is-swinging');
    deck.classList.add('is-dragging');
    event.stopPropagation();
    ensureAnimation();
  }, true);

  window.addEventListener('pointermove', event => {
    if (activePointer !== event.pointerId) return;
    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;
    if (event.pointerType === 'touch' && !activeDragFromCord && !moved) {
      if (Math.abs(deltaY) > Math.abs(deltaX) + 2) {
        finishDrag(event.pointerId);
        return;
      }
      if (Math.abs(deltaX) < 8) return;
    }
    const desiredStretch = clamp(startStretch + deltaY, 0, maxStretch);
    const desiredLength = pendulumLength + desiredStretch;
    const startHorizontalPosition = Math.sin(startAngle) * (pendulumLength + startStretch);
    const desiredAngleLimit = getMaxAngle(desiredLength);
    const desiredAngle = Math.asin(clamp(
      (startHorizontalPosition - deltaX) / desiredLength,
      -Math.sin(desiredAngleLimit),
      Math.sin(desiredAngleLimit)
    ));
    const elapsed = Math.max((event.timeStamp - lastMoveTime) / 1000, 0.001);
    pointerVelocity = clamp((desiredAngle - lastDesiredAngle) / elapsed, -9, 9);
    stretchPointerVelocity = clamp((desiredStretch - lastDesiredStretch) / elapsed, -900, 900);
    targetAngle = desiredAngle;
    targetStretch = desiredStretch;
    lastDesiredAngle = desiredAngle;
    lastDesiredStretch = desiredStretch;
    lastMoveTime = event.timeStamp;
    if ((Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) && !moved) {
      moved = true;
      deck.setPointerCapture(event.pointerId);
    }
    if (moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  window.addEventListener('pointerup', event => {
    if (activePointer !== event.pointerId) return;
    if (moved) {
      deck.dataset.dragged = 'true';
    window.clearTimeout(draggedResetTimer);
    draggedResetTimer = window.setTimeout(() => {
        if (deck.dataset.dragged === 'true') delete deck.dataset.dragged;
      draggedResetTimer = 0;
    }, 0);
    }
    finishDrag(event.pointerId);
  }, true);

  window.addEventListener('pointercancel', event => finishDrag(event.pointerId), true);
  window.addEventListener('lostpointercapture', event => finishDrag(event.pointerId), true);
  window.addEventListener('blur', () => {
    if (activePointer !== null) finishDrag(activePointer);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && activePointer !== null) finishDrag(activePointer);
    lastFrameTime = 0;
  });
})();