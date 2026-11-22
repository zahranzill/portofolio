import type { SkillCategory } from '../types/index';

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend Development',
    description: 'Building responsive and accessible user interfaces.',
    skills: [
      { name: 'HTML5', level: 'Expert' },
      { name: 'CSS3', level: 'Expert' },
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'TypeScript', level: 'Advanced' },
      { name: 'Astro', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      // Add more skills here
    ],
  },
  {
    category: 'Backend Development',
    description: 'Developing server-side logic and RESTful APIs.',
    skills: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'Express.js', level: 'Intermediate' },
      // Add more skills here
    ],
  },
  {
    category: 'Database',
    description: 'Designing and querying relational and non-relational databases.',
    skills: [
      { name: 'MySQL', level: 'Intermediate' },
      { name: 'PostgreSQL', level: 'Intermediate' },
      { name: 'MongoDB', level: 'Beginner' },
      // Add more skills here
    ],
  },
  {
    category: 'Programming Languages',
    description: 'Languages I work with day-to-day.',
    skills: [
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'TypeScript', level: 'Advanced' },
      { name: 'Python', level: 'Intermediate' },
      { name: 'PHP', level: 'Intermediate' },
      // Add more skills here
    ],
  },
  {
    category: 'Development Tools',
    description: 'Tools and utilities that enhance my development workflow.',
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'GitHub', level: 'Advanced' },
      { name: 'VS Code', level: 'Expert' },
      { name: 'npm / pnpm', level: 'Advanced' },
      { name: 'Vercel', level: 'Intermediate' },
      // Add more skills here
    ],
  },
  {
    category: 'Design Tools',
    description: 'Tools I use for UI/UX design and prototyping.',
    skills: [
      { name: 'Figma', level: 'Intermediate' },
      { name: 'Adobe XD', level: 'Beginner' },
      // Add more skills here
    ],
  },
];
