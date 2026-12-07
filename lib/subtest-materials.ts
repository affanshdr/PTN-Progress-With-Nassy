import type { SnbtSubtestCode } from "@/lib/supabase/types";

export interface SubtestMaterialGuide {
  overview: string;
  keyPoints: ReadonlyArray<{
    title: string;
    detail: string;
  }>;
  quickTip: string;
}

export interface SubMaterialSection {
  heading: string;
  body: string;
  bullets?: ReadonlyArray<string>;
  exampleBox?: {
    wrong?: string;
    right: string;
    note: string;
  };
}

export interface SubMaterialLesson {
  id: string;
  orderNumber: number;
  topicKey: string;
  title: string;
  chapterTitle: string;
  summary: string;
  heroConceptTitle: string;
  heroConceptFormula: string;
  heroConceptSubtitle: string;
  introParagraphs: ReadonlyArray<string>;
  sections: ReadonlyArray<SubMaterialSection>;
  examTip: string;
}

export interface SubtestChapterGroup {
  chapterTitle: string;
  lessons: ReadonlyArray<SubMaterialLesson>;
}

export const SNBT_SUBTEST_MATERIALS: Record<
  SnbtSubtestCode,
  SubtestMaterialGuide
> = {
  PK: {
    overview:
      "Pengetahuan Kuantitatif menguji penguasaan aljabar, persamaan & fungsi kuadrat, persamaan garis, fungsi komposisi-invers, operasi khusus, geometri koordinat, kesebangunan, hingga trigonometri dasar.",
    keyPoints: [
      {
        title: "Aljabar, Eksponen & Persamaan Kuadrat",
        detail:
          "Kuasai sifat pangkat, manipulasi identitas aljabar, rumus jumlah-kali akar (x₁ + x₂ = -b/a, x₁x₂ = c/a), serta uji diskriminan D = b² - 4ac.",
      },
      {
        title: "Fungsi Linear, Kuadrat, Komposisi & Invers",
        detail:
          "Pahami cara membaca titik puncak, gradien dua titik/garis tegak lurus, pemetaan fungsi sepotong (piecewise), serta aturan (f ∘ g)⁻¹(x) = g⁻¹(f⁻¹(x)).",
      },
      {
        title: "Geometri Datar, Koordinat & Kesebangunan",
        detail:
          "Hafalkan tripel Pythagoras, perbandingan sisi segitiga sebangun, luas bangun datar koordinat, serta hubungan volume bangun ruang.",
      },
      {
        title: "Trigonometri & Kecukupan Data P vs Q",
        detail:
          "Kuasai perbandingan sin-cos-tan sudut lancip dan relasi kuadran I–IV (ASTC), lalu biasakan menguji dua syarat kecukupan data (1) dan (2) secara terpisah sebelum menggabungkan.",
      },
    ],
    quickTip:
      "Pada soal hubungan P vs Q atau kecukupan pernyataan (1) dan (2), uji minimal dua nilai uji yang berbeda tanda (positif vs negatif/pecahan) agar tidak terjebak syarat tersembunyi.",
  },
  PM: {
    overview:
      "Penalaran Matematika menguji penerapan konsep matematika dalam konteks nyata: geometri bangun datar/ruang bergambar, analisis grafik dan tabel frekuensi, aritmetika sosial (diskon & laba), SPLDV, jarak-kecepatan, deret, peluang, program linear, hingga peluruhan eksponensial.",
    keyPoints: [
      {
        title: "Geometri Kontekstual, Grafik & Tabel Frekuensi",
        detail:
          "Baca ukuran gambar bangun datar/ruang (lingkaran, tabung, kerucut, peta kisi), batang grafik, maupun tabel distribusi frekuensi untuk menghitung mean, median, modus, dan luas gabungan.",
      },
      {
        title: "Aritmetika Sosial, Kecepatan & SPLDV Terapan",
        detail:
          "Terjemahkan soal cerita pembelian, diskon ganda/bertingkat, dan susul-menyusul/berpapasan menjadi persamaan linear dua variabel yang rapi sebelum berhitung.",
      },
      {
        title: "Deret, Pertumbuhan Eksponensial & Peluruhan",
        detail:
          "Bedakan barisan aritmetika (selisih tetap: kursi/produksi), barisan geometri (rasio pantulan), serta rumus pertumbuhan N(t) = N₀·r^(t/T).",
      },
      {
        title: "Peluang, Pencacahan & Optimasi Laba / Program Linear",
        detail:
          "Gunakan aturan perkalian, kombinasi tanpa pengembalian, puncak fungsi kuadrat (-b/2a), dan titik pojok kendala program linear untuk menentukan keuntungan maksimum.",
      },
    ],
    quickTip:
      "Pada soal cerita jarak berpapasan atau susul-menyusul, samakan waktu berangkat kedua kendaraan terlebih dahulu (hitung selisih jarak awal saat pihak kedua mulai melaju) sebelum membagi dengan jumlah/selisih kecepatan.",
  },
  PU: {
    overview:
      "Penalaran Umum menguji kemampuan bernalar secara deduktif (silogisme, modus ponens/tollens), induktif (kesesuaian bacaan, evaluasi argumen, kualitas simpulan), dan kuantitatif (aritmetika dasar & interpretasi data).",
    keyPoints: [
      {
        title: "Penalaran Deduktif & Implikasi",
        detail:
          "Pahami hukum sebab-akibat logis (jika P → Q) agar tidak terjebak sesat pikir affirming the consequent atau membalik implikasi.",
      },
      {
        title: "Evaluasi Argumen (Memperkuat/Memperlemah)",
        detail:
          "Cari bukti empiris atau pernyataan baru yang langsung mengonfirmasi maupun menggugurkan hubungan klaim dalam teks.",
      },
      {
        title: "Kualitas Simpulan 5 Kategori",
        detail:
          "Bedakan dengan presisi antara Pasti Benar, Mungkin Benar, Pasti Salah, Mungkin Salah, dan Tidak Relevan.",
      },
      {
        title: "Penalaran Kuantitatif & Interpretasi Data",
        detail:
          "Latih operasi pecahan-persen cepat, SPLDV terapan, laju berpapasan, dan perhitungan persentase kenaikan tabel.",
      },
    ],
    quickTip:
      "Pada soal Penalaran Logis, pisahkan premis sebab (P) dan akibat (Q) terlebih dahulu, lalu uji apakah negasi/konversinya sah ditarik atau 'Tidak dapat disimpulkan'.",
  },
  PPU: {
    overview:
      "Pengetahuan & Pemahaman Umum menguji penguasaan makna kata (semantik, asosiasi, hipernim-hiponim), pembentukan kata (morfologi, reduplikasi, konjungsi), frasa sepola, kalimat efektif, hingga bahasa panda.",
    keyPoints: [
      {
        title: "Makna Kata, Asosiasi & Hipernim-Hiponim",
        detail:
          "Analisis konteks kalimat untuk membedakan makna leksikal vs asosiatif/kiasan serta hubungan kata umum (hipernim) dan khusus (hiponim).",
      },
      {
        title: "Frasa Sepola & Inti Kalimat",
        detail:
          "Tentukan inti Diterangkan-Menerangkan (D–M) dan eliminasi keterangan atau anak kalimat guna menemukan S–P–O utama kalimat.",
      },
      {
        title: "Reduplikasi, Konjungsi & Kalimat Efektif",
        detail:
          "Kenali makna kata ulang kontekstual, hindari pleonasme konjungsi ganda ('Meskipun..., namun...'), dan perbaiki kalimat tanpa subjek.",
      },
      {
        title: "Bahasa Panda & Gagasan Pokok",
        detail:
          "Petakan pola urutan S–P–O dalam kalimat buatan secara sistematis dan lacak gagasan pokok yang memayungi seluruh paragraf.",
      },
    ],
    quickTip:
      "Saat mencocokkan frasa sepola (D–M), tentukan jenis kata tiap unsur (Nomina + Nomina, Nomina + Adjektiva, atau Verba + Nomina) sebelum memilih opsi.",
  },
  LBI: {
    overview:
      "Literasi Bahasa Indonesia menguji kemampuan menggali informasi tersurat dan tersirat, memahami tujuan penulis, serta mengevaluasi bacaan sastra maupun ilmiah populer.",
    keyPoints: [
      {
        title: "Ide Pokok & Gagasan Pendukung",
        detail:
          "Identifikasi pernyataan umum dan kalimat penjelas di tiap paragraf untuk merumuskan inti keseluruhan wacana.",
      },
      {
        title: "Simpulan Tersirat",
        detail:
          "Gabungkan beberapa fakta penting dalam teks secara objektif tanpa menambahkan klaim berlebihan yang tidak didukung bacaan.",
      },
      {
        title: "Nada, Sikap & Tujuan Teks",
        detail:
          "Amati diksi penilaian penulis guna mengetahui apakah bacaan bersifat informatif, persuasif, skeptis, atau kritis.",
      },
      {
        title: "Pemahaman Sastra & Tabel",
        detail:
          "Perhatikan konflik, watak tokoh, serta pesan tersirat dalam cuplikan sastra dan hubungkan data infografis dengan narasi.",
      },
    ],
    quickTip:
      "Baca pertanyaannya terlebih dahulu secara singkat supaya tahu bagian teks mana yang perlu dicermati lebih dalam.",
  },
  LBE: {
    overview:
      "Literasi Bahasa Inggris mengukur kemampuan memahami teks akademik, opini, dan diskusi berbahasa Inggris mulai dari main idea, detail, hingga inference.",
    keyPoints: [
      {
        title: "Main Idea & Topic Sentence",
        detail:
          "Lakukan skimming pada kalimat awal dan akhir paragraf untuk menangkap ide utama serta alur pengembangan argumen.",
      },
      {
        title: "Inference & Author's Attitude",
        detail:
          "Tarik simpulan yang logis dari petunjuk tekstual dan kenali nada penulis (supportive, neutral, cautionary, critical).",
      },
      {
        title: "Vocabulary in Context",
        detail:
          "Tentukan arti kata sulit dengan melihat petunjuk definisi, kontras (however, although), atau contoh di sekitarnya.",
      },
      {
        title: "Paragraph Relationship & Purpose",
        detail:
          "Pahami peran paragraf tertentu (memberi bukti, membantah pandangan sebelumnya, atau menyajikan solusi).",
      },
    ],
    quickTip:
      "Hati-hati dengan opsi jawaban yang menyalin persis kata dari teks tetapi membalik atau menyempitkan maknanya (extreme wording).",
  },
  PBM: {
    overview:
      "Pemahaman Bacaan & Menulis menguji kemampuan menyunting kalimat efektif, penerapan EYD V (ejaan dan tanda baca), pemilihan kata baku, serta keutuhan paragraf.",
    keyPoints: [
      {
        title: "Struktur Kalimat Efektif",
        detail:
          "Pastikan kalimat memiliki subjek dan predikat yang jelas, bebas pemborosan kata (pleonasme), dan paralel dalam perincian.",
      },
      {
        title: "EYD V: Kapital, Miring & Tanda Baca",
        detail:
          "Kuasai aturan koma sebelum kata hubung pertentangan (sedangkan, melainkan), pemakaian tanda hubung, serta di-/ke- sebagai kata depan.",
      },
      {
        title: "Kata Baku & Imbuhan Tepat",
        detail:
          "Cermati penulisan kata baku KBBI dan peluluhan konsonan K-T-S-P setelah awalan meN- dan peN-.",
      },
      {
        title: "Kohesi & Penyuntingan Paragraf",
        detail:
          "Perbaiki konjungsi antarkalimat agar alur logis tetap mulus dan kenali kalimat sumbang yang keluar dari topik paragraf.",
      },
    ],
    quickTip:
      "Jika kalimat terasa panjang dan membingungkan, cari kata kerja utamanya (predikat) lalu cek apakah subjeknya diawali preposisi yang bikin rancu.",
  },
};

// ============================================================================
// KURIKULUM TERSTRUKTUR ALA SKILVUL (BAB -> SUB-MATERI + MATERI BACAAN LENGKAP)
// ============================================================================

