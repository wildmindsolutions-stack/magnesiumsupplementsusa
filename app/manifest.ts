import type { MetadataRoute } from 'next';
import { site, siteDescription } from '@/lib/site';
import { theme } from '@/lib/theme';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.wordmark.join(''),
    description: siteDescription,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: theme.ink,
    icons: [{ src: '/icon', sizes: '64x64', type: 'image/png' }],
  };
}
