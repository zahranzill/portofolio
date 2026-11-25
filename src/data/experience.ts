import type { ExperienceItem } from '../types/index';

export const experiences: ExperienceItem[] = [
  // ── Pengalaman Kerja ────────────────────────────────────────────────────────
  {
    id: 'work-placeholder',
    type: 'work',
    title: '[Posisi / Pekerjaan]',
    organization: '[Nama Perusahaan / Organisasi]',
    location: '[Kota, Indonesia]',
    startDate: '2024-01',
    endDate: undefined,
    current: true,
    description: 'Jelaskan peran, tanggung jawab, dan dampak kontribusi Anda dalam pengembangan perangkat lunak di perusahaan ini.',
    highlights: [
      'Pencapaian utama atau kontribusi proyek 1',
      'Pencapaian utama atau kontribusi proyek 2',
    ],
    url: 'https://company-website.com',
  },

  // ── Magang ────────────────────────────────────────────────────────────────
  {
    id: 'internship-placeholder',
    type: 'internship',
    title: '[Posisi Magang]',
    organization: '[Nama Perusahaan]',
    location: '[Kota, Indonesia]',
    startDate: '2023-06',
    endDate: '2023-12',
    current: false,
    description: 'Jelaskan pengalaman magang, proyek yang berhasil diselesaikan, dan teknologi yang dipelajari.',
    highlights: [
      'Pembelajaran atau kontribusi penting 1',
      'Pembelajaran atau kontribusi penting 2',
    ],
  },

  // ── Pendidikan ─────────────────────────────────────────────────────────────
  {
    id: 'education-placeholder',
    type: 'education',
    title: 'Sarjana Ilmu Komputer (S.Kom.)',
    organization: '[Nama Universitas / Perguruan Tinggi]',
    location: '[Kota, Indonesia]',
    startDate: '2020-09',
    endDate: '2024-08',
    current: false,
    description: 'Menyelesaikan studi Ilmu Komputer dengan fokus pada rekayasa perangkat lunak, struktur data, algoritma, dan arsitektur sistem.',
    highlights: [
      'IPK: [3.XX / 4.00]',
      'Mata kuliah relevan dan pencapaian akademik',
    ],
  },
];