const PBM_LESSONS: ReadonlyArray<SubMaterialLesson> = [
  {
    id: "pbm-01",
    orderNumber: 1,
    topicKey: "01. Kompilasi Pemahaman Bacaan & Menulis",
    title: "Kompilasi Pemahaman Bacaan & Menulis",
    chapterTitle: "Ejaan, Tanda Baca, & Morfologi (EYD V)",
    summary:
      "Pemetaan menyeluruh tipe soal PBM UTBK-SNBT: penyuntingan ejaan, ketepatan diksi, kepaduan paragraf, hingga penyusunan kalimat acak.",
    heroConceptTitle: "Peta Kompetensi PBM SNBT",
    heroConceptFormula: "Ejaan (EYD V) + Kalimat Efektif + Kohesi Wacana",
    heroConceptSubtitle:
      "Tiga pilar utama yang selalu diujikan secara terpadu dalam setiap paket Pemahaman Bacaan & Menulis.",
    introParagraphs: [
      "Subtes Pemahaman Bacaan dan Menulis (PBM) menguji kemahiran kamu dalam membaca teks secara kritis sekaligus menyunting tata bahasa Indonesia sesuai kaidah baku. Berbeda dengan Literasi Bahasa Indonesia yang menitikberatkan pada kedalaman isi wacana, PBM berfokus pada ketepatan bentuk bahasa: mulai dari ejaan, tanda baca, pilihan kata (diksi), struktur kalimat, hingga kepaduan antar-kalimat.",
      "Dalam sub-materi kompilasi ini, kamu akan melihat bagaimana berbagai konsep PBM digabungkan dalam satu teks utuh bernomor kalimat (1) sampai (10). Pendekatan terbaik saat mengerjakan soal kompilasi adalah langsung membaca kalimat yang ditunjuk oleh nomor soal tanpa harus membaca keseluruhan wacana dari awal jika soal hanya menanyakan ejaan atau tanda baca.",
    ],
    sections: [
      {
        heading: "1. Ketepatan Pilihan Kata (Diksi & Kolokasi)",
        body: "Kata yang secara kamus benar belum tentu tepat apabila dipasangkan dengan kata yang salah di dalam kalimat. Perhatikan kesesuaian kolokasi (sanding kata) dan konteks formal kalimat ilmiah.",
        bullets: [
          "Gunakan 'melakukan/menjalankan analisis', bukan 'melangsungkan analisis' (kata melangsungkan berkolokasi dengan acara/pernikahan/rapat).",
          "Pastikan kata kerja transitif seperti 'memengaruhi' atau 'membutuhkan' langsung diikuti objek tanpa disisipi preposisi ('memengaruhi cara', bukan 'memengaruhi terhadap cara').",
          "Cermati bentuk baku kata serapan: risiko (bukan resiko), kontinu (bukan kontinyu), kualitas (bukan kwalitas).",
        ],
        exampleBox: {
          wrong: "Para peneliti melangsungkan analisis genetik yang memengaruhi terhadap status konservasi.",
          right: "Para peneliti melakukan analisis genetik yang memengaruhi status konservasi.",
          note: "Perbaiki kolokasi 'melakukan analisis' dan hapus preposisi 'terhadap' setelah verba transitif 'memengaruhi'.",
        },
      },
      {
        heading: "2. Kepaduan Paragraf, Kalimat Sisipan, & Urutan Kalimat",
        body: "Paragraf yang baik memiliki kohesi (keterkaitan bentuk) dan koherensi (keterpaduan makna). Ketika menyisipkan atau mengurutkan kalimat acak, perhatikan kata rujukan (tersebut, ini, itu) dan konjungsi antarkalimat.",
        bullets: [
          "Kalimat yang memuat frasa rujukan seperti 'Tradisi ini...' atau 'Catatan tersebut...' wajib diletakkan tepat setelah kalimat yang pertama kali memperkenalkan istilah atau konsep acuannya.",
          "Kalimat pembuka paragraf umumnya berupa definisi umum atau pengenalan fenomena, bukan kalimat yang langsung diawali kata rujukan atau konjungsi akibat.",
        ],
      },
    ],
    examTip:
      "Untuk soal pengurutan kalimat acak, cari kalimat definisi umum terlebih dahulu sebagai kalimat pertama, lalu lacak pasangan kalimat yang terhubung lewat kata rujukan ('ini', 'tersebut').",
  },
  {
    id: "pbm-02",
    orderNumber: 2,
    topicKey: "02. Penggunaan Tanda Baca (EYD V)",
    title: "Penggunaan Tanda Baca (EYD V)",
    chapterTitle: "Ejaan, Tanda Baca, & Morfologi (EYD V)",
    summary:
      "Aturan lengkap tanda koma (,), titik dua (:), titik koma (;), tanda hubung (-), tanda pisah (—), dan tanda petik (\"...\") sesuai EYD Edisi Kelima.",
    heroConceptTitle: "Rumus Emas Tanda Koma EYD V",
    heroConceptFormula: "Anak Kalimat, Induk Kalimat  |  Konjungsi Antarkalimat, S-P",
    heroConceptSubtitle:
      "Lebih dari 70% soal tanda baca di SNBT menguji ketepatan peletakan tanda koma pada konjungsi dan perincian.",
    introParagraphs: [
      "Penggunaan tanda baca dalam Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima (EYD V) berfungsi menjaga kejelasan struktur kalimat dan menghindari ketaksaan makna. Kesalahan satu tanda koma saja dapat memisahkan subjek dari predikat atau mengaburkan batas klausa.",
      "Fokus utama pembuat soal UTBK-SNBT terletak pada perbedaan perilaku tanda koma saat mendahului konjungsi intrakalimat (di dalam satu kalimat) dibandingkan konjungsi antarkalimat (di awal kalimat baru), serta aturan perincian tiga unsur atau lebih.",
    ],
    sections: [
      {
        heading: "1. Empat Kaidah Utama Tanda Koma (,)",
        body: "Hafalkan empat posisi wajib dan posisi terlarang tanda koma berikut agar tidak terjebak pengecoh:",
        bullets: [
          "Wajib dipakai setelah konjungsi antarkalimat di awal kalimat: 'Oleh karena itu, ...', 'Meskipun demikian, ...', 'Namun, ...', 'Akan tetapi, ...', 'Selain itu, ...'.",
          "Wajib dipakai sebelum konjungsi intrakalimat penanda pertentangan/perbandingan: '..., tetapi ...', '..., melainkan ...', '..., sedangkan ...', '..., sementara ...'.",
          "Wajib dipakai pada perincian 3 unsur atau lebih sebelum kata 'dan'/'atau' (koma seri): 'buku, pensil, dan penghapus'.",
          "DILARANG dipakai sebelum konjungsi 'bahwa', 'karena', 'sehingga', 'agar', 'supaya', atau 'meskipun' jika induk kalimat mendahului anak kalimat.",
        ],
        exampleBox: {
          wrong: "Oleh karena itu masyarakat perlu meningkatkan literasi digital, sehingga tidak mudah tertipu.",
          right: "Oleh karena itu, masyarakat perlu meningkatkan literasi digital sehingga tidak mudah tertipu.",
          note: "Tambahkan koma setelah 'Oleh karena itu' dan hapus koma sebelum 'sehingga'.",
        },
      },
      {
        heading: "2. Tanda Titik Dua (:), Titik Koma (;), dan Tanda Petik (\"...\")",
        body: "Selain tanda koma, perhatikan syarat kelengkapan klausa sebelum titik dua serta posisi tanda baca penutup pada kutipan langsung.",
        bullets: [
          "Tanda titik dua (:) hanya dipakai pada akhir pernyataan yang sudah lengkap dan diikuti perincian. Jangan gunakan titik dua setelah kata 'meliputi', 'yaitu', 'seperti', atau 'adalah' jika perinciannya masih bagian langsung dari kalimat.",
          "Pada kalimat langsung, tanda titik, koma, tanya, atau seru diletakkan DI DALAM tanda petik penutup: Ibu berkata, \"Jangan lupa membawa payung.\"",
        ],
      },
    ],
    examTip:
      "Cek cepat setiap ada kata 'Oleh karena itu', 'Namun', atau 'Meskipun demikian' di awal kalimat: jika tidak ada koma tepat sesudahnya, kalimat tersebut pasti salah ejaan!",
  },
  {
    id: "pbm-03",
    orderNumber: 3,
    topicKey: "03. Penulisan Kata Baku & Kata Serapan",
    title: "Penulisan Kata Baku & Kata Serapan",
    chapterTitle: "Ejaan, Tanda Baca, & Morfologi (EYD V)",
    summary:
      "Penguasaan kosakata baku KBBI VI, penyerapan istilah asing, serta pembedaan kata depan di/ke dan imbuhan di-/ke-.",
    heroConceptTitle: "Kata Baku & Serapan Ilmiah",
    heroConceptFormula: "Practice → Praktik (Mempraktikkan)  |  Risk → Risiko",
    heroConceptSubtitle:
      "Kata serapan bahasa Inggris berakhiran -ic/-ics diserap menjadi -ik, dan huruf f/v dalam serapan tetap konsisten saat diberi imbuhan.",
    introParagraphs: [
      "Penulisan kata baku mengacu pada Kamus Besar Bahasa Indonesia (KBBI) dan pedoman pembentukan istilah. Dalam wacana akademik SNBT, ketidakbakuan kata sering disamarkan melalui ejaan percakapan sehari-hari yang terdengar akrab di telinga namun keliru secara ortografi.",
      "Selain hafalan bentuk baku, soal PBM sering menguji konsistensi perubahan bunyi saat kata serapan mendapat imbuhan (misalnya kata 'sosialisasi' menjadi 'menyosialisasikan', atau 'praktik' menjadi 'mempraktikkan') serta pembedaan preposisi 'di' dan prefiks 'di-'.",
    ],
    sections: [
      {
        heading: "1. Daftar Pasangan Kata Baku vs Tidak Baku Tersering di SNBT",
        body: "Perhatikan pola penyerapan huruf asing ke bahasa Indonesia pada kata-kata yang paling sering muncul di soal:",
        bullets: [
          "aktivitas / aktif (bukan aktifitas), efektivitas / efektif (bukan efektifitas), produktivitas (bukan produktifitas).",
          "analisis (bukan analisa), hipotesis (bukan hipotesa), sintesis (bukan sintesa), diagnosis (bukan diagnosa).",
          "praktik / mempraktikkan (bukan praktek), risiko (bukan resiko), kualitas (bukan kwalitas), jadwal (bukan jadual).",
          "nasihat (bukan nasehat), ijazah (bukan ijasah), hakikat (bukan hakekat), sistem (bukan sistim), ekstrem (bukan ekstrim).",
        ],
        exampleBox: {
          wrong: "Para siswa mempraktekkan analisa data untuk mengurangi resiko kesalahan aktifitas praktikum.",
          right: "Para siswa mempraktikkan analisis data untuk mengurangi risiko kesalahan aktivitas praktikum.",
          note: "Gunakan bentuk baku KBBI: mempraktikkan, analisis, risiko, dan aktivitas.",
        },
      },
      {
        heading: "2. Kata Depan (di, ke) vs Awalan (di-, ke-)",
        body: "Cara tercepat membedakan keduanya adalah menguji apakah kata tersebut menjawab pertanyaan 'di mana / ke mana' atau dapat diubah ke bentuk aktif 'meN-':",
        bullets: [
          "Kata depan 'di' dan 'ke' menunjukkan tempat/arah → DITULIS TERPISAH: di halaman, di dalam, di antara, ke sekolah, ke luar negeri.",
          "Imbuhan 'di-' membentuk kata kerja pasif (bisa diubah ke meN-) → DITULIS SERANGKAI: dikirim (mengirim), dianalisis (menganalisis), diperbaiki (memperbaiki).",
        ],
      },
    ],
    examTip:
      "Ingat kaidah -f vs -v: saat berupa kata sifat berakhiran '-if' (aktif, efektif, kreatif), gunakan huruf F. Saat mendapat akhiran '-itas' menjadi kata benda (aktivitas, efektivitas, kreativitas), huruf F berubah menjadi V!",
  },
  {
    id: "pbm-04",
    orderNumber: 4,
    topicKey: "04. Penulisan Gabungan Kata & Bentuk Terikat",
    title: "Penulisan Gabungan Kata & Bentuk Terikat",
    chapterTitle: "Ejaan, Tanda Baca, & Morfologi (EYD V)",
    summary:
      "Aturan penulisan gabungan kata terpisah vs serangkai, pengimbuhan gabungan kata, serta bentuk terikat (pra-, pasca-, antar-, ekstra-, non-).",
    heroConceptTitle: "Rumus Gabungan Kata Berimbuhan",
    heroConceptFormula: "Awalan ATAU Akhiran → Pisah  |  Awalan + Akhiran → Rangkai",
    heroConceptSubtitle:
      "bertanggung jawab (hanya awalan) vs mempertanggungjawabkan (awalan + akhiran).",
    introParagraphs: [
      "Gabungan kata (kata majemuk) dalam bahasa Indonesia pada dasarnya ditulis terpisah antar-unsurnya, seperti 'kerja sama', 'terima kasih', 'tanggung jawab', dan 'rumah sakit'. Namun, penulisan tersebut berubah menjadi serangkai ketika gabungan kata mendapat awalan dan akhiran sekaligus (konfiks).",
      "Selain itu, terdapat bentuk terikat (morfem yang tidak dapat berdiri sendiri dalam kalimat normal), seperti 'pra-', 'pasca-', 'antar-', 'ekstra-', 'multi-', dan 'non-'. Bentuk terikat ini wajib ditulis serangkai dengan kata yang mengikutinya.",
    ],
    sections: [
      {
        heading: "1. Tiga Aturan Emas Gabungan Kata",
        body: "Cermati apakah gabungan kata berdiri sendiri, hanya mendapat satu imbuhan, atau diapit oleh awalan dan akhiran sekaligus:",
        bullets: [
          "Tanpa imbuhan → DITULIS TERPISAH: kerja sama, terima kasih, tanggung jawab, tanda tangan, beri tahu.",
          "Hanya mendapat awalan ATAU hanya akhiran → TETAP TERPISAH: bekerja sama, berterima kasih, bertanggung jawab, bertanda tangan, memberi tahu, beri tahukan.",
          "Mendapat awalan DAN akhiran sekaligus → DITULIS SERANGKAI: mempertanggungjawabkan, menandatangani, memberitahukan, menggarisbawahi, menyebarluaskan.",
          "Gabungan kata yang sudah padu ditulis serangkai: olahraga, kacamata, matahari, saputangan, segitiga, sukacita, darmabakti.",
        ],
        exampleBox: {
          wrong: "Panitia bekerjasama untuk menanda tangani berita acara pasca ujian.",
          right: "Panitia bekerja sama untuk menandatangani berita acara pascaujian.",
          note: "'bekerja sama' hanya berawalan ber- (dipisah), 'menandatangani' berawalan meN- dan berakhiran -i (serangkai), 'pascaujian' bentuk terikat (serangkai).",
        },
      },
      {
        heading: "2. Bentuk Terikat (pra-, pasca-, antar-, ekstra-, non-)",
        body: "Semua bentuk terikat ditulis serangkai dengan kata berikutnya, KECUALI bila diikuti oleh kata yang diawali huruf kapital (maka gunakan tanda hubung '-'):",
        bullets: [
          "Ditulis serangkai: prasekolah, pascapanen, antarkota, antarnegara, ekstrakurikuler, infrastruktur, multilateral, nonformal.",
          "Diikuti huruf kapital (gunakan tanda hubung): non-Indonesia, pan-Afrikanisme, pro-Barat.",
        ],
      },
    ],
    examTip:
      "Jika melihat 'antar negara', 'pra sekolah', atau 'pasca sarjana' ditulis terpisah di soal PBM, langsung tandai sebagai kesalahan ejaan karena bentuk terikat wajib ditulis serangkai!",
  },
  {
    id: "pbm-05",
    orderNumber: 5,
    topicKey: "05. Imbuhan (Afiksasi) & Hukum KTSP",
    title: "Imbuhan (Afiksasi) & Hukum KTSP",
    chapterTitle: "Ejaan, Tanda Baca, & Morfologi (EYD V)",
    summary:
      "Peluluhan fonem /k/, /t/, /s/, /p/ saat bertemu awalan meN-/peN-, jenis-jenis afiks (prefiks, infiks, sufiks, konfiks), dan perubahan kelas kata.",
    heroConceptTitle: "Hukum Peluluhan K-T-S-P",
    heroConceptFormula: "meN- + [K, T, S, P] + Vokal → LULUH (kecuali kluster konsonan)",
    heroConceptSubtitle:
      "meN- + survei → menyurvei (luluh) | meN- + produksi → memproduksi (gugus konsonan pr- tidak luluh).",
    introParagraphs: [
      "Afiksasi (pengimbuhan) adalah proses pembentukan kata turunan dengan menambahkan imbuhan pada kata dasar. Dalam bahasa Indonesia terdapat empat jenis imbuhan: awalan (prefiks), sisipan (infiks seperti -el-, -em-, -er-, -in-), akhiran (sufiks), serta awalan-akhiran sekaligus (konfiks).",
      "Salah satu kaidah morfofonemik yang paling sering diujikan adalah Hukum KTSP: kata dasar yang diawali konsonan tunggal K, T, S, atau P dan diikuti huruf vokal akan mengalami peluluhan (melebur) ketika bertemu awalan meN- atau peN-.",
    ],
    sections: [
      {
        heading: "1. Aturan Peluluhan K-T-S-P dan Pengecualiannya",
        body: "Perhatikan apakah huruf awal K, T, S, P diikuti oleh huruf vokal atau diikuti oleh konsonan lain (gugus konsonan / kluster):",
        bullets: [
          "K-T-S-P diikuti VOKAL → LULUH: meN- + kupas → mengupas; meN- + taut + -kan → menautkan; meN- + survei → menyurvei; meN- + pesona → memesona; meN- + ubah → mengubah.",
          "K-T-S-P berupa GUGUS KONSONAN (kr-, tr-, pr-, st-, sk-, kl-) → TIDAK LULUH: mengkritik, mentransfer, memproduksi, mempraktikkan, menstabilkan (KHUSUS kluster sp-, sm-, sy- pada beberapa kata dapat luluh/tetap sesuai KBBI, namun pr-/tr-/kr- tidak luluh).",
          "Pengecualian khusus: 'mempunyai' (dari dasar punya, sudah mengakar) dan 'mengkaji' (membedakan kaji/telaah dengan mengaji/membaca Al-Qur'an).",
        ],
        exampleBox: {
          wrong: "Lembaga tersebut mensurvei kepuasan publik dan mempublikasikan pemandangan yang mempesona.",
          right: "Lembaga tersebut menyurvei kepuasan publik dan memublikasikan pemandangan yang memesona.",
          note: "Kata dasar 'survei', 'publikasi', dan 'pesona' diawali konsonan tunggal + vokal, sehingga S dan P wajib luluh.",
        },
      },
      {
        heading: "2. Fungsi Imbuhan dalam Menentukan Kelas Kata",
        body: "Imbuhan menentukan kategori sintaksis (kelas kata) dari kata bentukan:",
        bullets: [
          "Pembentuk Nomina (Kata Benda): peN-, peN-...-an, per-...-an, ke-...-an, -an (contoh: penyapu, pengajaran, kelautan, perairan, lautan).",
          "Pembentuk Verba (Kata Kerja): meN-, ber-, ter-, di-, ber-...-an (contoh: melaut, bertebaran, terbakar, bekerja).",
          "Pembentuk Adjektiva (Kata Sifat): -i, -wi, -iah, -is (contoh: alami, duniawi, manusiawi, ilmiah, agamis).",
        ],
      },
    ],
    examTip:
      "Hati-hati dengan kata dasar berawalan semu seperti 'berlian', 'berani', 'berisik', dan 'beras'—kata-kata tersebut adalah kata dasar utuh, BUKAN hasil imbuhan awalan ber-!",
  },
  {
    id: "pbm-06",
    orderNumber: 6,
    topicKey: "06. Konjungsi Intrakalimat & Antarkalimat",
    title: "Konjungsi Intrakalimat & Antarkalimat",
    chapterTitle: "Sintaksis, Struktur, & Kalimat Efektif",
    summary:
      "Klasifikasi kata penghubung intrakalimat, korelatif (berpasangan), dan antarkalimat beserta hubungan logis (sebab-akibat, pertentangan, konsesif, tujuan).",
    heroConceptTitle: "Klasifikasi & Pasangan Konjungsi",
    heroConceptFormula: "tidak hanya ..., tetapi juga ...  |  bukan ..., melainkan ...",
    heroConceptSubtitle:
      "Jangan pernah menggabungkan dua konjungsi semakna dalam satu kalimat (mis. 'Walaupun ..., tetapi ...' atau 'Karena ..., sehingga ...').",
    introParagraphs: [
      "Konjungsi (kata penghubung) adalah partikel yang menghubungkan kata dengan kata, frasa dengan frasa, klausa dengan klausa, atau kalimat dengan kalimat. Ketepatan memilih konjungsi menentukan apakah hubungan logika di dalam paragraf berjalan mulus atau justru kontradiktif.",
      "Dalam soal PBM, kesalahan konjungsi umumnya muncul dalam tiga bentuk: pemilihan konjungsi yang tidak sesuai hubungan makna (misalnya hubungan pertentangan diberi konjungsi sebab), penggunaan pasangan konjungsi korelatif yang keliru, serta penumpukan dua konjungsi dalam satu kalimat majemuk.",
    ],
    sections: [
      {
        heading: "1. Konjungsi Korelatif (Berpasangan Tetap)",
        body: "Konjungsi korelatif menghubungkan dua unsur kalimat yang setara dan memiliki pasangan tetap yang tidak boleh ditukar:",
        bullets: [
          "tidak hanya ..., tetapi juga ... (menambahkan informasi positif/setara).",
          "bukan ..., melainkan ... (mengoreksi/mempertentangkan nomina atau frasa).",
          "baik ... maupun ... (bukan 'baik ... ataupun ...').",
          "entah ... entah ... / jangankan ..., ... pun ...",
        ],
        exampleBox: {
          wrong: "Program ini tidak hanya memperluas akses buku, melainkan juga meningkatkan minat baca.",
          right: "Program ini tidak hanya memperluas akses buku, tetapi juga meningkatkan minat baca.",
          note: "Kata 'tidak' berpasangan dengan 'tetapi', sedangkan kata 'bukan' berpasangan dengan 'melainkan'.",
        },
      },
      {
        heading: "2. Pantangan Konjungsi Ganda & Konjungsi Antarkalimat",
        body: "Satu kalimat majemuk yang terdiri atas dua klausa hanya membutuhkan SATU konjungsi penghubung klausa:",
        bullets: [
          "SALAH: 'Walaupun hujan deras, tetapi ia tetap berangkat.' → BENAR: 'Walaupun hujan deras, ia tetap berangkat.'",
          "SALAH: 'Karena kurang teliti, sehingga jawabannya keliru.' → BENAR: 'Karena kurang teliti, jawabannya keliru.'",
          "Konjungsi antarkalimat (Oleh karena itu, Meskipun demikian, Namun, Selain itu, Sebaliknya) HANYA boleh berada di awal kalimat baru dan diikuti tanda koma.",
        ],
      },
    ],
    examTip:
      "Saat mengisi rumpang konjungsi, baca klausa sebelum dan sesudah titik-titik: jika tanda bernilai (+ vs −) pilih konjungsi pertentangan (padahal, sedangkan, namun); jika bernilai (alasan → hasil) pilih konjungsi kausalitas (karena, sehingga, oleh sebab itu).",
  },
  {
    id: "pbm-07",
    orderNumber: 7,
    topicKey: "07. Inti Kalimat (Subjek & Predikat Utama)",
    title: "Inti Kalimat (Subjek & Predikat Utama)",
    chapterTitle: "Sintaksis, Struktur, & Kalimat Efektif",
    summary:
      "Teknik cepat menemukan kerangka inti kalimat (S-P atau S-P-O) dengan mengeliminasi keterangan, perluasan yang/bahwa, dan aposisi.",
    heroConceptTitle: "Rumus Ekstraksi Inti Kalimat",
    heroConceptFormula: "Inti Kalimat = Subjek Inti + Predikat Inti (+ Objek Inti)",
    heroConceptSubtitle:
      "Coret semua Keterangan (di, pada, karena, meskipun), klausa perluasan ('yang ...'), dan aposisi di antara dua koma!",
    introParagraphs: [
      "Inti kalimat adalah satuan struktur terkecil yang mewakili gagasan utama sebuah kalimat panjang, yang sekurang-kurangnya terdiri atas Subjek (S) inti dan Predikat (P) inti, serta Objek (O) inti apabila predikatnya berupa kata kerja transitif aktif.",
      "Soal inti kalimat di UTBK-SNBT sengaja menyajikan kalimat sepanjang 3–4 baris yang dipenuhi anak kalimat perluasan ('yang...'), keterangan waktu/tempat/cara, dan rincian contoh. Kunci utamanya adalah memangkas seluruh hiasan kalimat tersebut hingga tersisa tulang punggung S–P(-O).",
    ],
    sections: [
      {
        heading: "1. Tiga Langkah Memangkas Kalimat Panjang",
        body: "Terapkan algoritma eliminasi tiga langkah berikut setiap kali bertemu soal Inti Kalimat:",
        bullets: [
          "Langkah 1 (Hapus Anak Kalimat & Keterangan): Coret bagian yang diawali kata depan/konjungsi seperti 'Meskipun...', 'Di tengah...', 'Menurut...', 'Berdasarkan...', 'Untuk...'.",
          "Langkah 2 (Hapus Perluasan 'yang'): Semua klausa yang diawali kata 'yang' hanyalah penjelas (atribut) bagi kata di depannya. Coret mulai dari kata 'yang' sampai batas sebelum predikat utama.",
          "Langkah 3 (Ubah Pasif ke Aktif bila Perlu): Jika kalimat asli berpola pasif ('Rencana itu disetujui oleh pemerintah') dan tidak ada di opsi, cari bentuk aktif setaranya ('Pemerintah menyetujui rencana itu').",
        ],
        exampleBox: {
          wrong: "Mengambil rincian di dalam anak kalimat 'Meskipun cuaca buruk...' sebagai inti kalimat.",
          right: "Meskipun cuaca sangat buruk sejak pagi hari, [para petani] [mulai menerapkan] [metode pertanian] ramah lingkungan → Inti: Para petani mulai menerapkan metode pertanian.",
          note: "Anak kalimat konsesif di awal langsung dicoret; ambil S (para petani) + P (mulai menerapkan) + O (metode pertanian).",
        },
      },
      {
        heading: "2. Kasus Khusus: Predikat Pasif di Awal ('Diperkirakan bahwa...')",
        body: "Jika kalimat diawali verba pasif seperti 'Diperkirakan bahwa X akan meningkat', maka klausa 'bahwa X akan meningkat' berfungsi sebagai subjek/isi perkiraan yang wajib dipertahankan dalam inti kalimat.",
      },
    ],
    examTip:
      "Jangan pernah memilih opsi jawaban Inti Kalimat yang masih memuat kata 'karena', 'meskipun', 'seperti', atau rincian contoh di dalam kurung!",
  },
  {
    id: "pbm-08",
    orderNumber: 8,
    topicKey: "08. Pola Kalimat (S-P-O-Pel-K) & Kesamaan Pola",
    title: "Pola Kalimat (S-P-O-Pel-K) & Kesamaan Pola",
    chapterTitle: "Sintaksis, Struktur, & Kalimat Efektif",
    summary:
      "Cara membedakan Subjek, Predikat, Objek, Pelengkap, dan Keterangan, serta strategi mencari kalimat dengan pola sintaksis yang identik.",
    heroConceptTitle: "Bedah S – P – O – Pel – K",
    heroConceptFormula: "Objek (bisa jadi S pasif)  ≠  Pelengkap (tidak bisa dipasifkan)",
    heroConceptSubtitle:
      "Keterangan bersifat fleksibel (bisa dipindah ke awal/akhir kalimat) dan umumnya diawali kata depan (di, ke, dari, pada, secara, dengan).",
    introParagraphs: [
      "Analisis pola kalimat (S-P-O-Pel-K) menuntut kemampuan mengenali jabatan setiap frasa di dalam kalimat. Soal tipe ini biasanya menanyakan fungsi suatu frasa, pola lengkap kalimat, atau meminta kamu memilih satu kalimat di antara opsi A–E yang memiliki pola persis sama dengan kalimat soal.",
      "Tantangan terbesar peserta SNBT adalah membedakan antara Objek (O), Pelengkap (Pel), dan Keterangan (K) karena ketiganya sering berada di sebelah kanan Predikat.",
    ],
    sections: [
      {
        heading: "1. Cara Cepat Membedakan S, P, O, Pel, dan K",
        body: "Gunakan ciri penguji sintaksis berikut untuk menentukan jabatan unsur kalimat secara akurat:",
        bullets: [
          "Subjek (S): Jawaban atas 'Siapa/Apa yang P?'. Berupa nomina/frasa nominal dan TIDAK diawali preposisi (di, pada, bagi, dalam).",
          "Predikat (P): Inti tindakan/keadaan. Umumnya berupa verba (meN-, ber-, di-, ter-) atau kopula (adalah, merupakan, ialah).",
          "Objek (O): Muncul langsung setelah verba aktif transitif (meN-) tanpa preposisi, dan DAPAT menjadi Subjek ketika kalimat diubah menjadi pasif (di-).",
          "Pelengkap (Pel): Muncul setelah verba intransitif (ber-, ter-, menjadi, merupakan) atau setelah Objek, dan TIDAK DAPAT menjadi Subjek kalimat pasif.",
          "Keterangan (K): Diawali preposisi (di, ke, dari, pada, dalam, untuk, karena, dengan, berdasarkan) dan posisinya dapat dipindah ke depan Subjek.",
        ],
        exampleBox: {
          wrong: "Kemampuan literasi digital (S) merupakan (P) keterampilan penting (Objek).",
          right: "Kemampuan literasi digital (S) merupakan (P) keterampilan penting (Pelengkap).",
          note: "Setelah kata 'merupakan', 'adalah', atau 'menjadi', unsur yang mengikutinya selalu berfungsi sebagai Pelengkap (Pel), bukan Objek!",
        },
      },
      {
        heading: "2. Strategi Menjawab Soal 'Kesamaan Pola Kalimat'",
        body: "Ketika mencari kalimat yang sepola (mis. S–P–O–K), cek terlebih dahulu posisi Keterangan (apakah di awal K–S–P atau di akhir S–P–K) dan jenis Predikatnya (apakah transitif berobjek S–P–O atau berpelengkap S–P–Pel) untuk langsung mengeliminasi 3–4 opsi.",
      },
    ],
    examTip:
      "Jika frasa diawali kata depan (di, pada, dalam, untuk, dengan, melalui, berdasarkan), jabatan sintaksisnya 99% adalah Keterangan (K)!",
  },
  {
    id: "pbm-09",
    orderNumber: 9,
    topicKey: "09. Kalimat Efektif & Penyuntingan",
    title: "Kalimat Efektif & Penyuntingan",
    chapterTitle: "Sintaksis, Struktur, & Kalimat Efektif",
    summary:
      "Enam syarat kalimat efektif: kelengkapan S-P, kehematan kata (anti-pleonasme), kesejajaran bentuk (paralelisme), ketepatan nalar, dan kejelasan rujukan.",
    heroConceptTitle: "6 Syarat Kalimat Efektif",
    heroConceptFormula: "S-P Jelas + Hemat Kata + Paralel + Logis + Baku",
    heroConceptSubtitle:
      "Hindari preposisi di depan Subjek ('Bagi peserta...', 'Dalam penelitian ini membahas...') dan penanda jamak ganda ('banyak para...').",
    introParagraphs: [
      "Kalimat efektif adalah kalimat yang mampu menyampaikan gagasan penulis secara tepat, jelas, hemat, dan tidak menimbulkan tafsir ganda bagi pembaca. Dalam subtes PBM, kalimat tidak efektif merupakan salah satu materi dengan porsi soal terbanyak.",
      "Mayoritas ketidakefektifan kalimat pada soal UTBK bukan disebabkan oleh kalimat yang terlalu panjang, melainkan oleh cacat struktur tersembunyi: hilangnya Subjek akibat kata depan di awal kalimat, pemborosan kata bersinonim (pleonasme), atau ketidaksejajaran imbuhan pada perincian.",
    ],
    sections: [
      {
        heading: "1. Tiga Jebakan Utama Kalimat Tidak Efektif",
        body: "Periksa tiga titik rawan ini setiap kali diminta mencari atau memperbaiki kalimat tidak efektif:",
        bullets: [
          "Subjek Hilang karena Preposisi: 'Dalam rapat itu membahas anggaran' atau 'Bagi seluruh peserta diharapkan hadir'. Perbaikan: hapus kata 'Dalam'/'Bagi' ATAU ubah predikatnya menjadi pasif ('Dalam rapat itu dibahas anggaran').",
          "Pemborosan Kata & Jamak Ganda (Pleonasme): Hindari 'banyak para pengguna', 'sejumlah faktor-faktor', 'saling bantu-membantu', 'agar supaya', 'adalah merupakan', 'demi untuk'.",
          "Ketidaksejajaran (Non-Paralel): Jika unsur perincian pertama memakai verba 'meN-', unsur berikutnya juga harus memakai 'meN-' (mis. 'mengumpulkan, mengolah, dan menyajikan data', bukan 'pengumpulan, mengolah, dan disajikan').",
        ],
        exampleBox: {
          wrong: "Dari hasil penelitian sejumlah lembaga menunjukkan bahwa banyak para pengguna internet belum teredukasi.",
          right: "Hasil penelitian sejumlah lembaga menunjukkan bahwa banyak pengguna internet belum teredukasi.",
          note: "Hapus 'Dari' agar Subjek 'Hasil penelitian...' jelas, dan hapus kata 'para' setelah 'banyak' agar tidak terjadi jamak ganda.",
        },
      },
      {
        heading: "2. Kelogisan Makna Kalimat",
        body: "Pastikan pelaku tindakan logis secara nalar. Misalnya: 'Waktu dan tempat kami persilakan' (tidak logis karena yang dipersilakan adalah pembicara/Bapak/Ibu, bukan waktu dan tempat).",
      },
    ],
    examTip:
      "Jika kalimat diawali kata 'Dalam...', 'Pada...', 'Dari...', 'Bagi...', atau 'Menurut...' lalu langsung diikuti kata kerja aktif 'meN-' (menunjukkan, membahas, menjelaskan) tanpa koma, kalimat tersebut PASTI tidak bersubjek!",
  },
  {
    id: "pbm-10",
    orderNumber: 10,
    topicKey: "10. Hubungan Kata (Analogi Kontekstual)",
    title: "Hubungan Kata (Analogi Kontekstual)",
    chapterTitle: "Semantik, Wacana, & Gagasan Utama",
    summary:
      "Menentukan kesepadanan relasi makna antar-pasangan kata (alat-fungsi, sebab-akibat, bagian-keseluruhan, wadah-isi, konsep-prinsip) dalam konteks kalimat.",
    heroConceptTitle: "Metode Kalimat Jembatan Analogi",
    heroConceptFormula: "[Kata A] memiliki relasi spesifik [...] terhadap [Kata B]",
    heroConceptSubtitle:
      "Susun kalimat penghubung yang spesifik dan perhatikan urutan arah relasinya (kiri ke kanan jangan terbalik!).",
    introParagraphs: [
      "Soal Hubungan Kata (Analogi Kontekstual) menguji kemampuan penalaran semantik: bagaimana kamu memetakan jenis relasi logis antara dua konsep di dalam kalimat stimulus, lalu menerapkan pola relasi yang persis sama pada pasangan konsep kedua.",
      "Kesalahan paling umum adalah memilih opsi hanya karena bidang temanya mirip dengan kata di soal. Padahal, yang dicari dalam analogi bukanlah kemiripan topik, melainkan kesetaraan hubungan fungsional dan urutan kelas katanya.",
    ],
    sections: [
      {
        heading: "1. Pola Relasi Analogi yang Paling Sering Muncul",
        body: "Kenali tipe-tipe hubungan logis standar berikut untuk mempercepat pembuatan kalimat jembatan:",
        bullets: [
          "Wadah / Sumber dan Isinya: Ensiklopedia menyimpan pengetahuan ↔ Arsip menyimpan dokumen.",
          "Alat Ukur dan Besaran yang Diukur: Termometer mengukur suhu ↔ Higrometer mengukur kelembapan udara.",
          "Tindakan Pencegahan dan Risiko yang Dicegah: Konservasi energi bertujuan mengurangi pemborosan energi.",
          "Bagian dan Keseluruhan (Meronimi): Bab adalah bagian dari buku ↔ Adegan adalah bagian dari drama.",
          "Sebab dan Akibat / Gejala dan Penanganan: Infeksi diatasi dengan antibiotik ↔ Dehidrasi diatasi dengan rehidrasi cairan.",
        ],
        exampleBox: {
          wrong: "Memilih 'Arsip : Perpustakaan' untuk analogi 'Ensiklopedia : Pengetahuan'.",
          right: "Ensiklopedia : Pengetahuan = Arsip : Dokumen (keduanya berelasi 'tempat penyimpanan : informasi/bahan yang disimpan di dalamnya').",
          note: "Perpustakaan adalah gedung fisik, sedangkan isi yang disimpan di dalam arsip adalah dokumen.",
        },
      },
      {
        heading: "2. Jaga Urutan Arah dan Kelas Kata",
        body: "Jika pasangan pertama berpola [Kata Benda Alat : Kata Benda Hasil], maka pasangan kedua juga harus berpola [Kata Benda Alat : Kata Benda Hasil], tidak boleh terbalik menjadi [Hasil : Alat].",
      },
    ],
    examTip:
      "Buat satu kalimat pendek yang menghubungkan Kata 1 dan Kata 2 (mis. 'A berfungsi untuk mengukur B'). Jika ada dua opsi yang cocok, persempit kalimat jembatannya dengan menyertakan sifat fisik/abstraknya!",
  },
  {
    id: "pbm-11",
    orderNumber: 11,
    topicKey: "11. Tema, Topik, dan Judul Bacaan",
    title: "Tema, Topik, dan Judul Bacaan",
    chapterTitle: "Semantik, Wacana, & Gagasan Utama",
    summary:
      "Membedakan cakupan Tema (umum), Topik (fokus spesifik), dan Judul (frasa ringkas + kaidah huruf kapital EYD V), serta memprediksi paragraf lanjutan.",
    heroConceptTitle: "Piramida Cakupan Wacana",
    heroConceptFormula: "Tema (Payung Umum)  ›  Topik (Fokus Bahasan)  ›  Judul (Nama Spesifik)",
    heroConceptSubtitle:
      "Judul yang baik berbentuk frasa (bukan kalimat lengkap), mewakili seluruh paragraf, dan mematuhi kapitalisasi EYD V.",
    introParagraphs: [
      "Dalam analisis wacana PBM, Tema, Topik, dan Judul sering dianggap sama, padahal ketiganya memiliki tingkat kekhususan yang berbeda. Tema adalah gagasan dasar yang paling umum (mis. 'Teknologi dan Pendidikan'), Topik adalah pokok pembicaraan yang lebih terfokus (mis. 'Pemanfaatan AI dan Sikap Kritis Siswa'), sedangkan Judul adalah kepala karangan spesifik yang mewakili keseluruhan isi bacaan.",
      "Selain menanyakan isi judul, PBM juga sering menguji penulisan huruf kapital pada judul sesuai EYD V serta kemampuan memprediksi topik paragraf berikutnya berdasarkan kalimat penutup paragraf terakhir.",
    ],
    sections: [
      {
        heading: "1. Syarat Judul yang Tepat & Kaidah Kapitalisasi Judul (EYD V)",
        body: "Saat memilih judul bacaan atau mengecek ejaan judul, pastikan dua syarat ini terpenuhi:",
        bullets: [
          "Cakupan Isi: Judul harus memayungi paragraf awal hingga akhir. Hindari opsi judul yang hanya menyebutkan contoh di satu paragraf (terlalu sempit) atau keluar dari bahasan teks (terlalu luas).",
          "Aturan Huruf Kapital Judul: Huruf pertama setiap kata dalam judul ditulis kapital, KECUALI kata tugas (kata depan & kata hubung) seperti: di, ke, dari, pada, dalam, untuk, bagi, terhadap, sebagai, tentang, dengan, dan, atau, tetapi, yang—asalkan kata tugas tersebut TIDAK terletak di awal judul.",
        ],
        exampleBox: {
          wrong: "Strategi Belajar Efektif Untuk Meraih PTN Impian Di Era Digital",
          right: "Strategi Belajar Efektif untuk Meraih PTN Impian di Era Digital",
          note: "Kata tugas 'untuk' dan 'di' yang berada di tengah judul wajib ditulis dengan huruf kecil semua.",
        },
      },
      {
        heading: "2. Memprediksi Topik Paragraf Selanjutnya",
        body: "Untuk menjawab soal 'Apabila penulis menambahkan satu paragraf lanjutan...', fokuslah pada KALIMAT TERAKHIR paragraf penutup. Paragraf baru harus menjadi kelanjutan logis dari kalimat terakhir tersebut (misalnya jika kalimat terakhir menyebut perlunya kebijakan perbaikan, maka paragraf berikutnya membahas contoh/langkah kebijakan tersebut).",
      },
    ],
    examTip:
      "Jangan memilih judul hanya karena mengandung kata yang sering diulang di paragraf pertama; cek apakah kata kunci di paragraf terakhir juga sudah terwakili oleh judul tersebut!",
  },
  {
    id: "pbm-12",
    orderNumber: 12,
    topicKey: "12. Gagasan Pokok, Ide Utama, & Pikiran Utama",
    title: "Gagasan Pokok, Ide Utama, & Pikiran Utama",
    chapterTitle: "Semantik, Wacana, & Gagasan Utama",
    summary:
      "Menemukan gagasan pokok/ide utama paragraf dan pikiran utama kalimat dengan membedakan kalimat utama dari kalimat penjelas.",
    heroConceptTitle: "Rumus Cepat Gagasan Pokok",
    heroConceptFormula: "Gagasan Pokok = Inti dari Kalimat Utama (Awal / Akhir / Awal+Akhir)",
    heroConceptSubtitle:
      "Gagasan pokok bukan sekadar pernyataan yang benar menurut teks, melainkan pernyataan payung yang dijelaskan oleh kalimat-kalimat lainnya.",
    introParagraphs: [
      "Gagasan pokok, ide utama, pikiran utama, dan pokok pikiran adalah empat istilah yang merujuk pada konsep yang sama: inti persoalan yang mendasari pengembangan sebuah paragraf. Setiap paragraf yang baik hanya memiliki satu gagasan pokok yang dituangkan di dalam kalimat utama.",
      "Mengapa banyak peserta terkecoh pada soal gagasan pokok? Karena pembuat soal sering meletakkan pernyataan fakta yang 100% benar menurut bacaan di opsi pengecoh, padahal pernyataan tersebut hanyalah kalimat penjelas (contoh, data angka, atau rincian kasus), bukan gagasan payungnya.",
    ],
    sections: [
      {
        heading: "1. Cara Menemukan Kalimat Utama dalam 15 Detik",
        body: "Jangan membaca berulang-ulang seluruh paragraf. Periksa hubungan antara Kalimat (1), Kalimat (2), dan Kalimat Terakhir:",
        bullets: [
          "Cek Kalimat (2): Jika Kalimat (2) memiliki kata rujukan ('Hal ini...', 'Kondisi tersebut...', 'Upaya itu...') atau langsung merinci contoh/data dari Kalimat (1), maka Kalimat (1) PASTI adalah Kalimat Utama (Paragraf Deduktif).",
          "Cek Kalimat Terakhir: Jika kalimat terakhir diawali simpulan ('Oleh karena itu,', 'Dengan demikian,', 'Jadi,'), periksa apakah ia menyimpulkan rincian sebelumnya (Induktif) atau menegaskan ulang Kalimat (1) (Campuran).",
          "Hati-hati pola Kontras di Kalimat (2): Jika Kalimat (1) hanya pengantar umum lalu Kalimat (2) diawali 'Namun,' atau 'Akan tetapi,' yang diikuti penjelasan di kalimat (3)–(5), maka inti bahasan berpusat pada gagasan setelah kata 'Namun' tersebut.",
        ],
        exampleBox: {
          wrong: "Memilih opsi yang memuat angka statistik spesifik atau nama lokasi contoh sebagai gagasan pokok.",
          right: "Merangkum subjek dan predikat dari kalimat utama menjadi satu pernyataan umum yang mencakup seluruh kalimat penjelas.",
          note: "Kalimat yang berisi angka statistik hampir selalu berfungsi sebagai kalimat penjelas/bukti.",
        },
      },
      {
        heading: "2. Empat Ciri Opsi Pengecoh Gagasan Pokok",
        body: "Eliminasi opsi jawaban yang memiliki salah satu dari empat ciri berikut: (1) Terlalu sempit (hanya mengutip 1 kalimat penjelas), (2) Terlalu luas (melampaui isi paragraf), (3) Bertentangan dengan teks, atau (4) Menggunakan kata mutlak yang tidak ada di bacaan.",
      },
    ],
    examTip:
      "Tanyakan pada dirimu: 'Apakah kalimat-kalimat lain di paragraf ini sedang menjelaskan opsi ini?' Jika ya, itulah Gagasan Pokok yang benar!",
  },
];

