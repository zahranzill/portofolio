// Shared TypeScript types for the portfolio

// ── Profile ──────────────────────────────────────────────────────────────────

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  email: string;
  location: string;
  avatarUrl: string;
  cvUrl: string;
  github: string;
  linkedin: string;
  socials: SocialLink[];
}

// ── Skills ───────────────────────────────────────────────────────────────────

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type SkillCategoryName =
  | 'Frontend Development'
  | 'Backend Development'
  | 'Database'
  | 'Programming Languages'
  | 'Development Tools'
  | 'Design Tools';

export interface Skill {
  name: string;
  level: SkillLevel;
  icon?: string;
}

export interface SkillCategory {
  category: SkillCategoryName;
  description: string;
  skills: Skill[];
}

// ── Experience ───────────────────────────────────────────────────────────────

export type ExperienceType =
  | 'work'
  | 'internship'
  | 'organization'
  | 'freelance'
  | 'education';

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  title: string;
  organization: string;
  location?: string;
  startDate: string; // "YYYY-MM"
  endDate?: string;  // "YYYY-MM" or undefined for current
  current: boolean;
  description: string;
  highlights?: string[];
  url?: string;
}

// ── Certificates ─────────────────────────────────────────────────────────────

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;    // "YYYY-MM"
  expiryDate?: string;
  credentialUrl?: string;
  imageUrl?: string;
  category?: string;
}

// ── Navigation ───────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

// ── Projects (Content Collection types) ──────────────────────────────────────

export interface ProjectFrontmatter {
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  publishDate: string;
  status: 'completed' | 'in-progress' | 'archived';
  order?: number;
}
