import type { Profile } from '../types/index';

export const profile: Profile = {
  name: 'Muhamad Zahran Zillulah, S.Kom.',
  title: 'IT / Web & Mobile Developer',
  bio: 'Lulusan S1 Teknik Informatika Institut Teknologi Garut (IPK 3.63) dengan kompetensi dalam pengembangan aplikasi web (Laravel, PHP), mobile (Flutter, Dart), pengelolaan database (MySQL), sistem IoT (ESP8266, Node-RED), serta pengujian perangkat lunak (Black Box Testing & SUS).',
  email: 'muhamadzahranzillulah@gmail.com',
  location: 'Garut, Jawa Barat, Indonesia',
  avatarUrl: '/images/profile/zahran.png',
  cvUrl: '/cv/resume.pdf',
  github: 'https://github.com/zahranzillulah',
  linkedin: 'https://linkedin.com/in/muhamad-zahran-zillulah',
  socials: [
    {
      platform: 'GitHub',
      url: 'https://github.com/zahranzillulah',
      label: 'Kunjungi profil GitHub saya',
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/muhamad-zahran-zillulah',
      label: 'Terhubung di LinkedIn',
    },
    {
      platform: 'Email',
      url: 'mailto:muhamadzahranzillulah@gmail.com',
      label: 'Kirimkan pesan email',
    },
  ],
};