// Generator untuk membuat SubMaterialLesson terstruktur bagi LBI dan LBE
function createLesson(
  subtest: SnbtSubtestCode,
  orderNumber: number,
  topicKey: string,
  chapterTitle: string,
  heroFormula: string,
  summary: string,
  intro1: string,
  intro2: string,
  sec1Heading: string,
  sec1Body: string,
  sec1Bullets: ReadonlyArray<string>,
  sec2Heading: string,
  sec2Body: string,
  sec2Bullets: ReadonlyArray<string>,
  examTip: string,
): SubMaterialLesson {
  const cleanTitle = topicKey.replace(/^\d+\.\s*/, "");
  return {
    id: `${subtest.toLowerCase()}-${String(orderNumber).padStart(2, "0")}`,
    orderNumber,
    topicKey,
    title: cleanTitle,
    chapterTitle,
    summary,
    heroConceptTitle: `Konsep Inti ${subtest} — ${cleanTitle}`,
    heroConceptFormula: heroFormula,
    heroConceptSubtitle: summary,
    introParagraphs: [intro1, intro2],
    sections: [
      {
        heading: sec1Heading,
        body: sec1Body,
        bullets: sec1Bullets,
      },
      {
        heading: sec2Heading,
        body: sec2Body,
        bullets: sec2Bullets,
      },
    ],
    examTip,
  };
}

const LBI_LESSONS: ReadonlyArray<SubMaterialLesson> = [
  createLesson(
    "LBI",
    1,
    "01. Kompilasi Pemahaman Bacaan",
    "Gagasan Utama & Struktur Paragraf",
    "Ide Pokok + Fakta Tersurat/Tersirat + Simpulan + Makna Kontekstual",
    "Latihan terpadu membaca wacana panjang Saintek & Soshum untuk memetakan ide pokok, fakta, dan simpulan.",
    "Literasi dalam Bahasa Indonesia (LBI) menguji kemampuan memahami, menggunakan, mengevaluasi, dan merefleksikan berbagai jenis teks untuk menyelesaikan masalah. Wacana LBI di SNBT mencakup tema Saintek (biologi, kesehatan, lingkungan, teknologi) dan Soshum (ekonomi, sosial, budaya, sejarah).",
    "Pada sub-materi kompilasi ini, kamu akan berlatih menghadapi lima tipe pertanyaan utama yang selalu muncul dalam satu wacana: gagasan utama, informasi tersurat, informasi tersirat, simpulan logis, dan makna istilah dalam konteks kalimat.",
    "1. Strategi Membaca Aktif (Question-First Reading)",
    "Hindari membaca wacana panjang dari awal sampai akhir tanpa tujuan. Gunakan langkah berikut:",
    [
      "Baca kalimat pertanyaan terlebih dahulu untuk mengidentifikasi kata kunci (keyword) yang dicari.",
      "Lakukan skimming (membaca cepat kalimat awal/akhir paragraf) untuk soal ide pokok dan simpulan.",
      "Lakukan scanning (memindai kata kunci/angka/nama) untuk soal fakta tersurat dan pernyataan sesuai teks.",
    ],
    "2. Menafsirkan Makna Istilah Kontekstual",
    "Ketika ditanya makna istilah ilmiah atau ungkapan (seperti 'gaya hidup sedenter' atau 'ekonomi sirkular'), perhatikan kalimat penjelas tepat sebelum dan sesudah istilah tersebut muncul di dalam paragraf.",
    [
      "Cari petunjuk definisi langsung ('yaitu', 'yakni', 'merupakan') atau petunjuk sebab-akibat di sekitarnya.",
      "Uji opsi jawaban dengan menggantikannya ke dalam kalimat asli.",
    ],
    "Jangan menjawab berdasarkan opini pribadi di luar teks; setiap jawaban LBI yang benar selalu memiliki bukti kalimat di dalam bacaan.",
  ),
  createLesson(
    "LBI",
    2,
    "02. Paragraf Deduktif, Induktif, & Campuran",
    "Gagasan Utama & Struktur Paragraf",
    "Deduktif (Awal) | Induktif (Akhir) | Campuran (Awal & Akhir)",
    "Mengenali letak kalimat utama dan pola pengembangan paragraf umum-khusus maupun khusus-umum.",
    "Setiap paragraf eksposisi atau argumentasi dikembangkan berdasarkan satu kalimat utama yang didukung oleh beberapa kalimat penjelas. Letak kalimat utama menentukan jenis pola pengembangan paragraf tersebut.",
    "Di UTBK-SNBT, pengenalan jenis paragraf membantu kamu menemukan ide pokok tiga kali lebih cepat tanpa harus terjebak pada rincian contoh atau data statistik.",
    "1. Tiga Pola Utama Letak Kalimat Utama",
    "Bedakan ketiga pola berikut berdasarkan posisi pernyataan paling umum:",
    [
      "Paragraf Deduktif (Umum → Khusus): Kalimat utama berada di awal paragraf, diikuti kalimat penjelas berupa rincian, bukti, atau contoh.",
      "Paragraf Induktif (Khusus → Umum): Diawali uraian fakta/peristiwa khusus dan ditutup dengan kalimat simpulan di akhir paragraf (sering ditandai 'Oleh karena itu,', 'Dengan demikian,').",
      "Paragraf Campuran (Deduktif-Induktif): Kalimat utama dinyatakan di awal paragraf lalu ditegaskan kembali dengan redaksi berbeda pada kalimat terakhir.",
    ],
    "2. Ciri Kalimat Penjelas",
    "Kalimat penjelas tidak dapat berdiri sendiri dan biasanya memuat:",
    [
      "Kata rujukan ('ini', 'itu', 'tersebut') yang mengacu pada kalimat pertama.",
      "Data angka, persentase, tahun, nama lembaga, atau rincian contoh ('seperti', 'antara lain').",
    ],
    "Jika kalimat kedua diawali kata rujukan 'Hal tersebut...' atau 'Kondisi ini...', maka kalimat pertama hampir pasti adalah kalimat utamanya (Deduktif).",
  ),
  createLesson(
    "LBI",
    3,
    "03. Hubungan Antarparagraf (Bagian 1)",
    "Gagasan Utama & Struktur Paragraf",
    "Sebab-Akibat | Masalah-Solusi | Pertentangan | Perincian",
    "Menganalisis koherensi logis antara satu paragraf dan paragraf berikutnya dalam wacana multi-paragraf.",
    "Dalam teks panjang yang terdiri atas 3–5 paragraf, setiap paragraf memiliki peran struktural terhadap paragraf lainnya. Soal hubungan antarparagraf menguji bagaimana gagasan di Paragraf A dilanjutkan, diperinci, dipertentangkan, atau diberi solusi di Paragraf B.",
    "Untuk menjawabnya secara cepat, kamu cukup membandingkan gagasan utama Paragraf pertama dan gagasan utama Paragraf kedua (atau membaca kalimat terakhir paragraf sebelumnya dan kalimat pertama paragraf sesudahnya).",
    "1. Pola Hubungan Antarparagraf yang Sering Diujikan",
    "Kenali empat relasi utama antarparagraf berikut:",
    [
      "Masalah – Solusi: Paragraf sebelumnya memaparkan ancaman/kendala, sedangkan paragraf berikutnya menyajikan langkah penanganan atau inovasi.",
      "Sebab – Akibat: Paragraf pertama menguraikan pemicu fenomena, lalu paragraf kedua menjabarkan dampak yang ditimbulkan.",
      "Umum – Khusus (Perincian): Paragraf pertama memperkenalkan konsep besar, lalu paragraf kedua merinci tahapan atau contoh kasusnya.",
      "Pertentangan / Kontras: Paragraf kedua diawali penanda kontras ('Namun,', 'Di sisi lain,') yang meninjau sudut pandang berbeda dari paragraf pertama.",
    ],
    "2. Menentukan Fungsi Kalimat di Dalam Paragraf",
    "Selain antarparagraf, cermati pula bagaimana kalimat ketiga atau terakhir di dalam satu paragraf merangkum dampak atau menyimpulkan rincian pada kalimat sebelumnya.",
    [
      "Perhatikan kata penghubung antarkalimat sebagai kompas penunjuk relasi.",
    ],
    "Rumus cepat: baca kalimat pertama dari kedua paragraf yang ditanyakan, lalu hubungkan keduanya dengan kata 'karena', 'sehingga', 'namun', atau 'contohnya'.",
  ),
  createLesson(
    "LBI",
    4,
    "04. Hubungan Antarparagraf & Prediksi (Bagian 2)",
    "Gagasan Utama & Struktur Paragraf",
    "Kalimat Akhir Paragraf N  →  Topik Paragraf N+1",
    "Memprediksi gagasan paragraf selanjutnya dan mengevaluasi kesinambungan alur argumen penulis.",
    "Bagian kedua dari materi hubungan antarparagraf ini berfokus pada keterampilan memprediksi arah pengembangan wacana (paragraph prediction) serta mengidentifikasi jembatan transisi antar-bagian teks.",
    "Ketika penulis menutup paragraf terakhir dengan sebuah isu baru, rekomendasi kebijakan, atau pertanyaan terbuka, paragraf selanjutnya secara logis harus mengupas tuntas isu penutup tersebut.",
    "1. Teknik Memprediksi Paragraf Berikutnya",
    "Gunakan aturan 'Ekor ke Kepala' (Tail-to-Head Transition):",
    [
      "Baca dengan cermat 1–2 kalimat terakhir pada paragraf paling akhir.",
      "Identifikasi subjek atau rekomendasi baru yang baru saja disinggung tetapi belum sempat dijelaskan rinciannya.",
      "Pilih opsi jawaban yang membahas rincian/mekanisme dari gagasan kalimat terakhir tersebut.",
    ],
    "2. Menghindari Opsi Pengecoh Prediksi",
    "Eliminasi opsi yang:",
    [
      "Mengulang topik yang sudah selesai dibahas di paragraf 1 atau 2.",
      "Melompat ke topik yang sama sekali tidak memiliki kaitan dengan kalimat penutup.",
    ],
    "Kalimat terakhir paragraf penutup adalah kunci 100% untuk menjawab soal prediksi paragraf berikutnya!",
  ),
  createLesson(
    "LBI",
    5,
    "05. Kesimpulan & Ringkasan Logis",
    "Simpulan, Ringkasan, & Jenis Teks",
    "Ringkasan = Ide Pokok P1 + P2 + P3  |  Simpulan = Sintesis Logis",
    "Membedakan cara menyusun ringkasan (rangkuman berurutan) dan kesimpulan (sintesis akhir) dari teks.",
    "Meskipun sering dianggap serupa, Kesimpulan (Simpulan) dan Ringkasan (Rangkuman) memiliki perbedaan mendasar. Ringkasan adalah penyajian singkat yang menggabungkan gagasan utama tiap paragraf secara berurutan, sedangkan Kesimpulan adalah pendapat akhir yang ditarik secara logis dari hubungan fakta-fakta di dalam teks.",
    "Dalam UTBK-SNBT, soal simpulan menuntut kamu memilih pernyataan yang merangkul benang merah keseluruhan bacaan tanpa menambahkan klaim di luar teks.",
    "1. Syarat Simpulan yang Sah",
    "Pastikan simpulan yang kamu pilih memenuhi kriteria berikut:",
    [
      "Mencakup seluruh premis utama bacaan, bukan hanya menyalin satu kalimat dari paragraf pertama.",
      "Tidak menggunakan kata mutlak ('selalu', 'pasti semua', 'satu-satunya') jika teks hanya menyebutkan kecenderungan.",
      "Menunjukkan hubungan sebab-akibat atau solusi terpadu yang didukung oleh data di dalam teks.",
    ],
    "2. Cara Menyusun Ringkasan Wacana",
    "Untuk soal ringkasan:",
    [
      "Ambil ide pokok Paragraf 1 + ide pokok Paragraf 2 + ide pokok Paragraf 3.",
      "Pilih opsi yang memuat seluruh ide pokok tersebut secara proporsional dan berurutan.",
    ],
    "Jika sebuah opsi simpulan hanya membahas isi Paragraf 1 dan mengabaikan Paragraf 2–3, opsi tersebut terlalu sempit!",
  ),
  createLesson(
    "LBI",
    6,
    "06. Simpulan Tersirat & Rangkuman Wacana",
    "Simpulan, Ringkasan, & Jenis Teks",
    "Premis Teks A + Premis Teks B  →  Simpulan Tersirat (Inferensi)",
    "Menarik inferensi logis dari informasi yang tidak tertulis secara harfiah namun pasti benar menurut bacaan.",
    "Simpulan tersirat (inferensi) mengharuskan pembaca menghubungkan dua atau lebih fakta di dalam teks untuk menghasilkan satu pemahaman baru yang logis. Informasi ini tidak ditulis kata demi kata secara eksplisit, tetapi merupakan konsekuensi langsung dari pernyataan penulis.",
    "Latihan pada bagian kedua ini mempertajam kemampuan kamu membedakan inferensi yang sah dari asumsi liar (over-inference).",
    "1. Membedakan Inferensi Sah vs Asumsi Berlebihan",
    "Perhatikan batas bukti tekstual:",
    [
      "Inferensi Sah: Jika teks menyebut 'mekanisme cap-and-trade memperbolehkan perusahaan membeli sisa kuota karbon', maka dapat disimpulkan bahwa kuota emisi dapat diperdagangkan antarperusahaan.",
      "Asumsi Berlebihan: Menyimpulkan bahwa suatu negara 'diwajibkan' menjual kredit karbon padahal teks hanya menyebut 'berpeluang memperoleh pendanaan'.",
    ],
    "2. Mengecek Konsistensi Sebab-Akibat",
    "Periksa apakah arah hubungan sebab-akibat pada opsi jawaban tidak dibalik oleh pembuat soal.",
    [
      "Hati-hati terhadap opsi yang membalik pelaku atau membalik syarat kondisi.",
    ],
    "Waspadai kata sifat pembanding ('lebih efektif daripada', 'paling buruk'): jangan dipilih jika teks tidak pernah membandingkan kedua hal tersebut!",
  ),
  createLesson(
    "LBI",
    7,
    "07. Jenis-Jenis Teks & Karakteristik Paragraf",
    "Simpulan, Ringkasan, & Jenis Teks",
    "Eksposisi | Argumentasi | Deskripsi | Narasi | Persuasi",
    "Mengenali tujuan penulisan, nada penulis, gaya bahasa (majas), serta karakteristik struktur berbagai jenis teks.",
    "Setiap teks ditulis dengan tujuan komunikasi tertentu. Mengenali jenis teks (eksposisi, argumentasi, narasi, deskripsi, atau persuasi) serta gaya bahasa yang digunakan penulis membantu kamu memahami sikap penulis terhadap topik yang dibahas.",
    "Selain teks ilmiah populer, LBI SNBT juga menyajikan cuplikan teks sastra atau esai reflektif yang menanyakan fungsi majas (metafora, personifikasi, simile, hiperbola, ironi) dan suasana bacaan.",
    "1. Karakteristik Lima Jenis Teks Utama",
    "Bedakan ciri dominan tiap jenis teks berikut:",
    [
      "Eksposisi: Memaparkan informasi/pengetahuan secara objektif dan netral untuk menambah wawasan pembaca.",
      "Argumentasi: Membuktikan suatu pendapat/klaim dengan dukungan data, fakta, dan alasan logis.",
      "Persuasi: Mengajak atau membujuk pembaca melakukan sesuatu (mengandung kata ajakan/rekomendasi).",
      "Deskripsi & Narasi: Melukiskan objek secara indrawi (deskripsi) atau mengisahkan rangkaian peristiwa berurutan waktu (narasi).",
    ],
    "2. Gaya Bahasa (Majas) dalam Teks LBI",
    "Kenali majas yang sering muncul di soal:",
    [
      "Simile (Perumpamaan): Membandingkan secara eksplisit dengan kata 'seperti', 'ibarat', 'bagaikan', 'laksana'.",
      "Metafora & Personifikasi: Perbandingan langsung tanpa kata pembanding (metafora) atau melekatkan sifat manusia pada benda mati (personifikasi).",
    ],
    "Untuk soal sikap/nada penulis, jika teks menyajikan data ilmiah dan solusi tanpa emosi berlebih, pilih 'objektif, informatif, atau konstruktif'.",
  ),
  createLesson(
    "LBI",
    8,
    "08. Pernyataan Eksplisit (Informasi Tersurat)",
    "Evaluasi Informasi & 5W+1H",
    "Scanning Kata Kunci  →  Verifikasi Kalimat Teks (Parafrase Tepat)",
    "Menemukan fakta tersurat secara presisi pada wacana Saintek dan Soshum melalui teknik pemindaian kata kunci.",
    "Soal pernyataan eksplisit (informasi tersurat) menanyakan fakta yang tertulis langsung di dalam bacaan. Meskipun terlihat mudah, opsi jawaban yang benar jarang menyalin kalimat teks secara mentah, melainkan menggunakan parafrase (pengungkapan ulang dengan sinonim).",
    "Sebaliknya, opsi pengecoh justru sering menggunakan kata-kata yang persis sama dengan teks, tetapi diselipi kata negasi ('tidak', 'tanpa') atau diubah keterangan jumlah/waktunya.",
    "1. Teknik Scanning Cepat 3 Langkah",
    "Temukan letak informasi tersurat dalam waktu kurang dari 30 detik:",
    [
      "Tandai kata benda khusus, istilah teknis, nama tempat, atau angka pada pertanyaan.",
      "Pindai (scan) paragraf yang memuat kata kunci tersebut.",
      "Baca satu kalimat utuh tempat kata kunci berada, lalu cocokkan maknanya dengan kelima opsi.",
    ],
    "2. Mengenali Parafrase yang Akurat",
    "Opsi yang benar menyampaikan makna yang 100% setara:",
    [
      "Misalnya teks menulis 'ketergantungan pada mobil pribadi yang membuat warga minim bergerak', diparafrasekan menjadi 'minim aktivitas fisik akibat ketergantungan pada kendaraan bermotor'.",
    ],
    "Jangan terburu-buru memilih opsi yang kata-katanya paling mirip teks sebelum memeriksa apakah predikat dan keterangannya sesuai!",
  ),
  createLesson(
    "LBI",
    9,
    "09. Pernyataan Sesuai & Tidak Sesuai Teks (Bagian 1)",
    "Evaluasi Informasi & 5W+1H",
    "Verifikasi silang 5 Opsi terhadap Fakta Paragraf 1–4",
    "Menguji kebenaran pernyataan terhadap teks tunggal maupun teks berpasangan (Teks B1 & Teks B2).",
    "Tipe soal 'Manakah pernyataan yang SESUAI / TIDAK SESUAI dengan bacaan?' menuntut ketelitian tinggi karena kamu harus memverifikasi lima klaim sekaligus terhadap isi teks. Di SNBT terbaru, tipe ini juga sering menggunakan dua teks pendek (Teks B1 dan Teks B2) yang membahas tema serupa dari sudut pandang atau kasus berbeda.",
    "Kunci mengerjakan soal ini adalah memprioritaskan pengecekan opsi yang memiliki penanda lokasi paling jelas (nama tokoh, angka persentase, atau istilah unik).",
    "1. Strategi Eliminasi Cepat",
    "Jangan mengecek secara acak. Gunakan urutan ini:",
    [
      "Cari opsi yang memuat angka, persentase, atau nama tokoh (mis. Pak Darmo vs Bu Ratna, atau CRISPR vs Sel Punca) karena paling mudah ditemukan di teks.",
      "Waspadai jebakan 'Tukar Atribut': sifat milik objek A di teks sengaja dilekatkan pada objek B di opsi jawaban.",
      "Perhatikan kata 'KECUALI' atau 'TIDAK SESUAI' pada batang soal agar tidak salah memilih.",
    ],
    "2. Menghadapi Teks Berpasangan (Teks B1 & B2)",
    "Saat membaca dua teks:",
    [
      "Pastikan klaim yang menggabungkan Teks B1 dan B2 benar-benar sesuai untuk masing-masing teks, tidak terbalik.",
    ],
    "Hati-hati dengan jebakan angka: 'mereduksi hingga 60%' tidak sama dengan 'menyisakan 60%'!",
  ),
  createLesson(
    "LBI",
    10,
    "10. Pernyataan Sesuai & Tidak Sesuai Teks (Bagian 2)",
    "Evaluasi Informasi & 5W+1H",
    "Literasi Sains & Sosial Terpadu — Analisis Klaim Presisi",
    "Pendalaman evaluasi kebenaran klaim pada teks ilmiah Saintek dan Soshum setara UTBK-SNBT.",
    "Pada bagian kedua ini, kamu akan berlatih dengan teks-teks berlevel sedikit lebih padat yang menggabungkan mekanisme ilmiah (seperti cara kerja vaksin, fotosintesis, atau geologi) dan kebijakan sosial-ekonomi (seperti proteksionisme perdagangan, inflasi, dan demografi).",
    "Fokuskan perhatian pada hubungan kausalitas (sebab-akibat) dan syarat kondisi ('apabila', 'dalam jangka panjang', 'meskipun') di dalam teks.",
    "1. Mencermati Keterangan Waktu & Syarat Kondisi",
    "Pembuat soal sering mengubah cakupan waktu atau syarat:",
    [
      "Jika teks menyatakan dampak baru terjadi 'dalam jangka panjang', maka opsi yang menyebut dampak terjadi 'secara seketika' adalah TIDAK SESUAI.",
      "Jika teks menyebutkan 'sebagian besar responden', maka opsi yang menulis 'seluruh responden tanpa terkecuali' adalah TIDAK SESUAI.",
    ],
    "2. Verifikasi Hubungan Sebab-Akibat",
    "Pastikan mana yang menjadi pemicu (sebab) dan mana yang menjadi hasil (akibat):",
    [
      "Misalnya: proteksionisme berlebihan memicu perang tarif dan menurunkan efisiensi, bukan meningkatkan efisiensi.",
    ],
    "Lingkari kata pembatas di opsi seperti 'hanya', 'selalu', 'tidak pernah', dan 'seluruh'—opsi dengan kata mutlak ini biasanya salah kecuali teks memang menyatakan demikian.",
  ),
  createLesson(
    "LBI",
    11,
    "11. Memahami 5W + 1H dalam Teks (Bagian 1)",
    "Evaluasi Informasi & 5W+1H",
    "What (Apa) | Who (Siapa) | Where (Di mana) | When (Kapan) | Why (Mengapa) | How (Bagaimana)",
    "Membedah struktur informasi fundamental 5W+1H pada wacana literasi Saintek dan Soshum.",
    "Kerangka 5W + 1H (Apa, Siapa, Di mana, Kapan, Mengapa, dan Bagaimana) adalah fondasi dari seluruh pertanyaan pemahaman bacaan. Di UTBK-SNBT, pertanyaan 'Mengapa' (alasan/penyebab) dan 'Bagaimana' (proses/mekanisme) memiliki bobot kemunculan paling tinggi karena menguji pemahaman mendalam.",
    "Dengan memetakan unsur 5W + 1H saat membaca, kamu dapat langsung mengisolasi kalimat yang menjadi jawaban tanpa terdistraksi oleh kalimat lain.",
    "1. Memetakan Pertanyaan Mengapa (Why) & Bagaimana (How)",
    "Kedua pertanyaan ini menuntut pemahaman proses:",
    [
      "Pertanyaan 'Mengapa' (Why): Cari kalimat yang mengandung penanda kausalitas ('karena', 'sebab', 'akibat', 'dipicu oleh', 'bertujuan untuk').",
      "Pertanyaan 'Bagaimana' (How): Cari urutan tahapan mekanisme ('melalui', 'dengan cara', 'ketika ... maka ...').",
    ],
    "2. Ketepatan Subjek (Who) & Objek Kebijakan (What)",
    "Pada teks Soshum/Ekonomi, perhatikan lembaga atau pelaku yang berwenang:",
    [
      "Bedakan peran bank sentral (otoritas moneter) dari kementerian atau lembaga lainnya sesuai yang tertulis eksplisit di bacaan.",
    ],
    "Pastikan jawabanmu menjawab kata tanya yang tepat: jika ditanya 'Bagaimana mekanisme...', pilih opsi yang menjelaskan proses, bukan sekadar definisi!",
  ),
  createLesson(
    "LBI",
    12,
    "12. Memahami 5W + 1H dalam Teks (Bagian 2)",
    "Evaluasi Informasi & 5W+1H",
    "Analisis Proses Ilmiah & Dampak Sosial-Ekonomi (5W+1H Lanjutan)",
    "Latihan lanjutan membedah kausalitas dan mekanisme pada wacana selang-seling Saintek dan Soshum.",
    "Bagian kedua dari seri 5W + 1H ini melatih kecepatan dan ketepatan kamu berpindah fokus antara teks Sains-Teknologi dan teks Sosial-Humaniora secara selang-seling, persis seperti suasana ujian UTBK-SNBT sesungguhnya.",
    "Cermati bagaimana setiap paragraf menjawab pertanyaan spesifik: Paragraf 1 umumnya menjawab 'Apa' dan 'Mengapa penting', Paragraf 2 menjawab 'Bagaimana mekanismenya', dan Paragraf 3 menjawab 'Apa tantangan atau solusinya'.",
    "1. Mengintegrasikan Informasi Lintas Kalimat",
    "Terkadang jawaban atas 'Mengapa' atau 'Bagaimana' tersebar di dua kalimat berurutan:",
    [
      "Kalimat pertama menyebutkan tindakan (mis. pencatatan transaksi digital otomatis via QRIS), lalu kalimat kedua menyebutkan manfaat lanjutannya (membangun profil kredit UMKM).",
      "Gabungkan kedua kalimat tersebut untuk memilih opsi yang paling utuh.",
    ],
    "2. Manajemen Waktu Membaca",
    "Targetkan waktu pengerjaan maksimal 60–75 detik per soal LBI:",
    [
      "20 detik membaca soal & kata kunci, 30 detik memindai kalimat di teks, dan 20 detik memilih opsi terbaik.",
    ],
    "Jika dua opsi tampak mirip, pilih opsi yang memuat hubungan sebab-akibat paling lengkap sesuai kalimat rujukan di teks.",
  ),
];

