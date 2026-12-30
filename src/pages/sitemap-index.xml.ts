import type { APIRoute } from 'astro';
import { SITE_CONFIG, absUrl } from '../data/siteConfig';
import { SUB_CALCULATORS } from '../data/subCalculators';

const staticPaths = [
  '/',
  '/calculators/',
  '/fee-rates/',
  '/about/',
  '/contact-us/',
  '/privacy/',
  '/terms/',
  '/sitemap/',
];

export const GET: APIRoute = () => {
  const allPaths = [
    ...staticPaths,
    ...SUB_CALCULATORS.map((c) => `/${c.slug}/`),
  ];

  const urlsXml = allPaths
    .map(
      (p) => `  <url>
    <loc>${absUrl(p)}</loc>
    <lastmod>${SITE_CONFIG.lastUpdated}</lastmod>
    <changefreq>${p === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${p === '/' ? '1.0' : p === '/calculators/' ? '0.9' : '0.8'}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
