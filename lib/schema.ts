import { company } from './company';
import { abs, casShort, mainProductUrl, origin, productCanonical, site, siteDescription } from './site';
import type { Faq, Product } from './types';

// JSON-LD builders (schema.org) for rich results.

const addr = (a: { street: string; city: string; region: string; postal: string; country: string }) => ({
  '@type': 'PostalAddress',
  streetAddress: a.street,
  addressLocality: a.city,
  addressRegion: a.region,
  postalCode: a.postal,
  addressCountry: a.country,
});

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${origin}/#organization`,
  name: company.name,
  alternateName: site.name,
  url: origin,
  logo: abs(company.logo),
  foundingDate: company.founded,
  email: company.email,
  telephone: company.phoneIntl,
  address: addr(company.addresses.office),
  location: [addr(company.addresses.plant), addr(company.addresses.usa)],
  sameAs: [company.url],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: company.email,
      telephone: company.phoneIntl,
      // India, North America, the UK and Europe: the markets adityachemicals.in names.
      areaServed: ['IN', 'US', 'CA', 'GB', 'IE', 'DE', 'FR', 'NL', 'IT', 'ES', 'EU'],
      availableLanguage: ['en'],
    },
  ],
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${origin}/#website`,
  name: site.name,
  url: origin,
  description: siteDescription,
  inLanguage: 'en',
  publisher: { '@id': `${origin}/#organization` },
});

export const breadcrumbSchema = (items: [href: string, label: string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(href) })),
});

export const productSchema = (p: Product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name,
  alternateName: p.altNames,
  description: p.summary,
  image: abs(p.image),
  url: productCanonical(p.slug),
  // The same product on the manufacturer's main website.
  sameAs: mainProductUrl(p),
  category: p.category,
  sku: p.slug,
  mpn: casShort(p),
  brand: { '@type': 'Brand', name: company.name },
  manufacturer: { '@id': `${origin}/#organization` },
  // Made at the Aditya Chemicals plant in Ahmedabad, India (company.addresses.plant).
  countryOfOrigin: { '@type': 'Country', name: company.addresses.plant.countryName },
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'CAS Registry Number', value: p.cas },
    { '@type': 'PropertyValue', name: 'Molecular formula', value: p.formula },
    ...(p.iupac ? [{ '@type': 'PropertyValue', name: 'IUPAC name', value: p.iupac }] : []),
    { '@type': 'PropertyValue', name: 'Shelf life', value: p.shelfLife },
    ...p.specs.map((a) => ({ '@type': 'PropertyValue', name: a.label, value: a.value })),
  ],
});

export const itemListSchema = (products: Product[], path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  url: abs(path),
  itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: productCanonical(p.slug) })),
});

export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '') } })),
});
