// ==========================================================
// BRAIN FORGE • Gamified Learning Engine, Library, Shop & 3D Pet
// ==========================================================

const STORAGE_KEY_PREFIX = "brainforge_progress_";
const LEGACY_STORAGE_KEY = "informatika_quest_v1";
let activeStorageUserId = "guest";

function getProgressStorageKey(userId) {
  const safeId = userId ? String(userId).trim() : "guest";
  return `${STORAGE_KEY_PREFIX}${safeId || "guest"}`;
}

const RANKS = [
  { minXp: 0, level: "LVL 1", name: "Novice" },
  { minXp: 500, level: "LVL 2", name: "Apprentice" },
  { minXp: 1500, level: "LVL 3", name: "Tinkerer" },
  { minXp: 4000, level: "LVL 4", name: "Architect" },
  { minXp: 10000, level: "LVL 5", name: "Grand Forgemaster" }
];

const PET_CATALOG = [
  {
    id: "bitbot",
    name: "BIT-BOT",
    role: "Cyber Companion",
    color: "#00F5D4",
    hexColor: 0x00f5d4,
    armorHex: 0x1e293b,
    trimHex: 0x334155,
    earScaleX: 1,
    earScaleY: 1,
    wingScale: 1,
    reqText: "Starter Pet (0 XP)",
    checkUnlock: () => true
  },
  {
    id: "sparkfox",
    name: "SPARK-FOX",
    role: "Forge Scout",
    color: "#FFB703",
    hexColor: 0xffb703,
    armorHex: 0x2b1d12,
    trimHex: 0x5c3a1e,
    earScaleX: 1.15,
    earScaleY: 1.5,
    wingScale: 0.9,
    reqText: "Capai 500 XP (Rank Apprentice)",
    checkUnlock: (s) => s.xp >= 500
  },
  {
    id: "voltowl",
    name: "VOLT-OWL",
    role: "Logic Sage",
    color: "#A855F7",
    hexColor: 0xa855f7,
    armorHex: 0x1e1b3a,
    trimHex: 0x4c1d95,
    earScaleX: 1.3,
    earScaleY: 1.25,
    wingScale: 1.35,
    reqText: "1.500 XP & Selesai Bab 2 Informatika",
    checkUnlock: (s) => s.xp >= 1500 && (s.bestScores["inf-bab2"] || 0) >= 60
  },
  {
    id: "magmadrake",
    name: "MAGMA-DRAKE",
    role: "Network Guardian",
    color: "#FF3366",
    hexColor: 0xff3366,
    armorHex: 0x2d121c,
    trimHex: 0x6b1d35,
    earScaleX: 0.9,
    earScaleY: 1.75,
    wingScale: 1.45,
    reqText: "4.000 XP & Selesai Bab 3 Informatika",
    checkUnlock: (s) => s.xp >= 4000 && (s.bestScores["inf-bab3"] || 0) >= 60
  },
  {
    id: "aethercore",
    name: "AETHER-CORE",
    role: "Grand Forgemaster",
    color: "#22C55E",
    hexColor: 0x22c55e,
    armorHex: 0x0f2922,
    trimHex: 0x166534,
    earScaleX: 1.2,
    earScaleY: 1.4,
    wingScale: 1.5,
    reqText: "Capai 10.000 XP (Grand Forgemaster)",
    checkUnlock: (s) => s.xp >= 10000
  }
];

const SHOP_ITEMS = [
  {
    id: "5050",
    name: "50:50 Scanner",
    price: 30,
    desc: "Menghilangkan 2 opsi jawaban yang salah secara instan."
  },
  {
    id: "hint",
    name: "Blueprint / Hint",
    price: 25,
    desc: "Menampilkan petunjuk rumus atau kata kunci tanpa membocorkan jawaban."
  },
  {
    id: "freeze",
    name: "Streak Freeze",
    price: 40,
    desc: "Mengaktifkan perisai yang melindungi combo streak jika salah jawab 1x."
  },
  {
    id: "repair",
    name: "Auto-Repair",
    price: 60,
    desc: "Memperbaiki langsung 1 soal yang baru saja dijawab salah di panel hasil."
  }
];

const TACTICAL_CARDS = [
  {
    id: "DOUBLE_XP",
    type: "BUFF",
    color: "#00F5D4",
    name: "Double XP Core",
    desc: "2x XP & Forge Coins untuk 3 soal berikutnya!"
  },
  {
    id: "SHIELD",
    type: "BUFF",
    color: "#38BDF8",
    name: "Aegis Shield",
    desc: "Melindungi combo streak jika kamu salah menjawab 1x."
  },
  {
    id: "FORGE_CACHE",
    type: "BUFF",
    color: "#FFB703",
    name: "Forge Cache",
    desc: "Langsung dapat +75 Forge Coins dan +100 Bonus XP!"
  },
  {
    id: "FORGED_REPAIR",
    type: "RECOVERY",
    color: "#22C55E",
    name: "Forged Repair",
    desc: "Otomatis perbaiki 1 jawaban salah sebelumnya (atau +150 XP & Shield jika belum ada salah)."
  },
  {
    id: "HARDCORE_3X",
    type: "RISK-REWARD",
    color: "#FF3366",
    name: "Hardcore Overclock",
    desc: "Timer 15 detik/soal & opsi diacak untuk 3 soal, tapi benar dapat 3x XP!"
  },
  {
    id: "MYSTERY_SHUFFLE",
    type: "RISK-REWARD",
    color: "#A855F7",
    name: "Mystery Shuffle",
    desc: "Opsi jawaban diacak; dapat +150 Bonus XP jika 2 soal berikutnya benar!"
  }
];

const CHEERS_CORRECT = [
  "MANTAP! JAWABAN BENAR!",
  "GGWP! OTAK FORGE AKTIF!",
  "KELAS! TEPAT SASARAN!",
  "AUTO JAGO! LANJUTKAN!",
  "SUPER! KONSEP TERKUASAI!"
];

