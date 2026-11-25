import type { Certificate } from '../types/index';

export const certificates: Certificate[] = [
  {
    id: 'cert-it-specialist-databases',
    name: 'Information Technology Specialist: Databases',
    issuer: 'Certiport (A Pearson VUE Business)',
    issueDate: '2025-07',
    expiryDate: '2030-07',
    credentialId: 'C9DF-Dwzr',
    score: '957 / 1000 (Pass)',
    credentialUrl: 'https://verify.certiport.com',
    imageUrl: '/images/certificates/it-specialist-databases.svg',
    pdfUrl: '/certificates/it-specialist-databases-certiport.pdf',
    category: 'Database & IT Specialist',
    description: 'Sertifikasi kompetensi resmi tingkat internasional dalam perancangan basis data, manipulasi data (SQL), perancangan objek basis data, temu kembali data (query), dan pemecahan masalah (troubleshooting) basis data relasional.',
  },
  {
    id: 'cert-british-council-englishscore',
    name: 'EnglishScore Core Skills: CEFR B2 (Upper Intermediate)',
    issuer: 'British Council',
    issueDate: '2026-02',
    credentialId: 'f432498fc647',
    score: '479 (CEFR B2 • Upper Intermediate)',
    credentialUrl: 'https://www.englishscore.com/verify',
    imageUrl: '/images/certificates/englishscore-british-council.svg',
    pdfUrl: '/certificates/englishscore-british-council.pdf',
    category: 'Kemahiran Bahasa Inggris',
    description: 'Sertifikasi internasional kecakapan bahasa Inggris Core Skills yang terakreditasi oleh British Council dengan pengujian kompetensi Reading (533), Grammar (464), Vocabulary (464), dan Listening (454).',
  },
];
