import type { ExperienceItem } from '../types/index';

export const experiences: ExperienceItem[] = [
  // ── Work Experience ────────────────────────────────────────────────────────
  {
    id: 'work-placeholder',
    type: 'work',
    title: '[Job Title]',
    organization: '[Company Name]',
    location: '[City, Country]',
    startDate: 'YYYY-MM',
    endDate: undefined,
    current: true,
    description: 'Replace this with a description of your role and responsibilities.',
    highlights: [
      'Key achievement or responsibility 1',
      'Key achievement or responsibility 2',
    ],
    url: 'https://company-website.com',
  },

  // ── Internship ────────────────────────────────────────────────────────────
  {
    id: 'internship-placeholder',
    type: 'internship',
    title: '[Internship Position]',
    organization: '[Company Name]',
    location: '[City, Country]',
    startDate: 'YYYY-MM',
    endDate: 'YYYY-MM',
    current: false,
    description: 'Replace this with a description of your internship.',
    highlights: [
      'Key learning or contribution 1',
      'Key learning or contribution 2',
    ],
  },

  // ── Education ─────────────────────────────────────────────────────────────
  {
    id: 'education-placeholder',
    type: 'education',
    title: '[Degree / Program Name]',
    organization: '[University / Institution Name]',
    location: '[City, Country]',
    startDate: 'YYYY-MM',
    endDate: 'YYYY-MM',
    current: false,
    description: 'Replace with your field of study and any relevant coursework.',
    highlights: [
      'GPA: [X.XX / 4.00]',
      'Relevant coursework or achievements',
    ],
  },

  // ── Organizational ────────────────────────────────────────────────────────
  // {
  //   id: 'org-placeholder',
  //   type: 'organization',
  //   title: '[Position / Role]',
  //   organization: '[Organization Name]',
  //   startDate: 'YYYY-MM',
  //   endDate: 'YYYY-MM',
  //   current: false,
  //   description: 'Replace with your organizational role description.',
  // },

  // ── Freelance ─────────────────────────────────────────────────────────────
  // {
  //   id: 'freelance-placeholder',
  //   type: 'freelance',
  //   title: 'Freelance Web Developer',
  //   organization: 'Self-employed',
  //   startDate: 'YYYY-MM',
  //   current: false,
  //   description: 'Replace with your freelance work description.',
  // },
];
