import { statSync } from 'node:fs';
import { join } from 'node:path';
import type { MetadataRoute } from 'next';
import { abs, productPath, site, siteProducts } from '@/lib/site';

export const dynamic = 'force-static';

// lastModified is the date the data behind each page last changed (the source file's modification time),
// not the build time, so a rebuild without content changes doesn't tell search engines every page is new.
const changed = (...files: string[]) =>
  new Date(Math.max(...files.map((f) => statSync(join(process.cwd(), f)).mtimeMs)));

const CATALOG = 'lib/catalog.ts';
const COMPANY = 'lib/company.ts';
const SITE = 'data/site.ts';

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: Date, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: abs(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page('/', changed(SITE, CATALOG, COMPANY), 1, 'weekly'),
    page('/products/', changed(SITE, CATALOG), 0.9, 'weekly'),
    // Only list product pages this domain is canonical for.
    ...siteProducts.filter((p) => site.owns.includes(p.slug)).map((p) => page(productPath(p), changed(CATALOG), 0.9)),
    page('/quality/', changed(COMPANY), 0.6),
    page('/about/', changed(COMPANY), 0.5),
    page('/contact/', changed(COMPANY, SITE), 0.7),
  ];
}
