import type { Certificate } from '../types/index';

export const certificates: Certificate[] = [
  {
    id: 'cert-placeholder-1',
    name: '[Certificate Name]',
    issuer: '[Issuing Organization]',
    issueDate: 'YYYY-MM',
    credentialUrl: 'https://credential-verification-url.com',
    imageUrl: '/images/certificates/cert-placeholder.svg',
    category: '[Cloud / Development / Design]',
  },
  // Add more certificates here following the same structure
];
