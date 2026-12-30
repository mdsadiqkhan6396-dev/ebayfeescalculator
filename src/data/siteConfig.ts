export const SITE_CONFIG = {
  name: 'Ebay Fees Calculator',
  legalName: 'Ebay Fees Calculator',
  url: 'https://ebayfeescalculator.online',
  locale: 'en',
  ogLocale: 'en_US',
  contactEmail: 'contact@ebayfeescalculator.online',
  logoPath: '/favicon.svg',
  ogImagePath: '/og-image.svg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Ebay Fees Calculator — Real-time seller fees, payout, and profit calculator',
  socialProfiles: [] as string[],
  lastUpdated: '2027-01-01',
};

export const HEADER_NAV = [
  { label: 'Calculator', href: '/' },
  { label: 'All Calculators', href: '/calculators/' },
  { label: 'Fee Rates', href: '/fee-rates/' },
  { label: 'About', href: '/about/' },
];

export function absUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return new URL(normalized, SITE_CONFIG.url).toString();
}