const SVG_ICONS = {
  cpu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/></svg>`,
  network: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  atom: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"/></svg>`,
  bolt: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  flask: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>`,
  boss: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  soundOn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  soundOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  check: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  cross: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
};

// ==================== BANK ACCESSORS ====================
const BANK = window.BRAIN_FORGE_BANK || { subjects: [], packages: [], questions: [] };
const ALL_SUBJECTS = BANK.subjects;
const ALL_PACKAGES = BANK.packages;
const ALL_QUESTIONS = BANK.questions;

// ==================== STATE ====================
let save = loadSave();
let activeSubjectId = ALL_SUBJECTS[0]?.id || "informatika";

let session = {
  packageId: null,
  title: "",
  questions: [],
  index: 0,
  score: 0,
  correctCount: 0,
  combo: 0,
  maxCombo: 0,
  xpEarned: 0,
  coinsEarned: 0,
  answered: false,
  lastQuestionWrong: false,
  mistakes: [],
  // Tactical buffs/debuffs
  doubleXpLeft: 0,
  hardcoreLeft: 0,
  shuffleLeft: 0,
  shuffleBonusReady: 0,
  shieldActive: false,
  timerId: null,
  timerSec: 0
};

const pet3d = typeof CyberPet3D !== "undefined" ? new CyberPet3D() : null;

// ==================== WEB AUDIO SFX ====================
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "square", volume = 0.08, delay = 0) {
  if (save.muted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

  gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

function sfxCorrect(combo) {
  const boost = Math.min(combo, 6) * 35;
  playTone(523.25 + boost, 0.1, "triangle", 0.12, 0);
  playTone(659.25 + boost, 0.14, "triangle", 0.12, 0.08);
  if (combo >= 3) playTone(880 + boost, 0.16, "sine", 0.1, 0.15);
}

function sfxWrong() {
  playTone(220, 0.14, "sawtooth", 0.08, 0);
  playTone(165, 0.22, "sawtooth", 0.08, 0.11);
}

function sfxPowerup() {
  playTone(440, 0.07, "sine", 0.1, 0);
  playTone(660, 0.07, "sine", 0.1, 0.06);
  playTone(880, 0.12, "sine", 0.1, 0.12);
}

function sfxVictory() {
  [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, 0.18, "triangle", 0.12, i * 0.1));
}

// ==================== STORAGE, MIGRATION & INITIAL SEED ====================
function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

function calcPackagePerfectXp(count) {
  let total = 0;
  for (let i = 1; i <= count; i++) {
    const bonus = Math.min((i - 1) * 25, 150);
    total += 100 + bonus;
  }
  return total;
}

function createCleanSave() {
  return {
    schemaVersion: 2,
    seededInformatika: false,
    xp: 0,
    coins: 100,
    bestCombo: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    dailyStreak: { count: 1, lastDate: todayIsoDate() },
    masteredIds: [],
    wrongIds: [],
    unlockedBadges: [],
    bestScores: {},
    inventory: { "5050": 2, hint: 2, freeze: 1, repair: 1 },
    activePetId: "bitbot",
    unlockedPets: ["bitbot"],
    muted: false
  };
}

function createInitialSeedSave() {
  const bab2Qs = ALL_QUESTIONS.filter((q) => q.packageId === "inf-bab2");
  const bab3Qs = ALL_QUESTIONS.filter((q) => q.packageId === "inf-bab3");
  const seededQuestions = [...bab2Qs, ...bab3Qs];

  const bab2Xp = calcPackagePerfectXp(bab2Qs.length || 15);
  const bab3Xp = calcPackagePerfectXp(bab3Qs.length || 25);
  const totalXp = bab2Xp + bab3Xp;
  const totalCount = seededQuestions.length || 40;

  const seeded = {
    schemaVersion: 2,
    seededInformatika: true,
    xp: totalXp,
    coins: totalCount * 15,
    bestCombo: bab3Qs.length || 25,
    totalAnswered: totalCount,
    totalCorrect: totalCount,
    dailyStreak: { count: 1, lastDate: todayIsoDate() },
    masteredIds: seededQuestions.map((q) => q.id),
    wrongIds: [],
    unlockedBadges: ["CPU MASTER", "NET NINJA"],
    bestScores: {
      "inf-bab2": 100,
      "inf-bab3": 100
    },
    inventory: { "5050": 2, hint: 2, freeze: 1, repair: 1 },
    activePetId: "bitbot",
    unlockedPets: ["bitbot"],
    muted: false
  };

  evaluatePetUnlocks(seeded);
  return seeded;
}

function normalizeSave(raw) {
  const base = createCleanSave();
  const merged = {
    ...base,
    ...raw,
    schemaVersion: 2,
    dailyStreak: {
      count: raw.dailyStreak?.count || 1,
      lastDate: raw.dailyStreak?.lastDate || todayIsoDate()
    },
    masteredIds: Array.isArray(raw.masteredIds) ? raw.masteredIds : [],
    wrongIds: Array.isArray(raw.wrongIds) ? raw.wrongIds : [],
    unlockedBadges: Array.isArray(raw.unlockedBadges) ? raw.unlockedBadges : [],
    bestScores: raw.bestScores && typeof raw.bestScores === "object" ? raw.bestScores : {},
    inventory: {
      ...base.inventory,
      ...(raw.inventory && typeof raw.inventory === "object" ? raw.inventory : {})
    },
    unlockedPets: Array.isArray(raw.unlockedPets) && raw.unlockedPets.length ? raw.unlockedPets : ["bitbot"],
    muted: Boolean(raw.muted)
  };
  evaluatePetUnlocks(merged);
  return merged;
}

function migrateLegacySave(legacy) {
  const mapQuestionId = (id) => (typeof id === "number" ? `inf-${id}` : String(id));
  const chapterMap = { bab2: "inf-bab2", bab3: "inf-bab3", boss: "inf-boss" };
  const mappedScores = {};
  if (legacy.bestScores) {
    Object.entries(legacy.bestScores).forEach(([k, v]) => {
      mappedScores[chapterMap[k] || k] = v;
    });
  }
  return normalizeSave({
    xp: legacy.xp || 0,
    coins: Math.max(100, Math.round((legacy.xp || 0) / 15)),
    bestCombo: legacy.bestCombo || 0,
    totalAnswered: (legacy.masteredIds?.length || 0) + (legacy.wrongIds?.length || 0),
    totalCorrect: legacy.masteredIds?.length || 0,
    masteredIds: Array.isArray(legacy.masteredIds) ? legacy.masteredIds.map(mapQuestionId) : [],
    wrongIds: Array.isArray(legacy.wrongIds) ? legacy.wrongIds.map(mapQuestionId) : [],
    unlockedBadges: Array.isArray(legacy.unlockedBadges) ? legacy.unlockedBadges : [],
    bestScores: mappedScores,
    muted: Boolean(legacy.muted)
  });
}

function loadSave(userId) {
  const targetUserId = userId || activeStorageUserId || "guest";
  const storageKey = getProgressStorageKey(targetUserId);
  try {
    const rawUserSave = localStorage.getItem(storageKey);
    if (rawUserSave) {
      return normalizeSave(JSON.parse(rawUserSave));
    }
  } catch (e) {
    // ignore storage errors
  }

  // Unauthenticated or brand-new local key: clean slate (Hasta seed runs on Hasta cloud init)
  const initial = createCleanSave();
  try {
    localStorage.setItem(storageKey, JSON.stringify(initial));
  } catch (e) {
    // ignore
  }
  return initial;
}

function createEmptySessionState() {
  return {
    packageId: null,
    title: "",
    questions: [],
    index: 0,
    score: 0,
    correctCount: 0,
    combo: 0,
    maxCombo: 0,
    xpEarned: 0,
    coinsEarned: 0,
    answered: false,
    lastQuestionWrong: false,
    mistakes: [],
    doubleXpLeft: 0,
    hardcoreLeft: 0,
    shuffleLeft: 0,
    shuffleBonusReady: 0,
    shieldActive: false,
    timerId: null,
    timerSec: 0
  };
}

window.createInitialSeedSave = createInitialSeedSave;
window.createCleanSave = createCleanSave;
window.getProgressStorageKey = getProgressStorageKey;
window.readUserLocalSave = function readUserLocalSave(userId) {
  if (!userId) return null;
  try {
    const raw = localStorage.getItem(getProgressStorageKey(userId));
    return raw ? normalizeSave(JSON.parse(raw)) : null;
  } catch (e) {
    return null;
  }
};

window.resetAppState = function resetAppState(nextUserId) {
  if (typeof stopQuestionTimer === "function") {
    stopQuestionTimer();
  }
  activeStorageUserId = nextUserId ? String(nextUserId).trim() : "guest";
  activeSubjectId = ALL_SUBJECTS[0]?.id || "informatika";
  session = createEmptySessionState();
  save = createCleanSave();

  if (typeof els !== "undefined") {
    els.modalShop?.classList.add("hidden");
    els.modalPets?.classList.add("hidden");
    els.modalSettings?.classList.add("hidden");
    els.modalCardDraft?.classList.add("hidden");
    els.dangerStep2?.classList.add("hidden");
    if (els.inputConfirmReset) els.inputConfirmReset.value = "";
    if (els.btnDangerConfirm) els.btnDangerConfirm.disabled = true;
  }

  if (typeof showScreen === "function") {
    showScreen("home");
  }
  if (typeof renderHome === "function") {
    renderHome();
  }
};

function persistSave() {
  const storageKey = getProgressStorageKey(activeStorageUserId);
  try {
    localStorage.setItem(storageKey, JSON.stringify(save));
  } catch (e) {
    // ignore
  }
  if (typeof window.onBrainForgeSaveUpdated === "function") {
    window.onBrainForgeSaveUpdated(save, activeStorageUserId);
  }
}

window.applyExternalSave = function applyExternalSave(newSave, userId) {
  if (userId) {
    activeStorageUserId = String(userId).trim();
  }
  save = normalizeSave(newSave || {});
  const storageKey = getProgressStorageKey(activeStorageUserId);
  try {
    localStorage.setItem(storageKey, JSON.stringify(save));
  } catch (e) {
    // ignore
  }
  if (typeof showScreen === "function" && typeof screens !== "undefined" && !screens.home.classList.contains("active")) {
    showScreen("home");
  }
  renderHome();
};

function updateDailyStreak() {
  const today = todayIsoDate();
  if (save.dailyStreak.lastDate === today) return;
  const last = new Date(save.dailyStreak.lastDate);
  const now = new Date(today);
  const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    save.dailyStreak.count += 1;
  } else if (diffDays > 1) {
    save.dailyStreak.count = 1;
  }
  save.dailyStreak.lastDate = today;
}

function evaluatePetUnlocks(targetSave) {
  const newlyUnlocked = [];
  PET_CATALOG.forEach((pet) => {
    if (!targetSave.unlockedPets.includes(pet.id) && pet.checkUnlock(targetSave)) {
      targetSave.unlockedPets.push(pet.id);
      newlyUnlocked.push(pet);
    }
  });
  return newlyUnlocked;
}

// ==================== DOM ELEMENTS ====================
const screens = {
  home: document.getElementById("screen-home"),
  quiz: document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result")
};

const els = {
  btnHomeLogo: document.getElementById("btn-home-logo"),
  hudRankLevel: document.getElementById("hud-rank-level"),
  hudRankName: document.getElementById("hud-rank-name"),
  hudXpBar: document.getElementById("hud-xp-bar"),
  hudXpText: document.getElementById("hud-xp-text"),
  hudComboPill: document.getElementById("hud-combo-pill"),
  hudComboText: document.getElementById("hud-combo-text"),
  btnHudCoins: document.getElementById("btn-hud-coins"),
  hudCoins: document.getElementById("hud-coins"),
  btnSfx: document.getElementById("btn-sfx"),
  sfxIcon: document.getElementById("sfx-icon"),
  btnSettings: document.getElementById("btn-settings"),

  petStageHome: document.getElementById("pet-stage-home"),
  petStageQuiz: document.getElementById("pet-stage-quiz"),
  petStageResult: document.getElementById("pet-stage-result"),
  btnPetPill: document.getElementById("btn-pet-pill"),
  activePetName: document.getElementById("active-pet-name"),
  btnOpenShop: document.getElementById("btn-open-shop"),
  btnOpenPets: document.getElementById("btn-open-pets"),
  petUnlockedCount: document.getElementById("pet-unlocked-count"),

  statTotalXp: document.getElementById("stat-total-xp"),
  statCoins: document.getElementById("stat-coins"),
  statMastered: document.getElementById("stat-mastered"),
  statAccuracy: document.getElementById("stat-accuracy"),
  statDailyStreak: document.getElementById("stat-daily-streak"),
  statBestCombo: document.getElementById("stat-best-combo"),
  statBadges: document.getElementById("stat-badges"),

  toggleShuffle: document.getElementById("toggle-shuffle"),
  btnRetryWrong: document.getElementById("btn-retry-wrong"),
  wrongCountBadge: document.getElementById("wrong-count-badge"),
  subjectGrid: document.getElementById("subject-grid"),
  activeSubjectHeading: document.getElementById("active-subject-heading"),
  activeSubjectProgress: document.getElementById("active-subject-progress"),
  missionGrid: document.getElementById("mission-grid"),
  badgesList: document.getElementById("badges-list"),

  btnQuitQuiz: document.getElementById("btn-quit-quiz"),
  quizMissionTitle: document.getElementById("quiz-mission-title"),
  quizCounter: document.getElementById("quiz-counter"),
  quizProgressFill: document.getElementById("quiz-progress-fill"),
  quizTimerPill: document.getElementById("quiz-timer-pill"),
  quizTimerVal: document.getElementById("quiz-timer-val"),
  quizScore: document.getElementById("quiz-score"),

  streakSpotlight: document.getElementById("streak-spotlight"),
  streakTitle: document.getElementById("streak-title"),
  streakSub: document.getElementById("streak-sub"),
  sSeg1: document.getElementById("s-seg-1"),
  sSeg2: document.getElementById("s-seg-2"),
  sSeg3: document.getElementById("s-seg-3"),
  activeBuffsBar: document.getElementById("active-buffs-bar"),

  quizNumberBadge: document.getElementById("quiz-number-badge"),
  quizTopicBadge: document.getElementById("quiz-topic-badge"),
  btnPower5050: document.getElementById("btn-power-5050"),
  count5050: document.getElementById("count-5050"),
  btnPowerHint: document.getElementById("btn-power-hint"),
  countHint: document.getElementById("count-hint"),
  btnPowerFreeze: document.getElementById("btn-power-freeze"),
  countFreeze: document.getElementById("count-freeze"),
  hintBanner: document.getElementById("hint-banner"),
  hintText: document.getElementById("hint-text"),

  questionCard: document.getElementById("question-card"),
  questionText: document.getElementById("question-text"),
  questionList: document.getElementById("question-list"),
  questionTail: document.getElementById("question-tail"),
  optionsGrid: document.getElementById("options-grid"),

  explanationPanel: document.getElementById("explanation-panel"),
  feedbackIcon: document.getElementById("feedback-icon"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackSubtitle: document.getElementById("feedback-subtitle"),
  btnAutoRepair: document.getElementById("btn-auto-repair"),
  countRepair: document.getElementById("count-repair"),
  pembahasanText: document.getElementById("pembahasan-text"),
  btnNextQuestion: document.getElementById("btn-next-question"),

  resultGrade: document.getElementById("result-grade"),
  resultTitle: document.getElementById("result-title"),
  resultSubtitle: document.getElementById("result-subtitle"),
  resultBadgeUnlocked: document.getElementById("result-badge-unlocked"),
  resultBadgeName: document.getElementById("result-badge-name"),
  resCorrect: document.getElementById("res-correct"),
  resAccuracy: document.getElementById("res-accuracy"),
  resXp: document.getElementById("res-xp"),
  resCoins: document.getElementById("res-coins"),
  resCombo: document.getElementById("res-combo"),
  btnResultHome: document.getElementById("btn-result-home"),
  btnResultRetryWrong: document.getElementById("btn-result-retry-wrong"),
  btnResultReplay: document.getElementById("btn-result-replay"),
  mistakesReview: document.getElementById("mistakes-review"),
  mistakesList: document.getElementById("mistakes-list"),

  modalCardDraft: document.getElementById("modal-card-draft"),
  draftCardsGrid: document.getElementById("draft-cards-grid"),
  draftResultBar: document.getElementById("draft-result-bar"),
  draftResultText: document.getElementById("draft-result-text"),
  btnDraftContinue: document.getElementById("btn-draft-continue"),

  modalShop: document.getElementById("modal-shop"),
  shopCoinsBalance: document.getElementById("shop-coins-balance"),
  shopItemsGrid: document.getElementById("shop-items-grid"),
  btnCloseShop: document.getElementById("btn-close-shop"),

  modalPets: document.getElementById("modal-pets"),
  petsCollectionGrid: document.getElementById("pets-collection-grid"),
  btnClosePets: document.getElementById("btn-close-pets"),

  modalSettings: document.getElementById("modal-settings"),
  btnCloseSettings: document.getElementById("btn-close-settings"),
  btnSettingsSfx: document.getElementById("btn-settings-sfx"),
  btnDangerStep1: document.getElementById("btn-danger-step1"),
  dangerStep2: document.getElementById("danger-step2"),
  inputConfirmReset: document.getElementById("input-confirm-reset"),
  btnDangerConfirm: document.getElementById("btn-danger-confirm")
};

// ==================== NAVIGATION & PET SYNC ====================
function applyActivePetProfile() {
  const pet = PET_CATALOG.find((p) => p.id === save.activePetId) || PET_CATALOG[0];
  if (pet3d && typeof pet3d.setPetProfile === "function") {
    pet3d.setPetProfile(pet);
  }
  if (els.activePetName) {
    els.activePetName.textContent = `${pet.name} 3D • KLIK AKU`;
  }
}

function showScreen(name) {
  stopQuestionTimer();
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");

  applyActivePetProfile();
  if (pet3d) {
    if (name === "home") {
      pet3d.mount(els.petStageHome);
      pet3d.triggerState("idle", 0);
    } else if (name === "quiz") {
      pet3d.mount(els.petStageQuiz);
      pet3d.triggerState(session.combo >= 3 ? "overdrive" : "idle", session.combo);
    } else if (name === "result") {
      pet3d.mount(els.petStageResult);
      pet3d.triggerState("victory", session.maxCombo);
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== HUD & DASHBOARD RENDER ====================
function getRankInfo(xp) {
  let current = RANKS[0];
  let next = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  let progress = 100;
  if (next) {
    progress = Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100));
  }
  return { current, next, progress };
}

function updateHud() {
  const { current, progress } = getRankInfo(save.xp);
  els.hudRankLevel.textContent = current.level;
  els.hudRankName.textContent = current.name;
  els.hudXpBar.style.width = `${progress}%`;
  els.hudXpText.textContent = `${save.xp.toLocaleString("id-ID")} XP`;
  els.hudCoins.textContent = save.coins.toLocaleString("id-ID");
  els.sfxIcon.innerHTML = save.muted ? SVG_ICONS.soundOff : SVG_ICONS.soundOn;

  if (session.combo >= 2 && screens.quiz.classList.contains("active")) {
    els.hudComboPill.classList.remove("hidden");
    els.hudComboText.textContent = `${session.combo}x STREAK`;
  } else {
    els.hudComboPill.classList.add("hidden");
  }

  if (screens.quiz.classList.contains("active")) {
    updateStreakSpotlight();
  }
}

function updateStreakSpotlight() {
  const c = session.combo;
  els.sSeg1.classList.toggle("lit", c >= 1);
  els.sSeg2.classList.toggle("lit", c >= 2);
  els.sSeg3.classList.toggle("lit", c >= 3);

  els.streakSpotlight.classList.remove("streak-warm", "overdrive-active");

  if (c >= 3) {
    els.streakSpotlight.classList.add("overdrive-active");
    els.streakTitle.textContent = `STREAK ${c}x • OVERDRIVE!`;
    const bonus = Math.min((c - 1) * 25, 150);
    els.streakSub.textContent = `Bonus +${bonus} XP aktif! Companion mode turbo!`;
  } else if (c >= 1) {
    els.streakSpotlight.classList.add("streak-warm");
    els.streakTitle.textContent = `STREAK: ${c}x`;
    els.streakSub.textContent = `${3 - c} jawaban benar lagi menuju OVERDRIVE!`;
  } else {
    els.streakTitle.textContent = "STREAK: 0";
    els.streakSub.textContent = "Jawab 3 benar beruntun untuk OVERDRIVE!";
  }
}

function getSubjectProgress(subjectId) {
  const pkgs = ALL_PACKAGES.filter((p) => p.subjectId === subjectId && !p.isBoss);
  const completed = pkgs.filter((p) => (save.bestScores[p.id] || 0) >= 60).length;
  const mastered = pkgs.filter((p) => (save.bestScores[p.id] || 0) === 100).length;
  return { total: pkgs.length, completed, mastered };
}

function renderHome() {
  applyActivePetProfile();
  updateHud();

  const avgAccuracy =
    save.totalAnswered > 0 ? Math.round((save.totalCorrect / save.totalAnswered) * 100) : 0;

  els.statTotalXp.textContent = save.xp.toLocaleString("id-ID");
  els.statCoins.textContent = save.coins.toLocaleString("id-ID");
  els.statMastered.textContent = `${save.masteredIds.length}/${ALL_QUESTIONS.length}`;
  els.statAccuracy.textContent = `${avgAccuracy}%`;
  els.statDailyStreak.textContent = `${save.dailyStreak.count} Hari`;
  els.statBestCombo.textContent = `${save.bestCombo}x`;
  els.statBadges.textContent = `${save.unlockedBadges.length}/${ALL_PACKAGES.length}`;
  els.petUnlockedCount.textContent = save.unlockedPets.length;

  if (save.wrongIds.length > 0) {
    els.btnRetryWrong.classList.remove("hidden");
    els.wrongCountBadge.textContent = save.wrongIds.length;
  } else {
    els.btnRetryWrong.classList.add("hidden");
  }

  // Render Subject Library
  els.subjectGrid.innerHTML = "";
  ALL_SUBJECTS.forEach((subj) => {
    const prog = getSubjectProgress(subj.id);
    const pct = prog.total > 0 ? Math.round((prog.completed / prog.total) * 100) : 0;
    const isMastered = prog.total > 0 && prog.mastered === prog.total;
    const iconSvg = SVG_ICONS[subj.icon] || SVG_ICONS.cpu;

    const btn = document.createElement("button");
    btn.className = `subject-card ${subj.id === activeSubjectId ? "active" : ""}`;
    btn.style.setProperty("--subj-color", subj.color);
    btn.innerHTML = `
      <div class="subject-card-top">
        <div class="subject-icon-box" style="color:${subj.color}">${iconSvg}</div>
        <span class="subject-mastery-tag ${isMastered ? "mastered" : ""}">
          ${isMastered ? "100% MASTERED" : `${pct}% SELESAI`}
        </span>
      </div>
      <div>
        <div class="subject-name">${subj.name}</div>
        <div class="subject-grade">${subj.grade}</div>
      </div>
      <div class="subject-bar-wrap">
        <div class="subject-bar-fill" style="width:${pct}%"></div>
      </div>
      <div class="subject-footer-meta">
        <span>${prog.completed}/${prog.total} Bab Selesai</span>
        <span>${ALL_QUESTIONS.filter((q) => q.subjectId === subj.id).length} Soal</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      activeSubjectId = subj.id;
      renderHome();
    });
    els.subjectGrid.appendChild(btn);
  });

  // Render Active Subject Packages (1 Bab = 1 Paket Soal)
  const activeSubj = ALL_SUBJECTS.find((s) => s.id === activeSubjectId) || ALL_SUBJECTS[0];
  const subjProg = getSubjectProgress(activeSubj.id);
  els.activeSubjectHeading.textContent = `Paket Soal: ${activeSubj.name}`;
  els.activeSubjectProgress.textContent = `${subjProg.completed}/${subjProg.total} Bab Selesai`;

  els.missionGrid.innerHTML = "";
  const pkgs = ALL_PACKAGES.filter((p) => p.subjectId === activeSubj.id);
  pkgs.forEach((pkg) => {
    const best = save.bestScores[pkg.id];
    const bestText = best !== undefined ? `Rekor: ${best}%` : "Belum dicoba";
    const isCompleted = best === 100;
    const iconSvg = SVG_ICONS[pkg.icon] || SVG_ICONS.cpu;

    const card = document.createElement("div");
    card.className = "mission-card";
    card.style.setProperty("--mission-color", pkg.color);
    card.innerHTML = `
      <div>
        <div class="mission-top">
          <div class="mission-icon" style="color: ${pkg.color}">${iconSvg}</div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${isCompleted ? `<span class="mission-status-pill">COMPLETED • 100%</span>` : ""}
            <span class="mission-count-pill">${pkg.questionCount} SOAL</span>
          </div>
        </div>
        <h2 class="mission-title">${pkg.title}</h2>
        <div class="mission-subtitle">${pkg.subtitle}</div>
        <p class="mission-desc">${pkg.description}</p>
      </div>
      <div>
        <div class="mission-meta-row">
          <span>Lencana: ${pkg.badge}</span>
          <span>${bestText}</span>
        </div>
        <button class="btn-start-mission" data-pkg="${pkg.id}">
          ${isCompleted ? "MAIN ULANG MISI →" : "MULAI MISI →"}
        </button>
      </div>
    `;
    card.querySelector(".btn-start-mission").addEventListener("click", () => startMission(pkg.id));
    els.missionGrid.appendChild(card);
  });

  // Render Badges
  els.badgesList.innerHTML = "";
  ALL_PACKAGES.forEach((pkg) => {
    const unlocked = save.unlockedBadges.includes(pkg.badge);
    const iconSvg = SVG_ICONS[pkg.icon] || SVG_ICONS.cpu;
    const badgeEl = document.createElement("div");
    badgeEl.className = `badge-item ${unlocked ? "unlocked" : ""}`;
    badgeEl.innerHTML = `${iconSvg}<span>${pkg.badge}</span>`;
    els.badgesList.appendChild(badgeEl);
  });
}

