// Copies product data from adityachemicals.in into this site: lib/catalog.ts and public/img/products/.
// Usage (from this folder, with ../Adityachemicalsweb next to it):  npm run sync
//
// Builds lib/catalog.ts for the product sites from adityachemicals.in's own data/products.ts.
// Text is copied as published. The only changes are listed in REPAIRS / TYPOS below:
// typo fixes, garbled formulas (same corrections the magnesiumglycinate site already uses),
// and features whose sentences were split across bullet points, rejoined using the source's own words.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAIN = path.resolve(SITE, '..', 'Adityachemicalsweb');
const OUT = path.join(SITE, 'lib', 'catalog.ts');
const IMG_OUT = path.join(SITE, 'public', 'img', 'products');
const { products } = await import(path.join(MAIN, 'data', 'products.ts'));
// Only this site's products need images.
const used = new Set([...fs.readFileSync(path.join(SITE, 'data', 'site.ts'), 'utf8').match(/products: \[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]));

// site slug -> source slug (and display-name changes, only where the source lists two names)
const MAP = [
  ['magnesium-taurate', 'magnesium-taurinate', { name: 'Magnesium Taurate', altNames: ['Magnesium Taurinate'] }],
  ['magnesium-creatine', 'magnesium-creatinine-2'],
  ['magnesium-bisglycinate', 'magnesium-bis-glycinate'],
  ['magnesium-citrate', 'magnesium-citrate'],
  ['magnesium-malate', 'magnesium-malate'],
  ['magnesium-gluconate', 'magnesium-gluconate'],
  ['magnesium-lactate', 'magnesium-lactate'],
  ['magnesium-orotate', 'magnesium-orotate-2'],
  ['magnesium-pidolate', 'magnesium-pidolate'],
  ['magnesium-succinate', 'magnesium-succinate-2'],
  ['magnesium-fumarate', 'magnesium-fumarate'],
  ['magnesium-aspartate', 'magnesium-aspartate'],
  ['creatine-malate', 'creatine-malate'],
  ['creatine-citrate', 'creatine-citrate'],
  ['creatine-gluconate', 'creatine-gluconate'],
  ['creatine-orotate', 'creatine-orotate'],
  ['l-carnitine-l-tartrate', 'l-carnitine-l-tartrate-ih'],
  ['l-carnitine-fumarate', 'l-carnitine-fumarate-ih'],
  ['l-carnitine-orotate', 'l-carnitine-orotate-2'],
  ['l-carnitine-l-aspartate', 'l-carnitine-l-aspartate'],
  ['glycine', 'glycine'],
  ['l-lysine-hcl', 'l-lysine-hcl'],
  ['dl-methionine', 'dl-methionine-2'],
  ['l-arginine-l-aspartate', 'arginine-aspartate-2'],
];

const LABELS = {
  physicalForm: 'Appearance',
  assay: 'Assay',
  magnesiumww: 'Magnesium (w/w)',
  creatine: 'Creatine',
  magnesiumContentonDriedBasis: 'Magnesium content (on dried basis)',
  glycineonDriedBasis: 'Glycine (on dried basis)',
  magnesiumContentww: 'Magnesium content (w/w)',
  pH: 'pH',
  lCarnitineonanhydrousbasis: 'L-Carnitine (on anhydrous basis)',
  lTartariconanhydrousbasis: 'L-Tartaric acid (on anhydrous basis)',
  lCarnitineContent: 'L-Carnitine content',
  fumaricAcidContent: 'Fumaric acid content',
  chlorideContent: 'Chloride content',
  solubility: 'Solubility',
  storage: 'Storage',
};

// Garbled formulas on the source page; same corrections as magnesiumglycinate/data/overrides.json.
const FORMULA = { 'magnesium-succinate': 'C₄H₄MgO₄', 'magnesium-fumarate': 'C₄H₂MgO₄' };

// IUPAC names: remove product names pasted onto the end, fix typos, drop values that are not names.
const IUPAC = {
  'magnesium-lactate': null, // source value is just "MAGNESIUM"
  'magnesium-pidolate': 'Magnesium bis[(2S)-5-oxopyrrolidine-2-carboxylate]',
  'l-carnitine-l-tartrate': 'Bis[[(R)-3-carboxy-2-hydroxypropyl]trimethylammonium] L-tartrate',
  'l-carnitine-fumarate': null, // source value is "L-Carnitine Fumarate L-CARNITINE"
  'l-lysine-hcl': '(2S)-2,6-Diaminohexanoic acid hydrochloride',
  'dl-methionine': '2-Amino-4-(methylsulfanyl)butanoic acid',
  'l-arginine-l-aspartate': '(2S)-2-Amino-5-guanidinopentanoic acid (2S)-2-aminobutanedioate',
};

// Features whose sentences were split across bullets on the source page, rejoined with the source's own words.
// 'keep:N' keeps the source's feature N as is (counted from 0).
const FEATURES = {
  'magnesium-taurate': [
    ['Dual-Action Cardiovascular Support', "Vascular Tone: Both act as natural calcium channel blockers, relaxing blood vessels to support healthy blood pressure. Heart Rhythm: Taurine regulates potassium currents and stabilizes heart cell membranes, complementing magnesium's role in maintaining steady cardiac rhythms."],
    'keep:3',
    'keep:4',
    ['Superior GI Tolerance: No Laxative Effect', 'Highly stable and cleanly absorbed, leaving no unreacted magnesium in the gut to draw water. This completely avoids cramping, gas, or loose stools.'],
  ],
  'magnesium-creatine': [
    ['Dual-Mechanism ATP Resynthesis', 'The Creatine Role: It provides the raw substrate necessary for phosphocreatine storage, allowing rapid donation of a phosphate group to turn ADP back into active ATP during high-intensity, short-duration anaerobic exercise. The Magnesium Role: ATP cannot function or be synthesized independently; it must exist as a magnesium-ATP complex to be biologically active. By delivering both elements simultaneously, the molecule ensures that newly resynthesized ATP is immediately stabilized and functional.'],
    ['Mitigation of GI Distress: Smooth Digestion', 'Unabsorbed free creatine particles in the gut draw water, causing cramping and diarrhea. The high stability and absorption rate of this chelate leave no unreacted particles behind, ensuring excellent gut comfort.'],
    'keep:4',
  ],
  'creatine-malate': [
    ['Dual-Mechanism ATP Support', 'The Creatine Role: It provides the raw substrate necessary for phosphocreatine storage, allowing rapid donation of a phosphate group to turn ADP back into active ATP during high-intensity, short-duration anaerobic exercise. The Malate Role: Malate is involved in the energy-producing Krebs cycle, supporting cellular energy metabolism and helping complement creatine’s role in performance nutrition.'],
    'keep:3', 'keep:4', 'keep:5', 'keep:6',
  ],
  // The source lists L-Carnitine L-Tartrate's features here (they mention "the tartrate bond"), so they are left out.
  'l-carnitine-orotate': [],
};

// Applications: drop notes pasted into the source list (URLs, meta titles of other pages).
const APPLICATIONS = {
  'l-carnitine-orotate': (a) => a.slice(0, 6),
  'l-carnitine-l-aspartate': (a) => [...a.slice(0, 5), 'Functional Food & Beverage Products: Suitable for nutritional beverages, drink mixes, fortified foods, and other functional nutrition applications.'],
};

// Products where the main site shows another product's picture: use a general lab photo from the main site instead.
const IMAGE = {
  'creatine-malate': '/img/scenes/supplements-1.jpg',
  'creatine-citrate': '/img/scenes/supplements-3.jpg',
  'creatine-gluconate': '/img/scenes/supplements-2.jpg',
  'creatine-orotate': '/img/scenes/pharma-2.jpg',
  'l-carnitine-l-aspartate': '/img/scenes/supplements-2.jpg',
};

const tidy = (s) =>
  s
    .replace(/\$\\beta\$/g, 'β')
    .replace(/([a-z])- ([a-z])/g, '$1-$2') // "short- duration" -> "short-duration"
    .replace(/\bpowde\b/g, 'powder')
    .replace(/^he glycine ligand/, 'The glycine ligand')
    .replace(/^its fast-acting/, 'Its fast-acting')
    .replace(/\s+/g, ' ')
    .trim();

const point = (s) => {
  const t = tidy(s);
  const i = t.indexOf(': ');
  return i > 0 && i < 90 ? { title: t.slice(0, i), text: t.slice(i + 2) } : { title: t, text: '' };
};

const firstSentence = (s) => {
  const m = s.match(/^(.+?[.!?])(\s|$)/);
  return m ? m[1] : s;
};

const out = [];
fs.mkdirSync(IMG_OUT, { recursive: true });
for (const [slug, src, extra = {}] of MAP) {
  const p = products.find((x) => x.slug === src);
  if (!p) throw new Error(`source product ${src} missing`);
  const specs = [];
  for (const [k, v] of Object.entries(p.specifications ?? {})) {
    if (k === 'iupacName' || v == null) continue;
    if (k === 'creatineContent') {
      // Source packs three values into one string.
      const m = v.match(/^(.*?)Citrate Content:\s*(.*?)pH \(5% solution\):\s*(.*)$/);
      specs.push({ label: 'Creatine content', value: tidy(m[1]) }, { label: 'Citrate content', value: tidy(m[2]) }, { label: 'pH (5% solution)', value: tidy(m[3]) });
      continue;
    }
    if (slug === 'l-carnitine-orotate' && k === 'assay') {
      specs.push({ label: 'Assay method', value: tidy(v).replace(/^using/, 'Using') });
      continue;
    }
    if (!LABELS[k]) throw new Error(`no label for ${k} (${slug})`);
    specs.push({ label: LABELS[k], value: tidy(v).replace(/\.$/, '') });
  }
  const rawFeatures = p.features ?? [];
  let features;
  if (FEATURES[slug]) {
    features = FEATURES[slug].map((f) => (typeof f === 'string' ? point(rawFeatures[Number(f.split(':')[1])]) : { title: f[0], text: f[1] }));
  } else features = rawFeatures.map(point);
  const rawApps = p.applications ?? [];
  const applications = (APPLICATIONS[slug] ? APPLICATIONS[slug](rawApps) : rawApps).map(point);
  const iupac = slug in IUPAC ? IUPAC[slug] : p.specifications?.iupacName ? tidy(p.specifications.iupacName) : null;

  // Product image: the source's own product picture, compressed to JPEG (macOS sips).
  if (used.has(slug) && !IMAGE[slug]) {
    const srcImg = path.join(MAIN, 'public', p.imagePath);
    if (!fs.existsSync(srcImg)) throw new Error(`image missing: ${srcImg}`);
    const jpg = path.join(IMG_OUT, `${slug}.jpg`);
    if (!fs.existsSync(jpg)) execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '-Z', '1200', srcImg, '--out', jpg], { stdio: 'ignore' });
  }

  const description = tidy(p.description ?? '');
  out.push({
    slug,
    sourceSlug: src,
    name: extra.name ?? p.name,
    ...(extra.altNames ? { altNames: extra.altNames } : {}),
    category: p.categoryTag,
    cas: p.casNumber,
    formula: FORMULA[slug] ?? p.details?.formula,
    ...(iupac ? { iupac } : {}),
    specs,
    shelfLife: p.details?.shelfLife,
    ...(p.details?.grade ? { grade: p.details.grade } : {}),
    summary: firstSentence(description),
    description,
    features,
    applications,
    image: IMAGE[slug] ?? `/img/products/${slug}.jpg`,
  });
}

const ts = `import type { Product } from './types';

// Product data copied from adityachemicals.in (Adityachemicalsweb/data/products.ts).
// Do not add claims here that are not on the main site. Regenerate with "npm run sync" (scripts/sync-catalog.mjs)
// when the main site's data changes. Corrections made to the source: spelling typos, garbled formulas,
// features split across bullets rejoined, and notes accidentally pasted into lists removed.
// The four creatine salts and L-Carnitine L-Aspartate use general lab photos from the main site, because the main
// site shows another product's picture for them (Magnesium Creatine and Glycine).

export const catalog: Product[] = ${JSON.stringify(out, null, 2)};

export const getProduct = (slug: string) => catalog.find((p) => p.slug === slug);
`;
fs.writeFileSync(OUT, ts);
console.log(`wrote ${out.length} products`);
for (const p of out) console.log(p.slug.padEnd(26), p.specs.length, 'specs', p.features.length, 'features', p.applications.length, 'apps', '| key:', p.specs.find((s) => s.label !== 'Appearance')?.label);
