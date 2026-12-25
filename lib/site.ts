import siteConfig from '@/data/site';
import { productOwners } from './owners';
import { company, fullAddress } from './company';
import { getProduct } from './catalog';
import type { Faq, Product, Site, Spec } from './types';

// This website's settings live in data/site.ts. Every fact shown on the site comes from lib/catalog.ts
// and lib/company.ts, which are copied from adityachemicals.in.
export const site: Site = siteConfig;

export const origin = `https://${site.domain}`;
export const abs = (path: string) => (path.startsWith('http') ? path : origin + path);

export const siteProducts: Product[] = site.products.map((slug) => {
  const p = getProduct(slug);
  if (!p) throw new Error(`Site ${site.key} lists unknown product "${slug}"`);
  return p;
});
export const flagship = siteProducts[0];

export const productPath = (p: Product | string) => `/products/${typeof p === 'string' ? p : p.slug}/`;
export const quotePath = (p?: Product) => (p ? `/contact/?product=${encodeURIComponent(p.name)}` : '/contact/');
export const casShort = (p: Product) => p.cas.split(' ')[0];

/** The same product on adityachemicals.in, the manufacturer's main website (every sourceSlug is a live page there). */
export const mainProductUrl = (p: Product) => `${company.url}/products/${p.sourceSlug}`;
/** The full product range on adityachemicals.in. */
export const mainProductsUrl = `${company.url}/products`;

/** The headline specification of a product: its mineral or active content, else its assay. */
export function keySpec(p: Product): Spec | undefined {
  return (
    p.specs.find((s) => /^Magnesium/.test(s.label)) ??
    p.specs.find((s) => s.label === 'Assay') ??
    p.specs.find((s) => /content|carnitine|creatine/i.test(s.label) && !/fumaric|tartaric|citrate|chloride/i.test(s.label))
  );
}

/** Canonical URL for a product: the domain that owns it, so the same product is never indexed twice. */
export function productCanonical(slug: string): string {
  if (site.owns.includes(slug)) return abs(productPath(slug));
  const owner = productOwners[slug];
  return owner && owner !== site.domain ? `https://${owner}${productPath(slug)}` : abs(productPath(slug));
}

/** The dedicated site for a product, if a different domain owns it. */
export function productHome(slug: string): string | null {
  if (site.owns.includes(slug)) return null;
  const owner = productOwners[slug];
  return owner && owner !== site.domain ? owner : null;
}

export const formEndpoint = site.formEndpoint ?? company.formEndpoint;
export const gaId = site.gaId ?? company.gaId;

/** The name the home page leads with: a published alternate name if the site is built around it (Magnesium Taurinate). */
export const leadName = flagship.altNames?.find((a) => site.home.heroTitle.startsWith(a));

/** Default meta description, built from the flagship product's published data. */
export const siteDescription =
  site.home.focus === 'range'
    ? `Bulk ${siteProducts.map((p) => p.name).slice(0, 4).join(', ')} and more from Aditya Chemicals, GMP-certified manufacturer since ${company.founded}. Made in India; supplied to the USA from our Boca Raton, Florida warehouse, and to the UK and Europe.`
    : `${leadName ? `${leadName} (${flagship.name}, CAS ${casShort(flagship)})` : `${flagship.name} (CAS ${casShort(flagship)})`} manufacturer and bulk supplier: Aditya Chemicals, GMP-certified since ${company.founded}. Made in India; supplied to the USA, UK and Europe. ${flagship.summary}`;

const certNames = company.certifications.map((c) => c.name).join(', ');

/** Questions answered only with published facts about the product and the company. */
export function productFaqs(p: Product): Faq[] {
  const faqs: Faq[] = [
    [`What is ${p.name}?`, p.summary],
    [
      `What is the CAS number and formula of ${p.name}?`,
      `CAS Registry No.: ${p.cas}. Molecular formula: ${p.formula}.${p.iupac ? ` IUPAC name: ${p.iupac}.` : ''}`,
    ],
    [`What is the specification of ${p.name}?`, p.specs.filter((s) => s.label !== 'Storage').map((s) => `${s.label}: ${s.value}`).join('. ') + '.'],
  ];
  const storage = p.specs.find((s) => s.label === 'Storage');
  faqs.push([`What is the shelf life of ${p.name}?`, `${p.shelfLife}.${storage ? ` Storage: ${storage.value}.` : ''}`]);
  return faqs;
}

export const companyFaqs: Faq[] = [
  [
    'Who manufactures these products?',
    `${company.name}, established in ${company.founded}. Manufacturing plant: ${fullAddress(company.addresses.plant)}.`,
  ],
  ['Which certifications does Aditya Chemicals hold?', `${certNames}. See the [quality page](/quality/).`],
  ['Is there a warehouse in the USA?', `Yes. ${company.addresses.usa.label}: ${fullAddress(company.addresses.usa)}.`],
  [
    'How do I request a quote, COA or sample?',
    `Use the [enquiry form](/contact/), email [${company.email}](mailto:${company.email}) or call ${company.phoneIntl}. ${company.text.documents}`,
  ],
];
