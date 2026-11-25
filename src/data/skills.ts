import type { SkillCategory } from '../types/index';

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend Development',
    description: 'Membangun antarmuka pengguna yang responsif, interaktif, dan mudah diakses.',
    skills: [
      { name: 'HTML5', level: 'Expert' },
      { name: 'CSS3', level: 'Expert' },
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'TypeScript', level: 'Advanced' },
      { name: 'Astro', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
    ],
  },
  {
    category: 'Backend Development',
    description: 'Mengembangkan logika sisi server, arsitektur backend, dan RESTful API.',
    skills: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'Express.js', level: 'Intermediate' },
    ],
  },
  {
    category: 'Database',
    description: 'Merancang serta mengelola basis data relasional dan non-relasional.',
    skills: [
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'PostgreSQL', level: 'Intermediate' },
      { name: 'MongoDB', level: 'Beginner' },
    ],
  },
  {
    category: 'Programming Languages',
    description: 'Bahasa pemrograman yang digunakan dalam pengembangan sehari-hari.',
    skills: [
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'TypeScript', level: 'Advanced' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'PHP', level: 'Intermediate' },
    ],
  },
  {
    category: 'Development Tools',
    description: 'Alat dan utilitas yang meningkatkan produktivitas serta alur kerja pengembangan.',
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'GitHub', level: 'Advanced' },
      { name: 'VS Code', level: 'Expert' },
      { name: 'npm / pnpm', level: 'Advanced' },
      { name: 'Vercel', level: 'Intermediate' },
    ],
  },
  {
    category: 'Design Tools',
    description: 'Alat yang digunakan untuk perancangan UI/UX dan pembuatan prototipe.',
    skills: [
      { name: 'Figma', level: 'Intermediate' },
      { name: 'Adobe XD', level: 'Beginner' },
    ],
  },
];
