import type { ExperienceItem } from '../types/index';

export const experiences: ExperienceItem[] = [
  // ── Pendidikan (Education) ────────────────────────────────────────────────
  {
    id: 'pendidikan-itg',
    type: 'education',
    title: 'S1 Teknik Informatika',
    organization: 'Institut Teknologi Garut (ITG)',
    location: 'Garut, Jawa Barat, Indonesia',
    startDate: '2022',
    endDate: '2026',
    current: false,
    description: 'Menyelesaikan pendidikan Sarjana (S1) Teknik Informatika di Institut Teknologi Garut dengan capaian Indeks Prestasi Kumulatif (IPK) 3.63 dan meraih gelar Sarjana Komputer (S.Kom.). Memiliki fokus mendalam pada rekayasa perangkat lunak, sistem informasi, pengembangan aplikasi berbasis web & mobile, perancangan basis data, serta implementasi Internet of Things (IoT).',
    highlights: [
      'Gelar Akademik: Sarjana Komputer (S.Kom.)',
      'Indeks Prestasi Kumulatif (IPK): 3.63 / 4.00',
      'Peminatan: Pengembangan Web, Mobile, Basis Data, IoT, dan Pengujian Perangkat Lunak',
    ],
  },

  // ── Program Magang (Internship) ───────────────────────────────────────────
  {
    id: 'magang-diskominfo-garut',
    type: 'internship',
    title: 'Pengembang Aplikasi Web (WARUGA) - Divisi IKP',
    organization: 'Dinas Komunikasi dan Informatika (Diskominfo) Kabupaten Garut',
    location: 'Garut, Jawa Barat, Indonesia',
    startDate: '2025-01',
    endDate: '2025-06',
    current: false,
    description: 'Mengembangkan aplikasi pengelolaan media berbasis web bernama WARUGA di lingkungan Divisi Informasi Komunikasi Publik (IKP) Dinas Komunikasi dan Informatika Kabupaten Garut. Sistem ini memfasilitasi kerja sama dengan mitra media publik, memusatkan distribusi informasi, dan menyediakan digitalisasi pengarsipan.',
    highlights: [
      'Mengembangkan aplikasi pengelolaan media berbasis web menggunakan framework Laravel.',
      'Membangun fitur manajemen berita untuk mendukung pengelolaan konten informasi publik.',
      'Mengembangkan fitur pengelolaan data media dan wartawan secara terstruktur.',
      'Membuat fitur pengarsipan digital untuk mempermudah penyimpanan dan pencarian dokumen.',
      'Mengembangkan antarmuka aplikasi yang sederhana, intuitif, dan responsif.',
      'Melakukan pengujian fungsionalitas aplikasi menggunakan metode Black Box Testing.',
    ],
  },

  // ── Pengalaman Organisasi (Organization) ──────────────────────────────────
  {
    id: 'org-ukm-technocrat-bulutangkis',
    type: 'organization',
    title: 'Divisi Pengembangan Bakat dan Penyaluran Bakat',
    organization: 'UKM Technocrat Bulutangkis Institut Teknologi Garut',
    location: 'Garut, Indonesia',
    startDate: '2024',
    endDate: '2025',
    current: false,
    description: 'Bertanggung jawab dalam merancang dan memfasilitasi program latihan, pembinaan fisik dan teknik, serta penjaringan atlet bulutangkis mahasiswa di lingkungan Institut Teknologi Garut.',
    highlights: [
      'Menyelenggarakan sesi latihan rutin dan koordinasi atlet kampus.',
      'Membangun komunikasi aktif dan kekompakan tim antaranggota UKM.',
    ],
  },
  {
    id: 'org-panitia-hut-ri',
    type: 'organization',
    title: 'Ketua Panitia HUT Kemerdekaan Republik Indonesia',
    organization: 'Karang Taruna Desa Talagasari RW 010',
    location: 'Garut, Indonesia',
    startDate: '2024-07',
    endDate: '2024-08',
    current: false,
    description: 'Memimpin kepanitiaan dalam perencanaan konsep acara, manajemen anggaran, koordinasi tim lintas seksi, serta pelaksanaan seluruh rangkaian kegiatan perayaan HUT Kemerdekaan RI.',
    highlights: [
      'Memimpin rapat koordinasi dan mengarahkan seluruh panitia lapangan.',
      'Mengelola anggaran dana sponsorship dan kas kegiatan secara transparan.',
      'Menyukseskan seluruh perlombaan dan panggung hiburan rakyat dengan antusiasme masyarakat yang tinggi.',
    ],
  },
  {
    id: 'org-kkn-desakolot',
    type: 'organization',
    title: 'Ketua Divisi Konsumsi',
    organization: 'KKN Desa Desakolot Kecamatan Cilawu',
    location: 'Garut, Indonesia',
    startDate: '2024-08',
    endDate: '2024-09',
    current: false,
    description: 'Bertanggung jawab atas manajemen logistik konsumsi harian, pengadaan pangan, efisiensi anggaran belanja, serta distribusi konsumsi seluruh tim mahasiswa KKN dan masyarakat dalam kegiatan sosial.',
    highlights: [
      'Menyusun rencana anggaran belanja konsumsi yang hemat dan tepat guna.',
      'Mengkoordinasikan kebutuhan konsumsi pada setiap kegiatan pengabdian masyarakat desa.',
    ],
  },
  {
    id: 'org-hmti-itg',
    type: 'organization',
    title: 'Anggota Himpunan Mahasiswa Teknik Informatika',
    organization: 'Himpunan Mahasiswa Teknik Informatika (HMTI) Institut Teknologi Garut',
    location: 'Garut, Indonesia',
    startDate: '2022',
    endDate: '2026',
    current: false,
    description: 'Berpartisipasi aktif dalam kegiatan kemahasiswaan, pengembangan wawasan teknologi, workshop pemrograman, dan program pengabdian masyarakat himpunan jurusan.',
    highlights: [
      'Mendukung penyelenggaraan seminar teknologi dan kegiatan kemahasiswaan.',
      'Menjaga jejaring dan sinergi antarmahasiswa Teknik Informatika lintas angkatan.',
    ],
  },
];
