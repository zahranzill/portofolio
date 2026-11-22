import type { NavLink } from '../types/index';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Contact', href: '/contact' },
];

export const siteMeta = {
  name: '[Your Name] | Portfolio',
  shortName: '[Your Name]',
  description: 'Personal portfolio of [Your Name], an IT / Web Developer specializing in building modern web applications.',
  url: 'https://your-portfolio.vercel.app',
  ogImage: '/images/og-default.png',
};
