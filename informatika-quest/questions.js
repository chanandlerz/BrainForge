// Bank Soal SAS 1 Informatika Kelas VII (Bab 2 & Bab 3)
// Sumber: Latihan Soal dan Pembahasan SAS 1 Informatika Kelas VII

const CHAPTERS = [
  {
    id: "bab2",
    title: "Bab 2: Komputer & Cara Kerjanya",
    subtitle: "Misi 1 • Hardware, Software, Siklus CPU & IPOS",
    badge: "CPU MASTER",
    icon: "cpu",
    color: "#00F5D4",
    accentRgb: "0, 245, 212",
    questionCount: 15,
    description:
      "Bongkar rahasia di dalam mesin komputer! Pelajari RAM, GPU, Motherboard, Siklus CPU, hingga Software & Sistem Operasi."
  },
  {
    id: "bab3",
    title: "Bab 3: Jaringan Komputer & Internet",
    subtitle: "Misi 2 • Router, IP/DNS, Topologi & TCP/IP",
    badge: "NET NINJA",
    icon: "network",
    color: "#FFB703",
    accentRgb: "255, 183, 3",
    questionCount: 25,
    description:
      "Taklukkan dunia jaringan! Mulai dari Switch vs Hub, IP & DNS, VPN, PAN–WAN, Topologi, sampai 4 Lapisan TCP/IP."
  },
  {
    id: "boss",
    title: "Boss Battle: Bab 2 + Bab 3",
    subtitle: "Misi Pamungkas • 40 Soal Acak Non-Stop!",
    badge: "CYBER LEGEND",
    icon: "boss",
    color: "#FF3366",
    accentRgb: "255, 51, 102",
    questionCount: 40,
    description:
      "Siap uji nyali? Gabungan seluruh 40 soal Bab 2 & Bab 3 dengan urutan acak untuk membuktikan kamu siap SAS 1!"
  }
];

