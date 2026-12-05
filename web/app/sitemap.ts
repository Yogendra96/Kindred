import type { MetadataRoute } from 'next';

const BASE_URL = 'https://kindred.earth';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/jobs',
    '/veggregator',
    '/stays',
    '/rescues',
    '/travel',
    '/assurance',
    '/beacon',
    '/card',
    '/u/alex-rivers',
    '/privacy',
    '/terms',
  ];

  return routes.map(route => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date('2026-12-01'),
    changeFrequency: route === '' || route === '/rescues' || route === '/assurance' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route === '/privacy' || route === '/terms' ? 0.4 : 0.8,
  }));
}
