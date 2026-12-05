// ==========================================================
// BANK SOAL: IPA - KIMIA KELAS VII (SAS 1)
// Sumber: bank soal/Latihan Soal SAS 1 IPA Kelas VII (40 Soal & Pembahasan).pdf
// ==========================================================
(function () {
  if (typeof window.registerBrainForgePack !== "function") return;

  window.registerBrainForgePack({
    subject: {
      id: "ipa-kimia",
      name: "IPA - Kimia",
      grade: "Kelas VII • SAS 1",
      icon: "flask",
      color: "#A855F7",
      description: "Wujud Zat, Unsur, Senyawa, Campuran, Pemisahan Campuran, Perubahan Zat & Asam Basa."
    },
    packages: [
      {
        id: "ipa-kim-bab1",
        subjectId: "ipa-kimia",
        title: "Bab 1: Zat, Unsur, Senyawa & Campuran",
        subtitle: "Paket 1 • Partikel Zat, Lambang Unsur & 8 Metode Pemisahan",
        badge: "ALCHEMIST",
        icon: "flask",
        color: "#A855F7",
        questionCount: 12,
        description: "Pahami sifat padat-cair-gas, lambang kimia Fe/Au/C, serta filtrasi hingga sentrifugasi."
      },
      {
        id: "ipa-kim-bab2",
        subjectId: "ipa-kimia",
        title: "Bab 2: Perubahan Zat & Asam Basa",
        subtitle: "Paket 2 • Reaksi Fisika vs Kimia, pH & Kertas Lakmus",
        badge: "LAB CHEMIST",
        icon: "flask",
        color: "#22C55E",
        questionCount: 8,
        description: "Bedakan perubahan fisika & kimia serta uji larutan asam-basa dengan kertas lakmus."
      },
      {
        id: "ipa-kim-boss",
        subjectId: "ipa-kimia",
        title: "Boss Battle: Kimia SAS 1",
        subtitle: "Misi Pamungkas • 20 Soal Acak Non-Stop!",
        badge: "CHEM MASTER",
        icon: "boss",
        color: "#FF3366",
        isBoss: true,
        questionCount: 20,
        description: "Taklukkan seluruh 20 soal Kimia SAS 1 dalam mode Boss Battle acak!"
      }
    ],
    questions: [
      // BAB 1: ZAT, UNSUR, SENYAWA & CAMPURAN (21-32)
      {
        id: "ipa-kim-21",
        displayNumber: 21,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Wujud Zat",
        question:
          "Benda cair yang dituangkan dari botol ke dalam gelas akan memiliki bentuk seperti gelas. Hal ini membuktikan sifat zat cair yaitu …",
        options: {
          A: "Bentuk dan volumenya selalu tetap",
          B: "Bentuknya mengikuti bentuk wadahnya",
          C: "Dapat dimampatkan hingga volumenya mengecil",
          D: "Mengisi seluruh ruangan dan menekan ke segala arah"
        },
        answer: "B",
        hint: "Volume zat cair tetap, tetapi bentuknya berubah menyesuaikan tempatnya.",
        explanation:
          "Zat cair memiliki volume tetap, tetapi bentuknya berubah mengikuti bentuk wadahnya dan permukaannya yang tenang selalu datar."
      },
      {
        id: "ipa-kim-22",
        displayNumber: 22,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Partikel Zat",
        question:
          "Sifat partikel pada zat padat sehingga bentuk dan volumenya selalu tetap (tidak dipengaruhi wadah) adalah …",
        options: {
          A: "Susunan partikel sangat berjauhan dan bergerak bebas",
          B: "Susunan partikel agak renggang dan dapat berpindah tempat",
          C: "Susunan partikel sangat rapat, teratur, dan gaya tarik antarpartikel sangat kuat",
          D: "Susunan partikel tidak teratur dan tidak memiliki gaya tarik"
        },
        answer: "C",
        hint: "Partikel zat padat berikatan kuat dan tersusun sangat rapat.",
        explanation:
          "Partikel zat padat tersusun sangat rapat dan teratur dengan gaya tarik sangat kuat sehingga tidak bebas berpindah tempat."
      },
      {
        id: "ipa-kim-23",
        displayNumber: 23,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Wujud Zat",
        question:
          "Ketika sebuah balon ditiup, udara di dalamnya akan mengisi seluruh bagian balon dan membuat permukaan balon mengembang merata. Sifat gas yang ditunjukkan peristiwa ini adalah …",
        options: {
          A: "Permukaan zat gas yang tenang selalu datar",
          B: "Benda gas memiliki bentuk yang tetap",
          C: "Benda gas mengisi seluruh ruangan dan menekan ke segala arah",
          D: "Benda gas tidak memiliki massa"
        },
        answer: "C",
        hint: "Balon mengembang merata ke semua sisi karena tekanan partikel gas.",
        explanation:
          "Benda gas memiliki sifat mengisi seluruh ruangan yang ditempatinya serta menekan ke segala arah."
      },
      {
        id: "ipa-kim-24",
        displayNumber: 24,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Perubahan Wujud",
        question:
          "Perubahan wujud zat dari gas langsung menjadi padat tanpa melalui fase cair terlebih dahulu (contohnya terbentuknya salju atau bunga es di freezer) disebut …",
        options: {
          A: "Menyublim",
          B: "Mengembun",
          C: "Mengkristal (deposisi)",
          D: "Membeku"
        },
        answer: "C",
        hint: "Padat → Gas = Menyublim; kebalikannya Gas → Padat = …",
        explanation:
          "Gas → Padat = Mengkristal/deposisi (bunga es, jelaga). Padat → Gas = Menyublim (kapur barus). Gas → Cair = Mengembun."
      },
      {
        id: "ipa-kim-25",
        displayNumber: 25,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Unsur & Senyawa",
        question:
          "Zat tunggal yang tidak dapat diuraikan lagi menjadi zat lain yang lebih sederhana melalui reaksi kimia biasa disebut …",
        options: {
          A: "Unsur",
          B: "Senyawa",
          C: "Campuran homogen",
          D: "Campuran heterogen"
        },
        answer: "A",
        hint: "Contohnya Besi (Fe), Emas (Au), dan Oksigen (O₂).",
        explanation:
          "Unsur adalah zat tunggal paling sederhana yang tidak bisa diuraikan lagi (contoh: Besi, Emas, Oksigen)."
      },
      {
        id: "ipa-kim-26",
        displayNumber: 26,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Lambang Unsur",
        question: "Lambang kimia untuk unsur Besi, Emas, dan Karbon secara berturut-turut adalah …",
        options: {
          A: "Be, Em, Ca",
          B: "Fe, Au, C",
          C: "Fe, Ag, K",
          D: "B, Au, Co"
        },
        answer: "B",
        hint: "Ingat nama Latin: Ferrum (Besi), Aurum (Emas).",
        explanation:
          "Hafalan wajib: Besi (Ferrum) = Fe, Emas (Aurum) = Au (Ag = Perak), Karbon = C (Ca = Kalsium)."
      },
      {
        id: "ipa-kim-27",
        displayNumber: 27,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Unsur & Senyawa",
        question: "Perhatikan daftar zat berikut:",
        listItems: [
          "(1) Air (H₂O)",
          "(2) Oksigen (O₂)",
          "(3) Garam dapur (NaCl)",
          "(4) Karbon dioksida (CO₂)",
          "(5) Emas (Au)"
        ],
        questionTail: "Zat yang tergolong senyawa adalah nomor …",
        options: {
          A: "1, 2, dan 3",
          B: "1, 3, dan 4",
          C: "2, 4, dan 5",
          D: "3, 4, dan 5"
        },
        answer: "B",
        hint: "Senyawa terdiri dari 2 atau lebih jenis unsur berbeda.",
        explanation:
          "Senyawa tersusun dari dua/lebih unsur berbeda yang terikat secara kimia, yaitu H₂O (1), NaCl (3), dan CO₂ (4). Nomor 2 dan 5 adalah unsur."
      },
      {
        id: "ipa-kim-28",
        displayNumber: 28,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Campuran",
        question: "Contoh pasangan campuran homogen dan campuran heterogen yang paling tepat adalah …",
        options: {
          A: "Homogen: air dan pasir; Heterogen: air gula",
          B: "Homogen: minyak dan air; Heterogen: sirup",
          C: "Homogen: air garam; Heterogen: campuran air dan pasir",
          D: "Homogen: es campur; Heterogen: larutan cuka"
        },
        answer: "C",
        hint: "Homogen = larut merata sempurna (tidak terlihat batasnya); Heterogen = masih tampak terpisah.",
        explanation:
          "Campuran homogen tercampur merata (air gula, air garam), sedangkan campuran heterogen tidak tercampur merata (air dan pasir, minyak dan air)."
      },
      {
        id: "ipa-kim-29",
        displayNumber: 29,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Pemisahan Campuran",
        question:
          "Metode pemisahan campuran yang didasarkan pada perbedaan ukuran partikel menggunakan alat berpori (penyaring), seperti memisahkan santan dari ampas kelapa, disebut …",
        options: {
          A: "Distilasi",
          B: "Filtrasi",
          C: "Sublimasi",
          D: "Kromatografi"
        },
        answer: "B",
        hint: "Kata kunci: 'alat berpori (penyaring)' / filter.",
        explanation:
          "Filtrasi (penyaringan) memisahkan zat padat tidak larut dari cairannya berdasarkan perbedaan ukuran partikel."
      },
      {
        id: "ipa-kim-30",
        displayNumber: 30,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Pemisahan Campuran",
        question:
          "Petani garam mendapatkan kristal garam dari air laut dengan cara menguapkan air laut di bawah terik sinar matahari. Metode pemisahan campuran yang digunakan adalah …",
        options: {
          A: "Kristalisasi",
          B: "Sentrifugasi",
          C: "Ekstraksi",
          D: "Dekantasi"
        },
        answer: "A",
        hint: "Menguapkan pelarut hingga terbentuk 'kristal' padat.",
        explanation:
          "Kristalisasi memisahkan zat padat terlarut dari larutannya dengan cara menguapkan pelarutnya hingga terbentuk kristal."
      },
      {
        id: "ipa-kim-31",
        displayNumber: 31,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Pemisahan Campuran",
        question:
          "Metode pemisahan campuran zat cair berdasarkan perbedaan titik didihnya, seperti pada proses pengolahan minyak bumi atau pembuatan air suling, disebut …",
        options: {
          A: "Sublimasi",
          B: "Dekantasi",
          C: "Distilasi (penyulingan)",
          D: "Kromatografi"
        },
        answer: "C",
        hint: "Kata kunci: 'perbedaan titik didih' dan 'air suling'.",
        explanation:
          "Distilasi (penyulingan) memisahkan campuran cairan berdasarkan perbedaan titik didih melalui penguapan lalu pengembunan."
      },
      {
        id: "ipa-kim-32",
        displayNumber: 32,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab1",
        topic: "Pemisahan Campuran",
        question: "Pasangan metode pemisahan campuran dan penerapannya yang tepat adalah …",
        options: {
          A: "Sublimasi: memisahkan zat warna pada tinta spidol",
          B: "Kromatografi: memisahkan kapur barus yang bercampur dengan pasir",
          C: "Sentrifugasi: memisahkan sel-sel darah merah dari plasma darah",
          D: "Dekantasi: memisahkan garam yang larut sempurna di dalam air"
        },
        answer: "C",
        hint: "Sentrifugasi memutar sampel dengan kecepatan sangat tinggi.",
        explanation:
          "Sentrifugasi memisahkan partikel halus dengan putaran cepat (sel darah). Kromatografi = tinta; Sublimasi = kapur barus; Dekantasi = menuang cairan dari endapan pasir."
      },

      // BAB 2: PERUBAHAN FISIKA/KIMIA & ASAM BASA (33-40)
      {
        id: "ipa-kim-33",
        displayNumber: 33,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Perubahan Kimia",
        question: "Ciri utama dari perubahan kimia adalah …",
        options: {
          A: "Tidak menghasilkan zat baru dan bersifat sementara",
          B: "Hanya mengubah wujud dan ukuran benda saja",
          C: "Menghasilkan zat baru yang sifatnya berbeda dari zat asalnya",
          D: "Zat hasil perubahan dapat dengan mudah dikembalikan ke bentuk semula"
        },
        answer: "C",
        hint: "Perubahan kimia bersifat tetap dan membentuk zat jenis baru.",
        explanation:
          "Perubahan kimia menghasilkan zat baru dengan karakteristik yang berbeda dari zat awalnya dan bersifat tetap."
      },
      {
        id: "ipa-kim-34",
        displayNumber: 34,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Perubahan Fisika",
        question: "Perhatikan peristiwa berikut:",
        listItems: [
          "(1) Lilin meleleh saat dipanaskan",
          "(2) Kertas dibakar menjadi abu",
          "(3) Beras ditumbuk menjadi tepung",
          "(4) Paku besi berkarat"
        ],
        questionTail: "Peristiwa yang termasuk perubahan fisika adalah nomor …",
        options: {
          A: "1 dan 2",
          B: "1 dan 3",
          C: "2 dan 4",
          D: "3 dan 4"
        },
        answer: "B",
        hint: "Pilih yang hanya mengubah wujud atau ukuran tanpa membentuk zat baru.",
        explanation:
          "Lilin meleleh (ubah wujud) dan beras ditumbuk (ubah ukuran) tidak menghasilkan zat baru (perubahan fisika). Nomor 2 dan 4 menghasilkan zat baru (kimia)."
      },
      {
        id: "ipa-kim-35",
        displayNumber: 35,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Perubahan Kimia",
        question: "Proses pembuatan tapai singkong menggunakan ragi merupakan contoh perubahan kimia karena …",
        options: {
          A: "Singkong berubah menjadi lebih lunak dan dingin",
          B: "Terjadi proses fermentasi yang menghasilkan zat baru berupa alkohol dan gas",
          C: "Ukuran singkong mengecil setelah dikukus",
          D: "Tidak terjadi perubahan rasa maupun bau pada singkong"
        },
        answer: "B",
        hint: "Ragi melakukan fermentasi sehingga muncul zat baru.",
        explanation:
          "Fermentasi oleh ragi mengubah karbohidrat pada singkong menjadi zat baru (alkohol dan gas CO₂) sehingga sifat dan rasanya berubah."
      },
      {
        id: "ipa-kim-36",
        displayNumber: 36,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Perubahan Kimia",
        question: "Berikut ini yang BUKAN merupakan tanda-tanda terjadinya reaksi/perubahan kimia adalah …",
        options: {
          A: "Terbentuknya endapan",
          B: "Terbentuknya gelembung gas",
          C: "Terjadinya perubahan warna dan suhu",
          D: "Terjadinya perubahan bentuk saat dipotong"
        },
        answer: "D",
        hint: "4 tanda reaksi kimia: warna, suhu, gas, endapan.",
        explanation:
          "Memotong atau mengubah bentuk benda hanya termasuk perubahan fisika. Empat ciri reaksi kimia: perubahan warna, suhu, timbul gas, dan terbentuk endapan."
      },
      {
        id: "ipa-kim-37",
        displayNumber: 37,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Asam dan Basa",
        question:
          "Zat yang memiliki rasa masam, bersifat korosif, dan dapat melepaskan ion H⁺ ketika dilarutkan dalam air disebut …",
        options: {
          A: "Asam",
          B: "Basa",
          C: "Garam",
          D: "Netral"
        },
        answer: "A",
        hint: "Ion H⁺ dan rasa masam adalah ciri khas…",
        explanation: "Asam memiliki rasa masam, memiliki nilai pH < 7, dan melepaskan ion H⁺ dalam larutan."
      },
      {
        id: "ipa-kim-38",
        displayNumber: 38,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Asam dan Basa",
        question: "Ciri-ciri larutan basa yang tepat adalah …",
        options: {
          A: "Memiliki nilai pH kurang dari 7 dan mengubah lakmus biru menjadi merah",
          B: "Terasa licin di kulit, berasa pahit, dan memiliki nilai pH lebih dari 7",
          C: "Melepaskan ion H⁺ dalam air dan memiliki nilai pH tepat sama dengan 7",
          D: "Rasanya masam dan terdapat pada air jeruk serta cuka dapur"
        },
        answer: "B",
        hint: "Basa = pH > 7, pahit, licin seperti sabun, dan membirukan lakmus.",
        explanation: "Basa memiliki rasa pahit, terasa licin di kulit, melepaskan ion OH⁻, dan memiliki nilai pH > 7."
      },
      {
        id: "ipa-kim-39",
        displayNumber: 39,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Asam dan Basa",
        question: "Kelompok bahan berikut yang seluruhnya bersifat basa adalah …",
        options: {
          A: "Air jeruk, cuka, dan air aki",
          B: "Sabun mandi, air kapur, dan obat maag (antasida)",
          C: "Cuka dapur, sampo, dan minuman bersoda",
          D: "Air suling, garam dapur, dan gula pasir"
        },
        answer: "B",
        hint: "Cari bahan yang terasa licin/pahit atau penetral asam lambung.",
        explanation:
          "Sabun, air kapur, dan obat maag bersifat basa. Air jeruk, cuka, air aki, dan soda bersifat asam."
      },
      {
        id: "ipa-kim-40",
        displayNumber: 40,
        subjectId: "ipa-kimia",
        packageId: "ipa-kim-bab2",
        topic: "Asam dan Basa",
        question:
          "Sebuah larutan diuji menggunakan kertas lakmus merah dan biru. Hasilnya lakmus merah tetap merah, sedangkan lakmus biru berubah menjadi merah. Nilai pH larutan tersebut adalah …",
        options: {
          A: "Kurang dari 7 (pH < 7)",
          B: "Tepat sama dengan 7 (pH = 7)",
          C: "Lebih dari 7 (pH > 7)",
          D: "Antara 8 sampai 14"
        },
        answer: "A",
        hint: "Lakmus menjadi MERAH menandakan sifat ASAM.",
        explanation:
          "Kertas lakmus yang berubah menjadi merah menandakan larutan bersifat asam, sehingga nilai pH-nya kurang dari 7 (pH < 7)."
      }
    ]
  });
})();
