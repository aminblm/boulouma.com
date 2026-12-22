export const SITE = {
  name: 'Boulouma',
  domain: 'boulouma.com',
  url: 'https://boulouma.com',
  title: 'Boulouma — AI, software development, and design',
  description:
    'Field guides and notes on building with AI, writing software that lasts, and designing interfaces people can actually read.',
  author: 'Amin Boulouma',
  email: 'hello@boulouma.com',
  github: 'https://github.com/aminblm',
  locale: 'en',
} as const;

export const NAV = [
  { href: '/writing', label: 'Writing' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
] as const;
