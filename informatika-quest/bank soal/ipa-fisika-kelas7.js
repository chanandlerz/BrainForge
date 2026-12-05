// ==========================================================
// BANK SOAL: IPA - FISIKA KELAS VII (SAS 1)
// Sumber: bank soal/Latihan Soal SAS 1 IPA Kelas VII (40 Soal & Pembahasan).pdf
// ==========================================================
(function () {
  if (typeof window.registerBrainForgePack !== "function") return;

  window.registerBrainForgePack({
    subject: {
      id: "ipa-fisika",
      name: "IPA - Fisika",
      grade: "Kelas VII • SAS 1",
      icon: "atom",
      color: "#FFB703",
      description: "Energi Kinetik, Energi Potensial, Energi Mekanik, Sumber Energi & Massa Jenis."
    },
    packages: [
      {
        id: "ipa-fis-bab1",
        subjectId: "ipa-fisika",
        title: "Bab 1: Energi Kinetik, Potensial & Mekanik",
        subtitle: "Paket 1 • Rumus EK, EP, EM & Kekekalan Energi",
        badge: "ENERGY SPARK",
        icon: "bolt",
        color: "#FFB703",
        questionCount: 12,
        description: "Kuasai konsep gerak, ketinggian, perhitungan Joule, dan perubahan energi mekanik."
      },
      {
        id: "ipa-fis-bab2",
        subjectId: "ipa-fisika",
        title: "Bab 2: Energi Terbarukan & Massa Jenis",
        subtitle: "Paket 2 • Energi Fosil vs Alternatif & Massa Jenis (ρ)",
        badge: "DENSITY PRO",
        icon: "atom",
        color: "#38BDF8",
        questionCount: 8,
        description: "Pelajari sumber energi ramah lingkungan, biogas, dan rumus massa jenis ρ = m / v."
      },
      {
        id: "ipa-fis-boss",
        subjectId: "ipa-fisika",
        title: "Boss Battle: Fisika SAS 1",
        subtitle: "Misi Pamungkas • 20 Soal Acak Non-Stop!",
        badge: "PHYSICS MASTER",
        icon: "boss",
        color: "#FF3366",
        isBoss: true,
        questionCount: 20,
        description: "Uji ketangkasanmu menaklukkan seluruh 20 soal Fisika SAS 1 secara acak!"
      }
    ],
    questions: [
      // BAB 1: ENERGI KINETIK, POTENSIAL & MEKANIK (1-12)
      {
        id: "ipa-fis-1",
        displayNumber: 1,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Kinetik",
        question: "Energi yang dimiliki oleh suatu benda karena gerakannya disebut …",
        options: {
          A: "Energi potensial",
          B: "Energi kinetik",
          C: "Energi mekanik",
          D: "Energi kimia"
        },
        answer: "B",
        hint: "Kata kunci: 'gerak' (kinesis). Energi akibat ketinggian adalah potensial.",
        explanation:
          "Energi kinetik adalah energi yang dimiliki benda saat bergerak. Energi potensial dimiliki karena ketinggian, sedangkan energi mekanik adalah gabungan keduanya."
      },
      {
        id: "ipa-fis-2",
        displayNumber: 2,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Kinetik",
        question: "Faktor-faktor yang memengaruhi besarnya energi kinetik suatu benda adalah …",
        options: {
          A: "Massa benda dan percepatan gravitasi",
          B: "Massa benda dan ketinggian benda",
          C: "Massa benda dan kecepatan gerak benda",
          D: "Kecepatan gerak benda dan luas permukaan"
        },
        answer: "C",
        hint: "Ingat rumus EK = ½ × m × v².",
        explanation:
          "Berdasarkan rumus EK = ½ × m × v², besarnya energi kinetik bergantung pada massa (m) dan kecepatan (v) benda."
      },
      {
        id: "ipa-fis-3",
        displayNumber: 3,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Kinetik",
        question:
          "Sebuah bola bermassa 2 kg ditendang sehingga bergerak dengan kecepatan 5 m/s. Besar energi kinetik bola tersebut adalah …",
        options: {
          A: "10 Joule",
          B: "20 Joule",
          C: "25 Joule",
          D: "50 Joule"
        },
        answer: "C",
        hint: "Gunakan EK = ½ × m × v². Jangan lupa kuadratkan v = 5!",
        explanation: "EK = ½ × m × v² = ½ × 2 × 5² = 1 × 25 = 25 Joule."
      },
      {
        id: "ipa-fis-4",
        displayNumber: 4,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Kinetik",
        question: "Perhatikan pernyataan berikut:",
        listItems: [
          "(1) Buah kelapa menggantung di pohon",
          "(2) Mobil melaju di jalan tol",
          "(3) Air terjun mengalir deras",
          "(4) Busur panah ditarik belum dilepas"
        ],
        questionTail: "Peristiwa yang menunjukkan energi kinetik adalah nomor …",
        options: {
          A: "1 dan 2",
          B: "1 dan 4",
          C: "2 dan 3",
          D: "3 dan 4"
        },
        answer: "C",
        hint: "Cari benda yang sedang aktif bergerak berpindah tempat.",
        explanation:
          "Mobil melaju (2) dan air terjun mengalir (3) sama-sama melibatkan benda yang sedang bergerak. Nomor 1 dan 4 masih diam (energi potensial)."
      },
      {
        id: "ipa-fis-5",
        displayNumber: 5,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Potensial",
        question:
          "Energi yang tersimpan pada suatu benda karena kedudukan atau ketinggiannya dari permukaan bumi disebut …",
        options: {
          A: "Energi kinetik",
          B: "Energi potensial gravitasi",
          C: "Energi kalor",
          D: "Energi listrik"
        },
        answer: "B",
        hint: "Energi akibat posisi/ketinggian (h) di medan gravitasi.",
        explanation:
          "Energi potensial adalah energi yang dimiliki benda ketika berada di ketinggian tertentu dari permukaan bumi."
      },
      {
        id: "ipa-fis-6",
        displayNumber: 6,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Potensial",
        question: "Semakin tinggi posisi suatu benda dari permukaan tanah, maka energi potensialnya akan semakin …",
        options: {
          A: "Kecil",
          B: "Besar",
          C: "Tetap",
          D: "Hilang"
        },
        answer: "B",
        hint: "Lihat hubungan h dalam rumus EP = m × g × h.",
        explanation:
          "Dari rumus EP = m × g × h, ketinggian (h) berbanding lurus dengan energi potensial (EP). Makin tinggi letaknya, makin besar EP-nya."
      },
      {
        id: "ipa-fis-7",
        displayNumber: 7,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Potensial",
        question:
          "Seekor burung bermassa 0,5 kg hinggap di dahan pohon pada ketinggian 6 meter di atas tanah. Jika percepatan gravitasi bumi 10 m/s², energi potensial burung tersebut adalah …",
        options: {
          A: "3 Joule",
          B: "15 Joule",
          C: "30 Joule",
          D: "60 Joule"
        },
        answer: "C",
        hint: "Kalikan m × g × h: 0,5 × 10 × 6.",
        explanation: "EP = m × g × h = 0,5 × 10 × 6 = 30 Joule."
      },
      {
        id: "ipa-fis-8",
        displayNumber: 8,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Potensial",
        question:
          "Dua buah batu A dan B berada pada ketinggian yang sama di atas tebing. Massa batu A adalah 4 kg, sedangkan massa batu B adalah 2 kg. Pernyataan yang tepat mengenai energi potensial kedua batu adalah …",
        options: {
          A: "Energi potensial batu A dua kali lebih besar daripada batu B",
          B: "Energi potensial batu B dua kali lebih besar daripada batu A",
          C: "Energi potensial batu A dan batu B sama besar",
          D: "Kedua batu tidak memiliki energi potensial karena diam"
        },
        answer: "A",
        hint: "Karena h dan g sama, bandingkan saja massa A (4 kg) dan massa B (2 kg).",
        explanation:
          "Karena ketinggian (h) dan gravitasi (g) sama, nilai EP bergantung pada massa (m). Massa A (4 kg) dua kali massa B (2 kg), sehingga EP_A = 2 × EP_B."
      },
      {
        id: "ipa-fis-9",
        displayNumber: 9,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Mekanik",
        question: "Energi mekanik merupakan hasil penjumlahan dari …",
        options: {
          A: "Energi kalor dan energi listrik",
          B: "Energi kinetik dan energi kimia",
          C: "Energi potensial dan energi bunyi",
          D: "Energi kinetik dan energi potensial"
        },
        answer: "D",
        hint: "Ingat rumus EM = EK + EP.",
        explanation:
          "Energi mekanik adalah penjumlahan antara energi kinetik dan energi potensial, dirumuskan EM = EK + EP."
      },
      {
        id: "ipa-fis-10",
        displayNumber: 10,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Mekanik",
        question:
          "Benda berikut yang memiliki energi kinetik sekaligus energi potensial (energi mekanik) secara bersamaan adalah …",
        options: {
          A: "Buku yang tergeletak diam di atas meja",
          B: "Pesawat terbang yang sedang melaju di udara",
          C: "Sepeda yang diparkir di halaman rumah",
          D: "Lampu gantung yang terpasang di langit-langit kamar"
        },
        answer: "B",
        hint: "Cari benda yang berada di ketinggian DAN sedang bergerak.",
        explanation:
          "Pesawat yang terbang di udara memiliki ketinggian (EP) sekaligus kecepatan gerak (EK) secara bersamaan."
      },
      {
        id: "ipa-fis-11",
        displayNumber: 11,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Mekanik",
        question:
          "Sebuah mangga bermassa 0,4 kg jatuh dari pohonnya. Saat berada pada ketinggian 5 meter dari tanah, kecepatan jatuh mangga adalah 10 m/s. Jika g = 10 m/s², besar energi mekanik mangga pada saat itu adalah …",
        options: {
          A: "20 Joule",
          B: "40 Joule",
          C: "60 Joule",
          D: "80 Joule"
        },
        answer: "B",
        hint: "Hitung EP = 0,4 × 10 × 5 dan EK = ½ × 0,4 × 10², lalu jumlahkan keduanya.",
        explanation: "EP = 0,4 × 10 × 5 = 20 J dan EK = ½ × 0,4 × 10² = 20 J. Maka EM = EP + EK = 20 + 20 = 40 Joule."
      },
      {
        id: "ipa-fis-12",
        displayNumber: 12,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab1",
        topic: "Energi Mekanik",
        question:
          "Ketika sebuah bola dilempar vertikal ke atas, perubahan energi yang terjadi selama bola bergerak naik adalah …",
        options: {
          A: "Energi kinetik berkurang, energi potensial bertambah",
          B: "Energi kinetik bertambah, energi potensial berkurang",
          C: "Energi kinetik dan energi potensial sama-sama bertambah",
          D: "Energi mekanik terus berkurang hingga nol di titik tertinggi"
        },
        answer: "A",
        hint: "Saat bergerak naik, benda melambat tetapi ketinggiannya bertambah.",
        explanation:
          "Saat naik, gerak bola melambat (EK berkurang) sementara ketinggiannya makin bertambah (EP bertambah)."
      },

      // BAB 2: ENERGI TERBARUKAN & MASSA JENIS (13-20)
      {
        id: "ipa-fis-13",
        displayNumber: 13,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Sumber Energi",
        question:
          "Sumber energi yang berasal dari proses alam yang berkelanjutan dan tidak akan habis meskipun digunakan terus-menerus disebut …",
        options: {
          A: "Energi fosil",
          B: "Energi terbarukan",
          C: "Energi tak terbarukan",
          D: "Energi nuklir"
        },
        answer: "B",
        hint: "Contohnya matahari, angin, air, dan panas bumi.",
        explanation:
          "Energi terbarukan berasal dari sumber alam yang dapat diperbarui secara alami dalam waktu singkat (matahari, angin, air, panas bumi)."
      },
      {
        id: "ipa-fis-14",
        displayNumber: 14,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Sumber Energi",
        question: "Kelompok sumber energi berikut yang seluruhnya merupakan energi tak terbarukan (energi fosil) adalah …",
        options: {
          A: "Batu bara, minyak bumi, dan gas alam",
          B: "Angin, matahari, dan panas bumi",
          C: "Biomassa, batu bara, dan gelombang laut",
          D: "Minyak bumi, biogas, dan air terjun"
        },
        answer: "A",
        hint: "Ketiganya berasal dari fosil makhluk hidup jutaan tahun lalu.",
        explanation:
          "Batu bara, minyak bumi, dan gas alam terbentuk dari sisa makhluk hidup jutaan tahun lalu dan jumlahnya terbatas (energi fosil/tak terbarukan)."
      },
      {
        id: "ipa-fis-15",
        displayNumber: 15,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Sumber Energi",
        question:
          "Energi alternatif yang dihasilkan dari fermentasi atau pembusukan limbah organik seperti kotoran ternak dan sisa pertanian disebut …",
        options: {
          A: "Panas bumi (geotermal)",
          B: "Biogas",
          C: "Energi surya",
          D: "Energi pasang surut"
        },
        answer: "B",
        hint: "Awalan 'bio-' (makhluk hidup/limbah organik) + wujudnya gas metana.",
        explanation:
          "Biogas adalah bahan bakar gas yang dihasilkan melalui pembusukan bahan organik (kotoran hewan, sampah organik) oleh bakteri."
      },
      {
        id: "ipa-fis-16",
        displayNumber: 16,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Sumber Energi",
        question: "Salah satu keunggulan utama penggunaan energi terbarukan dibandingkan energi fosil adalah …",
        options: {
          A: "Biayanya selalu gratis tanpa perlu membangun pembangkit",
          B: "Dapat digunakan di mana saja tanpa bergantung kondisi alam",
          C: "Ramah lingkungan karena menghasilkan emisi karbon yang sangat rendah",
          D: "Cadangannya tersimpan di dalam perut bumi dalam bentuk padat"
        },
        answer: "C",
        hint: "Berkaitan dengan polusi udara dan gas rumah kaca.",
        explanation:
          "Energi terbarukan tidak menghasilkan gas rumah kaca/polusi pembakaran sebanyak batu bara atau minyak bumi, sehingga ramah lingkungan."
      },
      {
        id: "ipa-fis-17",
        displayNumber: 17,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Massa Jenis",
        question:
          "Pengukuran kerapatan atau kepadatan suatu benda yang merupakan perbandingan antara massa zat dengan volumenya disebut …",
        options: {
          A: "Berat jenis",
          B: "Volume zat",
          C: "Massa jenis",
          D: "Tekanan zat"
        },
        answer: "C",
        hint: "Simbolnya ρ (rho) = m / v.",
        explanation:
          "Massa jenis (ρ) didefinisikan sebagai perbandingan massa zat (m) per satuan volumenya (v), dengan rumus ρ = m / v."
      },
      {
        id: "ipa-fis-18",
        displayNumber: 18,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Massa Jenis",
        question: "Satuan Sistem Internasional (SI) untuk massa jenis adalah …",
        options: {
          A: "g/cm³",
          B: "kg/m³",
          C: "kg/m²",
          D: "N/m³"
        },
        answer: "B",
        hint: "Dalam SI, massa = kg dan volume = m³.",
        explanation:
          "Dalam SI, satuan massa adalah kg dan volume adalah m³, sehingga satuan massa jenis SI adalah kg/m³ (g/cm³ adalah satuan CGS)."
      },
      {
        id: "ipa-fis-19",
        displayNumber: 19,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Massa Jenis",
        question: "Sebuah balok logam memiliki massa 400 gram dan volume 50 cm³. Massa jenis balok logam tersebut adalah …",
        options: {
          A: "0,125 g/cm³",
          B: "8 g/cm³",
          C: "20 g/cm³",
          D: "20.000 g/cm³"
        },
        answer: "B",
        hint: "Bagi massa (400) dengan volume (50).",
        explanation: "ρ = m / v = 400 g / 50 cm³ = 8 g/cm³."
      },
      {
        id: "ipa-fis-20",
        displayNumber: 20,
        subjectId: "ipa-fisika",
        packageId: "ipa-fis-bab2",
        topic: "Massa Jenis",
        question:
          "Diketahui massa jenis air = 1.000 kg/m³. Jika tiga benda dimasukkan ke air dengan data: Benda P = 800 kg/m³, Benda Q = 1.000 kg/m³, dan Benda R = 2.500 kg/m³, posisi ketiga benda secara berurutan adalah …",
        options: {
          A: "P tenggelam, Q melayang, R terapung",
          B: "P terapung, Q melayang, R tenggelam",
          C: "P melayang, Q terapung, R tenggelam",
          D: "P terapung, Q tenggelam, R melayang"
        },
        answer: "B",
        hint: "Lebih kecil dari air → terapung; sama → melayang; lebih besar → tenggelam.",
        explanation: "ρ_P < ρ_air → Terapung; ρ_Q = ρ_air → Melayang; ρ_R > ρ_air → Tenggelam."
      }
    ]
  });
})();