// ==================== QUIZ ENGINE ====================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function stopQuestionTimer() {
  if (session.timerId) {
    clearInterval(session.timerId);
    session.timerId = null;
  }
  els.quizTimerPill.classList.add("hidden");
}

function startQuestionTimer(seconds) {
  stopQuestionTimer();
  session.timerSec = seconds;
  els.quizTimerVal.textContent = `${session.timerSec}s`;
  els.quizTimerPill.classList.remove("hidden");

  session.timerId = setInterval(() => {
    if (session.answered) {
      stopQuestionTimer();
      return;
    }
    session.timerSec -= 1;
    els.quizTimerVal.textContent = `${Math.max(0, session.timerSec)}s`;
    if (session.timerSec <= 0) {
      stopQuestionTimer();
      selectOption("__TIMEOUT__", null);
    }
  }, 1000);
}

function renderActiveBuffsBar() {
  const chips = [];
  if (session.doubleXpLeft > 0) {
    chips.push(`<span class="buff-chip">2x XP & KOIN (${session.doubleXpLeft} soal)</span>`);
  }
  if (session.hardcoreLeft > 0) {
    chips.push(`<span class="buff-chip buff-warn">HARDCORE 3x XP (${session.hardcoreLeft} soal)</span>`);
  }
  if (session.shuffleLeft > 0) {
    chips.push(`<span class="buff-chip">MYSTERY SHUFFLE (${session.shuffleLeft} soal)</span>`);
  }
  if (session.shieldActive) {
    chips.push(`<span class="buff-chip buff-shield">STREAK SHIELD AKTIF</span>`);
  }

  if (chips.length > 0) {
    els.activeBuffsBar.innerHTML = chips.join("");
    els.activeBuffsBar.classList.remove("hidden");
  } else {
    els.activeBuffsBar.classList.add("hidden");
  }
}