const LBE_LESSONS: ReadonlyArray<SubMaterialLesson> = [
  createLesson(
    "LBE",
    1,
    "01. Reading Comprehension Compilation",
    "Main Idea, Theme, & Purpose",
    "Main Focus + Explicit Detail + Inference + Vocabulary + Author's Tone",
    "Comprehensive practice covering the core question types of SNBT English Literacy across Science and Humanities passages.",
    "Literasi dalam Bahasa Inggris (LBE) pada UTBK-SNBT menguji kemampuan memahami teks akademik berbahasa Inggris setara level CEFR B1–B2. Bacaan disajikan dalam bentuk artikel ilmiah populer, ulasan fenomena sosial, atau diskusi multi-perspektif.",
    "Dalam modul kompilasi pembuka ini, kamu akan mempelajari cara membedah satu teks utuh yang mencakup lima tipe pertanyaan inti: fokus utama bacaan (primary focus), informasi spesifik paragraf, inferensi logis (logical inference), kosakata kontekstual (vocabulary in context), dan sikap penulis (author's tone).",
    "1. The 3-Step SNBT English Reading Strategy",
    "Gunakan pendekatan terstruktur agar tidak kehabisan waktu menerjemahkan kata demi kata:",
    [
      "Read the Question Stem First: Identifikasi apakah soal menanyakan gambaran umum (main idea/tone) atau paragraf spesifik ('According to the second paragraph...').",
      "Locate the Evidence Sentence: Pindai kata kunci (seperti 'gut dysbiosis', 'blood-brain barrier', atau 'algorithmic management') di paragraf yang ditunjuk.",
      "Match by Paraphrase, Not Word-Repetition: Jawaban yang benar di LBE selalu menggunakan sinonim/parafrase dari kalimat asli.",
    ],
    "2. Recognizing Common Trap Options",
    "Hindari empat jenis jebakan standar di LBE:",
    [
      "Extreme Modifiers: Opsi yang memuat kata 'completely', 'entirely', 'never', 'only', 'all' hampir selalu salah kecuali teks menyatakan hal mutlak.",
      "Opposite Meaning: Mengambil kata dari teks tetapi membalik maknanya (mis. 'impenetrable' padahal teks menyebut 'breached').",
    ],
    "Jangan panik jika ada 1–2 kosakata sulit; makna kalimat utama tetap bisa ditangkap dari subjek, kata kerja utama, dan konjungsi penghubungnya!",
  ),
  createLesson(
    "LBE",
    2,
    "02. Theme, Main Idea, Moral, & Conclusion",
    "Main Idea, Theme, & Purpose",
    "Main Idea = Topic + Controlling Idea (What the author says about the topic)",
    "Mastering how to identify the overarching theme, central main idea, moral lesson, and logical conclusion of a passage.",
    "Menentukan Main Idea (Gagasan Utama) dan Theme (Tema Umum) adalah keterampilan paling mendasar dalam Literasi Bahasa Inggris. Main Idea adalah klaim utama yang mengikat seluruh paragraf di dalam teks, sedangkan Theme adalah konsep universal yang melatarbelakangi bacaan.",
    "Pada teks naratif atau studi kasus inspiratif (seperti kisah pelestarian budaya atau inovasi komunitas), soal juga dapat menanyakan Moral of the Story (pesan pelajaran) dan Conclusion (simpulan akhir).",
    "1. How to Find the Main Idea Quickly",
    "Perhatikan struktur standar penulisan esai bahasa Inggris:",
    [
      "Check Paragraph 1 (Thesis Statement): Kalimat pertama dan terakhir di paragraf pembuka biasanya memperkenalkan topik dan sudut pandang utama penulis.",
      "Check Topic Sentences of Body Paragraphs: Baca kalimat pertama tiap paragraf berikutnya untuk memastikan opsi pilihanmu mencakup keseluruhan teks, bukan hanya satu paragraf.",
    ],
    "2. Theme vs. Main Idea vs. Moral",
    "Bedakan ketiganya saat memilih opsi:",
    [
      "Theme: Frasa abstrak yang umum (mis. 'Technological advancement and its unintended environmental consequences').",
      "Main Idea: Kalimat lengkap yang merangkum isi spesifik bacaan.",
      "Moral/Lesson: Nilai bijak yang dapat dipetik dari pengalaman tokoh atau kasus di dalam teks.",
    ],
    "Opsi Main Idea yang benar tidak boleh terlalu sempit (hanya membahas 1 paragraf) dan tidak boleh terlalu ekstrem!",
  ),
  createLesson(
    "LBE",
    3,
    "03. Implied Main Idea (Gagasan Tersirat)",
    "Main Idea, Theme, & Purpose",
    "Supporting Details (P1 + P2 + P3)  →  Unstated Central Point",
    "Synthesizing supporting details across paragraphs when the main idea is not stated in a single topic sentence.",
    "Tidak semua bacaan menuliskan gagasan utamanya secara eksplisit dalam satu kalimat pembuka. Pada soal Implied Main Idea (Gagasan Utama Tersirat), penulis menyajikan serangkaian fenomena, bukti penelitian, atau kontras, lalu meminta pembaca merumuskan sendiri benang merahnya.",
    "Untuk menemukan Implied Main Idea, tanyakan: 'Apa satu pesan utama yang ingin dibuktikan penulis melalui seluruh contoh dan data di paragraf-paragraf ini?'",
    "1. Formula Menemukan Implied Main Idea",
    "Gunakan langkah sintesis berikut:",
    [
      "Identifikasi subjek utama yang terus dibahas dari paragraf pertama hingga terakhir (Who or What?).",
      "Identifikasi apa dampak, masalah, atau perubahan utama yang terjadi pada subjek tersebut (What about it?).",
      "Gabungkan keduanya menjadi satu pernyataan umum yang didukung oleh seluruh paragraf.",
    ],
    "2. Cermati Kata Hubung Kontras (However, Yet, Despite)",
    "Dalam teks bahasa Inggris, gagasan inti penulis sering muncul tepat SETELAH kata transisi kontras:",
    [
      "Jika Paragraf 1 menjelaskan manfaat teknologi, lalu Paragraf 2 diawali 'However, this rapid adoption has created...', maka gagasan utama teks mencakup kedua sisi tersebut (manfaat sekaligus risikonya).",
    ],
    "Jika sebuah opsi hanya menyebutkan detail angka dari satu paragraf, itu adalah Supporting Detail, bukan Implied Main Idea!",
  ),
  createLesson(
    "LBE",
    4,
    "04. Restatement & Paraphrasing (Part 1)",
    "Paraphrasing, Inference, & Text Relations",
    "Same Core Meaning + Same Logical Relation (Cause/Contrast/Condition)",
    "Rewriting complex English sentences using different vocabulary and grammar while preserving 100% of the original meaning.",
    "Soal Restatement & Paraphrasing meminta kamu memilih kalimat yang memiliki makna paling setara (closest in meaning) dengan kalimat yang dikutip dari bacaan. Ini adalah salah satu tipe soal paling favorit di LBE UTBK-SNBT.",
    "Kunci utama menjawab soal restatement adalah mempertahankan dua hal: (1) Inti Subjek–Predikat–Objek dan (2) Hubungan logika antar-klausa (apakah sebab-akibat, pertentangan/konsesif, atau syarat).",
    "1. Maintain the Logical Connector",
    "Perhatikan kata hubung pada kalimat asli dan cari padanannya di opsi jawaban:",
    [
      "Contrast/Concession: although / even though / despite / in spite of / while / whereas.",
      "Cause & Effect: because / since / due to / owing to / consequently / as a result / therefore.",
      "Condition: unless (= if not) / provided that / as long as.",
    ],
    "2. Active-Passive & Synonym Substitution",
    "Kalimat restatement yang benar sering melakukan dua transformasi:",
    [
      "Mengganti kata kunci dengan sinonimnya (mis. 'mitigate' → 'reduce/alleviate', 'indispensable' → 'essential').",
      "Mengubah struktur kalimat aktif menjadi pasif (atau sebaliknya) tanpa mengubah pelaku dan sasaran tindakan.",
    ],
    "Cek apakah ada informasi penting yang hilang atau ditambah secara berlebihan; restatement yang tepat tidak boleh mengubah derajat kepastian kalimat asli!",
  ),
  createLesson(
    "LBE",
    5,
    "05. Drawing Conclusions & Logical Inference",
    "Paraphrasing, Inference, & Text Relations",
    "Textual Clues + Strict Logic  =  Valid Inference (No Speculation!)",
    "Drawing evidence-based conclusions and logical inferences from scientific and social science passages.",
    "Soal Inference ('What can be inferred from the passage?', 'It can be logically concluded that...') menguji kemampuan menarik simpulan yang tidak tertulis secara harfiah, tetapi pasti benar berdasarkan bukti di dalam teks.",
    "Berbeda dengan opini bebas, Logical Inference dalam tes standar seperti SNBT bersifat sangat ketat: simpulan harus dapat dibuktikan langsung oleh 1–2 kalimat di dalam bacaan.",
    "1. Ciri Inference yang Benar di UTBK-SNBT",
    "Pilih opsi yang memiliki karakteristik berikut:",
    [
      "Merupakan konsekuensi logis langsung dari fakta di teks (misalnya jika teks menyatakan 'peminjaman buku fisik tetap datar karena pengunjung memakai jurnal digital di laptop', maka inferensinya adalah 'kebiasaan belajar digital membuat perpanjangan jam buka gagal meningkatkan peminjaman buku fisik').",
      "Menggunakan bahasa yang terukur dan hati-hati ('may', 'can', 'tends to', 'suggests', 'is likely to').",
    ],
    "2. Hindari Spekulasi di Luar Teks",
    "Jangan memilih opsi yang:",
    [
      "Membuat prediksi ekstrem di masa depan yang tidak disinggung penulis (mis. 'perpustakaan akan ditutup permanen').",
      "Menyalahkan pihak yang tidak disebutkan di dalam paragraf.",
    ],
    "Dalam soal Inference, opsi yang menggunakan kata 'might', 'can', atau 'likely' jauh lebih sering benar dibandingkan opsi yang menggunakan 'must', 'always', atau 'never'!",
  ),
  createLesson(
    "LBE",
    6,
    "06. Advanced Restatement & Paraphrasing (Part 2)",
    "Paraphrasing, Inference, & Text Relations",
    "Complex Clauses (Not A, but B  |  Double Negation  |  Modifiers)",
    "Mastering advanced sentence restatement involving double negations, restrictive modifiers, and multi-clause academic sentences.",
    "Pada bagian kedua Restatement & Paraphrasing ini, kalimat yang diujikan memiliki struktur akademik yang lebih kompleks: mengandung klausa korelatif ('not a substitute for X, but rather a complement to Y'), negasi ganda ('not uncommon', 'hardly insignificant'), atau klausa partisipatif.",
    "Ketelitian membaca kata pembatas seperti 'not', 'rather than', 'unless', dan 'only when' akan menentukan keberhasilanmu memilih parafrase yang akurat.",
    "1. Membedah Struktur 'Not X, but Y' & 'Rather than'",
    "Perhatikan bagian mana yang ditegaskan dan bagian mana yang ditolak oleh penulis:",
    [
      "Jika kalimat asli berbunyi 'Digital preservation is not a substitute for protecting physical sites, but an insurance policy', maka opsi yang menyatakan 'Digital preservation can replace physical sites' adalah 100% kebalikannya (SALAH).",
      "Pastikan kedua klausa (baik X yang bukan pengganti maupun Y yang menjadi pelengkap) terwakili secara utuh.",
    ],
    "2. Mengurai Double Negation (Negasi Ganda)",
    "Ubah negasi ganda menjadi kalimat positif di kepalamu sebelum melihat opsi:",
    [
      "'not uncommon' = common / frequent.",
      "'cannot survive without X' = requires X to survive / depends on X.",
    ],
    "Potong kalimat panjang menjadi klausa [Sebab/Syarat] dan klausa [Inti], lalu cocokkan keduanya satu per satu dengan opsi A–E!",
  ),
  createLesson(
    "LBE",
    7,
    "07. Relation Between Texts (Hubungan Antar-Teks)",
    "Paraphrasing, Inference, & Text Relations",
    "Text 1 vs. Text 2: Agreement, Disagreement, Example, or Cause-Effect",
    "Comparing and connecting two paired passages (Text 1 & Text 2) on a shared topic.",
    "Soal Paired Passages (Text 1 & Text 2) menyajikan dua teks pendek yang membahas topik serupa. Kamu akan diminta menganalisis hubungan antara Text 1 dan Text 2, titik persamaan keduanya, atau perbedaan sikap kedua penulis.",
    "Kunci utamanya adalah merumuskan 1 kalimat inti untuk Text 1 dan 1 kalimat inti untuk Text 2 segera setelah selesai membaca masing-masing teks.",
    "1. Pola Hubungan Text 1 dan Text 2 yang Umum",
    "Kenali empat pola relasi antar-teks berikut:",
    [
      "General Concept → Specific Case/Application: Text 1 menjelaskan teori/fenomena umum, sedangkan Text 2 memberikan contoh studi kasus nyata.",
      "Problem → Solution / Policy Response: Text 1 memaparkan masalah/ancaman, sedangkan Text 2 membahas solusi atau regulasi untuk mengatasinya.",
      "Opposing Views (Contrast): Text 1 mendukung suatu kebijakan/metode, sedangkan Text 2 mengkritik atau menunjukkan kelemahannya.",
      "Complementary Perspectives: Kedua teks membahas aspek berbeda yang saling melengkapi dari satu fenomena yang sama.",
    ],
    "2. Menjawab Soal 'Both Passages Agree That...'",
    "Untuk soal titik temu kedua teks:",
    [
      "Pilih pernyataan yang terbukti didukung baik di dalam Text 1 maupun di dalam Text 2, bukan pernyataan yang hanya ada di salah satu teks.",
    ],
    "Baca Text 1 lalu langsung jawab soal yang hanya menanyakan Text 1; baru baca Text 2 untuk menjawab soal Text 2 dan soal perbandingan keduanya!",
  ),
  createLesson(
    "LBE",
    8,
    "08. Author Purpose, Tone, & Attitude",
    "Fact, Opinion, & Detailed Information",
    "Tone = Diction (Positive / Neutral-Objective / Critical-Cautionary)",
    "Identifying the author's primary purpose, tone/attitude, potential bias, and intended target audience.",
    "Setiap penulis memilih diksi (pilihan kata) yang mencerminkan tujuan dan sikapnya terhadap topik. Soal Author-Related Questions menanyakan: Mengapa penulis menulis teks ini (Purpose)? Bagaimana nada/sikap penulis (Tone/Attitude)? Dan untuk siapa teks ini ditujukan (Intended Audience)?",
    "Sebagian besar artikel ilmiah populer di SNBT ditulis dengan nada yang terukur dan berbasis bukti, bukan luapan emosi ekstrem.",
    "1. Mengklasifikasikan Author's Tone & Attitude",
    "Gunakan metode Positif (+), Netral (0), atau Negatif (−) berdasarkan kata sifat yang dipakai penulis:",
    [
      "Neutral / Objective / Informative (0): Penulis memaparkan fakta, mekanisme ilmiah, atau dua sisi argumen secara berimbang tanpa memihak.",
      "Supportive / Optimistic / Appreciative (+): Penulis menyoroti keberhasilan inovasi atau manfaat positif suatu pendekatan.",
      "Critical / Cautionary / Concerned (−): Penulis memperingatkan pembaca tentang risiko, dampak buruk, atau kelemahan suatu kebijakan (sering memakai kata 'warn', 'jeopardize', 'overlooked risk').",
    ],
    "2. Menentukan Intended Audience (Target Pembaca)",
    "Hubungkan tingkat teknis bahasa dan topik bacaan dengan kelompok pembacanya:",
    [
      "Teks tentang evaluasi indikator ekonomi makro dan kesejahteraan publik ditujukan bagi 'policymakers, economics students, and informed citizens'.",
      "Hindari opsi audiens yang terlalu sempit/tidak relevan (mis. teknisi reparasi mesin untuk teks kebijakan ekonomi).",
    ],
    "Di UTBK-SNBT, hindari memilih opsi tone yang terlalu kasar atau ekstrem seperti 'hostile', 'furious', 'sarcastic', atau 'indifferent/apathetic'!",
  ),
  createLesson(
    "LBE",
    9,
    "09. Statements: Opinion and Fact",
    "Fact, Opinion, & Detailed Information",
    "Fact = Verifiable Data/Event  |  Opinion = Judgment/Value/Should",
    "Distinguishing objective factual statements from subjective opinions, value judgments, and policy recommendations.",
    "Kemampuan membedakan Fakta (Fact) dan Opini (Opinion) sangat krusial dalam literasi kritis. Fakta adalah pernyataan yang kebenarannya dapat diverifikasi secara objektif melalui data, eksperimen, atau catatan sejarah, sedangkan Opini adalah penilaian subjektif, interpretasi, prediksi masa depan, atau rekomendasi normatif.",
    "Di soal LBE, kamu bisa diminta menunjuk kalimat mana yang merupakan opini penulis, atau menjelaskan mengapa suatu kalimat dikategorikan sebagai opini/fakta.",
    "1. Penanda Bahasa untuk Fakta vs. Opini",
    "Cermati kata kunci penanda di dalam kalimat:",
    [
      "Penanda Fakta (Objective): Tanggal/tahun historis, persentase statistik, hasil pengukuran laboratorium, laporan peristiwa ('In 2024, researchers recorded a 28% decrease...').",
      "Penanda Opini (Subjective/Normative): Kata kerja modal saran/keharusan ('should', 'ought to', 'must'), kata sifat penilaian ('most inspiring', 'unfair', 'reckless', 'best'), atau klaim nilai ('arguably', 'it is essential that').",
    ],
    "2. Hati-Hati dengan 'Quoted Opinion'",
    "Perhatikan perbedaan halus ini:",
    [
      "Bahwa seorang tokoh mengucapkan sesuatu adalah fakta historis, tetapi ISI ucapan yang mengandung kata 'should' atau penilaian nilai tetap merupakan pernyataan normatif/opini.",
    ],
    "Jika sebuah kalimat mengandung kata rekomendasi seperti 'schools should integrate...' atau kata sifat superlatif subjektif, kalimat tersebut adalah Opini!",
  ),
  createLesson(
    "LBE",
    10,
    "10. Statements: True and False",
    "Fact, Opinion, & Detailed Information",
    "Cross-Check Subject + Verb + Modifier against Passage Evidence",
    "Verifying whether specific statements are TRUE or FALSE according to the passage.",
    "Soal True and False Statements ('Which of the following statements is TRUE/FALSE according to the passage?') menguji ketelitian kamu mencocokkan detail teks dengan lima pernyataan di opsi jawaban.",
    "Pembuat soal sering merancang empat pernyataan salah dengan cara mengubah satu kata kunci (misalnya mengubah 'novices' menjadi 'experts', atau mengubah 'increase' menjadi 'decrease') dan menyisakan satu pernyataan yang 100% akurat.",
    "1. Tiga Titik Verifikasi Kalimat",
    "Saat memeriksa setiap opsi, cek tiga komponen ini:",
    [
      "Who/What (Subjek): Apakah pelaku di opsi sama dengan pelaku di teks? (Jangan sampai atribut kelompok A tertukar dengan kelompok B).",
      "Comparison & Trend: Apakah arah perbandingannya tepat (lebih tinggi vs lebih rendah, sebelum vs sesudah)?",
      "Causality: Apakah alasan terjadinya sesuatu sesuai dengan yang dijelaskan di bacaan?",
    ],
    "2. Strategi Menjawab Cepat",
    "Gunakan kata benda unik di tiap opsi untuk melompat langsung ke paragraf yang relevan tanpa membaca ulang seluruh teks.",
    [
      "Beri tanda silang di pikiranmu segera setelah menemukan satu kata di opsi yang bertentangan dengan kalimat teks.",
    ],
    "Perhatikan baik-baik apakah soal menanyakan pernyataan yang TRUE (benar) atau yang FALSE / NOT TRUE (salah)!",
  ),
  createLesson(
    "LBE",
    11,
    "11. Words Meaning: Synonyms & Antonyms",
    "Vocabulary & Reference",
    "Context Clues (Definition, Contrast, Cause-Effect, Examples)",
    "Determining contextual synonyms (equal meaning) and antonyms (inequal/opposite meaning) of academic vocabulary.",
    "Soal Vocabulary in Context menanyakan persamaan kata (synonym / closest in meaning) atau lawan kata (antonym / opposite in meaning) dari sebuah kata yang dicetak tebal di dalam bacaan. Bahkan jika kamu belum pernah melihat kata tersebut sebelumnya, maknanya selalu dapat ditebak dari petunjuk konteks (context clues) di kalimat sekitarnya.",
    "Selain itu, satu kata bahasa Inggris bisa memiliki beberapa arti kamus; kamu harus memilih arti yang sesuai dengan konteks kalimat di bacaan.",
    "1. Empat Jenis Context Clues",
    "Cari petunjuk berikut di kalimat tempat kata tersebut berada:",
    [
      "Definition / Apposition Clue: Penjelasan langsung setelah koma, tanda pisah, atau kata 'or' / 'known as'.",
      "Contrast Clue: Jika ada kata 'however', 'although', 'whereas', 'unlike', atau 'rather than', maka arti kata yang dicari adalah kebalikan dari klausa pasangannya.",
      "Cause-Effect Clue: Lihat akibat yang ditimbulkan (mis. 'a deluge of notifications overwhelmed users' → deluge berarti banjir/jumlah yang sangat melimpah, antonimnya 'shortage').",
      "Prefix/Root Clue: Kenali awalan seperti 'in-/im-/un-' (tidak), 're-' (kembali), 'over-' (berlebihan), 'sub-' (di bawah).",
    ],
    "2. Synonym vs. Antonym Question Stem",
    "Baca batang soal dengan teliti:",
    [
      "Closest in meaning / Equal = cari SINONIM.",
      "Opposite in meaning / Inequal / Antonym = cari LAWAN KATA.",
    ],
    "Substitusikan kata pilihanmu ke dalam kalimat asli: jika kalimat tetap terdengar logis dan alurnya mulus (untuk sinonim), pilihanmu tepat!",
  ),
  createLesson(
    "LBE",
    12,
    "12. Reference (Pronoun & Phrase Reference)",
    "Vocabulary & Reference",
    "Pronoun (it, they, this, such, which)  ←  Look Backward + Check Number/Logic",
    "Tracing pronouns and demonstrative phrases back to their exact noun antecedents in the text.",
    "Soal Reference ('The word \"they\" in paragraph 3 refers to...', 'The phrase \"this phenomenon\" refers to...') menguji kemampuan melacak rujukan kata ganti (pronoun) atau frasa penunjuk ke kata benda (antecedent) yang diwakilinya.",
    "Dalam tata bahasa Inggris, kata ganti hampir selalu merujuk ke kata benda yang disebutkan SEBELUMNYA (di kalimat yang sama atau satu kalimat tepat di depannya) dan harus cocok secara jumlah (singular vs plural) serta logis saat melakukan predikat kalimatnya.",
    "1. Aturan Kesesuaian Tunggal vs. Jamak",
    "Eliminasi opsi yang tidak sesuai jumlahnya:",
    [
      "Singular Pronouns (it, its, this, that): Hanya dapat merujuk pada kata benda tunggal (singular noun) atau satu gagasan klausa utuh.",
      "Plural Pronouns (they, them, their, these, those): Hanya dapat merujuk pada kata benda jamak (plural nouns).",
      "Relative Pronouns (which, who, that): Umumnya merujuk langsung pada frasa kata benda tepat di sebelah kirinya.",
    ],
    "2. Uji Substitusi Subjek–Predikat",
    "Jika ada dua kata benda jamak sebelum kata 'they', cek kata kerja setelah 'they':",
    [
      "Misalnya: 'Effective leaders evaluate ongoing projects... before they initiate new ventures.' Siapa yang bisa 'initiate new ventures'? Tentu 'effective leaders' (manusia), bukan 'ongoing projects' (benda mati).",
    ],
    "Ganti kata ganti tersebut dengan kata benda pilihanmu lalu baca kalimatnya: apakah tindakan predikatnya masuk akal dilakukan oleh kata benda tersebut?",
  ),
  createLesson(
    "LBE",
    13,
    "13. Summary (Merangkum Isi Teks)",
    "Main Idea, Theme, & Purpose",
    "Summary = P1 Main Point + P2 Main Point + P3 Main Point",
    "Selecting the most accurate summary or title that captures all major points of the passage.",
    "Soal Summary meminta kamu memilih kalimat atau rangkaian poin yang merangkum keseluruhan isi bacaan secara berimbang. Sebuah ringkasan yang baik harus mencakup gagasan utama dari awal hingga akhir teks tanpa terjebak pada rincian minor.",
    "Sama seperti menentukan judul terbaik, ringkasan harus merepresentasikan masalah utama sekaligus solusi atau simpulan yang ditawarkan penulis.",
    "1. Kriteria Summary yang Tepat",
    "Pastikan opsi pilihanmu memenuhi tiga syarat:",
    [
      "Comprehensive: Mencakup topik utama dan simpulan akhir penulis.",
      "Accurate: Tidak mengubah fakta atau menambahkan klaim yang bertentangan dengan bacaan.",
      "Objective: Tidak hanya mengutip satu contoh kasus kecil dari salah satu paragraf.",
    ],
    "2. Cara Cepat Mengeliminasi Opsi Summary",
    "Coret opsi yang:",
    [
      "Hanya membahas latar belakang sejarah di paragraf 1.",
      "Menyatakan hal yang berlawanan dengan temuan riset di dalam teks (mis. menyebut multitasking meningkatkan kreativitas padahal teks menyebut sebaliknya).",
    ],
    "Gabungkan kalimat pertama Paragraf 1 dan kalimat terakhir Paragraf penutup; opsi Summary terbaik selalu merangkul kedua kalimat tersebut!",
  ),
  createLesson(
    "LBE",
    14,
    "14. Finding Detailed Information",
    "Fact, Opinion, & Detailed Information",
    "Wh-Questions (What, Why, How, When, Who) → Scan Specific Paragraph",
    "Locating specific factual details, causes, mechanisms, and historical/scientific data in English passages.",
    "Finding Detailed Information menguji kemampuan memindai informasi terperinci yang disebutkan secara eksplisit di dalam teks untuk menjawab pertanyaan spesifik (What, Why, How, By what means, According to paragraph X).",
    "Berbeda dengan soal Main Idea yang melihat gambaran besar, soal Detailed Information menuntut kamu menemukan satu kalimat spesifik di dalam teks dan mencocokkan parafrasenya.",
    "1. Menggunakan Anchor Words (Kata Jangkar)",
    "Pilih kata jangkar terbaik dari pertanyaan untuk melakukan scanning:",
    [
      "Gunakan huruf kapital (nama orang, tempat, mata uang seperti 'Rentenmark', institusi), angka/tahun, atau istilah teknis.",
      "Setelah menemukan kata jangkar di teks, baca kalimat tersebut dari titik ke titik.",
    ],
    "2. Waspadai 'Same-Paragraph Distractors'",
    "Pembuat soal sering mengambil kata-kata dari kalimat lain di paragraf yang sama sebagai opsi pengecoh:",
    [
      "Pastikan detail yang kamu pilih benar-benar menjawab pertanyaan yang diajukan (misalnya jika ditanya 'apa yang menjadi jaminan mata uang baru', pilih 'mortgages on agricultural and industrial land', bukan penyebab inflasi sebelumnya).",
    ],
    "Jangan mengandalkan ingatan; selalu kembali ke paragraf yang ditunjuk dan tunjuk kalimat buktinya sebelum memilih jawaban!",
  ),
  createLesson(
    "LBE",
    15,
    "15. Organization of Ideas & Paragraph Structure",
    "Paraphrasing, Inference, & Text Relations",
    "Text Structure + Paragraph Connection + Preceding/Following Paragraph",
    "Analyzing how the author organizes ideas across paragraphs and predicting preceding or succeeding paragraphs.",
    "Organization of Ideas menguji pemahaman kamu terhadap arsitektur teks: bagaimana penulis menyusun alur gagasannya dari paragraf ke paragraf, bagaimana Paragraf 2 berhubungan dengan Paragraf 1, serta topik apa yang paling logis dibahas pada paragraf sebelum (preceding) atau sesudah (following) bacaan.",
    "Memahami organisasi teks membuat kamu melihat bacaan sebagai kerangka logis yang terstruktur rapi.",
    "1. Pola Organisasi Teks yang Sering Muncul",
    "Kenali pola pengembangan wacana berikut:",
    [
      "Chronological / Historical Progression: Mengurutkan perkembangan suatu konsep atau peristiwa dari masa lalu hingga era modern.",
      "Cause and Effect / Phenomenon and Explanation: Memperkenalkan fenomena unik lalu menjelaskan mekanisme penyebab dan dampaknya.",
      "Problem and Solution / Myth vs. Reality: Membantah anggapan umum yang keliru lalu menyajikan bukti ilmiah yang sebenarnya.",
    ],
    "2. Preceding vs. Following Paragraph Questions",
    "Perhatikan arah pertanyaannya:",
    [
      "Preceding Paragraph (Paragraf Sebelumnya): Lihat kalimat PERTAMA Paragraf 1.",
      "Following/Next Paragraph (Paragraf Berikutnya): Lihat kalimat TERAKHIR Paragraf paling akhir.",
    ],
    "Untuk soal 'How does the author organize the ideas?', cocokkan urutan topik Paragraf 1 → Paragraf 2 → Paragraf 3 dengan urutan yang tertulis di opsi jawaban!",
  ),
  createLesson(
    "LBE",
    16,
    "16. Stated & Unstated Information",
    "Fact, Opinion, & Detailed Information",
    "STATED (Mentioned in Text)  vs.  UNSTATED / NOT MENTIONED (4 True vs 1 False/Absent)",
    "Identifying which details are explicitly stated in the text and which are unstated or fabricated.",
    "Soal Stated–Unstated ('Which of the following is NOT stated/mentioned in the passage?', 'All of the following are mentioned EXCEPT...') meminta kamu memisahkan empat informasi yang tercantum di dalam teks dari satu informasi yang sama sekali tidak disebutkan atau dilebih-lebihkan.",
    "Untuk soal tipe negatif (UNSTATED / EXCEPT), empat opsi akan terbukti ada di dalam bacaan, sedangkan satu opsi yang benar adalah klaim yang tidak pernah ditulis atau bertentangan dengan teks.",
    "1. Strategi Daftar Cek (Checklist Elimination)",
    "Selesaikan soal EXCEPT / UNSTATED dengan sistematis:",
    [
      "Jika soal menyebutkan paragraf tertentu, fokuskan pencarian hanya pada paragraf tersebut.",
      "Cocokkan setiap opsi satu per satu dengan kalimat di teks; beri centang pada 4 opsi yang ada buktinya.",
      "Satu opsi yang tidak memiliki bukti di teks atau menggunakan klaim ekstrem (mis. 'UNESCO has restored every single endangered language to full fluency') adalah jawabannya.",
    ],
    "2. Stated vs. Overstated",
    "Sering kali opsi UNSTATED mengambil topik yang ada di teks tetapi melebih-lebihkannya hingga melampaui fakta bacaan.",
    [
      "Cermati kata 'every single', 'all', 'completely eliminated' sebagai sinyal kuat opsi UNSTATED.",
    ],
    "Jangan lupa: pada soal NOT STATED / EXCEPT, kamu sedang mencari opsi yang TIDAK ADA atau SALAH menurut bacaan!",
  ),
  createLesson(
    "LBE",
    17,
    "17. Purpose of the Text",
    "Main Idea, Theme, & Purpose",
    "Author's Purpose = Action Verb (To explain / To argue / To contrast / To warn) + Core Topic",
    "Determining the primary purpose of the entire passage or the specific rhetorical function of a sentence/paragraph.",
    "Sub-materi penutup LBE ini berfokus pada Purpose of the Text—baik tujuan utama penulisan keseluruhan wacana maupun fungsi retoris mengapa penulis menyertakan suatu paragraf, kutipan, atau kontras tertentu ('Why does the author mention X in paragraph 2?').",
    "Tujuan penulis selalu tercermin dari kata kerja tindakan (action verb) di awal opsi jawaban, seperti 'to explain', 'to illustrate', 'to challenge', 'to contrast', atau 'to warn'.",
    "1. Memilih Action Verb yang Tepat",
    "Cocokkan kata kerja di awal opsi dengan sifat wacananya:",
    [
      "To explain / To describe / To inform: Untuk teks eksposisi ilmiah yang netral (mis. menjelaskan bahwa memori manusia bersifat rekonstruktif).",
      "To argue / To advocate / To urge: Untuk teks opini yang mendorong perubahan kebijakan atau tindakan.",
      "To contrast / To compare: Untuk teks yang membedakan dua konsep atau dua teori.",
      "To refute / To challenge: Untuk teks yang membantah pandangan lama dengan bukti baru.",
    ],
    "2. Rhetorical Purpose of a Specific Detail",
    "Jika ditanya mengapa penulis menyebut suatu contoh atau metafora di Paragraf X:",
    [
      "Baca kalimat utama paragraf tersebut! Setiap contoh atau analogi di dalam paragraf selalu berfungsi untuk mendukung/memperjelas kalimat utama paragraf itu.",
    ],
    "Cek kata pertama pada opsi A–E terlebih dahulu (To explain vs To criticize vs To promote)—langkah ini langsung mengeliminasi separuh opsi!",
  ),
];

