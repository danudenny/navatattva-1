export type ClientCategory = 'commerce' | 'sustainability' | 'enterprise';

export interface ClientEntry {
  id: string;
  name: string;
  sector: string;
  category: ClientCategory;
  stack: string;
  logo: string;
  screenshot?: string;
  shotContain?: boolean;
  shotBg?: string;
  appPreview?: 'store' | 'delivery';
  logoDark?: boolean;
  logoZoom?: boolean;
  domain?: string;
  url?: string;
  platformNote?: string;
  style: string;
}

export const CLIENTS: ClientEntry[] = [
  {
    id: 'dsalaw',
    name: 'DSALAW',
    sector: 'Law Firm',
    category: 'enterprise',
    stack: 'Next.js',
    logo: '/logos/dsalaw-fav.png',
    screenshot: '/assets/aistudio/image_73a71366.png',
    shotContain: true,
    shotBg: '#09090a',
    domain: 'dsalaw.id',
    url: 'https://dsalaw.id',
    style: 'dsalaw',
  },
  {
    id: 'bksda',
    name: 'BKSDA Sumsel',
    sector: 'Government · Conservation',
    category: 'sustainability',
    stack: 'Nuxt.js · PostgreSQL',
    logo: '/logos/bksda.png',
    screenshot: '/screenshots/bksda.png',
    domain: 'bksdasumsel.ksdae.kehutanan.go.id',
    url: 'https://bksdasumsel.ksdae.kehutanan.go.id/',
    style: 'bksda',
  },
  {
    id: 'sunarloji',
    name: 'Sunarloji',
    sector: 'Watch Store',
    category: 'commerce',
    stack: 'Shopify',
    logo: '/logos/sunarloji-og.jpg',
    screenshot: '/screenshots/sunarloji.png',
    logoDark: true,
    logoZoom: true,
    domain: 'sunarloji.com',
    url: 'https://sunarloji.com',
    style: 'sunarloji',
  },
  {
    id: 'lintas',
    name: 'Lintas Prima Perkasa',
    sector: 'Ship Services · Maritime',
    category: 'enterprise',
    stack: 'Next.js',
    logo: '/logos/lintas-icon.png',
    screenshot: '/assets/aistudio/image_64158dc1.png',
    shotContain: true,
    shotBg: '#07142b',
    domain: 'lintasprimaperkasa.id',
    url: 'https://lintasprimaperkasa.id',
    style: 'lintas',
  },
  {
    id: 'deforsight',
    name: 'Deforsight',
    sector: 'Sustainability',
    category: 'sustainability',
    stack: 'Next.js · Python · PostgreSQL',
    logo: '/logos/deforsight.png',
    screenshot: '/screenshots/deforsight.png',
    domain: 'deforsight.web.id',
    url: 'https://deforsight.web.id',
    style: 'deforsight',
  },
  {
    id: 'syrika',
    name: 'Syrika',
    sector: 'Energy',
    category: 'enterprise',
    stack: 'Next.js',
    logo: '/logos/syrika.png',
    screenshot: '/screenshots/syrika.png',
    domain: 'syrika.com',
    url: 'https://syrika.com',
    style: 'syrika',
  },
  {
    id: 'stylo',
    name: 'Stylo',
    sector: 'E-Commerce',
    category: 'commerce',
    stack: 'Next.js · Node.js Express · PostgreSQL',
    logo: '/logos/stylo-mark.png',
    screenshot: '/assets/aistudio/image_e421c3df.png',
    shotContain: true,
    shotBg: '#ffffff',
    domain: 'stylo.co.id',
    url: 'https://stylo.co.id',
    style: 'stylo',
  },
  {
    id: 'stylo-app',
    name: 'Stylo App',
    sector: 'E-Commerce App',
    category: 'commerce',
    stack: 'Flutter',
    logo: '/logos/stylo-mark.png',
    screenshot: '/assets/aistudio/image_a08399c7.png',
    shotContain: true,
    shotBg: 'radial-gradient(circle at 50% 40%, #3b1d69 0%, #241142 100%)',
    platformNote: 'iOS & Android',
    style: 'stylo-app',
  },
  {
    id: 'stylo-delivery',
    name: 'Stylo Delivery App',
    sector: 'E-Commerce Delivery App',
    category: 'commerce',
    stack: 'Flutter',
    logo: '/logos/stylo-mark.png',
    appPreview: 'delivery',
    platformNote: 'iOS & Android',
    style: 'stylo-delivery',
  },
  {
    id: 'hydrosight',
    name: 'Hydrosight',
    sector: 'Sustainability',
    category: 'sustainability',
    stack: 'Next.js · Python · PostgreSQL',
    logo: '/logos/hydrosight-icon.png',
    screenshot: '/screenshots/hydrosight.png',
    domain: 'hydrosight.web.id',
    url: 'https://www.hydrosight.web.id/',
    style: 'hydrosight',
  },
];

export const CLIENT_CATEGORIES: Array<{ id: 'all' | ClientCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'commerce', label: 'Commerce & Apps' },
  { id: 'sustainability', label: 'Sustainability & Gov' },
  { id: 'enterprise', label: 'Enterprise & Legal' },
];
