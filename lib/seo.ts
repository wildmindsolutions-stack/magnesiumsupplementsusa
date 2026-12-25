import type { Metadata } from 'next';
import { company } from './company';
import { casShort, flagship, leadName, origin, site, siteProducts } from './site';
import type { Product } from './types';

// Meta tags for every page. Only facts published on adityachemicals.in are used: GMP and other listed
// certifications, BP/EP/USP/FCC compliance, the plant in Ahmedabad (India) and the warehouse in
// Boca Raton (USA). The main site says it supplies the USA, UK, Europe and Asia.

/** The regions the sites are written for. */
const REGIONS = ['India', 'USA', 'UK', 'Europe'];
/** European markets named in regional keywords. */
const EU_COUNTRIES = ['Germany', 'France', 'Netherlands', 'Italy', 'Spain'];

/**
 * hreflang: the English pages serve all of these regions, so each region code points to the same URL.
 * Search engines then show the page to English-language searches from India, North America and Europe.
 */
const HREFLANG = ['en', 'en-IN', 'en-US', 'en-CA', 'en-GB', 'en-IE', 'en-DE', 'en-FR', 'en-NL', 'en-IT', 'en-ES'];

const locale = site.market === 'us' ? 'en_US' : 'en_GB';
const alternateLocale = ['en_US', 'en_GB', 'en_IN'].filter((l) => l !== locale);

const uniq = (list: string[]) => [...new Set(list.map((k) => k.trim()).filter(Boolean))];

/** Search terms for one product, in the patterns adityachemicals.in uses, for each region. */
export function productKeywords(p: Product): string[] {
  const n = p.name;
  const cas = casShort(p);
  return uniq([
    n,
    ...(p.altNames ?? []),
    `${n} CAS ${cas}`,
    `CAS ${cas}`,
    `${n} manufacturer`,
    `${n} supplier`,
    `${n} exporter`,
    `bulk ${n}`,
    `buy ${n} bulk`,
    `GMP certified ${n} manufacturer`,
    ...(p.grade ? [`${n} ${p.grade}`] : []),
    `${n} COA`,
    `${n} manufacturer in India`,
    `${n} supplier India`,
    `${n} exporter India`,
    `${n} supplier USA`,
    `${n} bulk USA`,
    `${n} supplier UK`,
    `${n} supplier Europe`,
    `${n} exporter Europe`,
    ...EU_COUNTRIES.map((c) => `${n} supplier ${c}`),
    p.category,
  ]);
}

/** Search terms for the whole site: its own list, the flagship product and the company. */
export function siteKeywords(): string[] {
  const range = site.home.focus === 'range';
  return uniq([
    ...site.keywords,
    ...(range ? siteProducts.flatMap((p) => [`${p.name} bulk`, `${p.name} supplier`]) : productKeywords(flagship)),
    ...REGIONS.flatMap((r) => [`${range ? site.keywords[0] : leadName ?? flagship.name} supplier ${r}`, ...(range ? [] : [`${leadName ?? flagship.name} manufacturer ${r}`])]),
    company.name,
    `${company.name} India`,
    'GMP certified manufacturer India',
    'bulk ingredient supplier USA',
    'nutraceutical ingredients supplier Europe',
    'pharmaceutical ingredients exporter India',
  ]);
}

/** Company terms for pages that are about the company rather than one product. */
export const companyKeywords = (extra: string[] = []) =>
  uniq([
    ...extra,
    company.name,
    `${company.name} Ahmedabad`,
    'GMP certified chemical manufacturer India',
    'API and chelated minerals manufacturer',
    'bulk supplier USA UK Europe',
    ...site.keywords.slice(0, 4),
  ]);

/** One short sentence on where the products are made and shipped. Facts from adityachemicals.in. */
export const regionLine = 'Made in India; supplied to the USA, UK and Europe, with a USA warehouse in Boca Raton, Florida.';

type PageMeta = {
  path: string;
  title: string;
  /** Use the title as given, without the "| Site name" suffix. */
  absoluteTitle?: boolean;
  description: string;
  keywords?: string[];
  image?: { url: string; alt: string };
  noindex?: boolean;
};

/** Full metadata for a page: canonical, hreflang, Open Graph and Twitter all describe this page. */
export function pageMeta({ path, title, absoluteTitle, description, keywords, image, noindex }: PageMeta): Metadata {
  const url = path.startsWith('http') ? path : origin + path;
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  // Pages without a product photo use the generated share card (app/opengraph-image.tsx).
  const img = image ? [{ url: image.url, alt: image.alt }] : [{ url: '/opengraph-image', alt: site.home.metaTitle, width: 1200, height: 630, type: 'image/png' }];
  const desc = description.length > 300 ? `${description.slice(0, 297).replace(/\s+\S*$/, '')}…` : description;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: url,
      // Pages owned by another domain point there; hreflang only makes sense on canonical pages.
      ...(url.startsWith(origin) ? { languages: Object.fromEntries([...HREFLANG, 'x-default'].map((l) => [l, url])) } : {}),
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale,
      alternateLocale,
      url,
      title: fullTitle,
      description: desc,
      images: img,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: img,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