const PPU_LESSONS: ReadonlyArray<SubMaterialLesson> = [
  createLesson(
    "PPU",
    1,
    "01. Kompilasi (Semantik, Morfologi, Sintaksis, & Bahasa Panda)",
    "Morfologi & Kosakata Dasar",
    "Semantik (Makna) + Morfologi (Bentuk Kata) + Sintaksis (Pola Kalimat) + Bahasa Panda",
    "Pemetaan lengkap tipe soal PPU UTBK-SNBT: asosiasi makna, afiksasi, kalimat inti, hingga pemecahan sandi Bahasa Panda.",
    "Pengetahuan dan Pemahaman Umum (PPU) menguji keluwesan kamu memahami kosakata, bentukan kata, hubungan antargagasan, dan struktur kalimat berbahasa Indonesia dalam wacana ilmiah maupun sosial. Pada modul kompilasi ini, keempat ranah inti PPU dirangkum menjadi latihan terpadu.",
    "Selain soal bacaan, UTBK-SNBT PPU juga terkenal memunculkan satu hingga dua soal Bahasa Panda (bahasa buatan) yang menguji kemampuan induktif memetakan kosakata, imbuhan, dan pola S–P–O–K.",
    "1. Empat Fokus Evaluasi di Paket Kompilasi PPU",
    "Kenali pendekatan cepat untuk masing-masing jenis soal yang muncul:",
    [
      "Semantik (Asosiasi & Antonim/Sinonim Kontekstual): Uji pilihan kata ke dalam konteks kalimatnya ('lumbung kehidupan' berasosiasi dengan sumber pangan utama, bukan gudang dagang).",
      "Morfologi (Makna Imbuhan & Kata Majemuk): Bedakan arti imbuhan meN-i (berulang/mengenai sasaran) dari meN-kan (kausatif/benefaktif).",
      "Sintaksis (Kalimat Logis & Kesamaan Pola): Ubah setiap klausa menjadi bagan ringkas S–P–O–K agar struktur kalimat yang rancu langsung terlihat.",
    ],
    "2. Trik Cepat Soal Bahasa Panda",
    "Jangan menerka kosakata secara acak; bandingkan dua kalimat contoh yang hanya berbeda satu kata:",
    [
      "Cari kata yang muncul di kedua kalimat bahasa Indonesia maupun bahasa buatan (mis. 'dokter', 'pasien') untuk mengunci maknanya.",
      "Amati perubahan urutan kata dan penanda pasif (di-) vs aktif (me-) pada contoh pasangan kalimat aktif–pasif.",
    ],
    "Pada Bahasa Panda, perubahan kalimat aktif ('A melakukan B ke C') menjadi pasif ('C dikenai B oleh A') selalu membalik posisi dua frasa benda di tepi!",
  ),
  createLesson(
    "PPU",
    2,
    "02. Reduplikasi (Kata Ulang)",
    "Morfologi & Kosakata Dasar",
    "Makna Kata Ulang: Banyak/Jamak | Saling (Resiprokal) | Menyerupai | Agak",
    "Menguasai klasifikasi jenis reduplikasi (dwilingga, dwipurwa, berimbuhan, semu) dan kesesuaian makna kontekstualnya.",
    "Reduplikasi atau kata ulang tidak selalu bermakna 'banyak'. Dalam bahasa Indonesia, satu proses pengulangan kata dapat menghasilkan makna jamak ('desa-desa'), saling berbalasan ('bersalam-salaman'), berkelanjutan ('mencari-cari'), kemiripan ('mobil-mobilan'), hingga penekanan ('sebaik-baiknya').",
    "Di soal PPU UTBK-SNBT, kamu kerap diminta mencari kalimat di opsi jawaban yang mengandung kata ulang dengan MAKNA atau BENTUK yang sama dengan kata ulang di dalam bacaan.",
    "1. Peta Makna Kata Ulang Tersering",
    "Tentukan kelas kata dasar dan konteks kalimatnya sebelum mencocokkan opsi:",
    [
      "Jamak tak tentu (Nomina + ulang): buku-buku referensi, desa-desa terpencil (hindari pleonasme seperti 'seluruh dokumen-dokumen').",
      "Resiprokal / Saling (ber- + ulang + -an / ulang + meN-): berhadapan, bersahut-sahutan, tolong-menolong.",
      "Menyerupai / Tiruan (Nomina + ulang + -an): mobil-mobilan, rumah-rumahan.",
      "Intensitas atau Berulang-ulang (Verba/Adjektiva): berjalan-jalan (santai), melihat-lihat, sepandai-pandainya.",
    ],
    "2. Membedakan Reduplikasi Sejati dan Kata Ulang Semu",
    "Tidak semua kata berulang berasal dari satu kata dasar yang bermakna:",
    [
      "Kata ulang semu seperti 'kupu-kupu', 'kura-kura', atau 'laba-laba' tidak memiliki bentuk tunggal ('*kupu' tidak ada sebagai nama hewan).",
      "Dwipurwa mengulang suku kata awal ('leluhur', 'tetangga', 'pepohonan'), sedangkan dwilingga salin suara mengubah bunyi vokal/konsonan ('sayur-mayur', 'bolak-balik').",
    ],
    "Selalu cek kelas kata dasarnya (benda, kerja, atau sifat) terlebih dahulu—kata ulang dengan makna sama hampir selalu berasal dari kelas kata dasar yang sama!",
  ),
  createLesson(
    "PPU",
    3,
    "03. Gabungan Kata (EYD V)",
    "Morfologi & Kosakata Dasar",
    "Gabungan Kata Umum (Pisah) | Majemuk Padu (Rangkai) | Konfiks (Rangkai) | Idiom",
    "Memahami penulisan gabungan kata sesuai EYD V serta pembedaan kata majemuk idiomatis dan frasa bermakna lugas.",
    "Gabungan kata dapat membentuk makna baru yang tidak lagi dapat diterka dari masing-masing kata pembentuknya (idiom seperti 'tangan dingin', 'kambing hitam', 'meja hijau') maupun makna gabungan lugas ('nilai tukar', 'daya tampung', 'alih fungsi').",
    "Soal PPU di sub-materi ini menggabungkan penguasaan penulisan ejaan EYD V (kapan dipisah, dirangkai, atau memakai tanda hubung pada bentuk ulang gabungan kata) sekaligus pemahaman makna idiomatisnya.",
    "1. Kaidah Penulisan Gabungan Kata & Perulangannya",
    "Perhatikan perbedaan penulisan dalam konteks formal:",
    [
      "Gabungan kata umum ditulis TERPISAH meski membentuk istilah baru: nilai tukar, daya tampung, kerja sama, alih fungsi, wawancara mendalam, kecerdasan buatan.",
      "Saat diulang, HANYA unsur pertamanya yang diulang: rumah sakit → rumah-rumah sakit (bukan *rumah sakit-rumah sakit), tanggung jawab → tanggung-tanggung jawab.",
      "Gabungan kata majemuk yang sudah dianggap padu tetap ditulis serangkai: olahraga, matahari, dukacita, segitiga, kacamata, beasiswa.",
    ],
    "2. Menguji Makna Idiomatis vs Lugas",
    "Bedakan apakah frasa tersebut dipakai secara kiasan atau harfiah:",
    [
      "Idiom: 'gulung tikar' (bangkrut), 'sebelah mata' (meremehkan), 'kaki tangan' (kaki suruhan), 'meja hijau' (pengadilan).",
      "Non-idiom / Lugas: 'rumah sakit', 'sepatu kulit', 'lemari besi', 'kursi kayu'.",
    ],
    "Jika gabungan kata diberi kata ulang, pastikan tanda hubungnya mengulang kata PERTAMA saja (mis. 'buku-buku tulis'), dan ingat bentuk ulang 'bahu-membahu' memakai tanda hubung!",
  ),
  createLesson(
    "PPU",
    4,
    "04. Frasa Sepola & Semakna (Bagian 1)",
    "Frasa, Konjungsi, & Struktur Kalimat",
    "Pola D–M (Inti + Penjelas) + Kelas Kata (N + N | N + Adj | V + N)",
    "Menganalisis kesamaan struktur pola kata dan kedekatan makna frasa berdasarkan hukum Diterangkan–Menerangkan.",
    "Frasa adalah gabungan dua kata atau lebih yang bersifat nonpredikatif (belum membentuk kalimat lengkap S–P). Di PPU SNBT, soal frasa sepola meminta kamu mencari opsi frasa yang susunan kelas kata dan hubungan maknanya identik dengan frasa bercetak tebal atau dikutip di soal.",
    "Langkah terpenting bukan sekadar mencocokkan jumlah katanya, melainkan membedah unsur Inti (D = Diterangkan) dan Pejelas/Atribut (M = Menerangkan) beserta kelas kata masing-masing unsur.",
    "1. Tiga Pola Frasa Paling Sering Muncul",
    "Identifikasi pasangan kelas kata dari kiri ke kanan (umumnya bahasa Indonesia menganut hukum D–M):",
    [
      "Nomina + Adjektiva (benda + sifat): 'siswa berprestasi' = 'petani gigih' (bukan 'buku catatan' yang berpola N + N).",
      "Nomina + Nomina (benda + bahan/tujuan/waktu): 'pasar malam' (waktu), 'sepatu kulit' (bahan), 'ruang sidang' (fungsi).",
      "Frasa Idiomatis / Makna Semakna: 'tangan kanan' (orang kepercayaan), 'naik pitam' (sangat marah), 'lautan dalam'.",
    ],
    "2. Uji Hubungan Makna Antar-Unsur",
    "Jika dua opsi sama-sama berpola Nomina + Nomina, uji kata sambung penyisip di antara keduanya:",
    [
      "'kebijakan publik' (buatan/untuk publik) vs 'dokter spesialis' (keahlian) vs 'meja kayu' (terbuat dari).",
      "Pilih opsi yang memiliki kata penyisip logis paling identik dengan frasa acuan.",
    ],
    "Tanyakan di kepalamu: apa hubungan antara Kata 1 dan Kata 2 (sifat, tujuan, bahan, atau pelaku)? Dua frasa benar-benar sepola hanya jika kelas kata DAN relasi maknanya cocok!",
  ),
  createLesson(
    "PPU",
    5,
    "05. Kata Hubung (Konjungsi)",
    "Frasa, Konjungsi, & Struktur Kalimat",
    "Intrakalimat (Meskipun..., ... | ..., tetapi ...) vs Antarkalimat (Namun, ...)",
    "Menguasai fungsi semantis konjungsi koordinatif, subordinatif, korelatif, serta antarkalimat agar kalimat bebas pemborosan ganda.",
    "Konjungsi bertugas menjembatani logika antar-unsur di dalam kalimat maupun antar-kalimat dalam paragraf. Kesalahan paling fatal yang sering dijadikan jebakan PPU SNBT adalah mencampur konjungsi subordinatif di awal kalimat dengan konjungsi antarkalimat atau pertentangan dalam satu kalimat yang sama.",
    "Contoh klasik: 'Meskipun pemerintah telah memberi subsidi, namun minat masyarakat masih rendah.' Karena sudah ada 'Meskipun' di awal anak kalimat, induk kalimat TIDAK boleh ditambah 'namun', 'tetapi', atau 'sehingga'.",
    "1. Empat Jenis Konjungsi & Aturan Mainnya",
    "Klasifikasikan posisi dan pasangannya dengan tepat:",
    [
      "Subordinatif (menghubungkan klausa bertingkat): 'meskipun/walaupun' (konsesif), 'karena/sebab' (sebab), 'sehingga' (akibat), 'agar/supaya' (tujuan). Pantang diikuti 'namun/tetapi/maka' di induk kalimat!",
      "Antarkalimat (selalu di awal kalimat baru + tanda koma): 'Namun,', 'Akan tetapi,', 'Oleh karena itu,', 'Selain itu,', 'Dengan demikian,'.",
      "Koordinatif (setara dalam kalimat): '..., tetapi ...', '..., melainkan ...', '..., sedangkan ...', 'dan', 'atau'.",
      "Korelatif (pasangan tetap): 'baik ... maupun ...', 'tidak hanya ... tetapi juga ...', 'bukan ... melainkan ...', 'entah ... entah ...'.",
    ],
    "2. Menghindari Ketidaksejajaran Pasangan Korelatif",
    "Pastikan pasangan korelatifnya selalu akurat:",
    [
      "Jangan tertukar antara 'tidak ... melainkan ...' (salah!) dan 'bukan ... melainkan ...' (benar untuk nomina) atau 'tidak ... tetapi ...' (benar untuk verba/adjektiva).",
    ],
    "Setiap menemukan kalimat dimulai dengan 'Meskipun...', 'Walaupun...', 'Karena...', atau 'Jika...', pastikan di tengah kalimat TIDAK ada 'namun', 'tetapi', 'sehingga', atau 'maka'!",
  ),
  createLesson(
    "PPU",
    6,
    "06. Frasa Sepola & Semakna (Bagian 2)",
    "Frasa, Konjungsi, & Struktur Kalimat",
    "Frasa Nomina Proses (peN-an + N + Adj)  |  Nuansa Makna Ungkapan Kontekstual",
    "Pendalaman analisis frasa kompleks tiga unsur (D–M bertingkat) serta ketepatan padanan dan ketidaksamaan makna ungkapan.",
    "Pada bagian kedua ini, frasa yang diujikan lebih kompleks—terdiri atas tiga unsur kata atau lebih dengan inti nominalisasi berimbuhan 'peN-...-an' (seperti 'percepatan transformasi digital', 'pengembangan pariwisata ramah lingkungan') serta perbandingan nuansa makna ungkapan.",
    "Untuk membedah frasa bertingkat 3 unsur, pecahlah terlebih dahulu menjadi [Inti Proses] + [Sasaran] + [Sifat/Keterangan], lalu samakan polanya kata per kata dengan opsi A–E.",
    "1. Membedah Frasa Kompleks 3 Unsur",
    "Perhatikan contoh transformasi struktur berikut:",
    [
      "'percepatan (N-proses) transformasi (N-objek) digital (Adj/N-atribut)' memiliki pola identik dengan 'penyederhanaan (N-proses) prosedur (N-objek) perizinan (N)' dibandingkan 'gedung perkantoran mewah' (inti benda konkret, bukan proses).",
      "Periksa apakah kata pertama berimbuhan proses ('peN-an', 'per-an') atau berupa kata benda konkret ('gedung', 'jaringan').",
    ],
    "2. Menguji Kesamaan vs Ketidaksamaan Makna Ungkapan",
    "Saat soal menanyakan ungkapan yang TIDAK sejajar maknanya (contoh: 'otak encer' = cerdas):",
    [
      "Kelompokkan 4 opsi yang bermakna sejalan (mis. sama-sama bermakna pintar/cerdas: 'tajam pikiran', 'brilian', 'cerdik'), dan pilih 1 opsi yang berbeda ranah makna (mis. sifat pendiam atau lamban).",
    ],
    "Fokuskan perhatian pertama pada KATA PERTAMA (inti) frasa bercetak tebal: samakan apakah intinya benda konkret, nomina proses berimbuhan peN-an, atau kata kerja!",
  ),
  createLesson(
    "PPU",
    7,
    "07. Inti Kalimat",
    "Frasa, Konjungsi, & Struktur Kalimat",
    "Inti Kalimat = Subjek Inti + Predikat Inti (+ Objek Inti jika transitif)",
    "Mengupas anak kalimat, keterangan, dan perluasan aposisi untuk menemukan gagasan inti (klausa utama) dari kalimat panjang.",
    "Kalimat UTBK-SNBT sering sengaja diperpanjang menjadi 3–4 baris menggunakan anak kalimat keterangan di awal ('Setelah melalui serangkaian uji klinis yang ketat di berbagai negara, ...'), perluasan 'yang ...', maupun keterangan tempat/waktu.",
    "Inti kalimat adalah kerangka pokok kalimat tanpa perluasan keterangan dan tanpa anak kalimat—minimal terdiri atas Subjek inti (S) dan Predikat inti (P), ditambah Objek (O) bila predikatnya verba aktif transitif.",
    "1. Teknik Eliminasi 3 Unsur Bukan Inti",
    "Coret tiga bagian berikut dari kalimat panjang untuk melihat intinya secara instan:",
    [
      "Coret seluruh keterangan pembuka/penutup berpreposisi ('di berbagai negara', 'sejak tahun lalu', 'setelah melalui...', 'guna mendorong...').",
      "Coret perluasan pewatas yang diawali kata 'yang ...' dan keterangan aposisi di antara dua tanda koma (, ...,).",
      "Waspadai kalimat inversi (P – S): dalam 'Akhirnya ditemukan juga vaksin malaria generasi terbaru', Predikat ('ditemukan juga') mendahului Subjek ('vaksin malaria generasi terbaru').",
    ],
    "2. Menguji Ketidakutuhan Kalimat (Fragmentasi)",
    "Soal dapat menanyakan kalimat mana yang tidak lengkap atau bukan klausa inti:",
    [
      "Jika suatu bagian kalimat hanya berupa frasa berpreposisi ('Dengan penuh keyakinan dan data statistik yang akurat.') atau diawali konjungsi subordinatif ('Supaya seluruh pemda segera...'), bagian itu BUKAN kalimat lengkap karena kehilangan S–P utama.",
    ],
    "Tutupi semua bagian di antara 'di/pada/untuk/yang/setelah' hingga koma pertama—sisa kata utama di luar blok itulah Subjek dan Predikat inti kalimat!",
  ),
  createLesson(
    "PPU",
    8,
    "08. Kalimat Efektif",
    "Frasa, Konjungsi, & Struktur Kalimat",
    "Syarat Efektif: Ada S–P | Hemat (Tanpa Pleonasme) | Paralel | Baku | Logis",
    "Mengidentifikasi dan menyunting kalimat rancu tanpa subjek, pemborosan kata, kontaminasi imbuhan, dan ketidaksamaan bentuk paralel.",
    "Kalimat efektif adalah kalimat yang menyampaikan gagasan penulis secara tepat, jelas, dan hemat sesuai kaidah tata bahasa Indonesia. Satu kalimat panjang bisa menjadi tidak efektif hanya karena diawali preposisi yang menghilangkan subjek, atau memakai dua kata bermakna ganda.",
    "Sub-materi ini merangkum seluruh cacat sintaksis dan semantis paling populer di UTBK-SNBT sehingga kamu langsung peka menemukan sumber ketidakbakuan dalam hitungan detik.",
    "1. Lima Cacat Kalimat Tidak Efektif Tersering",
    "Periksa kelima hal berikut secara berurutan pada tiap kalimat opsi:",
    [
      "Kehilangan Subjek karena preposisi di awal: 'Dalam rapat membahas tentang kendala...' (SALAH) → 'Rapat membahas kendala...' atau 'Dalam rapat dibahas kendala...' (BENAR).",
      "Pleonasme (pemborosan ganda): 'para peneliti-peneliti', 'saling tolong-menolong', 'sejak dari dulu', 'agarmenaikkan... untuk'.",
      "Preposisi tak perlu setelah verba transitif: 'membahas tentang', 'memengaruhi terhadap', 'mengetahui akan'.",
      "Ketidakparalelan rincian: 'kegiatan menulis, membaca, dan diskusi' → harus sejajar verba ('...dan berdiskusi') atau nomina ('penulisan, pembacaan, dan pendiskusian').",
    ],
    "2. Uji Logika Nalar Kalimat",
    "Pastikan hubungan pelaku dan predikatnya masuk akal secara semantis:",
    [
      "Hindari kalimat tak logis seperti 'Waktu dan tempat kami persilakan' atau 'Yang membawa kendaraan harap dikunci' (kendaraan yang dikunci, bukan pembawanya).",
    ],
    "Cek kata PERTAMA tiap opsi kalimat: jika diawali 'Dalam...', 'Berdasarkan...', atau 'Bagi...' lalu predikatnya berbentuk aktif 'meN-', hampir pasti kalimat itu cacat karena tidak bersubjek!",
  ),
  createLesson(
    "PPU",
    9,
    "09. Makna Bertingkat (Hipernim & Hiponim)",
    "Relasi Makna & Ide Pokok Wacana",
    "Hipernim (Kata Umum / Payung)  ⊃  Hiponim (Kata Khusus / Anggota)  ↔  Kohiponim",
    "Memetakan hubungan hirarki makna atas–bawah (umum–khusus) antarkata dan antarkalimat dalam wacana eksposisi.",
    "Makna bertingkat membahas hierarki keumuman dan kekhususan kosakata. Hipernim (superordinat) adalah kata bermakna umum yang cakupannya memayungi beberapa kata lain, misalnya 'ikan' atau 'energi terbarukan'. Hiponim (subordinat) adalah anggota spesifik di bawah payung tersebut, seperti 'kerapu' atau 'panas bumi'.",
    "Kata-kata yang berada pada tingkat keumuman yang sejajar di bawah satu hipernim yang sama disebut kohiponim (misalnya 'kerapu', 'tuna', dan 'tongkol' adalah kohiponim di bawah hipernim 'ikan').",
    "1. Menguji Arah Hubungan (Umum ↔ Khusus)",
    "Gunakan uji kalimat definisi sederhana 'X adalah salah satu jenis dari Y':",
    [
      "Jika 'kerapu adalah salah satu jenis ikan' masuk akal (BENAR), maka 'kerapu' = HIPONIM (khusus) dan 'ikan' = HIPERNIM (umum).",
      "Dibalik tidak masuk akal: '*ikan adalah salah satu jenis kerapu' (SALAH).",
      "Periksa tingkat terdekat (jangan tertukar tingkatan terlalu jauh jika soal meminta hipernim/hiponim langsung pada konteks paragraf, mis. biota → ikan → kerapu).",
    ],
    "2. Makna Bertingkat pada Konsep Abstrak & Soshum",
    "Di SNBT, hipernim–hiponim tidak hanya berupa nama benda konkret:",
    [
      "'Gangguan kesehatan mental' (hipernim) memayungi 'gangguan kecemasan' dan 'depresi' (hiponim).",
      "'Minuman' memayungi 'air mineral', 'teh', dan 'kopi'.",
    ],
    "Selalu terapkan uji kalimat: '[Hiponim] merupakan salah satu jenis [Hipernim]'. Uji sederhana ini membuat posisi atas (hipernim) dan bawah (hiponim) mustahil tertukar!",
  ),
  createLesson(
    "PPU",
    10,
    "10. Hubungan Kata (Semantik & Analogi)",
    "Relasi Makna & Ide Pokok Wacana",
    "Asosiasi | Polisemi | Pergeseran Makna (Metafora/Sinestesia) | Analogi (A : B :: C : D)",
    "Menganalisis hubungan semantik antaristilah, pergeseran makna kiasan, dan penyetaraan pasangan analogi proporsional.",
    "Sub-materi Hubungan Kata menguji sensitivitas terhadap jaringan makna kata: bagaimana sebuah istilah teknis berasosiasi di dalam paragraf ('katalis' berasosiasi dengan 'pemicu percepatan'), bagaimana kata bergeser dari makna asalnya, serta bagaimana dua pasangan kata beranalogi.",
    "Pada soal analogi atau kesamaan pergeseran makna, kamu diminta memetakan jenis relasi (sebab–akibat, wadah–isi, alat–fungsi, atau bagian–keseluruhan) lalu menemukan pasangan yang memiliki struktur hubungan persis sama.",
    "1. Relasi Asosiasi, Sinestesia, & Metafora",
    "Kenali pola perubahan dan keterikatan makna kata berikut:",
    [
      "Asosiasi kontekstual: Hubungkan kata dengan ranah maknanya di kalimat (mis. 'jangkar' di bidang pelayaran vs metafora 'penahan kestabilan').",
      "Pergeseran makna metaforis: 'sabuk pengaman', 'paru-paru kota', 'kepala kereta' menggunakan kesamaan fungsi atau posisi secara kiasan.",
      "Sinestesia (pertukaran tanggapan indra): 'kata-katanya terdengar pedas' (indera dengar + kecap).",
    ],
    "2. Menyusun Jembatan Kalimat pada Soal Analogi",
    "Untuk menyamakan relasi dua kata [X : Y], buatlah satu kalimat aktif pendek penghubung keduanya:",
    [
      "Misalnya [wadah : isi], [sebab : akibat], [alat : fungsi], atau [profesi : karya].",
      "Pastikan arah relasi dari kiri ke kanan di opsi jawaban TIDAK terbalik!",
    ],
    "Saat menjumpai soal analogi atau pergeseran makna kata, tuliskan relasi tepatnya dalam 2–3 kata ('berfungsi sebagai', 'berlawanan dengan', atau 'kiasan dari fungsi') sebelum memeriksa pilihan A–E.",
  ),
  createLesson(
    "PPU",
    11,
    "11. Makna Kata & Hubungan Antarkalimat",
    "Relasi Makna & Ide Pokok Wacana",
    "Makna Leksikal (KBBI) + Makna Imbuhan Kontekstual + Relasi Logika Kalimat (N ↔ N+1)",
    "Menggabungkan ketepatan makna kata ilmiah/imbuhan serta analisis hubungan sebab, pertentangan, penegasan, atau sikap penulis.",
    "Sub-materi ini menggabungkan dua keterampilan inti membaca intensif dalam PPU: (1) menafsirkan makna istilah serapan, kata berantonim, makna konotatif, serta fungsi imbuhan dalam wacana; dan (2) melacak bagaimana satu kalimat merespons kalimat sebelumnya.",
    "Selain makna kata, kamu juga dilatih menangkap sikap penulis (mis. prihatin, kritis, optimistis, netral) dan tujuan penulisan kalimat tertentu di akhir atau tengah paragraf.",
    "1. Memetakan Hubungan Antarkalimat Melalui Penanda",
    "Identifikasi sifat hubungan dua kalimat berurutan lewat kata transisinya:",
    [
      "Pertentangan: 'Namun,', 'Akan tetapi,', 'Sebaliknya,' (kalimat sesudahnya menyangkal atau membatasi sisi positif/negatif sebelumnya).",
      "Penambahan sudut pandang: 'Di sisi lain,', 'Selain itu,'.",
      "Simpulan / Solusi: 'Oleh karena itu,', 'Dengan demikian,', 'Jadi,'.",
      "Pemerincian / Penjelasan: Tanpa konjungsi kontras, menjelaskan contoh atau mekanisme gagasan kalimat sebelumnya.",
    ],
    "2. Makna Imbuhan 'me-kan' & Kata Serapan Kontekstual",
    "Uji makna imbuhan pada konteks kalimatnya:",
    [
      "'me-kan' kausatif bermakna 'membuat jadi...' (melestarikan = membuat jadi lestari, membersihkan = membuat jadi bersih) ≠ 'me-kan' benefaktif ('membacakan', 'membelikan' = melakukan untuk orang lain).",
    ],
    "Selalu cek kalimat sebelum dan sesudah kata yang ditanyakan; penanda 'Namun,' atau 'Oleh karena itu,' otomatis mengunci jawaban soal hubungan antarkalimat dan tujuan kalimat penutup!",
  ),
  createLesson(
    "PPU",
    12,
    "12. Gagasan Pokok, Kalimat Utama, & Pokok Masalah",
    "Relasi Makna & Ide Pokok Wacana",
    "Gagasan Utama Teks (Topik + Simpulan)  |  Gagasan Pokok Kalimat (Inti S–P–O)",
    "Membedakan letak kalimat utama paragraf, merumuskan gagasan pokok pada satu kalimat panjang, dan menentukan pokok masalah wacana.",
    "Sub-materi penutup PPU melatih tiga level pemahaman ide sekaligus: gagasan utama pada satu KALIMAT tertentu (berbasis klausa inti S–P–O tanpa menghilangkan pelengkap pentingnya), gagasan pokok PARAGRAF (awal/akhir/campuran), serta latar belakang atau pokok masalah keseluruhan teks.",
    "Perbedaan paling penting yang perlu diwaspadai adalah soal 'Gagasan pokok kalimat (X)' vs 'Gagasan pokok paragraf': keduanya memiliki skala cakupan yang berbeda!",
    "1. Tiga Level Pertanyaan Ide Pokok di PPU",
    "Pastikan skalanya sesuai dengan bunyi pertanyaan:",
    [
      "Gagasan Utama/Pokok Kalimat (X): Ambil subjek inti, predikat inti, dan objek/pelengkap esensial HANYA dari kalimat nomor X tersebut (hindari opsi yang memotong makna objek pentingnya).",
      "Gagasan Pokok Paragraf: Cari kalimat paling umum yang dipayungi oleh kalimat lain (sering kali ada di kalimat 1 untuk deduktif, atau kalimat terakhir diawali 'Oleh karena itu' untuk induktif).",
      "Pokok Masalah & Latar Belakang Teks: Merangkum kondisi awal yang memicu isu utama seluruh wacana.",
    ],
    "2. Mengeliminasi Opsi yang Terlalu Sempit",
    "Untuk soal Gagasan Utama Teks / Pokok Masalah:",
    [
      "Singkirkan opsi yang hanya menyebut salah satu contoh detail atau dampak pada satu pihak saja (mis. hanya membahas kecepatan grafis padahal teks menyoroti etika AI dan regulasi).",
    ],
    "Periksa apakah pertanyaan menanyakan gagasan KALIMAT nomor tertentu atau gagasan PARAGRAF/TEKS—jangan pernah memilih fakta pendukung kalimat lain untuk soal gagasan pokok satu kalimat!",
  ),
];

