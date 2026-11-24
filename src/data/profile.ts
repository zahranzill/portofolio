import type { Profile } from '../types/index';

export const profile: Profile = {
  name: 'Muhamad Zahran Zillulah, S.Kom.',
  title: 'IT / Web Developer',
  bio: 'A passionate web developer focused on building clean, performant, and accessible digital experiences. I enjoy solving complex problems and turning ideas into well-crafted software.',
  email: 'your.email@example.com',
  location: '[City, Country]',
  avatarUrl: '/images/profile/avatar.svg',
  cvUrl: '/cv/resume.pdf',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  socials: [
    {
      platform: 'GitHub',
      url: 'https://github.com/yourusername',
      label: 'Visit my GitHub profile',
    },
    {
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/yourusername',
      label: 'Connect on LinkedIn',
    },
    {
      platform: 'Email',
      url: 'mailto:your.email@example.com',
      label: 'Send me an email',
    },
  ],
};
