// ==========================================================
// BANK SOAL: INFORMATIKA KELAS VII (Adapter dari questions.js)
// ==========================================================
(function () {
  if (typeof window.registerBrainForgePack !== "function") return;
  if (typeof CHAPTERS === "undefined" || typeof QUESTIONS === "undefined") return;

  const chapterMap = {
    bab2: "inf-bab2",
    bab3: "inf-bab3",
    boss: "inf-boss"
  };

  const packages = CHAPTERS.map((ch) => ({
    id: chapterMap[ch.id] || `inf-${ch.id}`,
    legacyId: ch.id,
    subjectId: "informatika",
    title: ch.title,
    subtitle: ch.subtitle,
    badge: ch.badge,
    icon: ch.icon,
    color: ch.color,
    accentRgb: ch.accentRgb,
    isBoss: ch.id === "boss",
    questionCount: ch.questionCount,
    description: ch.description
  }));

  const questions = QUESTIONS.map((q) => ({
    ...q,
    id: `inf-${q.id}`,
    legacyId: q.id,
    displayNumber: q.id,
    subjectId: "informatika",
    packageId: chapterMap[q.chapter] || `inf-${q.chapter}`,
    hint: q.hint || `Fokus pada topik "${q.topic}" dan kata kunci di pertanyaan.`
  }));

  window.registerBrainForgePack({
    subject: {
      id: "informatika",
      name: "Informatika",
      grade: "Kelas VII • SAS 1",
      icon: "cpu",
      color: "#00F5D4",
      description: "Hardware, Software, Siklus CPU, Jaringan Komputer, IP/DNS & Protokol TCP/IP."
    },
    packages,
    questions
  });
})();
