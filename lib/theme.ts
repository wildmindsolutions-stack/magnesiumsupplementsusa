// Aditya Chemicals design tokens, copied from adityachemicals.in (Adityachemicalsweb/app/globals.css).
// Where each one is used on the main site is noted, so the product site uses them the same way.
export const theme = {
  /** primary: headline highlights (italic), links, active nav, icons, header button. */
  brand: '#0041c8',
  /** on-primary-fixed-variant: hover state of primary. */
  brandDeep: '#0039b3',
  /** vibrant-azure: the main call-to-action buttons (hero, CTA box). */
  accent: '#0055ff',
  /** surface-container-low: tinted sections (specification, FAQ). */
  tint: '#f2f3ff',
  /** deep-navy: headings, CTA box, footer. */
  ink: '#0a192f',
};

export const logo = { src: '/img/brand/aditya-logo.png', width: 600, height: 172, alt: 'Aditya Chemicals' } as const;