const PU_LESSONS: ReadonlyArray<SubMaterialLesson> = [
  createLesson(
    "PU",
    1,
    "01. Penalaran Deduktif, Induktif, & Kuantitatif",
    "Penalaran Deduktif & Penarikan Simpulan",
    "Deduktif (P → Q)  +  Induktif (Fakta & Argumen)  +  Kuantitatif (Tren, Persentase, Bobot)",
    "Pemetaan terpadu tiga kompetensi utama Penalaran Umum: logika silogisme, analisis argumen teks, dan hitungan data numerik cepat.",
    "Subtes Penalaran Umum (PU) menilai kemampuan bernalar secara terstruktur tanpa bergantung pada hafalan rumus rumit. UTBK-SNBT mengujinya lewat tiga pilar utama: Penalaran Deduktif (menarik kepastian dari premis), Penalaran Induktif (menilai kesesuaian/argumen/kemungkinan), dan Penalaran Kuantitatif (pola bilangan, perbandingan, persentase, serta rata-rata tertimbang).",
    "Pada modul kompilasi awal ini, kamu akan melatih kelincahan berpindah dari soal implikasi logika ke evaluasi bukti empiris, lalu menuju analisis tren tabel angka.",
    "1. Tiga Kaidah Wajib di Kompilasi PU",
    "Pastikan masing-masing pilar dikerjakan dengan prinsip yang sesuai:",
    [
      "Deduktif: Jangan membalik implikasi 'Jika P → Q'! Dari Q terjadi, kita TIDAK boleh menyimpulkan P pasti terjadi (hanya ~Q → ~P yang pasti sah).",
      "Induktif: Pilih opsi yang paling mungkin atau paling relevan memperkuat/memperlemah mekanisme inti pernyataan yang diuji.",
      "Kuantitatif: Cermati perubahan persentase (rumus: Selisih / Nilai Awal × 100%) dan kalikan skor masing-masing komponen dengan bobotnya pada soal rata-rata tertimbang.",
    ],
    "2. Mengamati Pola Bilangan & Tren Data Tabel",
    "Pada soal baris bilangan atau proyeksi bulan berikutnya:",
    [
      "Hitung selisih antar-suku berurutan (+2, +3, +4 atau kelipatan ×2) lalu cek ke belakang menuju suku ke-1 maupun ke depan.",
      "Pada tabel tren penjualan (Januari–April), lihat konsistensi kenaikan tiap bulan sebelum memprediksi bulan Mei.",
    ],
    "Saat menghadapi soal kuantitatif bobot skor (mis. Tes Logika 3× Wawancara), kalikan dahulu tiap angka dengan bobotnya baru dibagi total bobot (3 + 1 = 4)!",
  ),
  createLesson(
    "PU",
    2,
    "02. Analisis Kesesuaian Bacaan",
    "Penalaran Deduktif & Penarikan Simpulan",
    "PASTI BENAR (Didukung Teks)  vs.  PASTI SALAH (Bertentangan Langsung dengan Teks)",
    "Memisahkan pernyataan yang pasti benar, pasti salah, dan tidak dapat dinilai dari informasi eksplisit maupun tersirat kuat dalam teks.",
    "Analisis kesesuaian bacaan merupakan salah satu tipe soal paling sering keluar di PU SNBT. Kamu diberi paragraf singkat berisi fakta ilmiah/sosial, lalu diminta menentukan mana pernyataan yang PASTI BENAR atau PASTI SALAH.",
    "Jebakan terbesar adalah menyamakan 'tidak dibahas di teks' dengan 'PASTI SALAH'. Padahal, sebuah pernyataan baru dapat dikatakan PASTI SALAH apabila ia BERLAWANAN atau berkebalikan secara langsung dengan fakta tertulis di teks.",
    "1. Matriks Penilaian Pernyataan",
    "Klasifikasikan setiap opsi A–E secara ketat:",
    [
      "PASTI BENAR: Mengulang dengan parafrase atau menurunkan secara langsung konsekuensi logis kalimat di teks.",
      "PASTI SALAH: Mengontradiksikan langsung kalimat teks (mis. teks menyebut 'hanya berisiko dalam jangka panjang' vs opsi 'pasti langsung terjadi seketika'; teks menyebut 'membantu mengurangi' vs opsi 'tidak diperlukan/sia-sia').",
      "TIDAK DAPAT DISIMPULKAN: Membahas hal di luar teks tanpa pembenaran maupun bantahan dari teks.",
    ],
    "2. Mewaspadai Pembatas Kuantor ('Semua', 'Hanya', 'Satu-satunya')",
    "Kata mutlak hampir selalu membalik kebenaran fakta:",
    [
      "Jika teks menyatakan 'salah satu faktor risiko', opsi yang menulis 'satu-satunya penyebab' otomatis bernilai PASTI SALAH.",
    ],
    "Bila ditanya PASTI SALAH, jangan pilih opsi yang sekadar mengada-ada di luar topik; pilih opsi yang isi klaimnya bertabrakan langsung dengan salah satu kalimat di paragraf!",
  ),
  createLesson(
    "PU",
    3,
    "03. Hubungan Sebab-Akibat & Penarikan Simpulan",
    "Penalaran Deduktif & Penarikan Simpulan",
    "Modus Ponens (P → Q, P ⊢ Q) | Modus Tollens (~Q ⊢ ~P) | Awas Affirming Consequent (Q ⊬ P)",
    "Menguasai hukum penarikan simpulan sah (Modus Ponens, Modus Tollens, Silogisme Hipotesis) serta jebakan sesat pikir logika.",
    "Penarikan simpulan sebab–akibat bertumpu pada struktur kondisional P → Q (P = sebab/kondisi awal, Q = akibat/hasil). Masalah muncul ketika peserta ujian mengira 'jika akibatnya terjadi (Q), berarti penyebab (P) pasti terjadi' atau 'jika sebab tidak terjadi (~P), akibat pasti tidak terjadi (~Q)'.",
    "Faktanya, suatu akibat sering kali bisa dipicu oleh penyebab lain di luar teks—sehingga dari Q saja atau ~P saja, kita TIDAK BISA menyimpulkan apa-apa secara pasti.",
    "1. Tabel Kebenaran Penalaran Implikasi (P → Q)",
    "Hafalkan dua pola yang SAH dan dua pola yang TIDAK SAH:",
    [
      "SAH — Modus Ponens: Jika P terjadi → maka Q pasti terjadi.",
      "SAH — Modus Tollens (Kontraposisi): Jika Q TIDAK terjadi (~Q) → maka P pasti TIDAK terjadi (~P).",
      "SESAT PIKIR — Affirming the Consequent: Jika Q terjadi → P TIDAK DAPAT DISIMPULKAN (bisa karena sebab lain!).",
      "SESAT PIKIR — Denying the Antecedent: Jika P TIDAK terjadi (~P) → Q TIDAK DAPAT DISIMPULKAN.",
    ],
    "2. Silogisme Hipotesis (Rantai P → Q → R)",
    "Jika A memicu B dan B memicu C:",
    [
      "Jika A terjadi, maka C pasti terjadi (P → R). Jika C tidak terjadi (~R), maka A juga pasti tidak terjadi (~P).",
    ],
    "Tandai kata 'jika', 'apabila', 'saat', atau 'menyebabkan' untuk memisahkan P dan Q. Jika premis baru menanyakan Q terjadi atau ~P terjadi, cek segera opsi 'Tidak dapat disimpulkan'!",
  ),
  createLesson(
    "PU",
    4,
    "04. Penalaran Logis",
    "Penalaran Deduktif & Penarikan Simpulan",
    "Sebab → Akibat (~Akibat → ~Sebab)  |  Kuantor 'Semua' vs. 'Beberapa/Sebagian'",
    "Latihan terapan menarik kesimpulan valid dari teks kasual sebab-akibat dan proposisi berkuantor 'Semua' maupun 'Sebagian'.",
    "Penalaran Logis menerjemahkan aturan formal deduksi dan logika himpunan ke dalam kasus sehari-hari yang ringkas. Selain kaidah sebab–akibat (jika hasil hilang, penyebab utama hilang), kamu juga diuji memadukan pernyataan universal ('Semua') dengan pernyataan partikular ('Beberapa/Sebagian').",
    "Kesalahan paling sering di soal kuantor adalah membalik pernyataan 'Semua A adalah B' menjadi 'Semua B adalah A'—padahal dari 'Semua mamalia menyusui' dan 'Beberapa hewan air adalah mamalia', kesimpulannya hanyalah 'Sebagian hewan air menyusui'.",
    "1. Kaidah Kombinasi Kuantor ('Semua' + 'Sebagian')",
    "Gunakan aturan himpunan sederhana berikut:",
    [
      "Semua + Semua → kesimpulannya boleh 'Semua'.",
      "Semua + Sebagian → kesimpulannya MAKSIMAL 'Sebagian/Beberapa', jangan pernah memilih opsi 'Semua'.",
      "Sebagian + Sebagian → sering kali TIDAK DAPAT DISIMPULKAN hubungan pasti keduanya.",
    ],
    "2. Membalik 'Semua A adalah B'",
    "Perhatikan arah himpunan agar tidak terjebak:",
    [
      "'Semua siswa rajin lulus' tidak berarti 'Semua yang lulus pasti siswa rajin'—bisa saja ada yang lulus karena faktor lain, sehingga dibalik secara universal adalah SALAH.",
    ],
    "Aturan cepat kuantor: kalau salah satu premis saja pakai kata 'Beberapa' atau 'Sebagian', eliminasi langsung semua opsi jawaban yang diawali kata 'Semua' atau 'Pasti selalu'!",
  ),
  createLesson(
    "PU",
    5,
    "05. Memperkuat & Memperlemah Argumen (Bagian 1)",
    "Evaluasi Argumen & Kualitas Simpulan",
    "Memperlemah = Menggugurkan Mekanisme / Menunjukkan Efek Berlawanan / Faktor Lain Lebih Kuat",
    "Melatih ketajaman menilai pernyataan yang memperlemah vs tidak memperlemah suatu klaim kebijakan atau argumen ilmiah.",
    "Tipe soal klasik PU SNBT dalam beberapa tahun terakhir adalah menyajikan sebuah argumen/hipotesis (mis. 'Konsumsi teh hijau tanpa gula menurunkan berat badan karena katekin mempercepat metabolisme') diikuti lima pernyataan bernomor (1)–(5) atau perbandingan pendapat Peneliti A vs Peneliti B.",
    "Tugasmu adalah memilah mana pernyataan yang benar-benar MEMPERLEMAH (membantah mekanisme, menunjukkan hasil kontradiktif, atau mengungkap kegagalan implementasi) dan mana yang sekadar memperkuat atau tidak relevan.",
    "1. Tiga Ciri Pernyataan MEMPERLEMAH Argumen",
    "Sebuah pernyataan memperlemah klaim apabila ia:",
    [
      "Membantah langsung mekanisme penyebab yang diklaim dalam argumen (mis. riset menunjukkan katekin ternyata tidak mengubah laju metabolisme sama sekali).",
      "Menunjukkan akibat empiris yang berkebalikan dari prediksi argumen (mis. berat badan justru meningkat).",
      "Mengungkap hambatan lapangan yang membuat 'solusi terbaik' tersebut gagal bekerja di dunia nyata (mis. pengguna mengakali aturan, atau biaya terlalu mahal).",
    ],
    "2. Hati-Hati dengan Pernyataan TIDAK RELEVAN",
    "Dua kelompok pernyataan yang masuk kategori TIDAK MEMPERLEMAH:",
    [
      "Pernyataan yang mendukung / memperkuat argumen.",
      "Pernyataan di luar sasaran klaim (mis. teks membahas penurunan berat badan, pernyataan membahas manfaat antioksidan untuk kulit atau rasa minuman).",
    ],
    "Garis bawahi [KLAIM INTI] + [ALASAN/MEKANISME] di bacaan: pernyataan hanya memperlemah jika ia menyerang tepat pada kata kunci klaim atau mekanisme tersebut!",
  ),
  createLesson(
    "PU",
    6,
    "06. Memperkuat & Memperlemah Argumen (Bagian 2)",
    "Evaluasi Argumen & Kualitas Simpulan",
    "A (Klaim 1) vs. B (Klaim 2) + Data Baru → Memperkuat A / Memperlemah A / Memperkuat B / Memperlemah B / Tidak Relevan",
    "Pendalaman evaluasi argumen multi-pernyataan dan pengujian dampak data studi baru terhadap dua sudut pandang berbeda (A dan B).",
    "Pada bagian kedua ini, variasi kombinasi pernyataan yang memperlemah dibuat lebih beragam (tidak selalu dua pernyataan—bisa satu, tiga, atau bahkan empat pernyataan memperlemah sekaligus). Selain itu, kamu juga melatih soal perbandingan Pendapat A dan Pendapat B saat diuji oleh satu fakta data terbaru.",
    "Untuk soal tipe 'A menyatakan... B menyatakan... Data menunjukkan...', identifikasi terlebih dahulu apakah data itu menyentuh topik A saja, topik B saja, atau sama sekali di luar argumen keduanya ('Tidak relevan dengan pernyataan A dan B').",
    "1. Skema Keputusan 5 Opsi (Argumen A vs B + Data)",
    "Uji data lapangan terhadap klaim A dan klaim B secara terpisah:",
    [
      "Memperkuat A / B: Data memberi bukti nyata keberhasilan atau penyebab yang persis dikatakan pihak A atau B.",
      "Memperlemah A / B: Data menunjukkan klaim 'paling ampuh' atau penyebab utama pihak A/B ternyata tidak berlaku (mis. korban pinjol ilegal ternyata sudah mengerti literasi bunga tinggi → melemahkan A).",
      "Tidak Relevan: Data membahas sisi lain (mis. keuntungan ekonomi nelayan) yang tidak menyentuh penyebab kerusakan terumbu karang versi A maupun B.",
    ],
    "2. Evaluasi Pernyataan 1–5 Secara Independen",
    "Saat menilai lima pernyataan tabel:",
    [
      "Nilai tiap nomor (1) sampai (5) secara terpisah satu per satu agar tidak tertipu asumsi bahwa jawabannya selalu berpasangan dua angka.",
    ],
    "Pada soal data vs A & B, cek kata kunci objeknya dulu: jika data hanya menguji topik A, eliminasi langsung opsi yang menyebut B (dan sebaliknya)!",
  ),
  createLesson(
    "PU",
    7,
    "07. Kualitas Simpulan",
    "Evaluasi Argumen & Kualitas Simpulan",
    "Pasti Benar | Mungkin Benar | Pasti Salah | Mungkin Salah | Tidak Relevan",
    "Menilai derajat kepastian sebuah simpulan hipotesis berdasarkan ketercukupan premis dan bukti di dalam wacana.",
    "Berbeda dari soal mencari simpulan baru, soal Kualitas Simpulan SUDAH menyediakan satu kalimat 'Simpulan: ...' di bawah teks. Kamu diminta menilai status kebenaran simpulan tersebut ke dalam satu dari lima skala kepastian: Pasti Benar, Mungkin Benar, Pasti Salah, Mungkin Salah, atau Tidak Relevan.",
    "Kunci tertinggi dalam sub-materi ini adalah membedakan batas tipis antara PASTI vs MUNGKIN. Klaim prediksi masa depan tanpa kepastian mutlak di teks umumnya bernilai MUNGKIN BENAR atau MUNGKIN SALAH.",
    "1. Panduan Memilih 5 Kategori Kualitas Simpulan",
    "Ikuti standar penilaian logika UTBK-SNBT berikut:",
    [
      "Pasti Benar: Seluruh syarat logis terpenuhi dan dinyatakan secara eksplisit/deduktif mutlak di dalam bacaan.",
      "Mungkin Benar: Selaras dengan arah/tren atau tujuan kebijakan di bacaan (mis. pembebasan PBB diharapkan memperlambat alih fungsi lahan), tetapi keberhasilannya belum teruji mutlak karena bisa ada faktor eksternal.",
      "Pasti Salah: Kontradiksi langsung 180 derajat dengan fakta tertulis atau memakai kata 'dipastikan tidak akan pernah' padahal teks menyebut adanya faktor lain.",
      "Mungkin Salah: Arahnya berlawanan dengan indikasi atau peringatan risiko dalam teks, namun belum dibantah secara eksplisit.",
      "Tidak Relevan: Simpulan melompat membahas topik atau variabel yang sama sekali tidak berkaitan dengan bacaan.",
    ],
    "2. Jebakan Kata Mutlak di Simpulan ('Dipastikan', 'Selalu', 'Tidak Pernah')",
    "Cermati kata keterangan kepastian di dalam kalimat Simpulan:",
    [
      "Jika teks hanya membahas satu penyebab (mis. cahaya biru menekan melatonin) lalu simpulan mengklaim 'menghindari gawai DIPASTIKAN membuat tidur tidak pernah terganggu', klaim itu PASTI SALAH / MUNGKIN SALAH karena mengabaikan faktor medis lain.",
    ],
    "Simpulan yang mengandung kata mutlak ('dipastikan', 'pasti tidak mungkin') terhadap suatu kondisi biologis/ekonomi yang kompleks hampir tidak pernah bernilai Pasti Benar!",
  ),
  createLesson(
    "PU",
    8,
    "08. Simpulan yang Didukung",
    "Evaluasi Argumen & Kualitas Simpulan",
    "Didukung Teks = Konsisten Proporsional dengan Fakta + Tanpa Overgeneralization",
    "Menentukan inferensi induktif maupun deduktif yang paling kuat didukung oleh bukti bacaan ilmiah dan sosial-ekonomi.",
    "Soal Simpulan yang Didukung menguji kemampuan merumuskan kesimpulan terbaik yang logis, masuk akal, dan proporsional terhadap bukti empiris dalam teks. Berbeda dari logika simbolik murni, soal ini menggabungkan informasi kausal dari teks Sains dan Soshum.",
    "Prinsip emasnya: simpulan yang didukung tidak pernah melampaui jangkauan bukti ('sebagian besar' jangan digeneralisasi jadi 'seluruhnya', 'berpotensi' jangan diubah jadi 'selalu').",
    "1. Tiga Langkah Menemukan Simpulan yang Paling Didukung",
    "Uji setiap pilihan jawaban A–E menggunakan tiga saringan berikut:",
    [
      "Cari yang Proporsional (Safe Hedging): Simpulan terbaik memakai pengukur yang tepat ('sulit ditemukan', 'berpotensi', 'cenderung', 'membantu').",
      "Waspadai Overgeneralization: Coret opsi yang menyamaratakan fakta sebagian menjadi 'seluruh organisme', 'selalu merugi', atau 'semata-mata disebabkan oleh...'.",
      "Hindari Out of Scope (Lompatan Logika): Jangan memilih klaim larangan pemerintah atau kebijakan baru yang sama sekali tidak disinggung dalam bacaan.",
    ],
    "2. Menggabungkan Dua Kalimat Kunci (Simpulan Rantai Alami)",
    "Perhatikan contoh silogisme alami dalam teks sains:",
    [
      "Jika teks menyatakan 'karang pembentuk terumbu butuh cahaya matahari untuk zooxanthellae sehingga hanya subur di < 50 m', maka simpulan yang pasti didukung adalah 'terumbu karang jenis ini sulit tumbuh subur di dasar palung laut yang gelap'.",
    ],
    "Coret opsi yang mengandung kata 'seluruh', 'semua', 'selalu', 'semata-mata', atau 'melarang' jika kata-kata tersebut tidak tercantum di dalam paragraf!",
  ),
  createLesson(
    "PU",
    9,
    "09. Hitung Sederhana & Aritmetika Dasar",
    "Penalaran Kuantitatif & Interpretasi Data",
    "Pecahan ↔ Desimal ↔ Persen  |  Diskon & Persentase  |  Pekerja–Waktu  |  SPLDV Cepat",
    "Menguasai konversi cepat pecahan–persen, perbandingan senilai & berbalik nilai, himpunan irisan, serta aljabar praktis.",
    "Penalaran Kuantitatif di subtes PU tidak menuntut rumus kalkulus atau geometri analitik berat—fokusnya adalah kecepatan menghitung operasi dasar pecahan, persentase, perbandingan berbalik nilai (proyek pekerja vs waktu), irisan himpunan dua kelompok, serta eliminasi dua variabel.",
    "Kemampuan mengubah pecahan biasa menjadi desimal/persen di luar kepala (seperti 3/4 = 0,75, 1/8 = 12,5%, 3/5 = 60%) menghemat separuh waktu pengerjaanmu di ruang ujian.",
    "1. Empat Rumus Cepat Aritmetika PU",
    "Simpan dan latih keempat pola hitungan tersering berikut:",
    [
      "Konversi Cepat: Samakan semua bentuk ke desimal (atau pecahan berpenyebut kecil) sebelum menjumlahkan 3/4 + 0,65 - 35%.",
      "Diskon Bertahap / Keuntungan: Untung = Jual - Beli; Persen untung/diskon selalu dihitung terhadap harga AWAL / BELI.",
      "Perbandingan Berbalik Nilai (Proyek): Beban Kerja = Pekerja × Hari. Tambahan pekerja = (Beban Sisa / Sisa Hari) - Pekerja Awal.",
      "Irisan 2 Himpunan: Total = A + B - Irisan + Tidak Keduanya.",
    ],
    "2. Trik Eliminasi SPLDV Berkebalikan",
    "Jika menjumpai dua persamaan koefisien silang seperti 3A + 2J = 115.000 dan 2A + 3J = 110.000:",
    [
      "Jika yang ditanya (A + J), langsung JUMLAHKAN kedua persamaan (5A + 5J = 225.000) lalu bagi 5 (A + J = 45.000) tanpa perlu mencari nilai A dan J satu per satu!",
    ],
    "Hafalkan desimal pecahan populer (1/4 = 0,25; 1/5 = 0,2; 1/8 = 0,125; 1/3 ≈ 0,333; 5/7 ≈ 0,714) supaya perbandingan nilai langsung terlihat tanpa perkalian panjang!",
  ),
  createLesson(
    "PU",
    10,
    "10. Analitik Kuantitatif (Bagian 1)",
    "Penalaran Kuantitatif & Interpretasi Data",
    "Keuntungan Bersih  |  Harga Sebelum Pajak  |  Kecepatan Susul-Menyusul & Berpapasan",
    "Memecahkan soal cerita analitik kuantitatif multi-tahap: jual-beli dengan susut barang, pajak-diskon, efisiensi produksi, dan gerak relatif.",
    "Analitik Kuantitatif menguji nalar menerjemahkan soal cerita nyata menjadi model perhitungan beberapa langkah berurutan. Di antaranya: menghitung untung bersih ketika sebagian barang membusuk (tak laku), menghitung harga sebelum PPN 10% lalu memberi diskon, hingga kecepatan berpapasan dua kendaraan yang berangkat pada jam berbeda.",
    "Kesalahan paling umum di sini bukan pada matematikanya, melainkan salah membaca basis perhitungan (misalnya diskon 15% dari harga SEBELUM pajak, bukan sesudah pajak).",
    "1. Strategi Soal Jual-Beli, Pajak, & Kapasitas Produksi",
    "Ikuti urutan langkah aman agar tidak tertukar variabel:",
    [
      "Pajak Penjualan: Harga Setelah Pajak = Harga Awal × (100% + %Pajak). Jadi jika harga setelah PPN 10% = 4.400.000, maka Harga Awal = 4.400.000 : 1,10 = 4.000.000.",
      "Susut / Barang Busuk: Modal dihitung dari TOTAL seluruh unit yang dibeli, tetapi Pemasukan hanya dihitung dari unit yang LAKU terjual.",
      "Kapasitas Produksi Bersama: Hitung kebutuhan bahan per 1 unit barang masing-masing sebelum mengurangkan total bahan yang tersedia.",
    ],
    "2. Soal Berpapasan Beda Waktu Berangkat",
    "Samakan waktu acuan kedua kendaraan terlebih dahulu:",
    [
      "Hitung jarak yang ditempuh kendaraan pertama selama selisih waktu keberangkatan (mis. 30 menit = 0,5 jam × v1).",
      "Kurangkan jarak awal ke total jarak → Sisa Jarak; lalu Waktu Papasan = Sisa Jarak : (v1 + v2) terhitung sejak kendaraan kedua berangkat!",
    ],
    "Selalu cek apakah diskon dihitung 'dari harga sebelum pajak' atau 'dari harga berlabel'—satu kata pembeda itu menentukan pilihan opsi A–E!",
  ),
  createLesson(
    "PU",
    11,
    "11. Analitik Kuantitatif (Bagian 2)",
    "Penalaran Kuantitatif & Interpretasi Data",
    "Rasio Berubah (Cross-Multiply)  |  Kereta Menyusul  |  Rata-Rata Maksimal  |  Campuran Larutan",
    "Menguasai teknik aljabar rasio dinamis, gerak menyusul, batas atas rata-rata gabungan, titik impas (BEP), dan kadar campuran.",
    "Bagian kedua Analitik Kuantitatif membahas soal penalaran angka tingkat lanjut: perubahan perbandingan akibat pemindahan barang ('Dito dan Fajar bertukar kelereng'), menghitung titik temu ketika kendaraan cepat menyusul kendaraan lambat, mencari nilai rata-rata MAKSIMAL kelompok ketika skor minimumnya dibatasi, hingga kadar alkohol hasil campuran.",
    "Kunci menaklukkan soal tipe ini adalah membuat variabel pengali rasio (x) atau persamaan massa zat terlarut agar seluruh soal terselesaikan dalam 3–4 baris perhitungan bersih.",
    "1. Model Cepat Rasio Berubah, Menyusul, & Campuran",
    "Gunakan model matematis ringkas untuk tiap pola:",
    [
      "Rasio Awal a : b lalu berpindah k: Nyatakan jumlah awal sebagai ax dan bx, susun (ax ± k) / (bx ∓ k) = c / d, lalu kalikan silang.",
      "Menyusul (Searah): Waktu Susul = Selisih Jarak Awal : (v_cepat - v_lambat); lalu Jarak dari titik asal = v_cepat × Waktu Susul.",
      "Campuran Larutan (%Kadar): Total Zat Terlarut = (%1 × V1) + (%2 × V2); Kadar Akhir = Total Zat / (V1 + V2) × 100%.",
    ],
    "2. Mengoptimalkan Rata-Rata Maksimal & Titik Impas",
    "Untuk soal nilai ekstrem ('rata-rata maksimal yang mungkin...') dan BEP usaha:",
    [
      "Agar satu kelompok atau peserta bernilai MAKSIMAL, set peserta lain ke nilai MINIMUM yang diizinkan syarat soal!",
      "Titik Impas (BEP): Total Biaya Tetap : (Harga Jual per Unit - Biaya Variabel per Unit).",
    ],
    "Ingat perbedaan tanda pada gerak relatif: Berpapasan (lawan arah) kecepatannya DIJUMLAHKAN (v1 + v2), sedangkan Menyusul (searah) kecepatannya DIKURANGKAN (v_cepat - v_lambat)!",
  ),
  createLesson(
    "PU",
    12,
    "12. Interpretasi Data",
    "Penalaran Kuantitatif & Interpretasi Data",
    "% Kenaikan = (Baru - Lama) / Lama × 100%  |  Rasio  |  Proporsi  |  Proyeksi Tren",
    "Membaca tabel multi-variabel secara presisi untuk menghitung persentase kenaikan tertinggi, proporsi kuartal, rasio, dan proyeksi tren.",
    "Interpretasi Data menjadi penutup yang krusial karena di UTBK-SNBT asli hampir selalu ada satu paket data tabel/grafik untuk menjawab beberapa nomor sekaligus. Kesalahan membaca judul kolom atau satuan tabel ('dalam ribuan orang', 'dalam jutaan dolar AS') dapat menggugurkan perhitungan yang sebenarnya mudah.",
    "Selain ketelitian membaca angka, kamu juga perlu cepat membandingkan pecahan rasio pertumbuhan agar tidak perlu membagi semua baris sampai desimal kedua jika jawabannya sudah mencolok.",
    "1. Empat Keterampilan Inti Membaca Tabel Data",
    "Terapkan empat teknik validasi sebelum menghitung:",
    [
      "Cek Satuan Tabel: Perhatikan catatan satuan ('dalam ribuan', '% dari total anggaran') agar tidak salah kelipatan nol pada opsi jawaban.",
      "Persentase Kenaikan: Selalu bagi selisih dengan nilai TAHUN AWAL (tahun pembanding lebih lama), bukan tahun terbaru!",
      "Perubahan Proporsi Anggaran: Ketika proporsi berubah antar-kuartal tetapi total anggarannya juga berubah (mis. Kuartal I Rp500 jt vs Kuartal II Rp600 jt), hitung NOMINAL masing-masing pos terlebih dahulu sebelum membandingkan naik/turunnya.",
      "Proyeksi Persentase Tetap: Jika laju pertumbuhan % tahun berikutnya sama, kalikan nilai terakhir dengan (1 + %kenaikan).",
    ],
    "2. Estimasi Cepat Mencari Kenaikan Tertinggi",
    "Bandingkan kenaikan antar-komponen tanpa harus menghitung desimal rumit untuk semua baris:",
    [
      "Jika kenaikan nilai sudah jauh melampaui seperempat atau sepertiga nilai awal (mis. naik 30 dari 75 = 40%) sementara baris lain naik di bawah seperempat (30 dari 150 = 20%), langsung kunci baris terbesar dan hitung persis hanya bila ada dua kandidat berdekatan.",
    ],
    "Periksa selalu dua jebakan klasik tabel: (1) total basis yang berbeda antar periode/kuartal, dan (2) pertanyaan menanyakan 'selisih rata-rata' vs 'rata-rata surplus'!",
  ),
];

