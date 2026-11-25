import type { Profile } from '../types/index';

export const profile: Profile = {
  name: 'Muhamad Zahran Zillulah, S.Kom.',
  title: 'IT / Web Developer',
  bio: 'Pengembang web yang berdedikasi membangun pengalaman digital yang bersih, berkinerja tinggi, dan mudah diakses. Senang memecahkan masalah kompleks dan mengubah ide menjadi perangkat lunak berkualitas.',
  email: 'your.email@example.com',
  location: 'Indonesia',
  avatarUrl: '/images/profile/zahran.png',
  cvUrl: '/cv/resume.pdf',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  socials: [
    {
      platform: 'GitHub',
      url: 'https://github.com/yourusername',
      label: 'Kunjungi profil GitHub saya',
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/yourusername',
      label: 'Terhubung di LinkedIn',
    },
    {
      platform: 'Email',
      url: 'mailto:your.email@example.com',
      label: 'Kirimkan pesan email',
    },
  ],
};