function updatePowerupButtons() {
  els.count5050.textContent = save.inventory["5050"] || 0;
  els.countHint.textContent = save.inventory.hint || 0;
  els.countFreeze.textContent = save.inventory.freeze || 0;
  els.countRepair.textContent = save.inventory.repair || 0;

  els.btnPower5050.disabled = session.answered || (save.inventory["5050"] || 0) <= 0;
  els.btnPowerHint.disabled = session.answered || (save.inventory.hint || 0) <= 0;
  els.btnPowerFreeze.disabled = session.answered || session.shieldActive || (save.inventory.freeze || 0) <= 0;
}

function startMission(packageId) {
  let pool = [];
  let title = "";
  let pkg = null;

  if (packageId === "wrong") {
    pool = ALL_QUESTIONS.filter((q) => save.wrongIds.includes(q.id));
    title = "Misi Perbaikan (Soal Salah)";
    if (pool.length === 0) {
      renderHome();
      return;
    }
  } else {
    pkg = ALL_PACKAGES.find((p) => p.id === packageId);
    if (!pkg) return;
    if (pkg.isBoss) {
      pool = ALL_QUESTIONS.filter((q) => q.subjectId === pkg.subjectId);
    } else {
      pool = ALL_QUESTIONS.filter((q) => q.packageId === pkg.id);
    }
    title = pkg.title;
  }

  const shouldShuffle = els.toggleShuffle.checked || (pkg && pkg.isBoss);
  if (shouldShuffle) pool = shuffleArray(pool);

  session = {
    packageId,
    title,
    questions: pool,
    index: 0,
    score: 0,
    correctCount: 0,
    combo: 0,
    maxCombo: 0,
    xpEarned: 0,
    coinsEarned: 0,
    answered: false,
    lastQuestionWrong: false,
    mistakes: [],
    doubleXpLeft: 0,
    hardcoreLeft: 0,
    shuffleLeft: 0,
    shuffleBonusReady: 0,
    shieldActive: false,
    timerId: null,
    timerSec: 0
  };

  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  stopQuestionTimer();
  const q = session.questions[session.index];
  session.answered = false;
  session.lastQuestionWrong = false;

  els.quizMissionTitle.textContent = session.title;
  els.quizCounter.textContent = `Soal ${session.index + 1} / ${session.questions.length}`;
  const pct = Math.round(((session.index + 1) / session.questions.length) * 100);
  els.quizProgressFill.style.width = `${pct}%`;
  els.quizScore.textContent = session.score;

  els.quizNumberBadge.textContent = `Soal #${q.displayNumber || q.id}`;
  els.quizTopicBadge.textContent = q.topic;

  els.hintBanner.classList.add("hidden");
  els.btnAutoRepair.classList.add("hidden");
  updatePowerupButtons();
  renderActiveBuffsBar();

  els.questionText.textContent = q.question;
  if (q.listItems && q.listItems.length > 0) {
    els.questionList.innerHTML = "";
    q.listItems.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      els.questionList.appendChild(li);
    });
    els.questionList.classList.remove("hidden");
  } else {
    els.questionList.classList.add("hidden");
  }

  if (q.questionTail) {
    els.questionTail.textContent = q.questionTail;
    els.questionTail.classList.remove("hidden");
  } else {
    els.questionTail.classList.add("hidden");
  }

  const keys =
    session.hardcoreLeft > 0 || session.shuffleLeft > 0
      ? shuffleArray(["A", "B", "C", "D"])
      : ["A", "B", "C", "D"];

  els.optionsGrid.innerHTML = "";
  keys.forEach((key) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.dataset.key = key;
    btn.innerHTML = `
      <span class="option-key">${key}</span>
      <span class="option-text">${q.options[key]}</span>
    `;
    btn.addEventListener("click", (e) => selectOption(key, e.currentTarget));
    els.optionsGrid.appendChild(btn);
  });

  els.explanationPanel.classList.add("hidden");
  els.explanationPanel.classList.remove("is-correct", "is-wrong");

  const isLast = session.index === session.questions.length - 1;
  els.btnNextQuestion.textContent = isLast ? "LIHAT HASIL MISI →" : "LANJUT SOAL BERIKUTNYA →";

  if (session.hardcoreLeft > 0) {
    startQuestionTimer(15);
  }

  updateHud();
}

