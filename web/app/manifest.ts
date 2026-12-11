import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kindred — Cruelty-Free Discovery & Carbon Intelligence',
    short_name: 'Kindred',
    description:
      'Track carbon footprint, sponsor verified animal sanctuary bills, and discover vegan jobs, stays, and products.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080C10',
    theme_color: '#38EF7D',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
