// ==========================================================
// BRAIN FORGE • Modular Bank Soal Registry
// ==========================================================
// Setiap file soal di folder `bank soal/` memanggil:
//   window.registerBrainForgePack({ subject, packages, questions })
// sehingga penambahan bab atau mata pelajaran baru cukup menambah
// satu file JS dan mendaftarkannya di index.html.

(function () {
  const bank = {
    subjects: [],
    packages: [],
    questions: []
  };

  window.BRAIN_FORGE_BANK = bank;

  window.registerBrainForgePack = function registerBrainForgePack(pack) {
    if (!pack) return;

    if (pack.subject) {
      const idx = bank.subjects.findIndex((s) => s.id === pack.subject.id);
      if (idx >= 0) {
        bank.subjects[idx] = { ...bank.subjects[idx], ...pack.subject };
      } else {
        bank.subjects.push(pack.subject);
      }
    }

    if (Array.isArray(pack.packages)) {
      pack.packages.forEach((pkg) => {
        const idx = bank.packages.findIndex((p) => p.id === pkg.id);
        if (idx >= 0) {
          bank.packages[idx] = { ...bank.packages[idx], ...pkg };
        } else {
          bank.packages.push(pkg);
        }
      });
    }

    if (Array.isArray(pack.questions)) {
      pack.questions.forEach((q) => {
        const idx = bank.questions.findIndex((item) => item.id === q.id);
        if (idx >= 0) {
          bank.questions[idx] = q;
        } else {
          bank.questions.push(q);
        }
      });
    }
  };
})();
