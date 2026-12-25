// Facts about Aditya Chemicals shared by every product site.
// Everything here is copied from adityachemicals.in (Adityachemicalsweb). Do not add anything that is not on the main site.

export const company = {
  name: 'Aditya Chemicals',
  url: 'https://www.adityachemicals.in',
  logo: '/img/brand/aditya-logo.png',
  founded: '1992',
  // Contact details as listed on adityachemicals.in/contact
  email: 'info@adityachemicals.in',
  salesEmail: 'sales01@adityachemicals.in',
  phone: '079 2685 4545',
  phoneIntl: '+91 79 2685 4545',
  phoneHref: 'tel:+917926854545',
  hours: 'Monday to Saturday, 9:30 AM – 6:00 PM IST',
  /**
   * Where the enquiry form posts: the site's own API route (app/api/contact/route.node.ts), which emails
   * info@adityachemicals.in through Resend, as on adityachemicals.in. If it can't send (static export, or
   * RESEND_API not set), the form opens the visitor's email app with the enquiry filled in.
   */
  formEndpoint: '/api/contact/',
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXX. Empty = no analytics. */
  gaId: '',
  addresses: {
    office: {
      label: 'Corporate Office',
      street: '204, President Plaza, Nr. Thaltej Cross Road, S. G. Highway',
      city: 'Ahmedabad',
      region: 'Gujarat',
      postal: '380054',
      country: 'IN',
      countryName: 'India',
    },
    plant: {
      label: 'Manufacturing Plant',
      street: '24-25, Ajanta Industrial Estate, At. Vasna - Iyava, Tal. Sanand',
      city: 'Ahmedabad',
      region: 'Gujarat',
      postal: '382110',
      country: 'IN',
      countryName: 'India',
    },
    usa: {
      label: 'USA Warehouse',
      street: '6550 E Roger Cir',
      city: 'Boca Raton',
      region: 'FL',
      postal: '33487',
      country: 'US',
      countryName: 'USA',
    },
  },
  // The figures shown on the adityachemicals.in home page.
  stats: [
    { value: '1992', label: 'Established' },
    { value: '30+', label: 'Years experience' },
    { value: '10+', label: 'Countries' },
    { value: '100+', label: 'Products' },
  ],
  // adityachemicals.in/certificates
  certificatesUrl: 'https://www.adityachemicals.in/certificates',
  certifications: [
    { name: 'GMP', detail: 'Certified Manufacturing Standard for APIs', logo: '/img/certs/gmp.png' },
    { name: 'ICH Q7', detail: 'SGS Certified Active Pharmaceutical Ingredient GMP', logo: '/img/certs/ich.png' },
    { name: 'ISO 9001-2015', detail: 'Quality Management System Standards', logo: '/img/certs/iso.png' },
    { name: 'FSSC 22000', detail: 'Global Food Safety Initiative Standard', logo: '/img/certs/fssc22000.png' },
    { name: 'Halal', detail: 'Global Dietary Halal Compliance', logo: '/img/certs/halal.png' },
    { name: 'Kosher', detail: 'Jewish Dietary Laws Certification', logo: '/img/certs/k.png' },
    { name: 'GLP', detail: 'Certified Quality Control Testing Standards', logo: '/img/certs/glp.png' },
    { name: 'FSSAI', detail: 'Food Safety Standards Authority of India License', logo: '/img/certs/fssai_logo.png' },
    { name: 'FDCA Form 28', detail: 'State Drug Administration License', logo: '/img/certs/fdca.png' },
    { name: 'Drug Licence Form 25', detail: 'State Food and Drug Control Administration' },
  ] as { name: string; detail: string; logo?: string }[],
  // Wording used on adityachemicals.in.
  text: {
    intro:
      'Founded in 1992, Aditya Chemicals is a pioneer in India, established to meet the growing demand for value-based solutions in the pharmaceutical and nutrition sectors. We proudly serve as a GMP-certified chemical manufacturer and a global leader.',
    about: [
      'Established in 1992, Aditya Chemicals is a trusted name among the best pharma companies in India. We have been serving global markets with high-quality bulk drugs, excipients and Chelated minerals sectors. With over three decades of experience, we continue to support pharmaceutical, nutraceutical, food and animal nutrition industries with precision, integrity, and innovation.',
      'With a strong foundation in pharmaceutical regulatory compliance, our company has evolved into one of India’s major API and food & pharma manufacturers. We take pride in offering an extensive range of low-heavy metal excipients, custom particle size chemicals, high-purity APIs, and food additives. These are tailored to meet the rigorous quality standards of international markets.',
    ],
    usa: 'Aditya Chemicals US division supplies high-purity APIs, chelated minerals, and excipients in bulk. Local warehousing in Boca Raton, Florida for fast transit across the United States.',
    compliance:
      'Manufactured under stringent quality control systems in compliance with BP/EP/USP/FCC standards. Each batch is strictly tested to ensure purity, potency, and safety for use in nutraceutical, pharmaceutical, and food formulations worldwide.',
    certificates:
      'Aditya Chemicals is committed to maintaining the highest global standards in quality and safety. We hold all necessary drug manufacturing, laboratory, food safety, and dietary compliance credentials.',
    documents:
      'If you require Batch Certificates of Analysis (COA), Allergen Statements, GMO declarations, or specific Technical Dossiers (DMF), please connect directly with our compliance desk.',
    reply: 'Have a question or request? Fill out the form below, and we’ll get back to you within 24 hours.',
  },
  // Documents the main site says are available on request (adityachemicals.in/certificates).
  documents: ['Batch Certificate of Analysis (COA)', 'Allergen statement', 'GMO declaration', 'Technical dossier (DMF)'],
};

export const fullAddress = (a: { street: string; city: string; region: string; postal: string; countryName: string }) =>
  `${a.street}, ${a.city}, ${a.region} ${a.postal}, ${a.countryName}`;

/** The other websites in the network, for footer links. */
export const network: { domain: string; label: string }[] = [
  { domain: 'adityachemicals.in', label: 'Aditya Chemicals (manufacturer)' },
  { domain: 'magnesiumsupplementsusa.com', label: 'Magnesium Supplements USA' },
  { domain: 'magnesiumglycinates.com', label: 'Magnesium Glycinate' },
  { domain: 'magnesiumtaurates.com', label: 'Magnesium Taurate' },
  { domain: 'magnesiumtaurinate.com', label: 'Magnesium Taurinate' },
  { domain: 'magnesiumcreatine.com', label: 'Magnesium Creatine' },
  { domain: 'carnitinetartrate.com', label: 'L-Carnitine L-Tartrate' },
  { domain: 'glycineusa.com', label: 'Glycine USA' },
];