function spawnFloatingXp(text, targetEl) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "xp-float";
  el.textContent = text;
  el.style.left = `${rect.left + rect.width / 2 - 40}px`;
  el.style.top = `${rect.top}px`;
  document.getElementById("xp-float-layer").appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function selectOption(chosenKey, btnEl) {
  if (session.answered) return;
  session.answered = true;
  stopQuestionTimer();

  const q = session.questions[session.index];
  const isCorrect = chosenKey === q.answer;
  const allBtns = els.optionsGrid.querySelectorAll(".option-btn");

  allBtns.forEach((b) => {
    b.disabled = true;
    if (b.dataset.key === q.answer) b.classList.add("correct");
    else if (b.dataset.key === chosenKey && !isCorrect) b.classList.add("wrong");
  });

  updateDailyStreak();
  save.totalAnswered += 1;

  // Determine multipliers from active cards
  let xpMult = 1;
  let coinMult = 1;
  if (session.hardcoreLeft > 0) {
    xpMult = 3;
    session.hardcoreLeft -= 1;
  } else if (session.doubleXpLeft > 0) {
    xpMult = 2;
    coinMult = 2;
    session.doubleXpLeft -= 1;
  }

  if (isCorrect) {
    session.correctCount += 1;
    session.combo += 1;
    if (session.combo > session.maxCombo) session.maxCombo = session.combo;
    if (session.combo > save.bestCombo) save.bestCombo = session.combo;

    const bonus = Math.min((session.combo - 1) * 25, 150);
    let gainedXp = (100 + bonus) * xpMult;
    const gainedCoins = (15 + (session.combo >= 3 ? 5 : 0)) * coinMult;

    if (session.shuffleLeft > 0) {
      session.shuffleLeft -= 1;
      session.shuffleBonusReady += 1;
      if (session.shuffleLeft === 0 && session.shuffleBonusReady >= 2) {
        gainedXp += 150;
      }
    }

    session.score += gainedXp;
    session.xpEarned += gainedXp;
    session.coinsEarned += gainedCoins;
    save.xp += gainedXp;
    save.coins += gainedCoins;
    save.totalCorrect += 1;

    if (!save.masteredIds.includes(q.id)) save.masteredIds.push(q.id);
    save.wrongIds = save.wrongIds.filter((id) => id !== q.id);

    sfxCorrect(session.combo);
    spawnFloatingXp(`+${gainedXp} XP • +${gainedCoins} Koin`, btnEl);
    if (pet3d) pet3d.triggerState(session.combo >= 3 ? "overdrive" : "happy", session.combo);

    els.explanationPanel.classList.add("is-correct");
    els.feedbackIcon.innerHTML = SVG_ICONS.check;
    els.feedbackTitle.textContent = CHEERS_CORRECT[Math.floor(Math.random() * CHEERS_CORRECT.length)];
    els.feedbackSubtitle.textContent =
      session.combo >= 2
        ? `+${gainedXp} XP • +${gainedCoins} Koin • Streak ${session.combo}x!`
        : `+${gainedXp} XP • +${gainedCoins} Koin`;
  } else {
    session.lastQuestionWrong = true;
    if (session.shuffleLeft > 0) {
      session.shuffleLeft -= 1;
      session.shuffleBonusReady = 0;
    }

    let shieldSaved = false;
    if (session.shieldActive) {
      session.shieldActive = false;
      shieldSaved = true;
    } else {
      session.combo = 0;
    }

    if (!save.wrongIds.includes(q.id)) save.wrongIds.push(q.id);
    session.mistakes.push({
      qId: q.id,
      question: q.question,
      correctText: `${q.answer}. ${q.options[q.answer]}`,
      explanation: q.explanation
    });

    sfxWrong();
    els.questionCard.classList.remove("shake-anim");
    void els.questionCard.offsetWidth;
    els.questionCard.classList.add("shake-anim");

    if (pet3d) pet3d.triggerState("sad", 0);

    els.explanationPanel.classList.add("is-wrong");
    els.feedbackIcon.innerHTML = SVG_ICONS.cross;
    els.feedbackTitle.textContent =
      chosenKey === "__TIMEOUT__" ? "WAKTU HABIS!" : "HAMPIR BENAR! TETAP SEMANGAT!";
    els.feedbackSubtitle.textContent = shieldSaved
      ? `Shield menyelamatkan Streak-mu! Jawaban: ${q.answer}. ${q.options[q.answer]}`
      : `Jawaban yang tepat: ${q.answer}. ${q.options[q.answer]}`;

    if ((save.inventory.repair || 0) > 0) {
      els.btnAutoRepair.classList.remove("hidden");
    }
  }

  evaluatePetUnlocks(save);
  persistSave();
  updatePowerupButtons();
  renderActiveBuffsBar();
  els.quizScore.textContent = session.score;
  updateHud();

  els.pembahasanText.textContent = q.explanation;
  els.explanationPanel.classList.remove("hidden");
  setTimeout(() => els.explanationPanel.scrollIntoView({ behavior: "smooth", block: "nearest" }), 80);
}

