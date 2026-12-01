export const SITE = {
  name: 'FASTPDF',
  url: (process.env.SITE_URL || 'https://fastpdf.io').replace(/\/$/, ''),
  email: 'support@fastpdf.io',
  tagline: 'Free Online PDF Tools',
  description: 'Merge, split, compress, convert, sign and edit PDF files for free — entirely in your browser. No uploads, no sign-up, no watermark.',
  social: [],
  themeColor: '#E8234A',
};

export const CATEGORIES = [
  { id: 'organize', label: 'Organize', icon: '📂' },
  { id: 'optimize', label: 'Optimize', icon: '✨' },
  { id: 'convert', label: 'Convert', icon: '🔄' },
  { id: 'secure', label: 'Secure', icon: '🔒' },
];