const PK_LESSONS: ReadonlyArray<SubMaterialLesson> = [
  createLesson(
    "PK",
    1,
    "01. Kompilasi (Eksponen, Aljabar, Fungsi, SPLTV, Statistika, Akar)",
    "Aljabar, Persamaan, & Bilangan",
    "aᵐ · aⁿ = aᵐ⁺ⁿ  |  x₁ + x₂ = -b/a  |  Mean = Σx / n  |  P vs Q",
    "Pemetaan terpadu seluruh materi inti Pengetahuan Kuantitatif mulai dari eksponen, akar, SPLTV, fungsi, hingga kecukupan data.",
    "Sub-materi kompilasi ini merangkum kombinasi topik yang paling sering keluar bersisian di subtes Pengetahuan Kuantitatif UTBK-SNBT: penyederhanaan eksponen dan bentuk akar berulang, deret aritmetika, SPLTV sederhana, hingga tipe soal perbandingan P vs Q dan kecukupan pernyataan (1) dan (2).",
    "Kunci kecepatan pada paket kompilasi adalah mengenali pola khusus—misalnya bentuk akar bersarang √(a + b ± 2√(ab)) = √a ± √b—serta menguji pernyataan (1) dan (2) secara terpisah tanpa langsung menggabungkannya terlalu cepat.",
    "1. Pilar Rumus Cepat Paket Kompilasi",
    "Hafalkan empat identitas berfrekuensi tinggi berikut:",
    [
      "Eksponen & Akar: √(a + b + 2√(ab)) = √a + √b; samakan basis prima (2, 3, 5) sebelum menyederhanakan pecahan berpangkat.",
      "Identitas Akar Kuadrat: 1/α² + 1/β² = ((α + β)² - 2αβ) / (αβ)² memakai Vieta.",
      "Statistika: jumlah seluruh data = rata-rata × banyaknya data; median adalah nilai tengah setelah data diurutkan.",
      "Garis Tegak Lurus: hasil kali gradien m₁ · m₂ = -1 dan titik puncak parabola xₚ = -b/(2a).",
    ],
    "2. Strategi Tipe Soal (1), (2), (3), (4) & P vs Q",
    "Hindari kesalahan umum saat mengerjakan variasi format UTBK:",
    [
      "Jika pernyataan (1) sudah cukup menjawab pertanyaan tunggal sedangkan (2) tidak, kunci langsung (A) tanpa ragu.",
      "Pada tipe pilihan (1)(2)(3), jika pernyataan (1) benar, opsi yang hanya memuat (4) atau 'SEMUA SALAH' otomatis gugur.",
    ],
    "Untuk bentuk akar bersarang √(11 + √72), ubah √72 menjadi 2√18 terlebih dahulu, lalu cari dua bilangan yang jumlahnya 11 dan hasil kalinya 18 (yaitu 9 dan 2)!",
  ),
  createLesson(
    "PK",
    2,
    "02. Persamaan Kuadrat",
    "Aljabar, Persamaan, & Bilangan",
    "ax² + bx + c = 0  |  D = b² - 4ac  |  x₁ + x₂ = -b/a  |  x₁x₂ = c/a",
    "Menentukan akar persamaan kuadrat, sifat akar melalui diskriminan D, rumus ABC, dan menyusun persamaan kuadrat baru.",
    "Persamaan kuadrat merupakan tulang punggung Pengetahuan Kuantitatif karena konsepnya terhubung dengan fungsi kuadrat, titik potong kurva, hingga pertidaksamaan. Kamu tidak selalu perlu mencari nilai x₁ dan x₂ satu per satu jika yang ditanyakan hanyalah kombinasi simetris seperti x₁² + x₂² atau 1/x₁ + 1/x₂.",
    "Dengan menguasai hubungan koefisien (rumus Vieta) dan interpretasi diskriminan D = b² - 4ac, sebagian besar soal dapat diselesaikan dalam 2–3 baris aljabar saja.",
    "1. Klasifikasi Jenis Akar Lewat Diskriminan (D)",
    "Nilai D = b² - 4ac menentukan sifat akar persamaan kuadrat ax² + bx + c = 0:",
    [
      "D > 0: Memiliki dua akar real berbeda (pada soal P vs Q sering menghasilkan pertidaksamaan c < batas).",
      "D = 0: Memiliki dua akar real kembar / menyinggung sumbu-x (sering dipakai mencari konstanta m atau k).",
      "D < 0: Memiliki dua akar imajiner / tidak real.",
    ],
    "2. Menyusun Persamaan Kuadrat Baru",
    "Jika akar barunya α dan β:",
    [
      "Gunakan bentuk x² - (α + β)x + (α · β) = 0.",
      "Rumus cepat selisih kuadrat akar: |x₁ - x₂| = √D / |a| (ingat selalu nilai mutlak/tanda positif untuk jarak selisih).",
    ],
    "Saat membagi pertidaksamaan kuadrat atau linear dengan bilangan negatif (mis. -4c > -64), JANGAN lupa membalik arah tanda pertidaksamaan menjadi c < 16!",
  ),
  createLesson(
    "PK",
    3,
    "03. Fungsi Sepotong",
    "Fungsi & Persamaan Garis",
    "f(x) = { aturan₁ jika syarat₁ ; aturan₂ jika syarat₂ }",
    "Mengevaluasi nilai fungsi piecewise, mencari nilai konstanta pada batas domain, serta komposisi fungsi bersyarat.",
    "Fungsi sepotong (piecewise function) mendefinisikan rumus yang berbeda untuk selang nilai x atau syarat bilangan tertentu—misalnya dibedakan untuk x < 1 vs x ≥ 1, bilangan genap vs ganjil, atau bilangan bulat vs pecahan.",
    "Tantangan utama tipe soal ini bukan pada kerumitan aljabarnya, melainkan ketelitian memilih cabang aturan yang tepat sebelum melakukan substitusi—terlebih jika fungsinya dikomposisikan bertingkat seperti f(f(x)) atau diselesaikan terbalik dari nilai f(k) ke nilai k.",
    "1. Langkah Evaluasi Aman Fungsi Bersyarat",
    "Ikuti tiga tahap berikut agar tidak salah pilih rumus:",
    [
      "Cek nilai input terhadap syarat domain paling spesifik terlebih dahulu (perhatikan tanda < vs ≤ dan syarat bilangan bulat/pecahan).",
      "Untuk fungsi komposisi bertahap f(g(x)), hitung output fungsi dalam terlebih dahulu, lalu cek ulang syarat cabang mana yang cocok untuk nilai hasil tersebut.",
      "Saat mencari nilai a yang memenuhi f(a) = target, uji SETIAP cabang yang mungkin lalu verifikasi apakah nilai a yang ketemu memenuhi syarat domain cabangnya!",
    ],
    "2. Fungsi Nilai Mutlak sebagai Piecewise",
    "Ingat definisi dasar nilai mutlak:",
    [
      "|x - c| = x - c jika x ≥ c, dan -(x - c) jika x < c.",
    ],
    "Pada soal mencari nilai x jika f(x) = konstanta, selalu cek kembali syarat domain setelah mendapat akar x—akar yang berada di luar domain cabang wajib dicoret (tidak memenuhi)!",
  ),
  createLesson(
    "PK",
    4,
    "04. Fungsi Linear dan Persamaan Garis",
    "Fungsi & Persamaan Garis",
    "y = mx + c  |  m = (y₂ - y₁)/(x₂ - x₁)  |  Sejajar: m₁=m₂  |  Tegak Lurus: m₁·m₂=-1",
    "Menentukan gradien, menyusun persamaan garis sejajar/tegak lurus, mencari titik potong, dan analisis kecukupan data garis.",
    "Fungsi linear dan geometri garis lurus rutin hadir di Pengetahuan Kuantitatif baik dalam bentuk hitungan langsung maupun tipe soal kecukupan data (pernyataan 1 dan 2). Kamu harus terbiasa bergerak bolak-balik antara bentuk eksplisit y = mx + c, bentuk implisit ax + by + c = 0 (dengan m = -a/b), dan dua titik (x₁, y₁), (x₂, y₂).",
    "Khusus garis tegak x = k, pahami bahwa gradiennya tidak terdefinisi karena penyebut x₂ - x₁ = 0; sebaliknya garis mendatar y = k memiliki gradien m = 0.",
    "1. Relasi Dua Garis & Pembacaan Grafik",
    "Aturan cepat hubungan antar-garis:",
    [
      "Dua garis sejajar memiliki gradien sama (m₁ = m₂).",
      "Dua garis saling tegak lurus memenuhi m₁ × m₂ = -1 (kebalikan negatifnya).",
      "Titik potong sumbu-x terjadi saat y = 0, dan titik potong sumbu-y terjadi saat x = 0.",
    ],
    "2. Uji Kecukupan Data pada Persamaan Garis",
    "Sebuah garis unik di bidang kartesius membutuhkan minimal dua informasi bebas (dua titik berbeda, atau satu titik + satu gradien):",
    [
      "Jika hanya diketahui sejajar dengan garis lain tanpa satu titik lewat atau intersep, posisi garis belum unik.",
      "Waspadai gradien garis vertikal (x₁ = x₂): kedua titik memang menentukan garisnya secara unik sebagai garis vertikal.",
    ],
    "Untuk persamaan implisit ax + by + c = 0, gradien langsung didapat dengan rumus -a/b tanpa perlu repot memindah-mindahkan seluruh suku.",
  ),
  createLesson(
    "PK",
    5,
    "05. Fungsi Kuadrat",
    "Fungsi & Persamaan Garis",
    "f(x) = a(x - xₚ)² + yₚ  |  xₚ = -b/(2a)  |  Nilai Ekstrem & Perpotongan",
    "Menganalisis titik puncak parabola, sumbu simetri, keterbukaan kurva, pergeseran grafik, dan posisi terhadap sumbu-x atau garis.",
    "Fungsi kuadrat f(x) = ax² + bx + c memetakan sifat-sifat parabola di bidang koordinat. Di SNBT, soal tidak hanya menyuruh menghitung nilai f(k), tetapi juga merekonstruksi persamaan parabola dari titik puncak (xₚ, yₚ) atau dua titik potong sumbu-x, serta menentukan kondisi menyinggung/memotong terhadap sebuah garis lurus.",
    "Pahami peran setiap parameter: tanda a menentukan grafik terbuka ke atas (a > 0, nilai minimum) atau ke bawah (a < 0, nilai maksimum), sementara c selalu menjadi ordinat titik potong dengan sumbu-y.",
    "1. Tiga Bentuk Penulisan Fungsi Kuadrat",
    "Pilih bentuk yang paling hemat langkah sesuai informasi soal:",
    [
      "Diketahui titik puncak (xₚ, yₚ) & 1 titik lain: gunakan y = a(x - xₚ)² + yₚ.",
      "Diketahui dua titik potong sumbu-x (x₁, 0) dan (x₂, 0): gunakan y = a(x - x₁)(x - x₂).",
      "Diketahui tiga titik sembarang / sumbu simetri: gunakan bentuk umum y = ax² + bx + c dengan xₚ = -b/(2a).",
    ],
    "2. Posisi Parabola vs Garis Lurus",
    "Substitusikan garis y = mx + k ke parabola lalu cek diskriminan persamaan gabungan:",
    [
      "Memotong di dua titik jika D > 0; menyinggung tepat di satu titik jika D = 0; tidak berpotongan jika D < 0.",
    ],
    "Jika sebuah parabola memiliki sumbu simetri x = p, dua titik mana pun dengan nilai y yang sama selalu berjarak sama dari x = p sehingga xₚ = (x₁ + x₂)/2!",
  ),
  createLesson(
    "PK",
    6,
    "06. Aljabar dan Persamaan",
    "Aljabar, Persamaan, & Bilangan",
    "(x + y)² = x² + 2xy + y²  |  x² - y² = (x - y)(x + y)  |  SPLDV & Aljabar",
    "Manipulasi bentuk aljabar, identitas faktorisasi, pecahan aljabar, persamaan kuadrat terkait, serta soal cerita usia & sistem persamaan.",
    "Topik Aljabar dan Persamaan melatih ketangkasan mengubah ekspresi kompleks menjadi sederhana lewat identitas istimewa tanpa harus menghitung akar atau memfaktorkan manual yang panjang. Bentuk selisih dua kuadrat dan kuadrat jumlah-selisih muncul hampir di setiap paket PK.",
    "Selain itu, soal cerita berbasis SPLDV (seperti perbandingan umur, harga satuan, dan jumlah bilangan) menguji ketepatan menerjemahkan kalimat Bahasa Indonesia menjadi model persamaan yang benar.",
    "1. Empat Identitas Aljabar Wajib Hafal",
    "Gunakan identitas ini untuk mempercepat hitungan:",
    [
      "a² - b² = (a - b)(a + b) — sangat sering dipakai menyederhanakan pembilang pecahan aljabar atau menghitung x - y saat diketahui x² - y² dan x + y.",
      "(a + b)² = a² + b² + 2ab dan (a - b)² = a² + b² - 2ab.",
      "(a + b)² - (a - b)² = 4ab.",
    ],
    "2. Syarat Penyebut & Solusi Soal Cerita",
    "Pastikan pemfaktoran aljabar tetap memperhatikan domain:",
    [
      "Sebelum mencoret faktor (x - c) di pembilang dan penyebut, pastikan terdapat syarat x ≠ c.",
      "Untuk soal usia ('lima tahun yang lalu', 'empat tahun lagi'), selalu geser KEDUA variabel usia orangnya dengan konstanta yang sama.",
    ],
    "Jika soal memberi x² - y² dan x + y lalu menanyakan x atau y, langsung bagi keduanya untuk memperoleh x - y, lalu eliminasi cepat bersama x + y!",
  ),
  createLesson(
    "PK",
    7,
    "07. Fungsi Komposisi dan Fungsi Invers",
    "Fungsi & Persamaan Garis",
    "(f ∘ g)(x) = f(g(x))  |  f(a) = b ⇔ f⁻¹(b) = a  |  (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹",
    "Menentukan fungsi dalam atau luar dari suatu komposisi, mencari rumus invers fungsi linear/pecahan, dan mengevaluasi nilai invers.",
    "Fungsi komposisi (f ∘ g)(x) = f(g(x)) dan fungsi invers f⁻¹(x) adalah materi favorit UTBK karena sangat efisien mengevaluasi alur logika aljabar balik. Kamu perlu mahir menemukan fungsi luar f(x) jika diketahui g(x) dan (f ∘ g)(x), maupun sebaliknya mencari fungsi dalam g(x).",
    "Ingat sifat emas f(a) = b ⇔ f⁻¹(b) = a: kalau soal hanya meminta angka seperti f⁻¹(5) atau (g ∘ f)⁻¹(3), kamu TIDAK perlu susah payah mencari rumus invers lengkapnya—cukup cari input yang menghasilkan 5 atau 3!",
    "1. Mencari f(x) vs g(x) dari (f ∘ g)(x)",
    "Bedakan dua situasi berikut:",
    [
      "Diketahui f(x) & (f ∘ g)(x), cari g(x): langsung tulis f(g(x)) = hasil komposisi, lalu selesaikan secara aljabar untuk g(x).",
      "Diketahui g(x) & (f ∘ g)(x), cari f(x): misalkan t = g(x), nyatakan x dalam t, substitusikan ke hasil komposisi, lalu ganti t kembali menjadi x.",
    ],
    "2. Rumus Cepat Invers Fungsi Pecahan Linear",
    "Untuk bentuk pecahan paling sering keluar f(x) = (ax + b)/(cx + d):",
    [
      "Tukar koefisien a dan d lalu kalikan -1: f⁻¹(x) = (-dx + b)/(cx - a) dengan syarat cx - a ≠ 0.",
    ],
    "Ketika ditanya nilai numerik seperti (f ∘ g)⁻¹(7), jangan balik rumusnya dahulu! Gunakan f(g(x)) = 7 dan selesaikan langsung untuk x!",
  ),
  createLesson(
    "PK",
    8,
    "08. Operasi Khusus",
    "Aljabar, Persamaan, & Bilangan",
    "a ⊕ b = aturan(a, b)  |  Sifat Komutatif, Asosiatif, Elemen Identitas, & Invers",
    "Memahami definisi operator biner atau fungsi khusus baru lalu mengevaluasi ekspresi bersarang, persamaan variabel, dan sifat aljabarnya.",
    "Soal Operasi Khusus memperkenalkan simbol buatan—seperti a ⊕ b, a * b, a ▲ b, atau ⌊x⌋—lengkap dengan aturan hitung baru. Tipe ini menguji kemampuan mengikuti definisi secara disiplin tanpa terpengaruh oleh sifat operasi aritmetika biasa (kecuali sudah dibuktikan).",
    "Hal paling krusial pada operasi bersarang seperti 3 ⊕ (1 ⊕ 2) adalah mengerjakan tanda kurung terdalam lebih dahulu karena operasi buatan belum tentu bersifat asosiatif maupun komutatif.",
    "1. Teknik Evaluasi Bersarang & Penyelesaian Variabel",
    "Terapkan langkah sistematis:",
    [
      "Posisikan dengan teliti mana unsur kiri (a) dan mana unsur kanan (b) sesuai rumus definisinya.",
      "Kerjakan tanda kurung dari dalam ke luar terlebih dahulu.",
      "Jika variabel k berada di ruas kiri maupun kanan (mis. k * 4 = 14), langsung substitusi definisinya menjadi persamaan aljabar biasa lalu cari nilai k.",
    ],
    "2. Uji Sifat Aljabar (Komutatif & Elemen Identitas)",
    "Jika ditanya elemen identitas e dari operasi *, gunakan syarat a * e = a:",
    [
      "Buktikan a * b = b * a untuk semua nilai (atau temukan satu contoh penyangkal) sebelum menyimpulkan operasi bersifat komutatif.",
    ],
    "Jangan pernah mengasumsikan (a ⊕ b) ⊕ c = a ⊕ (b ⊕ c)! Selalu ikuti urutan tanda kurung yang tertulis pada soal.",
  ),
  createLesson(
    "PK",
    9,
    "09. Bangun Datar dan Geometri Koordinat",
    "Geometri & Trigonometri",
    "L△ = ½ a·t  |  d = √((x₂-x₁)² + (y₂-y₁)²)  |  Luas Lingkaran, Layang-Layang, Trapesium",
    "Menghitung keliling, luas, panjang diagonal, dan koordinat titik sudut bangun datar pada bidang maupun koordinat kartesius.",
    "Topik ini menggabungkan rumus-rumus bangun datar klasik (segitiga sama sisi, segitiga sama kaki, trapesium, belah ketupat, layang-layang, lingkaran) dengan bidang koordinat kartesius. Kamu dituntut cekatan membaca koordinat mendatar/tegak untuk menemukan alas, tinggi, maupun koordinat titik sudut keempat yang hilang.",
    "Untuk sudut-sudut koordinat yang membentuk ruas mendatar (y sama) atau tegak (x sama), panjang sisi cukup dihitung dengan selisih koordinat tanpa perlu rumus jarak Pythagoras yang panjang.",
    "1. Rumus Geometri Bangun Datar Kritis",
    "Pastikan rumus utama berikut siap pakai:",
    [
      "Segitiga Sama Sisi (sisi s): tinggi t = (√3/2)s dan luas L = (√3/4)s².",
      "Trapesium: L = ½ × (sisi sejajar₁ + sisi sejajar₂) × tinggi.",
      "Belah Ketupat & Layang-Layang: L = ½ × d₁ × d₂; pada belah ketupat diagonal berpotongan tegak lurus saling membagi dua sama panjang.",
      "Lingkaran (jari-jari r): keliling = 2πr, luas = πr², luas juring/panjang busur sebanding dengan sudut pusat α/360°.",
    ],
    "2. Tripel Pythagoras & Jarak Koordinat",
    "Kenali tripel Pythagoras inti agar hitung cepat tanpa kalkulator:",
    [
      "(3, 4, 5), (5, 12, 13), (7, 24, 25), (8, 15, 17) beserta kelipatannya (seperti 6-8-10 atau 9-12-15).",
    ],
    "Jika bangun berada di koordinat kartesius dengan sumbu x/y sejajar sisi bangun, gambarlah sketsa kasar arah kuadran titik agar koordinat titik keempat (misal C di kanan D) tidak salah tanda!",
  ),
  createLesson(
    "PK",
    10,
    "10. Kesebangunan",
    "Geometri & Trigonometri",
    "Sisi Bersesuaian Sebanding (a₁/a₂ = k)  |  Rasio Keliling = k  |  Rasio Luas = k²  |  Rasio Volume = k³",
    "Menyelesaikan kesebangunan dua segitiga, trapesium bergaris sejajar, bayangan benda, dan efek skala pada luas maupun volume.",
    "Dua bangun dikatakan sebangun apabila sudut-sudut yang bersesuaian sama besar dan perbandingan panjang sisi-sisi yang bersesuaian bernilai konstan (faktor skala k). Kesalahan paling sering terjadi saat soal menanyakan perbandingan LUAS atau VOLUME dari dua bangun sebangun—siswa lupa mengkuadratkan atau memangkat-tigakan rasio panjangnya.",
    "Selain kesebangunan segitiga dalam satu bangun (garis sejajar sisi alas, atau segitiga siku-siku dengan garis tinggi ke sisi miring), soal juga sering muncul pada konteks foto dalam bingkai serta pembesaran koordinat.",
    "1. Hukum Skala Panjang, Luas, dan Volume",
    "Jika rasio sisi dua bangun sebangun adalah a : b:",
    [
      "Rasio Panjang / Keliling / Tinggi = a : b.",
      "Rasio Luas Bangun Datar / Luas Permukaan = a² : b².",
      "Rasio Volume Bangun Ruang = a³ : b³.",
    ],
    "2. Kasus Trapesium & Garis Tinggi Segitiga Siku-Siku",
    "Hafalkan dua rumus cepat kesebangunan klasik:",
    [
      "Trapesium ABCD (AB // EF // CD) dengan jarak vertikal terbagi m : n: EF = (m·CD + n·AB)/(m + n).",
      "Pada kasus foto di dalam bingkai berlebar tepi sama, sisi luar dan sisi foto hanya sebangun jika selisih proporsi kiri-kanan dan atas-bawah memenuhi rasio lebar : tinggi!",
    ],
    "Hati-hati mencocokkan urutan titik bersesuaian! Jika △ABC ~ △PQR, maka rasio sisi wajib AB/PQ = BC/QR = AC/PR — jangan sampai tertukar.",
  ),
  createLesson(
    "PK",
    11,
    "11. Trigonometri Sudut Lancip",
    "Geometri & Trigonometri",
    "sin α = De/Mi  |  cos α = Sa/Mi  |  tan α = De/Sa  |  sin²α + cos²α = 1",
    "Menentukan rasio trigonometri segitiga siku-siku, identitas sudut penyiku (90° - α), sudut istimewa, dan soal tinggi/jarak pengamat.",
    "Pada sudut lancip (0° < α < 90°), semua nilai sinus, cosinus, dan tangen bernilai positif. Modal paling utama adalah memahami definisi segitiga siku-siku (Demi-Sami-Desa) dan mengubah informasi seperti sin α = a/b menjadi sisi lengkap segitiga lewat Teorema Pythagoras.",
    "Apabila variabel yang diketahui masih berbentuk huruf (misalnya tan α = p/q atau sin α = a/b), gunakan aturan aljabar yang sama persis: hitung sisi ketiga dalam akar kuadrat lalu susun rasio trigonometri lain maupun nilai (sin + cos)².",
    "1. Perbandingan Segitiga & Nilai Sudut Istimewa",
    "Pastikan nilai sudut 0°, 30°, 45°, 60°, 90° di luar kepala:",
    [
      "sin(30°)=½, sin(45°)=½√2, sin(60°)=½√3 (cos kebalikannya).",
      "tan(30°)=⅓√3, tan(45°)=1, tan(60°)=√3.",
      "Identitas Penyiku: dalam △ABC siku-siku di C, A + B = 90° sehingga sin A = cos B dan cos A = sin B.",
    ],
    "2. Kebalikan & Identitas Dasar",
    "Kenali pasangan kebalikan csc, sec, cot:",
    [
      "csc α = 1/sin α = Mi/De, sec α = 1/cos α = Mi/Sa, cot α = 1/tan α = Sa/De.",
      "Identitas utama: sin²α + cos²α = 1.",
    ],
    "Pada soal ketinggian tiang atau jarak pengamat (sudut elevasi), periksa apakah pengamat memiliki tinggi mata h yang harus dijumlahkan di akhir perhitungan!",
  ),
  createLesson(
    "PK",
    12,
    "12. Trigonometri Sudut Berelasi",
    "Geometri & Trigonometri",
    "Kuadran I (All +) | II (Sin +) | III (Tan +) | IV (Cos +)  •  180°/360° tetap, 90°/270° berubah",
    "Mengevaluasi nilai trigonometri pada Kuadran I–IV, sudut negatif, sudut > 360°, serta penyederhanaan ekspresi identitas berelasi.",
    "Sudut berelasi memperluas nilai sin, cos, tan, dan kebalikannya ke seluruh putaran kuadran (0° hingga 360° maupun sudut lebih dari satu putaran dan sudut negatif). Kunci anti-terbalik adalah memisahkan dua langkah secara disiplin: tentukan KUADRAN asal terlebih dahulu untuk mengunci tanda (+) atau (-), baru lihat patokan sudut sumbu horizontal (180°/360°) atau vertikal (90°/270°).",
    "Dengan cara ini, kamu tidak perlu menghafal puluhan rumus sudut berelasi—cukup hafal aturan ASTC dan sudut istimewa kuadran I.",
    "1. Dua Langkah Emas Mengubah Sudut Berelasi",
    "Terapkan berurutan untuk setiap sudut:",
    [
      "Cek Tanda Kuadran (ASTC — Asal Fungsi Soal!): Kuadran I (0°–90°) semua (+), II (90°–180°) hanya Sin/Csc (+), III (180°–270°) hanya Tan/Cot (+), IV (270°–360°) hanya Cos/Sec (+).",
      "Cek Perubahan Fungsi: pakai patokan 180° ± θ atau 360° - θ agar fungsi TETAP (sin → sin, cos → cos); hanya jika memakai 90° ± θ atau 270° ± θ fungsi berubah (sin ↔ cos, tan ↔ cot).",
    ],
    "2. Sudut Negatif & Sudut > 360°",
    "Sederhanakan sudut luar rentang dasar:",
    [
      "Sudut > 360°: kurangi kelipatan 360° sampai masuk 0°–360°.",
      "Sudut Negatif: sin(-θ) = -sin θ, tan(-θ) = -tan θ, sedangkan cos(-θ) = +cos θ (genap).",
    ],
    "Tips cepat: selalu gunakan sumbu horizontal (180° ± θ atau 360° - θ) supaya nama fungsi TIDAK berubah (sin tetap sin), sehingga lebih kecil risikonya tertukar saat ujian!",
  ),
];