// ==================== POWER-UPS ====================
function usePower5050() {
  if (session.answered || (save.inventory["5050"] || 0) <= 0) return;
  const q = session.questions[session.index];
  const wrongKeys = ["A", "B", "C", "D"].filter((k) => k !== q.answer);
  const toEliminate = shuffleArray(wrongKeys).slice(0, 2);

  els.optionsGrid.querySelectorAll(".option-btn").forEach((b) => {
    if (toEliminate.includes(b.dataset.key)) {
      b.classList.add("eliminated");
      b.disabled = true;
    }
  });

  save.inventory["5050"] -= 1;
  persistSave();
  updatePowerupButtons();
  els.btnPower5050.disabled = true;
  sfxPowerup();
}

function usePowerHint() {
  if (session.answered || (save.inventory.hint || 0) <= 0) return;
  const q = session.questions[session.index];
  els.hintText.textContent = q.hint || `Perhatikan konsep utama pada topik ${q.topic}.`;
  els.hintBanner.classList.remove("hidden");

  save.inventory.hint -= 1;
  persistSave();
  updatePowerupButtons();
  els.btnPowerHint.disabled = true;
  sfxPowerup();
}

function usePowerFreeze() {
  if (session.answered || session.shieldActive || (save.inventory.freeze || 0) <= 0) return;
  session.shieldActive = true;
  save.inventory.freeze -= 1;
  persistSave();
  updatePowerupButtons();
  renderActiveBuffsBar();
  sfxPowerup();
}