const QUESTIONS = [
  // ==========================================
  // BAB 2: KOMPUTER DAN CARA KERJANYA (11–25)
  // ==========================================
  {
    id: 11,
    chapter: "bab2",
    topic: "Memori & Hardware",
    question:
      "Naya sering membuka 15 tab peramban sekaligus sambil menjalankan aplikasi pengedit video di laptopnya. Tiba-tiba laptopnya menjadi sangat lambat dan aplikasi tertutup sendiri karena ruang kerja sementara untuk menampung aplikasi yang sedang berjalan sudah penuh. Komponen perangkat keras yang kapasitasnya perlu ditingkatkan Naya adalah …",
    options: {
      A: "ROM",
      B: "RAM",
      C: "Power Supply",
      D: "Sound Card"
    },
    answer: "B",
    explanation:
      "RAM (Random Access Memory) berfungsi sebagai memori kerja sementara untuk menyimpan data dan instruksi dari program yang sedang aktif berjalan. Semakin banyak aplikasi dibuka bersamaan, semakin besar kapasitas RAM yang dibutuhkan."
  },
  {
    id: 12,
    chapter: "bab2",
    topic: "Pemrosesan Grafis",
    question:
      "Seorang desainer grafis membutuhkan komputer yang mampu merender animasi 3D resolusi tinggi dengan cepat. Komponen khusus pada komputer yang memiliki ribuan inti pemrosesan kecil yang bekerja serentak untuk mengolah grafis dan tampilan visual adalah …",
    options: {
      A: "CPU",
      B: "GPU",
      C: "HDD",
      D: "BIOS"
    },
    answer: "B",
    explanation:
      "GPU (Graphics Processing Unit) adalah prosesor khusus yang dirancang untuk mengolah grafis, video, dan rendering 3D menggunakan ribuan inti (core) paralel secara bersamaan."
  },
  {
    id: 13,
    chapter: "bab2",
    topic: "Perangkat Input/Output",
    question:
      "Di ruang tata usaha sekolah terdapat sebuah mesin anjungan informasi mandiri yang memungkinkan pengunjung mengetuk menu di layar sekaligus melihat tampilan peta sekolah pada layar yang sama. Perangkat layar sentuh (touchscreen) pada mesin tersebut diklasifikasikan sebagai …",
    options: {
      A: "Perangkat input saja",
      B: "Perangkat output saja",
      C: "Perangkat input sekaligus output",
      D: "Perangkat pemrosesan utama"
    },
    answer: "C",
    explanation:
      "Layar sentuh (touchscreen) berfungsi menerima masukan sentuhan jari pengguna (input) sekaligus menampilkan informasi visual ke pengguna (output)."
  },
  {
    id: 14,
    chapter: "bab2",
    topic: "Komponen Utama",
    question:
      "Semua komponen utama komputer seperti prosesor, kepingan RAM, dan kartu grafis dipasang pada sebuah papan sirkuit induk agar dapat saling berkomunikasi melalui jalur penghantar data. Nama papan induk dan jalur komunikasi data tersebut secara berturut-turut adalah …",
    options: {
      A: "Motherboard dan BUS",
      B: "Harddisk dan Cache",
      C: "Register dan ALU",
      D: "Flash drive dan Port USB"
    },
    answer: "A",
    explanation:
      "Motherboard adalah papan sirkuit utama tempat terpasangnya seluruh komponen komputer, sedangkan jalur elektronik yang menghubungkan dan mengalirkan data antarkomponen di dalamnya disebut BUS."
  },
  {
    id: 15,
    chapter: "bab2",
    topic: "Hardware & Software",
    question:
      "Ayah membeli sebuah laptop baru dengan spesifikasi perangkat keras kelas atas (prosesor terbaru dan RAM 16 GB), tetapi laptop tersebut dibeli tanpa terpasang sistem operasi maupun aplikasi apa pun di dalamnya. Ketika tombol daya ditekan, laptop hanya menampilkan layar hitam berisi teks BIOS dan tidak bisa digunakan untuk mengetik tugas. Hal ini membuktikan hubungan antara hardware dan software bahwa …",
    options: {
      A: "Hardware dapat bekerja mandiri asalkan spesifikasinya tinggi",
      B: "Hardware tidak dapat berfungsi menjalankan tugas tanpa adanya software",
      C: "Software dapat dijalankan meskipun motherboard komputer rusak",
      D: "Kerusakan fisik hardware dapat diperbaiki dengan menginstal antivirus"
    },
    answer: "B",
    explanation:
      "Hardware ibarat “raga/badan” dan software ibarat “jiwa”. Perangkat keras secanggih apa pun tidak akan berguna bagi pengguna tanpa adanya perangkat lunak (terutama sistem operasi) yang memberikan instruksi."
  },
  {
    id: 16,
    chapter: "bab2",
    topic: "Hardware vs Software",
    question:
      "Di bawah ini yang merupakan perbedaan paling mendasar antara kerusakan pada hardware dan kerusakan pada software adalah …",
    options: {
      A: "Kerusakan hardware disebabkan virus, sedangkan kerusakan software disebabkan benturan",
      B: "Hardware mengalami keausan atau patah fisik, sedangkan software mengalami error akibat bug atau virus",
      C: "Kerusakan hardware selalu hilang saat komputer dimatikan (restart)",
      D: "Kerusakan software hanya terjadi pada komputer yang tidak terhubung internet"
    },
    answer: "B",
    explanation:
      "Karena bersifat fisik dan dapat disentuh, hardware rusak akibat faktor fisik (aus, terbakar, patah, terkena air). Software berupa kode instruksi sehingga kerusakannya berupa error, crash, bug, atau serangan malware/virus."
  },
  {
    id: 17,
    chapter: "bab2",
    topic: "Siklus CPU",
    question:
      "Saat Hasta menekan tombol angka 5 + 3 pada aplikasi kalkulator, CPU menjalankan siklus kerja instruksi secara berurutan. Pada tahap ketika unit ALU (Arithmetic Logic Unit) melakukan perhitungan penjumlahan angka tersebut, siklus CPU sedang berada pada fase …",
    options: {
      A: "Fetch",
      B: "Decode",
      C: "Execute",
      D: "Store"
    },
    answer: "C",
    explanation:
      "Siklus CPU terdiri dari 4 tahap: Fetch (mengambil instruksi dari RAM), Decode (menerjemahkan kode instruksi), Execute (menjalankan/menghitung instruksi di ALU), dan Store (menyimpan hasil kembali ke register/RAM)."
  },
  {
    id: 18,
    chapter: "bab2",
    topic: "Siklus CPU",
    question: "Perhatikan urutan siklus kerja mesin CPU berikut:",
    listItems: [
      "(1) Decoder menerjemahkan instruksi program",
      "(2) Hasil pengolahan disimpan ke dalam register atau RAM",
      "(3) CPU mengambil instruksi dari RAM melalui BUS",
      "(4) ALU mengeksekusi perhitungan instruksi"
    ],
    questionTail: "Urutan siklus kerja CPU yang benar dari awal hingga akhir adalah …",
    options: {
      A: "(3) – (1) – (4) – (2)",
      B: "(1) – (3) – (4) – (2)",
      C: "(3) – (4) – (1) – (2)",
      D: "(4) – (1) – (3) – (2)"
    },
    answer: "A",
    explanation:
      "Urutan baku siklus mesin CPU adalah Fetch (3) → Decode (1) → Execute (4) → Store (2)."
  },
  {
    id: 19,
    chapter: "bab2",
    topic: "RAM vs ROM",
    question:
      "Saat listrik di rumah tiba-tiba padam dan komputer mati mendadak, seluruh dokumen yang sedang diketik Hasta dan belum sempat disimpan (Save) hilang begitu saja. Namun, ketika komputer dinyalakan kembali, instruksi dasar BIOS untuk memulai booting tetap tersimpan utuh di dalam komputer. Perbedaan sifat kedua memori tersebut terjadi karena …",
    options: {
      A: "Dokumen disimpan di ROM (permanen), sedangkan BIOS disimpan di RAM (sementara)",
      B: "Dokumen berada di RAM (sementara/volatile), sedangkan BIOS tersimpan di ROM (permanen)",
      C: "RAM memiliki kecepatan lebih lambat daripada ROM sehingga datanya mudah hilang",
      D: "ROM hanya bekerja ketika komputer terhubung dengan aliran listrik"
    },
    answer: "B",
    explanation:
      "RAM bersifat sementara (data hilang saat daya listrik terputus), sedangkan ROM (Read-Only Memory) bersifat permanen sehingga instruksi penting seperti BIOS tetap tersimpan meski komputer dimatikan."
  },
  {
    id: 20,
    chapter: "bab2",
    topic: "Media Penyimpanan",
    question:
      "Seorang editor video ingin menyimpan file arsip rekaman mentah berukuran sangat besar (4 TB) dengan anggaran biaya terbatas, namun untuk memasang sistem operasi dan aplikasi editing ia menginginkan waktu buka aplikasi yang sangat cepat dan tahan guncangan. Kombinasi media penyimpanan yang paling tepat dipilih adalah …",
    options: {
      A: "HDD untuk sistem operasi dan RAM untuk arsip rekaman",
      B: "SSD untuk sistem operasi/aplikasi dan HDD untuk arsip rekaman besar",
      C: "ROM untuk sistem operasi dan Flashdisk untuk arsip 4 TB",
      D: "HDD untuk keduanya karena kecepatannya lebih tinggi dari SSD"
    },
    answer: "B",
    explanation:
      "SSD memiliki kecepatan baca/tulis jauh lebih tinggi (500–7000 MB/s) dan tahan benturan sehingga ideal untuk OS dan aplikasi, sedangkan HDD memiliki harga per GB jauh lebih murah sehingga ekonomis untuk arsip data berkapasitas besar."
  },
  {
    id: 21,
    chapter: "bab2",
    topic: "Model IPOS",
    question:
      "Ketika pengguna menekan tombol “Play” pada aplikasi Spotify, sistem mengunduh dan mendekode berkas audio dari server, lalu suara lagu terdengar keluar melalui headphone, sekaligus lagu tersebut ditandai sebagai “Baru saja diputar” di riwayat akun pengguna. Pada model IPOS (Input, Process, Output, Storage), aktivitas mendekode berkas audio dan mencatat riwayat pemutaran secara berturut-turut adalah …",
    options: {
      A: "Input dan Output",
      B: "Process dan Storage",
      C: "Output dan Storage",
      D: "Process dan Input"
    },
    answer: "B",
    explanation:
      "Mengunduh dan mendekode data audio adalah tahap pengolahan (Process), sedangkan menyimpan riwayat lagu ke database akun agar dapat dilihat kembali nanti adalah tahap penyimpanan (Storage)."
  },
  {
    id: 22,
    chapter: "bab2",
    topic: "Keamanan Data",
    question:
      "Saat kamu mengetikkan kata sandi (password) untuk masuk ke akun media sosial, sistem tidak menyimpan kata sandi aslimu di server, melainkan mengubahnya menjadi rangkaian kode acak satu arah lalu mencocokkannya dengan data yang tersimpan. Teknik pengamanan kata sandi pada tahap pemrosesan login ini disebut …",
    options: {
      A: "Caching",
      B: "Hashing",
      C: "Routing",
      D: "Formatting"
    },
    answer: "B",
    explanation:
      "Saat proses login, password yang diinput pengguna diubah menjadi kode acak satu arah yang disebut hash. Server hanya menyimpan nilai hash tersebut sehingga kata sandi asli pengguna tidak bisa dikembalikan atau dibaca sembarangan."
  },
  {
    id: 23,
    chapter: "bab2",
    topic: "Perangkat Lunak Sistem",
    question:
      "Pak Budi baru saja membeli printer baru dan menyambungkan kabel USB printer tersebut ke komputer. Namun, komputer belum bisa mengenali merek dan fitur pencetakan printer tersebut sebelum Pak Budi memasang perangkat lunak penghubung khusus dari CD bawaan printer. Jenis perangkat lunak yang dipasang Pak Budi adalah …",
    options: {
      A: "Sistem Operasi",
      B: "Driver",
      C: "Aplikasi Produktivitas",
      D: "Firmware BIOS"
    },
    answer: "B",
    explanation:
      "Driver adalah perangkat lunak sistem yang bertugas menjembatani komunikasi antara Sistem Operasi dengan perangkat keras tertentu (seperti printer, scanner, atau kartu grafis) agar dapat bekerja optimal."
  },
  {
    id: 24,
    chapter: "bab2",
    topic: "Sistem Operasi",
    question: "Perhatikan daftar perangkat lunak berikut:",
    listItems: [
      "(1) Linux",
      "(2) Canva",
      "(3) Windows 11",
      "(4) CapCut",
      "(5) ChromeOS"
    ],
    questionTail: "Perangkat lunak yang berfungsi sebagai Sistem Operasi (Operating System) ditunjukkan oleh nomor …",
    options: {
      A: "(1), (2), dan (3)",
      B: "(1), (3), dan (5)",
      C: "(2), (4), dan (5)",
      D: "(3), (4), dan (5)"
    },
    answer: "B",
    explanation:
      "Linux, Windows 11, dan ChromeOS adalah Sistem Operasi yang mengelola perangkat keras dan melayani aplikasi. Sementara itu, Canva dan CapCut termasuk perangkat lunak aplikasi kategori kreativitas dan desain."
  },
  {
    id: 25,
    chapter: "bab2",
    topic: "Kategori Aplikasi",
    question:
      "Untuk menyelesaikan tugas kelompok membuat poster kampanye hemat energi, desain poster dikerjakan bersama secara daring menggunakan Canva, laporan tertulis disusun melalui Google Docs, dan diskusi kelompok dilakukan lewat Zoom. Kategori aplikasi yang digunakan secara berurutan adalah …",
    options: {
      A: "Produktivitas – Kreativitas – Keamanan",
      B: "Kreativitas dan desain – Produktivitas – Komunikasi",
      C: "Pendidikan – Hiburan – Komunikasi",
      D: "Utilitas – Produktivitas – Hiburan"
    },
    answer: "B",
    explanation:
      "Canva termasuk aplikasi kreativitas dan desain, Google Docs termasuk aplikasi produktivitas (pengolah dokumen), dan Zoom termasuk aplikasi komunikasi."
  },

  // ==========================================
  // BAB 3: JARINGAN KOMPUTER & INTERNET (26–50)
  // ==========================================
  {
    id: 26,
    chapter: "bab3",
    topic: "Manfaat Jaringan",
    question:
      "Di kantor tata usaha SMP Labschool terdapat 15 unit komputer staf, tetapi sekolah hanya menyediakan 2 unit printer laser. Berkat adanya jaringan komputer lokal, seluruh staf dapat mencetak dokumen dari meja masing-masing tanpa perlu memindahkan file menggunakan flashdisk. Manfaat jaringan komputer yang diterapkan adalah …",
    options: {
      A: "Berbagi sumber daya (resource sharing)",
      B: "Komputasi paralel awan",
      C: "Enkripsi data pribadi",
      D: "Pencadangan sistem operasi"
    },
    answer: "A",
    explanation:
      "Salah satu manfaat utama jaringan komputer adalah berbagi sumber daya perangkat keras (seperti satu printer dipakai bersama oleh banyak komputer) sehingga lebih hemat biaya dan efisien."
  },
  {
    id: 27,
    chapter: "bab3",
    topic: "Manfaat Jaringan",
    question:
      "Siswa kelas VII menyimpan proyek presentasi mereka di akun Google Drive saat praktik di laboratorium komputer sekolah. Sore harinya, mereka dapat membuka dan melanjutkan penyuntingan file yang sama dari laptop di rumah maupun ponsel masing-masing. Hal ini menunjukkan manfaat jaringan komputer berupa …",
    options: {
      A: "Keamanan firewall tunggal",
      B: "Akses data terpusat",
      C: "Berbagi perangkat keras",
      D: "Komunikasi sinkron"
    },
    answer: "B",
    explanation:
      "Penyimpanan berbasis awan (seperti Google Drive) memungkinkan file disimpan secara terpusat di server sehingga dapat diakses kapan saja dan dari perangkat mana saja yang terhubung jaringan."
  },
  {
    id: 28,
    chapter: "bab3",
    topic: "Perangkat Jaringan",
    question:
      "Dalam sebuah jaringan lokal, perangkat A mengirim paket data khusus yang hanya ditujukan kepada perangkat D. Perangkat penghubung jaringan tersebut langsung meneruskan paket data hanya ke port perangkat D tanpa mengganggu perangkat B dan C. Perangkat penghubung pintar yang dimaksud adalah …",
    options: {
      A: "Hub",
      B: "Switch",
      C: "Repeater",
      D: "Modem dial-up"
    },
    answer: "B",
    explanation:
      "Switch bekerja seperti “tukang pos pintar” yang membaca alamat tujuan (MAC address) dan mengirimkan data hanya ke perangkat tujuan. Sebaliknya, Hub bekerja seperti pengeras suara yang menyiarkan data ke seluruh perangkat sehingga boros bandwidth."
  },
  {
    id: 29,
    chapter: "bab3",
    topic: "Hub vs Switch",
    question:
      "Ketika lalu lintas pengiriman data di laboratorium komputer sedang sangat padat karena 35 siswa mengunduh file bersamaan, jaringan yang menggunakan Hub mengalami penurunan kecepatan drastis dan tabrakan data (collision) dibandingkan jaringan yang memakai Switch. Penyebab utama hal ini terjadi adalah …",
    options: {
      A: "Hub tidak memiliki lubang port kabel LAN",
      B: "Hub mengirimkan semua paket data ke seluruh komputer yang terhubung tanpa memilah tujuan",
      C: "Hub hanya mampu menghubungkan jaringan antarnegara",
      D: "Switch memutus koneksi internet setiap 5 menit sekali"
    },
    answer: "B",
    explanation:
      "Karena Hub meneruskan sinyal data ke semua port yang terhubung (broadcast), lalu lintas jaringan menjadi penuh, lambat saat ramai, dan kurang aman dibandingkan Switch."
  },
  {
    id: 30,
    chapter: "bab3",
    topic: "Router",
    question:
      "Sebuah sekolah memiliki jaringan lokal (LAN) di ruang laboratorium komputer. Agar seluruh komputer di ruang tersebut dapat terhubung ke jaringan luar (internet) serta mendapatkan pembagian alamat IP secara otomatis, teknisi sekolah memasang perangkat yang berfungsi mengatur lalu lintas antarjaringan. Perangkat tersebut adalah …",
    options: {
      A: "Router",
      B: "Switch",
      C: "Hub",
      D: "Bluetooth adapter"
    },
    answer: "A",
    explanation:
      "Router bertugas menghubungkan dua atau lebih jaringan yang berbeda (misalnya jaringan LAN sekolah dengan jaringan internet global) serta memilih jalur pengiriman data terbaik berdasarkan alamat IP."
  },
  {
    id: 31,
    chapter: "bab3",
    topic: "Analogi Perangkat",
    question: "Perhatikan analogi perangkat jaringan berikut:",
    listItems: [
      "• Perangkat X = Polisi lalu lintas yang mengarahkan kendaraan antarwilayah kota.",
      "• Perangkat Y = Tukang pos pintar yang mengantar surat langsung ke nomor rumah yang dituju dalam satu kompleks.",
      "• Perangkat Z = Pengeras suara masjid yang suaranya terdengar oleh seluruh warga kompleks."
    ],
    questionTail: "Perangkat X, Y, dan Z secara berturut-turut adalah …",
    options: {
      A: "Switch – Router – Hub",
      B: "Router – Switch – Hub",
      C: "Hub – Switch – Router",
      D: "Router – Hub – Switch"
    },
    answer: "B",
    explanation:
      "Router mengatur jalur antarjaringan (polisi lalu lintas), Switch mengirim data tepat ke tujuan dalam satu jaringan (tukang pos pintar), dan Hub menyiarkan data ke semua perangkat (pengeras suara)."
  },
  {
    id: 32,
    chapter: "bab3",
    topic: "Pengalamatan Jaringan",
    question:
      "Setiap perangkat yang terhubung ke jaringan komputer diberikan deretan angka identitas unik seperti 192.168.10.25 agar data yang dikirim tidak salah alamat. Identitas logis yang dapat berubah saat perangkat berpindah jaringan ini disebut …",
    options: {
      A: "MAC Address",
      B: "IP Address",
      C: "Domain Name",
      D: "Serial Number"
    },
    answer: "B",
    explanation:
      "IP Address (Internet Protocol Address) adalah alamat numerik unik bagi setiap perangkat dalam jaringan yang sifatnya dinamis (bisa berubah), berbeda dengan MAC Address yang tertanam permanen di kartu jaringan dari pabrik."
  },
  {
    id: 33,
    chapter: "bab3",
    topic: "Layanan Internet (DNS)",
    question:
      "Manusia lebih mudah menghafal nama situs web seperti labschool-jakarta.sch.id daripada rangkaian angka 103.247.12.88. Layanan di internet yang berperan layaknya “buku telepon digital” untuk menerjemahkan nama domain menjadi alamat IP adalah …",
    options: {
      A: "DHCP",
      B: "DNS",
      C: "VPN",
      D: "Firewall"
    },
    answer: "B",
    explanation:
      "DNS (Domain Name System) bertugas menerjemahkan nama domain yang ramah manusia menjadi alamat IP numerik yang dipahami komputer."
  },
  {
    id: 34,
    chapter: "bab3",
    topic: "Keamanan Jaringan (VPN)",
    question:
      "Saat berada di bandara dan menggunakan jaringan WiFi publik gratis untuk mengecek rekening bank atau mengirim dokumen rahasia kantor, seseorang disarankan mengaktifkan layanan yang menciptakan “terowongan terenkripsi” agar data pribadinya tidak mudah disadap pihak lain. Layanan yang dimaksud adalah …",
    options: {
      A: "DNS",
      B: "DHCP",
      C: "VPN",
      D: "HTTP"
    },
    answer: "C",
    explanation:
      "VPN (Virtual Private Network) membentuk jalur koneksi pribadi terenkripsi melalui jaringan internet publik sehingga melindungi privasi dan keamanan data pengguna saat memakai WiFi umum."
  },
  {
    id: 35,
    chapter: "bab3",
    topic: "Protokol Jaringan (DHCP)",
    question:
      "Ketika seorang siswa menyalakan ponselnya dan terhubung ke WiFi sekolah, ponsel tersebut langsung mendapatkan nomor IP secara otomatis tanpa perlu diketik manual oleh siswa maupun teknisi. Fitur jaringan yang bertugas membagikan IP secara otomatis tersebut adalah …",
    options: {
      A: "Firewall",
      B: "DHCP",
      C: "MAC Address",
      D: "DNS Server"
    },
    answer: "B",
    explanation:
      "DHCP (Dynamic Host Configuration Protocol) adalah layanan yang secara otomatis memberikan alamat IP kepada setiap perangkat baru yang bergabung ke dalam jaringan."
  },
  {
    id: 36,
    chapter: "bab3",
    topic: "Keamanan Jaringan",
    question:
      "Administrator jaringan sekolah memasang sistem keamanan yang menyaring seluruh lalu lintas data masuk dan keluar serta memblokir akses ke situs web berbahaya agar virus tidak menyusup ke komputer sekolah. Sistem “satpam jaringan” ini disebut …",
    options: {
      A: "Switch",
      B: "Firewall",
      C: "DHCP",
      D: "DNS"
    },
    answer: "B",
    explanation:
      "Firewall berfungsi sebagai sistem keamanan yang memantau dan menyaring paket data yang masuk maupun keluar dari jaringan berdasarkan aturan keamanan yang ditetapkan."
  },
  {
    id: 37,
    chapter: "bab3",
    topic: "Jenis Jaringan (PAN)",
    question:
      "Hasta menghubungkan ponsel pintarnya dengan smartwatch di pergelangan tangan serta earphone nirkabel menggunakan koneksi Bluetooth dengan jarak jangkauan maksimal sekitar 10 meter. Jenis jaringan berdasarkan jangkauan geografis yang terbentuk adalah …",
    options: {
      A: "PAN (Personal Area Network)",
      B: "LAN (Local Area Network)",
      C: "MAN (Metropolitan Area Network)",
      D: "WAN (Wide Area Network)"
    },
    answer: "A",
    explanation:
      "PAN adalah jaringan berskala paling kecil yang menghubungkan perangkat pribadi di sekitar tubuh pengguna dengan jangkauan hingga sekitar 10 meter (contoh: koneksi Bluetooth dan hotspot pribadi)."
  },
  {
    id: 38,
    chapter: "bab3",
    topic: "Jenis Jaringan (LAN)",
    question:
      "Seluruh komputer di ruang laboratorium, ruang guru, dan perpustakaan dalam satu gedung SMP Labschool saling terhubung melalui kabel UTP dan akses poin WiFi gedung sekolah. Jenis jaringan komputer yang mencakup area satu gedung atau satu lingkungan sekolah tersebut adalah …",
    options: {
      A: "PAN",
      B: "LAN",
      C: "MAN",
      D: "WAN"
    },
    answer: "B",
    explanation:
      "LAN (Local Area Network) mencakup area lokal terbatas seperti satu rumah, satu gedung perkantoran, atau satu kompleks sekolah."
  },
  {
    id: 39,
    chapter: "bab3",
    topic: "Jenis Jaringan (MAN)",
    question:
      "Sebuah universitas memiliki tiga gedung kampus yang tersebar di wilayah Jakarta Timur, Jakarta Pusat, dan Jakarta Selatan. Ketiga kampus tersebut dihubungkan dalam satu jaringan berkecepatan tinggi dengan radius sekitar 30 km dalam satu wilayah kota metropolitan. Jenis jaringan yang digunakan adalah …",
    options: {
      A: "PAN",
      B: "LAN",
      C: "MAN",
      D: "WAN"
    },
    answer: "C",
    explanation:
      "MAN (Metropolitan Area Network) adalah jaringan yang menghubungkan beberapa LAN dalam satu wilayah kota besar atau metropolitan dengan jangkauan sekitar 1 hingga 100 km."
  },
  {
    id: 40,
    chapter: "bab3",
    topic: "Skala Jaringan",
    question:
      "Urutan jenis jaringan komputer berdasarkan luas wilayah jangkauannya dari yang paling sempit hingga yang paling luas (mencakup antarnegara dan benua) adalah …",
    options: {
      A: "LAN – PAN – MAN – WAN",
      B: "PAN – LAN – MAN – WAN",
      C: "WAN – MAN – LAN – PAN",
      D: "PAN – MAN – LAN – WAN"
    },
    answer: "B",
    explanation:
      "Urutan dari jangkauan terkecil ke terbesar adalah: PAN (sekitar badan, ≤ 10 m) → LAN (satu gedung/sekolah) → MAN (satu kota, 1–100 km) → WAN (antarnegara/benua, seperti internet dan jaringan ATM perbankan dunia)."
  },
  {
    id: 41,
    chapter: "bab3",
    topic: "Topologi Jaringan",
    question:
      "Pada sebuah jaringan kecil sementara di ruang pameran, 8 unit komputer dipasang berderet menempel pada satu kabel koaksial utama menggunakan konektor T. Ketika kabel utama di bagian tengah terinjak hingga putus, seluruh 8 komputer tersebut langsung kehilangan koneksi secara bersamaan. Topologi jaringan yang digunakan pada ruang pameran tersebut adalah …",
    options: {
      A: "Topologi Star",
      B: "Topologi Bus",
      C: "Topologi Mesh",
      D: "Topologi Tree"
    },
    answer: "B",
    explanation:
      "Ciri khas Topologi Bus adalah seluruh perangkat terhubung ke satu kabel tulang punggung (backbone) tunggal. Kelemahan utamanya adalah jika kabel utama putus, seluruh jaringan langsung lumpuh."
  },
  {
    id: 42,
    chapter: "bab3",
    topic: "Topologi Jaringan",
    question:
      "Jaringan komputer di SMP Labschool dirancang di mana setiap komputer terhubung secara terpisah ke satu perangkat Switch pusat. Suatu hari, kabel LAN pada komputer nomor 12 putus digigit tikus, namun 29 komputer lainnya tetap dapat mengakses internet dengan normal tanpa gangguan. Kelebihan tersebut dimiliki oleh …",
    options: {
      A: "Topologi Bus",
      B: "Topologi Ring",
      C: "Topologi Star",
      D: "Topologi Daisy Chain"
    },
    answer: "C",
    explanation:
      "Pada Topologi Star, setiap komputer memiliki jalur kabel masing-masing menuju perangkat pusat (Switch). Jika satu kabel atau satu komputer rusak, komputer lain tetap aman. Jaringan baru akan mati total jika Switch pusatnya yang rusak."
  },
  {
    id: 43,
    chapter: "bab3",
    topic: "Topologi Jaringan",
    question:
      "Sebuah jaringan fiber optik antar-gedung pemerintahan menghubungkan setiap titik perangkat ke tepat dua perangkat tetangganya sehingga membentuk lintasan melingkar tertutup. Data mengalir satu arah melewati setiap simpul hingga sampai tujuan. Topologi yang digunakan adalah …",
    options: {
      A: "Topologi Ring",
      B: "Topologi Star",
      C: "Topologi Bus",
      D: "Topologi Mesh"
    },
    answer: "A",
    explanation:
      "Pada Topologi Ring (cincin), setiap perangkat terhubung dengan dua perangkat tetangganya membentuk rangkaian melingkar. Kelemahannya, jika satu simpul atau kabel bermasalah, aliran data seluruh cincin ikut terganggu."
  },
  {
    id: 44,
    chapter: "bab3",
    topic: "Topologi Jaringan",
    question:
      "Infrastruktur tulang punggung internet dunia dan pusat data perbankan nasional membutuhkan tingkat keandalan tertinggi agar koneksi tidak pernah terputus meskipun salah satu jalur kabel mengalami kerusakan. Oleh karena itu, setiap server dihubungkan langsung ke semua server lainnya sehingga tersedia banyak jalur cadangan. Topologi yang digunakan adalah …",
    options: {
      A: "Topologi Bus",
      B: "Topologi Ring",
      C: "Topologi Star",
      D: "Topologi Mesh"
    },
    answer: "D",
    explanation:
      "Topologi Mesh menghubungkan setiap perangkat secara langsung ke semua perangkat lain. Topologi ini sangat andal karena memiliki banyak jalur cadangan (redundancy), meskipun membutuhkan biaya kabel yang mahal dan instalasi yang rumit."
  },
  {
    id: 45,
    chapter: "bab3",
    topic: "Infrastruktur Internet",
    question:
      "Banyak orang mengira istilah “awan” (cloud) pada internet berarti data kita melayang-layang di udara tanpa wujud fisik. Padahal secara fisik, koneksi internet antarbenua (misalnya dari Indonesia ke Amerika Serikat) ditopang oleh infrastruktur nyata berupa …",
    options: {
      A: "Gelombang Bluetooth jarak jauh",
      B: "Kabel serat optik (fiber optik) yang membentang di dasar laut",
      C: "Sinyal inframerah dari menara pemancar televisi",
      D: "Kabel tembaga telepon rumah tanpa pelindung"
    },
    answer: "B",
    explanation:
      "Internet bukanlah sesuatu yang abstrak di awan, melainkan jaringan WAN raksasa yang ditopang oleh pusat data dan jaringan kabel serat optik sungguhan yang membentang di darat maupun di dasar samudra."
  },
  {
    id: 46,
    chapter: "bab3",
    topic: "Sejarah Internet",
    question:
      "Cikal bakal lahirnya jaringan internet modern dimulai pada tahun 1969 melalui sebuah proyek penelitian Departemen Pertahanan Amerika Serikat yang awalnya hanya menghubungkan 4 komputer di 4 universitas berbeda. Nama jaringan cikal bakal internet tersebut adalah …",
    options: {
      A: "INTRANET",
      B: "ARPANET",
      C: "ETHERNET",
      D: "TELNET"
    },
    answer: "B",
    explanation:
      "Internet lahir dari proyek ARPANET (Advanced Research Projects Agency Network) pada tahun 1969 yang pertama kali berhasil menghubungkan empat komputer di empat universitas di Amerika Serikat."
  },
  {
    id: 47,
    chapter: "bab3",
    topic: "Tata Kelola Internet",
    question:
      "Pernyataan berikut yang paling tepat mengenai kepemilikan dan pengelolaan jaringan internet global adalah …",
    options: {
      A: "Internet dimiliki sepenuhnya oleh perusahaan Google dan Microsoft",
      B: "Internet dikendalikan oleh satu server pusat yang berada di Eropa",
      C: "Internet tidak dimiliki oleh satu perusahaan pun, melainkan dikelola bersama secara terdesentralisasi",
      D: "Setiap negara memiliki jaringan internet yang terputus total dari negara lain"
    },
    answer: "C",
    explanation:
      "Internet adalah jaringan publik global yang tidak dimiliki oleh satu entitas atau negara tunggal, melainkan saling terhubung dan dikelola secara terdesentralisasi menggunakan standar protokol bersama."
  },
  {
    id: 48,
    chapter: "bab3",
    topic: "Protokol TCP/IP",
    question:
      "Ketika Hasta mengirimkan sebuah file foto berukuran 5 MB melalui pesan instan, aturan protokol TCP/IP memecah file tersebut menjadi ratusan paket data kecil di perangkat pengirim, lalu memastikan semua paket tiba secara lengkap dan tersusun kembali sesuai urutan aslinya di perangkat penerima. Tugas tersebut dijalankan oleh protokol TCP/IP pada lapisan …",
    options: {
      A: "Lapisan Aplikasi (Application Layer)",
      B: "Lapisan Transport (Transport Layer)",
      C: "Lapisan Internet (Internet Layer)",
      D: "Lapisan Akses Jaringan (Network Access Layer)"
    },
    answer: "B",
    explanation:
      "Pada arsitektur 4 lapisan TCP/IP, Lapisan Transport (protokol TCP/UDP) bertugas memecah data menjadi paket-paket kecil dan memastikan paket sampai lengkap serta berurutan di tujuan."
  },
  {
    id: 49,
    chapter: "bab3",
    topic: "Protokol TCP/IP",
    question:
      "Dalam model protokol TCP/IP, pemberian alamat IP pada setiap paket data dan penentuan rute perjalanan paket (routing) melewati berbagai router hingga ke negara tujuan merupakan tanggung jawab dari …",
    options: {
      A: "Lapisan Aplikasi",
      B: "Lapisan Transport",
      C: "Lapisan Internet",
      D: "Lapisan Akses Jaringan"
    },
    answer: "C",
    explanation:
      "Lapisan Internet (Internet Layer) berfungsi memberikan alamat IP pengirim dan penerima serta menentukan jalur pengiriman (routing) layaknya alamat rumah dan peta jalan."
  },
  {
    id: 50,
    chapter: "bab3",
    topic: "Aliran Data TCP/IP",
    question:
      "Saat Hasta menekan tombol “Kirim” pesan di aplikasi peramban (HTTP/HTTPS), data mengalir melewati empat lapisan protokol TCP/IP sebelum berubah menjadi sinyal listrik atau gelombang WiFi di kabel/udara. Arah aliran data pada perangkat pengirim dan perangkat penerima secara berturut-turut adalah …",
    options: {
      A: "Pengirim: Lapisan 1 ke Lapisan 4 | Penerima: Lapisan 4 ke Lapisan 1",
      B: "Pengirim: Lapisan 4 ke Lapisan 1 | Penerima: Lapisan 1 ke Lapisan 4",
      C: "Pengirim dan penerima sama-sama bergerak dari Lapisan 1 ke Lapisan 4",
      D: "Pengirim dan penerima sama-sama bergerak dari Lapisan 4 ke Lapisan 1"
    },
    answer: "B",
    explanation:
      "Saat mengirim pesan, data turun dari Lapisan 4 (Aplikasi) → Lapisan 3 (Transport) → Lapisan 2 (Internet) → Lapisan 1 (Akses Jaringan) untuk dikirimkan secara fisik. Saat diterima di perangkat tujuan, data naik kembali dari Lapisan 1 menuju Lapisan 4 agar dapat dibaca pengguna."
  }
];
