import type { NavLink } from '../types/index';

export const navLinks: NavLink[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/about' },
  { label: 'Keahlian', href: '/skills' },
  { label: 'Proyek', href: '/projects' },
  { label: 'Pengalaman', href: '/experience' },
  { label: 'Sertifikat', href: '/certificates' },
  { label: 'Kontak', href: '/contact' },
];

export const siteMeta = {
  name: 'Muhamad Zahran Zillulah, S.Kom. | Portofolio',
  shortName: 'Zahran',
  description: 'Portofolio pribadi Muhamad Zahran Zillulah, S.Kom., seorang IT / Web Developer yang berfokus pada pengembangan aplikasi web modern yang bersih dan berkinerja tinggi.',
  url: 'https://your-portfolio.vercel.app',
  ogImage: '/images/og-default.png',
};
