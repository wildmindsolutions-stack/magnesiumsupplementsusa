import type { Site } from '@/lib/types';

// Settings for magnesiumsupplementsusa.com. This file only chooses headings, layout and which products to show.
// Every fact on the site (specifications, descriptions, features, company details) comes from
// lib/catalog.ts and lib/company.ts, which are copied from adityachemicals.in. Don't add claims here.
const site: Site = {
  key: 'magnesiumsupplementsusa',
  domain: 'magnesiumsupplementsusa.com',
  wordmark: ['MagnesiumSupplements', 'USA'],
  name: 'Magnesium Supplements USA',
  tagline: 'Bulk magnesium compounds · Aditya Chemicals',
  keywords: ['magnesium supplement ingredients', 'bulk magnesium', 'magnesium bisglycinate bulk', 'magnesium citrate bulk', 'magnesium malate bulk', 'magnesium taurate bulk', 'magnesium supplier USA', 'magnesium manufacturer'],
  market: 'us',
  nav: [
    { label: 'Products', href: '/products/' },
    { label: 'Specifications', href: '/#compare' },
    { label: 'Quality', href: '/quality/' },
    { label: 'About', href: '/about/' },
  ],
  products: ['magnesium-bisglycinate', 'magnesium-citrate', 'magnesium-malate', 'magnesium-taurate', 'magnesium-creatine', 'magnesium-lactate', 'magnesium-gluconate', 'magnesium-orotate', 'magnesium-pidolate', 'magnesium-succinate', 'magnesium-fumarate', 'magnesium-aspartate'],
  owns: ['magnesium-citrate', 'magnesium-malate', 'magnesium-lactate', 'magnesium-gluconate', 'magnesium-orotate', 'magnesium-pidolate', 'magnesium-succinate', 'magnesium-fumarate', 'magnesium-aspartate'],
  productsTitle: 'Magnesium compounds',
  home: {
    metaTitle: 'Bulk Magnesium Supplement Ingredients USA | Aditya Chemicals',
    heroTitle: 'Bulk magnesium compounds for supplement manufacturers',
    heroHighlight: 'magnesium compounds',
    focus: 'range',
  },
};

export default site;
