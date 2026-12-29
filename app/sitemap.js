import { SITE_URL } from '../lib/site';
import { allServiceAreas, slugifyPlace } from '../data/serviceAreas';

export default function sitemap() {
  if (!SITE_URL) return [];

  const routes = [
    '/',
    '/cars',
    '/bikes',
    '/prices',
    '/self-drive',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/service-areas',
    '/car-rental-in-calangute',
    '/car-rental-in-baga',
    '/car-rental-in-candolim',
    '/car-rental-near-goa-airport',
    '/bike-rental-in-north-goa',
    '/car-rental-in-north-goa',
  ];

  const dynamicRoutes = allServiceAreas().map((p) => `/service-areas/${slugifyPlace(p)}`);
  const staticCarSlugs = new Set(['north-goa', 'calangute', 'baga', 'candolim']);
  const carRoutes = allServiceAreas()
    .map((p) => slugifyPlace(p))
    .filter((slug) => !staticCarSlugs.has(slug))
    .map((slug) => `/car-rental-in/${slug}`);
  const bikeRoutes = allServiceAreas()
    .map((p) => slugifyPlace(p))
    .filter((slug) => slug !== 'north-goa')
    .map((slug) => `/bike-rental-in/${slug}`);

  const now = new Date();

  return [...new Set([...routes, ...dynamicRoutes, ...carRoutes, ...bikeRoutes])].map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.8,
  }));
}
