import type { SkillCategory } from '../types/index';

export const skillCategories: SkillCategory[] = [
  {
    category: 'Pengembangan Web & Framework',
    description: 'Pengembangan sistem informasi dan aplikasi web modern yang responsif dan terstruktur.',
    skills: [
      { name: 'Laravel Framework', level: 'Advanced' },
      { name: 'PHP', level: 'Advanced' },
      { name: 'HTML & CSS', level: 'Advanced' },
      { name: 'Pengembangan Aplikasi Web', level: 'Advanced' },
      { name: 'Pengembangan Sistem Informasi', level: 'Advanced' },
    ],
  },
  {
    category: 'Dasar Pemrograman & Problem Solving',
    description: 'Penerapan konsep pemrograman terstruktur, logika komputasi, dan pemecahan masalah perangkat lunak.',
    skills: [
      { name: 'Dasar-Dasar Pemrograman', level: 'Advanced' },
      { name: 'Pemecahan Masalah & Debugging', level: 'Advanced' },
      { name: 'Perbaikan & Pemeliharaan Aplikasi', level: 'Advanced' },
      { name: 'Pemrograman Berorientasi Objek (OOP)', level: 'Advanced' },
      { name: 'Arsitektur MVC (Model-View-Controller)', level: 'Advanced' },
    ],
  },
  {
    category: 'Database & Jaringan Komputer',
    description: 'Perancangan basis data relasional serta pemahaman dasar infrastruktur jaringan.',
    skills: [
      { name: 'MySQL', level: 'Advanced' },
      { name: 'Pengelolaan & Perancangan Database', level: 'Advanced' },
      { name: 'Dasar-Dasar Jaringan Komputer', level: 'Intermediate' },
    ],
  },
  {
    category: 'Internet of Things & QA Testing',
    description: 'Integrasi mikrokontroler sensor IoT serta pengujian kualitas fungsional perangkat lunak.',
    skills: [
      { name: 'Pengujian Aplikasi (Black Box Testing)', level: 'Advanced' },
      { name: 'System Usability Scale (SUS)', level: 'Advanced' },
      { name: 'Dasar Internet of Things (IoT)', level: 'Intermediate' },
      { name: 'Node-RED Dashboard', level: 'Intermediate' },
      { name: 'Arduino IDE & Mikrokontroler', level: 'Intermediate' },
    ],
  },
  {
    category: 'Tools & Lingkungan Kerja',
    description: 'Perangkat lunak penunjang produktivitas, kolaborasi kode, dan desain antarmuka.',
    skills: [
      { name: 'Visual Studio Code', level: 'Expert' },
      { name: 'Git & GitLab', level: 'Advanced' },
      { name: 'Figma', level: 'Intermediate' },
      { name: 'Canva', level: 'Advanced' },
      { name: 'Microsoft Office (Word, Excel, PPT)', level: 'Expert' },
    ],
  },
  {
    category: 'Soft Skills & Karakter Kerja',
    description: 'Atribut interpersonal, kedisiplinan kerja, etos profesional, dan adaptabilitas tim.',
    skills: [
      { name: 'Tanggung Jawab & Komitmen', level: 'Expert' },
      { name: 'Kerja Sama Tim & Komunikasi', level: 'Expert' },
      { name: 'Disiplin & Manajemen Waktu', level: 'Expert' },
      { name: 'Adaptasi & Kemauan Belajar Tinggi', level: 'Expert' },
      { name: 'Inisiatif & Problem Solving', level: 'Advanced' },
    ],
  },
];