const PM_LESSONS: ReadonlyArray<SubMaterialLesson> = [
  createLesson(
    "PM",
    1,
    "01. Geometri Bangun Datar, Ruang & Grafik (Berbasis Gambar)",
    "Geometri, Grafik & Pemodelan Ruang",
    "Luas Lingkaran = πr²  |  V Tabung = πr²t  |  V Kerucut = ⅓πr²t  |  Jalur Kisi = C(m+n, m)",
    "Membaca ilustrasi lintasan lari, grafik batang majemuk, tangki silo tabung-kerucut, dan peta kisi kota secara presisi.",
    "Paket berbasis gambar menguji kemampuan mengekstrak angka dan ukuran langsung dari ilustrasi visual sebelum menerapkan rumus geometri atau statistika. Ketelitian membaca radius vs diameter, lebar lintasan di dua sisi, serta tinggi kerucut sangat menentukan hasil akhir.",
    "Pada soal peta kisi (grid), lintasan terpendek dari A(0,0) menuju B(m,n) tanpa berbalik arah selalu terdiri atas m langkah ke kanan dan n langkah ke atas sehingga total lintasannya m + n dan banyak rutenya dapat dihitung memakai kombinasi.",
    "1. Strategi Membaca Gambar Bangun Datar & Ruang",
    "Hindari jebakan visual yang sering muncul pada gambar soal:",
    [
      "Cek Diameter vs Jari-Jari: Jika sisi persegi panjang menempel tepat pada diameter setengah lingkaran (mis. BC = 28 m), maka r = 14 m — dan jika ada lintasan luar selebar 2 m, jari-jari terluar menjadi r + 2 m = 16 m.",
      "Bagian Silo Terisi Sebagian: Pada kerucut terbalik, jari-jari permukaan isi di ketinggian h₂ sebanding dengan rasio tingginya (r₂/r₁ = h₂/h₁) lewat kesebangunan sebelum menghitung volume.",
      "Grafik Batang Majemuk: Pastikan membedakan batang Kopi vs Matcha pada setiap hari sebelum menjumlahkan atau mencari selisih persentasenya.",
    ],
    "2. Lintasan Terpendek Pada Peta Kisi (Grid)",
    "Hitung rute wajib melewati titik perantara C dengan aturan perkalian kombinasi:",
    [
      "Banyak rute terpendek A → B melewati C = C(Δx₁ + Δy₁, Δx₁) × C(Δx₂ + Δy₂, Δx₂).",
    ],
    "Selalu periksa apakah lintasan sekeliling lapangan menambah ukuran di KEDUA sisi persegi panjang (+4 m total pada sisi selebar 2 m di kiri-kanan) atau hanya satu sisi terbuka!",
  ),
  createLesson(
    "PM",
    2,
    "02. Deret Barisan, Peluang Bola & Fungsi Laba",
    "Deret, Eksponensial, Peluang & Optimasi",
    "Uₙ = a + (n-1)b  |  Sₙ = ½n(2a + (n-1)b)  |  P(E) = n(E)/n(S)  |  Puncak xₚ = -b/(2a)",
    "Memodelkan barisan kursi bertingkat, peluang pengambilan bola berwarna, fungsi laba kuadrat, dan luas taman persegi panjang.",
    "Sub-materi ini menggabungkan empat skenario klasik SNBT: menyusun rumus jumlah barisan kursi auditorium (deret aritmetika), menghitung peluang pengambilan dua bola sekaligus/tanpa pengembalian, memaksimalkan laba bulanan fungsi kuadrat, dan mencari luas jalan di tengah atau sekeliling taman.",
    "Perhatikan beda antara soal peluang 'dengan pengembalian' vs 'tanpa pengembalian': pada pengambilan kedua tanpa pengembalian, total bola di kantong selalu berkurang satu.",
    "1. Deret Aritmetika & Fungsi Laba Kuadrat",
    "Gunakan rumus standar dengan cermat:",
    [
      "Barisan Kursi: Jika baris pertama a dan setiap baris bertambah tetap b kursi, maka kursi baris ke-n adalah Uₙ = a + (n - 1)b dan total n baris Sₙ = ½n(a + Uₙ).",
      "Laba Maksimum Fungsi L(x) = -ax² + bx - c: Tercapai pada jumlah produksi xₚ = -b/(2a) (jangan lupa mengalikan hasil akhir dengan satuan 'dalam ribu rupiah' jika diminta rupiah penuh!).",
    ],
    "2. Peluang Kombinasi & Geometri Taman",
    "Cek detail kondisi pengambilan bola dan batas luas:",
    [
      "Peluang dua bola berbeda warna sekaligus = [C(n₁,1)·C(n₂,1)] / C(N,2).",
      "Taman dengan kolam atau jalan di tengah: kurangkan langsung luas total dengan luas elemen bagian dalam.",
    ],
    "Di soal fungsi laba 'dalam ribu rupiah', kalikan jawaban numerik f(x) dengan 1.000 saat memilih opsi rupiah seperti Rp150.000,00!",
  ),
  createLesson(
    "PM",
    3,
    "03. Pertumbuhan Eksponensial, Pencacahan & Program Linear",
    "Deret, Eksponensial, Peluang & Optimasi",
    "N(t) = N₀ · r^(t/T)  |  Aturan Perkalian  |  Z = ax + by pada Titik Pojok",
    "Menghitung pertumbuhan koloni bakteri berkala, penyusunan kode/panitia, serta optimasi bahan jahit dalam program linear.",
    "Pertumbuhan bakteri mengikuti barisan geometri waktu berkala: jika jumlah menjadi k kali lipat setiap T jam, setelah t jam total kelipatan pembelahannya adalah N₀ × k^(t/T). Tipe pencacahan menguji pemisahan slot pilihan dengan syarat (misal angka pertama tidak boleh nol, atau ketua dan wakil harus berbeda orang).",
    "Sementara itu pada program linear konveksi, ubah batas persediaan kain menjadi dua pertidaksamaan linear lalu cari titik potong keduanya sebagai kandidat utama nilai maksimum/minimum.",
    "1. Pertumbuhan Eksponensial & Kaidah Pencacahan",
    "Waspadai aturan batas pada setiap digit dan periode:",
    [
      "Pada penyusunan bilangan/kode berbeda: kurangi 1 pilihan yang sudah terpakai untuk posisi berikutnya.",
      "Untuk soal bakteri: cek satuan awal (t = 0) dan berapa kali pembelahan terjadi hingga jam ke-t.",
    ],
    "2. Program Linear Dua Variabel",
    "Uji titik-titik pojok daerah himpunan penyelesaian:",
    [
      "Eliminasi kedua pertidaksamaan bahan untuk memperoleh titik potong (x, y), lalu bandingkan nilai fungsi tujuan Z pada semua titik sudut fisibel.",
    ],
    "Jika titik potong eliminasi menghasilkan pecahan pada soal barang utuh (kemeja/celana), periksa titik bilangan bulat terdekat yang masih memenuhi kedua kendala!",
  ),
  createLesson(
    "PM",
    4,
    "04. Statistika Data Tabel, Diskon, Kecepatan & SPLDV",
    "Aritmetika Sosial, SPLDV, Kecepatan & Statistika",
    "x̄ = Σ(f·x)/Σf  |  Harga Akhir = Harga(1-d)  |  t_susul = Δs / (v₂ - v₁)",
    "Menghitung mean-median tabel frekuensi, diskon ritel, waktu berpapasan/susul-menyusul kendaraan, dan SPLDV belanja.",
    "Paket ini berfokus pada literasi numerik sehari-hari: membaca tabel frekuensi untuk menemukan mean dan median (posisi data ke-n/2 dan ke-(n/2 + 1) bila n genap), menghitung harga akhir setelah diskon tunggal maupun beruntun, serta memodelkan dua kendaraan yang melaju pada rute yang sama.",
    "Untuk soal SPLDV barang toko ('3 buku + 2 pulpen = 50.000'), eliminasi salah satu variabel secara cepat dengan menyamakan koefisiennya terlebih dahulu.",
    "1. Membaca Tabel Distribusi Frekuensi",
    "Susun frekuensi kumulatif (fk) di samping kanan tabel:",
    [
      "Mean: Jumlahkan seluruh hasil kali (nilai × frekuensi) lalu bagi dengan Σf.",
      "Median (n = 20): Cari posisi data ke-10 dan ke-11 pada kolom frekuensi kumulatif, lalu ambil rata-ratanya.",
      "Modus: Pilih nilai dengan frekuensi tertinggi.",
    ],
    "2. Jarak Berpapasan & Diskon",
    "Rumus inti gerak dan harga:",
    [
      "Jika berangkat bersamaan dari dua arah berlawanan berjarak S: waktu bertemu t = S / (v₁ + v₂).",
      "Diskon bertingkat d₁% lalu d₂%: kalikan (1 - d₁)(1 - d₂), BUKAN menjumlahkan d₁ + d₂ secara langsung.",
    ],
    "Pada tabel frekuensi, pastikan kamu membagi Σ(nilai × frekuensi) dengan TOTAL FREKUENSI (misal 20 siswa), bukan dibagi banyaknya baris tabel (5 baris)!",
  ),
  createLesson(
    "PM",
    5,
    "05. Peluang Pengambilan, Optimasi Laba & Tabungan",
    "Deret, Eksponensial, Peluang & Optimasi",
    "P(sama) = [C(m,2)+C(b,2)]/C(N,2)  |  Tabungan Sₙ = ½n(2a + (n-1)b)",
    "Menghitung peluang pengambilan kelereng tanpa pengembalian, titik puncak laba sepatu, dan deret tabungan bulanan.",
    "Pada pengambilan kelereng satu per satu tanpa pengembalian, peluang dua kejadian berturut-turut dikalikan dengan memperhatikan berkurangnya kelereng yang diinginkan serta total kelereng di kotak pada pengambilan kedua.",
    "Soal tabungan berkala menggunakan deret aritmetika apabila selisih tabungan tiap bulan selalu konstan—bedakan secara teliti apakah pertanyaan menanyakan 'besar tabungan PADA bulan ke-n' (Uₙ) atau 'TOTAL tabungan SAMPAI bulan ke-n' (Sₙ).",
    "1. Pengambilan Tanpa Pengembalian vs Sekaligus",
    "Keduanya menghasilkan probabilitas identik jika urutan tidak dibedakan:",
    [
      "P(kedua hitam) = (h/N) × ((h - 1)/(N - 1)).",
      "P(minimal 1 putih) jauh lebih cepat dihitung memakai komplemen: 1 - P(tidak ada putih).",
    ],
    "2. Optimasi Laba & Luas",
    "Saat menyusun model kuadrat laba:",
    [
      "Break-even / impas terjadi saat L(x) = 0 atau Pendapatan = Biaya.",
      "Uₙ vs Sₙ tabungan: baca kata kunci 'pada bulan ke-...' (suku Uₙ) vs 'selama n bulan pertama' (jumlah Sₙ).",
    ],
    "Selalu cek ulang kata kunci 'tanpa pengembalian' vs 'dengan pengembalian' sebelum mengalikan pecahan pengambilan kedua!",
  ),
  createLesson(
    "PM",
    6,
    "06. Kaidah Pencacahan, Program Linear & Peluruhan",
    "Deret, Eksponensial, Peluang & Optimasi",
    "Aturan Perkalian  |  Z_max di Titik Pojok  |  M(t) = M₀ · (½)^(t/T)  |  P(t) = P₀ · r^n",
    "Menentukan susunan kepanitiaan, program linear toko roti, peluruhan massa zat radioaktif, dan pertumbuhan pengikut media sosial.",
    "Sub-materi ini menggabungkan dua arah eksponensial yang berkebalikan: peluruhan radioaktif (massa berkurang separuh tiap periode waktu paruh T) dan pertumbuhan lipat ganda (pengikut media sosial bertambah dengan rasio tetap tiap minggu/bulan).",
    "Pada program linear toko roti ('roti manis x buah, roti tawar y buah'), pastikan setiap kendala (tepung, gula, mentega, kapasitas oven) ditulis dalam pertidaksamaan terpisah sebelum menentukan area layak.",
    "1. Peluruhan Radioaktif vs Pertumbuhan Pengikut",
    "Gunakan satu bentuk pangkat seragam:",
    [
      "Peluruhan setengah setiap T jam: M(t) = M₀ × (½)^(t/T).",
      "Lipat r kali setiap P hari: N(t) = N₀ × r^(t/P).",
    ],
    "2. Kaidah Pencacahan Bersyarat",
    "Kerjakan posisi yang memiliki syarat khusus paling awal:",
    [
      "Misal ketua harus dari kelas XII atau angka puluhan ribu tidak boleh 0: isi slot bersyarat itu lebih dulu sebelum mengalikan slot sisanya.",
    ],
    "Untuk peluruhan eksponensial, jika hasil massa tersisa sudah cukup dekat (mis. 640 → 320 → 160 → 80 → 40 → 20), mencacah per periode jauh lebih cepat dan minim salah hitung!",
  ),
  createLesson(
    "PM",
    7,
    "07. Aritmetika Diskon, Jarak Berpapasan & Tabel Frekuensi",
    "Aritmetika Sosial, SPLDV, Kecepatan & Statistika",
    "v = s/t  |  Diskon Gabungan: (1-d₁)(1-d₂)  |  Eliminasi SPLDV  |  Mean Tabel",
    "Menghitung diskon produk olahraga + tambahan member, waktu tempuh truk berpapasan, harga kopi-roti SPLDV, dan statistika bacaan.",
    "Di konteks ritel, diskon tambahan ('diskon 20% lalu tambahan 15% khusus anggota') tidak sama dengan diskon 35%, melainkan dikenakan bertahap dari harga yang sudah didiskon pertama.",
    "Untuk soal keberangkatan dua truk pada pukul 09.30, ubah selisih menit ke pecahan jam secara akurat (misal 45 menit = 0,75 jam) sebelum menghitung jarak maupun jam tiba.",
    "1. Menghitung Jam Pertemuan Dua Kendaraan",
    "Ikuti tiga langkah standar:",
    [
      "Jika berangkat di jam yang berbeda, hitung dulu jarak yang sudah ditempuh kendaraan pertama sebelum kendaraan kedua berangkat.",
      "Hitung waktu berpapasan dari sisa jarak dibagi (v₁ + v₂).",
      "Tambahkan jam & menit hasilnya ke waktu keberangkatan pihak KEDUA.",
    ],
    "2. Diskon Bertahap & Statistika Frekuensi",
    "Hindari jebakan penjumlahan langsung persen diskon:",
    [
      "Harga bersih = Harga awal × (1 - d₁) × (1 - d₂).",
    ],
    "Jika ditanya 'berapa jarak yang telah ditempuh truk A saat berpapasan', kalikan v_A dengan TOTAL waktu truk A melaju (termasuk waktu start lebih awalnya jika berangkat lebih dulu)!",
  ),
  createLesson(
    "PM",
    8,
    "08. Fungsi Kuadrat Laba, Taman & Produksi Harian",
    "Deret, Eksponensial, Peluang & Optimasi",
    "L_max di x = -b/(2a)  |  Luas Selisih Persegi Panjang  |  Uₙ = a+(n-1)b  |  P(E)",
    "Mengoptimalkan laba anyaman, luas jalan kebun kota, akumulasi produksi pabrik tas, dan peluang ambil permen.",
    "Soal produksi pabrik hari pertama 120 tas lalu bertambah tetap setiap hari menggunakan skema barisan aritmetika. Sedangkan soal luas kebun persegi panjang 35 m dengan jalur pejalan kaki membutuhkan penentuan batas panjang/lebar setelah dikurangi lebar jalan.",
    "Untuk soal peluang mengambil permen rasa berbeda dari stoples, susun seluruh ruang sampel kombinasi C(15, 2) atau C(15, 3) lalu hitung pembilang kejadian yang diminta.",
    "1. Membedakan Produksi Hari ke-n vs Total Produksi",
    "Periksa dua kata kunci berbeda pada soal industri:",
    [
      "'Produksi pada hari ke-10' → gunakan rumus suku ke-n: U₁₀ = a + 9b.",
      "'Total produksi selama 10 hari pertama' → gunakan jumlah deret: S₁₀ = 5(a + U₁₀).",
    ],
    "2. Fungsi Kuadrat Terbuka Ke Bawah",
    "Pastikan syarat nilai maksimum terpenuhi:",
    [
      "Karena koefisien x² bernilai negatif, laba maksimum pasti berada tepat pada xₚ = -b/(2a) selama masih masuk domain produksi x ≥ 0.",
    ],
    "Pada soal kuadrat laba L(x), substitusi xₚ ke fungsi L(x) dengan teliti terutama pada tanda minus kuadrat (-(xₚ)² bukan (-xₚ)²)!",
  ),
  createLesson(
    "PM",
    9,
    "09. Program Linear, Populasi, Penyusutan & Pencacahan",
    "Deret, Eksponensial, Peluang & Optimasi",
    "N(t) = N₀ · (1 + r)^n  |  Harga Susut = H₀ · (1 - d)^n  |  Titik Potong Kendala",
    "Optimasi laba tas/dompet, pertumbuhan populasi rusa, penyusutan nilai mesin pabrik tiap tahun, dan kombinasi kode.",
    "Penyusutan nilai aset atau mesin pabrik sebesar persentase tetap p% per tahun membentuk barisan geometri menurun dengan faktor pengali (1 - p%)^n setiap n tahun—misal turun 20% per tahun berarti faktor pengalinya 0,8 = 4/5 per tahun.",
    "Sebaliknya, pertumbuhan populasi rusa memakai pengali (1 + r)^n atau kelipatan bulat per interval tahun yang diketahui pada soal.",
    "1. Model Penyusutan Aset & Pertumbuhan Populasi",
    "Konversi persentase ke pecahan sederhana agar mudah dipangkatkan:",
    [
      "Diskon/susut 20% = 0,8 = 4/5 (sangat mudah menyederhanakan kelipatan 5^n seperti 78.125.000!).",
      "Susut 25% = 3/4; tumbuh 50% = 3/2.",
    ],
    "2. Grafik Titik Potong Program Linear",
    "Saat mencari koordinat titik potong dua garis kendala:",
    [
      "Gunakan eliminasi atau substitusi secara cepat lalu pastikan titik tersebut memenuhi syarat x ≥ 0, y ≥ 0.",
    ],
    "Selalu ubah desimal pengali penyusutan (seperti 0,8 atau 0,75) menjadi pecahan biasa (4/5 atau 3/4) supaya pencoretan angka jutaan rupiah berjalan tanpa desimal!",
  ),
  createLesson(
    "PM",
    10,
    "10. Kecepatan Susul-Menyusul, SPLDV & Diskon",
    "Aritmetika Sosial, SPLDV, Kecepatan & Statistika",
    "t_susul = Δs_awal / (v_penyusul - v_awal)  |  SPLDV  |  Tabel Skor  |  Diskon",
    "Menghitung waktu dan jarak bus susul-menyusul, harga buah SPLDV, statistika skor cerdas cermat, dan harga akhir diskon.",
    "Dalam skenario susul-menyusul ('bus B menyusul bus A dari titik awal yang sama namun berangkat 1 jam lebih lambat'), bus A sudah memiliki jarak start Δs_awal = v_A × Δt sebelum bus B mulai mengejar dengan selisih kecepatan (v_B - v_A).",
    "Pada tabel skor peserta lomba cerdas cermat, perhatikan rentang atau kriteria kelulusan (misal banyak peserta dengan skor di atas rata-rata atau di atas median).",
    "1. Rumus Cepat Susul-Menyusul vs Berpapasan",
    "Jangan tertukar penjumlahan vs pengurangan kecepatan:",
    [
      "Berpapasan (arah berlawanan): kecepatan DIJUMLAHKAN (v₁ + v₂).",
      "Susul-menyusul (arah searah): kecepatan DIKURANGKAN (v_penyusul - v_awal).",
    ],
    "2. Banyak Siswa di Atas Rata-Rata Pada Tabel",
    "Hitung rata-rata x̄ terlebih dahulu dengan Σ(f·x)/Σf, lalu cari batas kelulusan atau posisi di atas rata-rata:",
    [
      "Jumlahkan frekuensi baris-baris yang nilainya > x̄ secara cermat (perhatikan tanda > vs ≥).",
    ],
    "Dalam soal susul-menyusul, jarak dari kota asal saat tepat tersusul selalu sama baik dihitung lewat v_A × t_A maupun v_B × t_B—gunakan keduanya sebagai cek silang!",
  ),
  createLesson(
    "PM",
    11,
    "11. Geometri Area, Deret Aritmetika, Peluang & Fungsi Kuadrat Laba",
    "Geometri, Grafik & Pemodelan Ruang",
    "L_sisa = L_luar - L_dalam  |  Uₙ Batu Bata  |  P(E) Bola  |  L(x) Maksimum",
    "Menghitung luas area di luar lingkaran, susunan bertingkat batu bata, peluang bola oranye-ungu, dan laba kopi kemasan.",
    "Soal luas area di luar lingkaran di dalam persegi panjang sering membiarkan jawaban tetap dalam bentuk simbol π (misalnya 1.500 - 100π m²) tanpa mengganti π menjadi 3,14 atau 22/7. Pastikan melihat format opsi jawaban sebelum mengalikan π!",
    "Pada tumpukan batu bata ('tingkat paling bawah 40 batu bata dan berkurang tetap tiap naik satu tingkat'), tentukan banyak tingkat maksimal sebelum jumlah bata bernilai ≤ 0 dan hitung total seluruh tumpukan memakai Sₙ.",
    "1. Luas Arsiran / Area Tersisa Dengan Simbol π",
    "Tiga hal penting sebelum menghitung:",
    [
      "Periksa apakah π tetap dipertahankan dalam simbol π di opsi (A)–(E).",
      "Pastikan diameter lingkaran tidak melebihi sisi terpendek persegi panjang.",
    ],
    "2. Deret Menurun & Laba Kuadrat",
    "Saat beda b bernilai negatif (misal berkurang 3 per tingkat):",
    [
      "Masukkan nilai b = -3 dengan teliti ke Uₙ = a + (n - 1)(-3).",
    ],
    "Selalu intip opsi jawaban lebih dulu untuk memastikan apakah π harus diubah ke 22/7 / 3,14 atau dibiarkan berbentuk π!",
  ),
  createLesson(
    "PM",
    12,
    "12. Peluruhan Waktu Paruh, Deret Pantulan & Pencacahan",
    "Deret, Eksponensial, Peluang & Optimasi",
    "N(t) = N₀ · (½)^(t/T)  |  Pantulan: hₙ = h₀ · rⁿ  |  Total Lintasan: h₀·(1+r)/(1-r)",
    "Menghitung dosis obat waktu paruh, tinggi pantulan ke-n dan total lintasan bola jatuh, kaidah pencacahan, dan program linear.",
    "Sub-materi ini membahas dua model eksponensial klasik: kadar obat meluruh separuh tiap waktu paruh T, serta tinggi bola memantul berasio r < 1 (misal 2/3 dari tinggi sebelumnya). Bedakan pertanyaan 'tinggi pada pantulan ke-n' (h₀ × rⁿ) vs 'panjang seluruh lintasan bola sampai berhenti' (deret tak hingga).",
    "Untuk panjang seluruh lintasan bola yang dijatuhkan dari ketinggian h₀ dengan rasio pantulan a/b: gunakan rumus super cepat h₀ × (b + a)/(b - a) agar selesai dalam 5 detik!",
    "1. Rumus Cepat Pantulan Bola Tak Hingga",
    "Jika bola dijatuhkan dari tinggi h₀ dengan rasio pantulan r = a/b:",
    [
      "Tinggi pantulan ke-n: hₙ = h₀ × rⁿ.",
      "Total jarak pantulan hingga berhenti: S_total = h₀ × (b + a)/(b - a) (sudah memperhitungkan gerak naik + turunnya!).",
    ],
    "2. Program Linear Kursi & Meja",
    "Modelkan batas bahan dan jam kerja ke sistem pertidaksamaan:",
    [
      "Cari koordinat titik potong antar-kendala lalu uji nilai fungsi tujuan di semua titik sudut daerah fisibel.",
    ],
    "Pada rumus total lintasan bola jatuh h₀ × (b + a)/(b - a), pastikan tidak menghitung dua kali h₀ (jatuh pertama hanya turun sekali, pantulan berikutnya naik & turun dua kali)!",
  ),
  createLesson(
    "PM",
    13,
    "13. SPLDV Terapan, Tabel Pengunjung, Diskon & Kecepatan",
    "Aritmetika Sosial, SPLDV, Kecepatan & Statistika",
    "SPLDV Harga  |  Mean Tabel Pengunjung  |  Diskon Beruntun  |  Gerak Lurus",
    "Latihan komprehensif memodelkan SPLDV makanan, menganalisis tabel pengunjung perpustakaan, diskon peralatan rumah, dan gerak.",
    "Paket penutup Penalaran Matematika ini memadukan seluruh keterampilan aritmetika dan pemodelan terapan agar daya tahan membaca konteks soal cerita panjang semakin matang: mencari harga satuan dari dua struk transaksi, mengolah data pengunjung harian selama 20 hari pada tabel, menghitung penghematan diskon, dan menyusun grafik waktu bertemu motor.",
    "Dengan menguasai pengenalan pola tiap paragraf Teks 1–4, kamu bisa langsung memetakan rumus apa yang dibutuhkan bahkan sebelum selesai membaca kalimat pertanyaan.",
    "1. Cek Cepat Validitas Solusi Soal Cerita",
    "Biasakan melakukan uji cepat sebelum memilih jawaban:",
    [
      "Substitusikan kembali nilai x dan y SPLDV ke persamaan kedua untuk memastikan tidak ada salah tanda pengurangan.",
      "Pada tabel 20 hari, cek bahwa jumlah seluruh kolom frekuensi tepat sama dengan 20 sebelum membagi jumlah data.",
    ],
    "2. Manajemen Strategi Ujian PM SNBT",
    "Jaga kecepatan konsisten ~90 detik per nomor:",
    [
      "Baca konteks Teks utama sekali dengan mencatat variabel penting, lalu selesaikan pertanyaan turunan secara berurutan atau acak dengan akurat.",
    ],
    "Pada soal 'selisih total bayar' atau 'kembalian dari uang Rp100.000', lingkari kalimat terakhir pertanyaan agar tidak berhenti menjawab hanya sampai harga satuan!",
  ),
];

export const SNBT_CURRICULUM: Record<
  SnbtSubtestCode,
  ReadonlyArray<SubMaterialLesson>
> = {
  PK: PK_LESSONS,
  PM: PM_LESSONS,
  PBM: PBM_LESSONS,
  LBI: LBI_LESSONS,
  LBE: LBE_LESSONS,
  PPU: PPU_LESSONS,
  PU: PU_LESSONS,
};

/**
 * Mengelompokkan sub-materi suatu subtes ke dalam daftar Bab (Chapter) untuk modal "Daftar Isi" ala Skilvul.
 */
export function getChaptersForSubtest(
  subtest: SnbtSubtestCode,
): ReadonlyArray<SubtestChapterGroup> {
  const lessons = SNBT_CURRICULUM[subtest] ?? [];
  const groups: SubtestChapterGroup[] = [];
  const map = new Map<string, SubMaterialLesson[]>();

  for (const lesson of lessons) {
    let bucket = map.get(lesson.chapterTitle);
    if (!bucket) {
      bucket = [];
      map.set(lesson.chapterTitle, bucket);
      groups.push({
        chapterTitle: lesson.chapterTitle,
        lessons: bucket,
      });
    }
    bucket.push(lesson);
  }

  return groups;
}
