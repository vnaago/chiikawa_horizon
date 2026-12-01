export const modes = [
  {
    id: "visual",
    title: "Visual",
    subtitle: "Belajar dengan melihat",
    icon: "eye",
    color: "blue",
    description: "Kenali gambar dan temukan pasangan yang sama.",
  },
  {
    id: "auditori",
    title: "Auditori",
    subtitle: "Belajar dengan mendengar",
    icon: "headphones",
    color: "purple",
    description: "Dengarkan instruksi perlahan, lalu pilih jawabanmu.",
  },
  {
    id: "kinestetik",
    title: "Kinestetik",
    subtitle: "Belajar dengan bergerak",
    icon: "hand",
    color: "green",
    description: "Sentuh, pilih, dan pindahkan objek ke dalam keranjang.",
  },
  {
    id: "reflektif",
    title: "Reflektif",
    subtitle: "Belajar dengan berpikir",
    icon: "cloud",
    color: "peach",
    description: "Amati dengan tenang, lalu temukan yang berbeda.",
  },
];
export const topics = [
  {
    id: "buah",
    title: "Buah & Sayur",
    sub: "Kenali makanan sehat di sekitar kita",
    icon: "apple",
    color: "peach",
    count: 9,
  },
  {
    id: "angka",
    title: "Angka & Berhitung",
    sub: "Satu, dua, tiga… ayo hitung bersama",
    icon: "chart",
    color: "blue",
    count: 9,
  },
  {
    id: "warna",
    title: "Warna & Bentuk",
    sub: "Dunia penuh warna dan bentuk",
    icon: "shapes",
    color: "purple",
    count: 9,
  },
  {
    id: "emosi",
    title: "Emosi & Ekspresi",
    sub: "Mengenal perasaan kita hari ini",
    icon: "smile",
    color: "yellow",
    count: 9,
  },
  {
    id: "rutinitas",
    title: "Rutinitas Harian",
    sub: "Langkah kecil untuk lebih mandiri",
    icon: "sun",
    color: "green",
    count: 9,
  },
  {
    id: "hewan",
    title: "Hewan & Suara",
    sub: "Berkenalan dengan teman di alam",
    icon: "leaf",
    color: "blue",
    count: 9,
  },
];
export const articles = [
  {
    id: 1,
    tag: "Mengenal autisme",
    title: "Memahami dunia si kecil, satu langkah lebih dekat",
    excerpt:
      "Setiap anak memiliki kekuatan dan kebutuhan yang berbeda. Mari mulai dengan memahami, bukan membandingkan.",
    time: "5 menit baca",
    color: "green",
    image: "./images/parent-child.png",
    sections: [
      [
        "Setiap anak memiliki caranya sendiri",
        "Autisme adalah kondisi perkembangan saraf yang beragam. Cara berkomunikasi, berinteraksi, dan merespons rangsangan dapat berbeda pada setiap anak. Kebutuhan dukungan juga bisa berubah seiring waktu. Tidak ada satu pendekatan yang cocok untuk semua anak.",
      ],
      [
        "Mulai dari minat dan kenyamanan anak",
        "Amati hal yang disukai anak dan tanda ketika ia membutuhkan jeda. Gunakan bahasa singkat, kegiatan yang dapat diprediksi, dan dukungan visual jika membantu. Empat mode di Tumbuh adalah pilihan aktivitas, bukan diagnosis atau kategori gaya belajar yang tetap.",
      ],
      [
        "Dukungan berbasis bukti",
        "Tinjauan Hume dan rekan mengidentifikasi beragam praktik berbasis bukti, termasuk dukungan visual dan intervensi yang melibatkan orang tua. Pemilihan pendekatan sebaiknya dilakukan bersama tenaga profesional sesuai kebutuhan anak. Tumbuh adalah alat pendamping, bukan pengganti asesmen atau terapi.",
      ],
    ],
    sources: [
      {
        title: "WHO — Autism (lembar fakta)",
        url: "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders",
      },
      {
        title:
          "Hume et al. (2021). Evidence-Based Practices for Children, Youth, and Young Adults with Autism. Journal of Autism and Developmental Disorders.",
        url: "https://doi.org/10.1007/s10803-020-04844-2",
      },
    ],
  },
  {
    id: 2,
    tag: "Tips pendampingan",
    title: "Membangun rutinitas belajar yang terasa nyaman",
    excerpt:
      "Rutinitas yang sederhana dapat membantu anak mengetahui apa yang akan terjadi selanjutnya.",
    time: "4 menit baca",
    color: "peach",
    image: "",
    sections: [
      [
        "Buat urutan yang mudah dikenali",
        "Gunakan urutan sederhana: pilih aktivitas, belajar sebentar, lalu istirahat. Beri tahu anak sebelum berpindah kegiatan. Jika bermanfaat, tampilkan gambar atau kartu urutan yang sama setiap hari.",
      ],
      [
        "Ikuti ritme anak",
        "Mulailah dari kegiatan singkat yang menyenangkan. Durasi bukan ukuran keberhasilan. Hentikan atau kurangi rangsangan ketika anak menunjukkan tanda lelah, dan jangan memaksa kontak mata atau respons lisan.",
      ],
      [
        "Rayakan proses, bukan perbandingan",
        "Berikan umpan balik spesifik seperti “Kamu menemukan apel.” Poin dan level di Tumbuh bersifat opsional dan tidak membandingkan anak dengan orang lain. Bila hadiah justru menimbulkan tekanan, fokuskan pendampingan pada aktivitas yang disukai.",
      ],
    ],
    sources: [
      {
        title:
          "Hume et al. (2021) — Praktik berbasis bukti, termasuk dukungan visual dan penguatan",
        url: "https://doi.org/10.1007/s10803-020-04844-2",
      },
      {
        title:
          "Sandbank et al. (2020). Project AIM: Autism intervention meta-analysis. Psychological Bulletin.",
        url: "https://doi.org/10.1037/bul0000215",
      },
    ],
  },
  {
    id: 3,
    tag: "Kesejahteraan orang tua",
    title: "Orang tua juga berhak mengambil jeda",
    excerpt: "Mendampingi si kecil dimulai dengan memberi ruang bagi diri sendiri.",
    time: "3 menit baca",
    color: "purple",
    image: "",
    sections: [
      [
        "Anda tidak harus selalu kuat",
        "Mendampingi kebutuhan anak dapat terasa melelahkan. Mengakui rasa lelah bukan tanda gagal. Mintalah dukungan keluarga, komunitas, atau tenaga profesional saat dibutuhkan.",
      ],
      [
        "Jeda yang sederhana",
        "Cobalah berhenti sebentar, minum air, dan bernapas dengan ritme yang nyaman. Anda tidak wajib mengikuti hitungan atau menahan napas. Kembali mendampingi saat merasa siap.",
      ],
      [
        "Temukan dukungan yang tepat",
        "Saran di sini bersifat informasi umum, bukan layanan kesehatan mental. Bila stres mengganggu keseharian, konsultasikan dengan psikolog atau layanan kesehatan terdekat.",
      ],
    ],
    sources: [
      {
        title: "WHO — Autism: dukungan bagi individu autistik dan keluarga",
        url: "https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders",
      },
    ],
  },
];
export const faqs = [
  [
    "Apakah anak harus mengikuti semua mode belajar?",
    "Tidak. Empat mode adalah pilihan cara beraktivitas, bukan label gaya belajar yang tetap. Coba satu per satu dan amati kenyamanan anak. Anda dapat mengganti mode kapan saja.",
  ],
  [
    "Mengapa tidak ada timer dan papan peringkat?",
    "Setiap anak belajar dengan ritme berbeda. Kami tidak memberi batas waktu, membandingkan anak, atau mengurangi poin ketika membutuhkan jeda. Streak hanya catatan kebiasaan, bukan kewajiban.",
  ],
  [
    "Bagaimana cara mengaktifkan suara?",
    "Suara tidak diputar otomatis. Aktifkan tombol suara di bagian atas, lalu tekan ikon pengeras suara pada instruksi. Suara menggunakan fitur pembaca bawaan browser; ketersediaan suara Bahasa Indonesia bergantung pada perangkat.",
  ],
  [
    "Apakah anak yang belum berbicara dapat menggunakan Tumbuh?",
    "Aktivitas dapat dijawab dengan menyentuh atau memilih gambar tanpa harus berbicara. Pendampingan orang dewasa tetap disarankan dan kebutuhan akses setiap anak perlu dipertimbangkan.",
  ],
  [
    "Apakah data anak disimpan di server?",
    "Tidak. Ini prototipe tanpa backend. Profil dan aktivitas disimpan hanya di browser perangkat ini, tanpa autentikasi nyata. Jangan masukkan informasi sensitif. Anda dapat menghapus data melalui pengaturan profil.",
  ],
  [
    "Bagaimana memilih level awal?",
    "Mulai dari level 1, yaitu Kenali. Setelah anak nyaman, Anda dapat mencoba level 2 (Cocokkan) dan level 3 (Terapkan). Semua level dapat dicoba tanpa syarat kelulusan.",
  ],
];
export const fruitPhotos = [
  {
    name: "Apel",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&auto=format&fit=crop",
    source: "https://unsplash.com/s/photos/apple",
  },
  {
    name: "Pisang",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop",
    source: "https://unsplash.com/s/photos/banana",
  },
  {
    name: "Brokoli",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&auto=format&fit=crop",
    source: "https://unsplash.com/s/photos/broccoli",
  },
];

export const navItems = [
  { id: "home", name: "Beranda", icon: "home" },
  { id: "learn", name: "Mulai Belajar", icon: "book" },
  { id: "progress", name: "Perkembangan", icon: "chart" },
  { id: "parents", name: "Ruang Orang Tua", icon: "heart" },
] as const;