function useAutoRepair() {
  if (!session.answered || !session.lastQuestionWrong || (save.inventory.repair || 0) <= 0) return;
  const q = session.questions[session.index];

  save.inventory.repair -= 1;
  session.lastQuestionWrong = false;
  session.correctCount += 1;
  session.score += 100;
  session.xpEarned += 100;
  session.coinsEarned += 15;
  save.xp += 100;
  save.coins += 15;
  save.totalCorrect += 1;

  if (!save.masteredIds.includes(q.id)) save.masteredIds.push(q.id);
  save.wrongIds = save.wrongIds.filter((id) => id !== q.id);
  session.mistakes = session.mistakes.filter((m) => m.qId !== q.id);

  els.btnAutoRepair.classList.add("hidden");
  els.explanationPanel.classList.remove("is-wrong");
  els.explanationPanel.classList.add("is-correct");
  els.feedbackIcon.innerHTML = SVG_ICONS.check;
  els.feedbackTitle.textContent = "AUTO-REPAIR BERHASIL!";
  els.feedbackSubtitle.textContent = "Soal diperbaiki menjadi Benar! +100 XP • +15 Koin";

  evaluatePetUnlocks(save);
  persistSave();
  updatePowerupButtons();
  els.quizScore.textContent = session.score;
  updateHud();
  sfxPowerup();
}

// ==================== MYSTERY CARD DRAFT (EVERY 5 QUESTIONS) ====================
function openMysteryCardDraft() {
  const choices = shuffleArray(TACTICAL_CARDS).slice(0, 3);
  els.draftCardsGrid.innerHTML = "";
  els.draftResultBar.classList.add("hidden");
  let picked = false;

  choices.forEach((card) => {
    const btn = document.createElement("button");
    btn.className = "tactical-card";
    btn.style.setProperty("--card-color", card.color);
    btn.innerHTML = `
      <div class="tactical-face tactical-back">
        <span class="tactical-back-q">?</span>
        <span style="font-size:0.78rem;color:#94a3b8;">KARTU TAKTIS</span>
      </div>
      <div class="tactical-face tactical-front">
        <span class="tactical-type-tag">${card.type}</span>
        <div class="tactical-name">${card.name}</div>
        <div class="tactical-desc">${card.desc}</div>
      </div>
    `;
    btn.addEventListener("click", () => {
      if (picked) return;
      picked = true;
      sfxPowerup();

      els.draftCardsGrid.querySelectorAll(".tactical-card").forEach((c) => {
        c.classList.add("flipped");
        if (c === btn) {
          c.classList.add("is-picked");
        } else {
          c.classList.add("is-unpicked");
        }
      });

      const msg = applyTacticalCard(card);
      els.draftResultText.textContent = msg;
      els.draftResultBar.classList.remove("hidden");
    });
    els.draftCardsGrid.appendChild(btn);
  });

  els.modalCardDraft.classList.remove("hidden");
}

function applyTacticalCard(card) {
  let msg = "";
  if (card.id === "DOUBLE_XP") {
    session.doubleXpLeft += 3;
    msg = "Double XP aktif untuk 3 soal berikutnya!";
  } else if (card.id === "SHIELD") {
    session.shieldActive = true;
    msg = "Aegis Shield aktif! Streak-mu terlindungi 1x kesalahan.";
  } else if (card.id === "FORGE_CACHE") {
    session.coinsEarned += 75;
    session.xpEarned += 100;
    session.score += 100;
    save.coins += 75;
    save.xp += 100;
    msg = "+75 Forge Coins & +100 Bonus XP ditambahkan!";
  } else if (card.id === "FORGED_REPAIR") {
    if (session.mistakes.length > 0) {
      const fixed = session.mistakes.pop();
      session.correctCount += 1;
      session.score += 100;
      session.xpEarned += 100;
      save.xp += 100;
      save.totalCorrect += 1;
      if (!save.masteredIds.includes(fixed.qId)) save.masteredIds.push(fixed.qId);
      save.wrongIds = save.wrongIds.filter((id) => id !== fixed.qId);
      msg = "Forged Repair memperbaiki 1 jawaban salahmu sebelumnya (+100 XP)!";
    } else {
      session.xpEarned += 150;
      session.score += 150;
      save.xp += 150;
      session.shieldActive = true;
      msg = "Belum ada kesalahan! Kamu mendapat +150 XP & Aegis Shield!";
    }
  } else if (card.id === "HARDCORE_3X") {
    session.hardcoreLeft += 3;
    msg = "Hardcore Overclock aktif! 3 soal berikutnya berbatas 15 detik dengan 3x XP!";
  } else if (card.id === "MYSTERY_SHUFFLE") {
    session.shuffleLeft += 2;
    session.shuffleBonusReady = 0;
    msg = "Mystery Shuffle aktif! Jawab 2 soal berikutnya dengan benar untuk +150 XP!";
  }

  evaluatePetUnlocks(save);
  persistSave();
  updateHud();
  return msg;
}

function advanceToNextQuestion() {
  if (session.index < session.questions.length - 1) {
    session.index += 1;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    finishMission();
  }
}

function nextQuestion() {
  if (!session.answered) return;
  const completedCount = session.index + 1;
  const hasMore = session.index < session.questions.length - 1;

  if (hasMore && completedCount % 5 === 0) {
    openMysteryCardDraft();
    return;
  }
  advanceToNextQuestion();
}

// ==================== VICTORY / RESULT ====================
function finishMission() {
  stopQuestionTimer();
  const total = session.questions.length;
  const accuracy = Math.round((session.correctCount / total) * 100);

  let grade = "C";
  let title = "MISI SELESAI!";
  let subtitle = "Bagus! Coba lagi untuk skor lebih tinggi.";

  if (accuracy >= 90) {
    grade = "S";
    title = "LEGENDARIS! SEMPURNA!";
    subtitle = "Kamu benar-benar menguasai materi ini!";
  } else if (accuracy >= 75) {
    grade = "A";
    title = "KEREN! HASIL MANTAP!";
    subtitle = "Sedikit lagi menuju peringkat S. Gas terus!";
  } else if (accuracy >= 60) {
    grade = "B";
    title = "CUKUP BAGUS!";
    subtitle = "Review pembahasan soal yang salah biar makin jago!";
  }

  let newUnlockText = null;
  if (session.packageId !== "wrong") {
    const prevBest = save.bestScores[session.packageId] || 0;
    if (accuracy > prevBest) save.bestScores[session.packageId] = accuracy;

    const pkg = ALL_PACKAGES.find((p) => p.id === session.packageId);
    if (pkg && accuracy >= 60 && !save.unlockedBadges.includes(pkg.badge)) {
      save.unlockedBadges.push(pkg.badge);
      newUnlockText = `Lencana: ${pkg.badge}`;
    }
  }

  const newPets = evaluatePetUnlocks(save);
  if (newPets.length > 0) {
    newUnlockText = newUnlockText
      ? `${newUnlockText} • Pet: ${newPets.map((p) => p.name).join(", ")}`
      : `Pet Baru: ${newPets.map((p) => p.name).join(", ")}`;
  }

  persistSave();

  els.resultGrade.textContent = grade;
  els.resultTitle.textContent = title;
  els.resultSubtitle.textContent = subtitle;
  els.resCorrect.textContent = `${session.correctCount}/${total}`;
  els.resAccuracy.textContent = `${accuracy}%`;
  els.resXp.textContent = `+${session.xpEarned}`;
  els.resCoins.textContent = `+${session.coinsEarned}`;
  els.resCombo.textContent = `${session.maxCombo}x`;

  if (newUnlockText) {
    els.resultBadgeName.textContent = newUnlockText;
    els.resultBadgeUnlocked.classList.remove("hidden");
  } else {
    els.resultBadgeUnlocked.classList.add("hidden");
  }

  if (save.wrongIds.length > 0) {
    els.btnResultRetryWrong.classList.remove("hidden");
  } else {
    els.btnResultRetryWrong.classList.add("hidden");
  }

  if (session.mistakes.length > 0) {
    els.mistakesList.innerHTML = "";
    session.mistakes.forEach((m) => {
      const div = document.createElement("div");
      div.className = "mistake-item";
      div.innerHTML = `
        <div class="mistake-q">${m.question}</div>
        <div class="mistake-ans">Jawaban Benar: ${m.correctText}</div>
        <div class="mistake-exp">Pembahasan: ${m.explanation}</div>
      `;
      els.mistakesList.appendChild(div);
    });
    els.mistakesReview.classList.remove("hidden");
  } else {
    els.mistakesReview.classList.add("hidden");
  }

  showScreen("result");
  updateHud();
  sfxVictory();
  if (accuracy >= 60) launchConfetti();
}

