
export type IconName =
  | 'check' | 'flask' | 'shield' | 'truck' | 'globe' | 'leaf' | 'bolt' | 'heart' | 'brain' | 'moon'
  | 'pill' | 'factory' | 'doc' | 'mail' | 'phone' | 'pin' | 'arrow' | 'spark' | 'drop' | 'dumbbell'
  | 'scale' | 'clock' | 'box' | 'atom' | 'award' | 'users' | 'beaker' | 'menu' | 'close' | 'flag'
  | 'layers' | 'search' | 'chart' | 'snow';

export type Spec = { label: string; value: string };
export type Point = { title: string; text: string };
export type IconPoint = Point & { icon: IconName };

export type Product = {
  slug: string;
  /** Slug of the same product on adityachemicals.in. */
  sourceSlug: string;
  name: string;
  /** Other name the main site lists for the product. */
  altNames?: string[];
  category: string;
  cas: string;
  formula: string;
  iupac?: string;
  /** Specification lines exactly as listed on adityachemicals.in. */
  specs: Spec[];
  shelfLife: string;
  grade?: string;
  /** First sentence of the description, for cards and meta descriptions. */
  summary: string;
  description: string;
  features: Point[];
  applications: Point[];
  image: string;
};

export type Faq = [question: string, answer: string];

export type Site = {
  key: string;
  domain: string;
  /** Site name in two parts, used for the short app name: ["Glycine", "USA"]. */
  wordmark: [string, string];
  name: string;
  /** Short description, used in the web app manifest. */
  tagline: string;
  keywords: string[];
  /** US-facing sites show the DSHEA disclaimer and US warehouse first. */
  market: 'us' | 'global';
  nav: { label: string; href: string }[];
  /** Products shown on this site (catalog slugs). The first one is the flagship. */
  products: string[];
  /** Products this domain is the canonical home for. */
  owns: string[];
  /** Heading for the product list. */
  productsTitle: string;
  home: {
    metaTitle: string;
    /** Main heading. Plain words only: the facts on the page come from the product data. */
    heroTitle: string;
    /** Part of heroTitle shown in the brand colour. */
    heroHighlight?: string;
    /** "product": the page is about products[0]. "range": the page presents all products equally. */
    focus: 'product' | 'range';
    /** Lab photos from the main site for the "About" and "Key features" sections, so each site looks different. */
    photos?: { intro?: string; features?: string };
  };
  /** Optional per-site overrides of the company form endpoint and analytics ID. */
  formEndpoint?: string;
  gaId?: string;
  /** Google Search Console verification code for this domain (content of the google-site-verification tag). */
  googleVerification?: string;
  /** Bing Webmaster Tools verification code for this domain (content of the msvalidate.01 tag). */
  bingVerification?: string;
};