// ==================== SHOP, PETS & SETTINGS MODALS ====================
function openShopModal() {
  els.shopCoinsBalance.textContent = `${save.coins.toLocaleString("id-ID")} Koin`;
  els.shopItemsGrid.innerHTML = "";

  SHOP_ITEMS.forEach((item) => {
    const owned = save.inventory[item.id] || 0;
    const canBuy = save.coins >= item.price;
    const card = document.createElement("div");
    card.className = "shop-item-card";
    card.innerHTML = `
      <div>
        <div class="shop-item-head">
          <span class="shop-item-name">${item.name}</span>
          <span class="shop-owned-pill">Dimiliki: ${owned}</span>
        </div>
        <p class="shop-item-desc">${item.desc}</p>
      </div>
      <button class="btn-buy-item" ${canBuy ? "" : "disabled"}>
        Beli (${item.price} Koin)
      </button>
    `;
    card.querySelector(".btn-buy-item").addEventListener("click", () => {
      if (save.coins < item.price) return;
      save.coins -= item.price;
      save.inventory[item.id] = (save.inventory[item.id] || 0) + 1;
      persistSave();
      sfxPowerup();
      updateHud();
      renderHome();
      openShopModal();
    });
    els.shopItemsGrid.appendChild(card);
  });

  els.modalShop.classList.remove("hidden");
}

function openPetsModal() {
  evaluatePetUnlocks(save);
  els.petsCollectionGrid.innerHTML = "";

  PET_CATALOG.forEach((pet) => {
    const unlocked = save.unlockedPets.includes(pet.id);
    const equipped = save.activePetId === pet.id;
    const card = document.createElement("div");
    card.className = `pet-card ${unlocked ? "unlocked" : "locked"}`;
    card.style.setProperty("--pet-color", unlocked ? pet.color : "#64748b");
    card.innerHTML = `
      <div class="pet-avatar-dot">${unlocked ? pet.name.slice(0, 2) : "?"}</div>
      <div class="pet-card-name">${unlocked ? pet.name : "???"}</div>
      <div style="font-size:0.78rem;color:${pet.color}">${pet.role}</div>
      <div class="pet-card-req">${unlocked ? "Terbuka!" : pet.reqText}</div>
      <button class="btn-equip-pet ${equipped ? "equipped" : ""}" ${unlocked ? "" : "disabled"}>
        ${!unlocked ? "Terkunci" : equipped ? "Aktif" : "Aktifkan"}
      </button>
    `;
    if (unlocked) {
      card.querySelector(".btn-equip-pet").addEventListener("click", () => {
        save.activePetId = pet.id;
        persistSave();
        applyActivePetProfile();
        sfxPowerup();
        openPetsModal();
      });
    }
    els.petsCollectionGrid.appendChild(card);
  });

  els.modalPets.classList.remove("hidden");
}

function openSettingsModal() {
  els.dangerStep2.classList.add("hidden");
  els.inputConfirmReset.value = "";
  els.btnDangerConfirm.disabled = true;
  els.modalSettings.classList.remove("hidden");
}

// ==================== CONFETTI ====================
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#00F5D4", "#FFB703", "#FF3366", "#22C55E", "#A855F7"];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height * 0.4,
    w: Math.random() * 8 + 5,
    h: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: Math.random() * 4 + 3,
    vx: (Math.random() - 0.5) * 3,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.15
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 140) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

// ==================== EVENT LISTENERS ====================
els.btnHomeLogo.addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

els.btnQuitQuiz.addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

function toggleSfx() {
  save.muted = !save.muted;
  persistSave();
  updateHud();
}

els.btnSfx.addEventListener("click", toggleSfx);
els.btnSettingsSfx.addEventListener("click", toggleSfx);

els.btnPower5050.addEventListener("click", usePower5050);
els.btnPowerHint.addEventListener("click", usePowerHint);
els.btnPowerFreeze.addEventListener("click", usePowerFreeze);
els.btnAutoRepair.addEventListener("click", useAutoRepair);
els.btnNextQuestion.addEventListener("click", nextQuestion);

els.btnDraftContinue.addEventListener("click", () => {
  els.modalCardDraft.classList.add("hidden");
  advanceToNextQuestion();
});

els.btnRetryWrong.addEventListener("click", () => startMission("wrong"));
els.btnResultRetryWrong.addEventListener("click", () => startMission("wrong"));
els.btnResultReplay.addEventListener("click", () => startMission(session.packageId));
els.btnResultHome.addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

els.btnOpenShop.addEventListener("click", openShopModal);
els.btnHudCoins.addEventListener("click", openShopModal);
els.btnCloseShop.addEventListener("click", () => els.modalShop.classList.add("hidden"));

els.btnOpenPets.addEventListener("click", openPetsModal);
els.btnPetPill.addEventListener("click", openPetsModal);
els.btnClosePets.addEventListener("click", () => els.modalPets.classList.add("hidden"));

els.btnSettings.addEventListener("click", openSettingsModal);
els.btnCloseSettings.addEventListener("click", () => els.modalSettings.classList.add("hidden"));

els.btnDangerStep1.addEventListener("click", () => {
  els.dangerStep2.classList.remove("hidden");
  els.inputConfirmReset.focus();
});

els.inputConfirmReset.addEventListener("input", () => {
  els.btnDangerConfirm.disabled = els.inputConfirmReset.value.trim() !== "RESET";
});

els.btnDangerConfirm.addEventListener("click", () => {
  if (els.inputConfirmReset.value.trim() !== "RESET") return;
  save = createCleanSave();
  persistSave();
  localStorage.removeItem(LEGACY_STORAGE_KEY);
  els.modalSettings.classList.add("hidden");
  renderHome();
  showScreen("home");
});

document.addEventListener("keydown", (e) => {
  if (!screens.quiz.classList.contains("active")) return;
  if (!els.modalCardDraft.classList.contains("hidden")) return;

  const key = e.key.toUpperCase();
  const keyMap = { "1": "A", "2": "B", "3": "C", "4": "D", A: "A", B: "B", C: "C", D: "D" };

  if (!session.answered && keyMap[key]) {
    const btn = els.optionsGrid.querySelector(`.option-btn[data-key="${keyMap[key]}"]`);
    if (btn && !btn.disabled) selectOption(keyMap[key], btn);
  } else if (session.answered && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    nextQuestion();
  }
});

// Init
renderHome();
showScreen("home");
