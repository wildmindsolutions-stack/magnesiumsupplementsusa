import Image from 'next/image';
import Link from 'next/link';
import { company, fullAddress } from '@/lib/company';
import { casShort, companyFaqs, flagship, keySpec, mainProductsUrl, mainProductUrl, productFaqs, productPath, quotePath, site, siteProducts } from '@/lib/site';
import Icon from './Icon';
import { CtaBand, FaqList, Hl, Numbered, ProductCard, SectionHead, SpecTable, Stats, TrustStrip } from './ui';

// The home page is built from the published product and company data, so it never shows anything
// that is not on adityachemicals.in. Layout and styling follow the adityachemicals.in home page:
// light hero with overlapping photos and floating figures, white "about" section with a large rounded
// photo, numbered points, a navy call-to-action box.

export function homeFaqs() {
  return site.home.focus === 'product' ? [...productFaqs(flagship), ...companyFaqs] : companyFaqs;
}

const SECOND_IMAGE = '/img/scenes/lab-quality.jpg';
const INTRO_IMAGE = site.home.photos?.intro ?? '/img/scenes/pharma-3.jpg';
const FEATURES_IMAGE = site.home.photos?.features ?? '/img/scenes/supplements-1.jpg';

export function Hero() {
  const h = site.home;
  const range = h.focus === 'range';
  const k = keySpec(flagship);
  const badges = range
    ? company.stats.slice(1, 4).map((s) => ({ value: s.value, label: s.label }))
    : [
        { value: casShort(flagship), label: 'CAS No.' },
        // Badge shows the first clause only; the full value is in the specification table.
        ...(k ? [{ value: k.value.split(';')[0].trim(), label: k.label.split(' (')[0] }] : []),
        { value: flagship.shelfLife, label: 'Shelf life' },
      ];

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="pill"><span className="dot" />{range ? 'Manufactured by Aditya Chemicals' : flagship.category}</span>
          <h1><Hl text={h.heroTitle} hl={h.heroHighlight} /></h1>
          <p className="hero-lead">{range ? company.text.usa : flagship.summary}</p>
          <div className="hero-actions">
            <Link href={quotePath(range ? undefined : flagship)} className="btn btn-primary btn-lg">Request a quote</Link>
            <Link href={range ? '/products/' : '/#specification'} className="btn btn-ghost btn-lg">
              {range ? 'Our products' : 'Specification'} <Icon name="arrow" size={18} />
            </Link>
          </div>
          <p className="site-note">
            <Icon name="factory" size={16} />
            {range ? (
              <span>Made by {company.name}. See the full range at <a href={mainProductsUrl}>adityachemicals.in</a></span>
            ) : (
              <span>Made by {company.name}. <a href={mainProductUrl(flagship)}>{flagship.name} on adityachemicals.in</a></span>
            )}
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-img">
            <Image src={flagship.image} alt={flagship.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="hero-img-2">
            <Image src={SECOND_IMAGE} alt={`${company.name} quality control laboratory`} fill sizes="260px" />
          </div>
          {badges.map((b, i) => (
            <div key={b.label} className={`badge badge-${i + 1}`}>
              <b>{b.value}</b>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductIntro() {
  const p = flagship;
  return (
    <section className="section section-white">
      <div className="wrap split">
        <div className="split-media split-media-round">
          <Image src={INTRO_IMAGE} alt={`${company.name} laboratory`} fill sizes="(max-width: 960px) 100vw, 50vw" />
        </div>
        <div className="split-copy">
          <h2><Hl text={`About ${p.name}`} hl={p.name} /></h2>
          <p className="lead">{p.description}</p>
          <ul className="info-cards">
            <li>
              <Icon name="shield" size={26} />
              <div>
                <h3>Quality &amp; regulatory compliance</h3>
                <p>{company.text.compliance}</p>
              </div>
            </li>
            <li>
              <Icon name="doc" size={26} />
              <div>
                <h3>Documents on request</h3>
                <p>{company.documents.join(', ')}.</p>
              </div>
            </li>
          </ul>
          <Link href={productPath(p)} className="link-line">Full product page <Icon name="arrow" size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

function ProductSpecs() {
  const p = flagship;
  return (
    <section className="section tint" id="specification">
      <div className="wrap specs">
        <div className="specs-copy">
          <h2><Hl text="Technical specification" hl="specification" /></h2>
          <p className="lead">Specification of {p.name} as published by {company.name}. A batch Certificate of Analysis is available on request.</p>
          <Link href={quotePath(p)} className="btn btn-primary">Request COA</Link>
        </div>
        <div className="card card-flush">
          <SpecTable p={p} />
        </div>
      </div>
    </section>
  );
}

function ProductFeatures() {
  const p = flagship;
  if (!p.features.length) return null;
  return (
    <section className="section">
      <div className="wrap features">
        <div className="features-side">
          <h2><Hl text={`Key features of ${p.name}`} hl={p.name} /></h2>
          <div className="features-img">
            <Image src={FEATURES_IMAGE} alt={`${company.name} laboratory`} fill sizes="(max-width: 960px) 100vw, 40vw" />
          </div>
        </div>
        <Numbered items={p.features} />
      </div>
    </section>
  );
}

function ProductApplications() {
  const p = flagship;
  if (!p.applications.length) return null;
  return (
    <section className="section tint">
      <div className="wrap">
        <SectionHead title={`Applications of ${p.name}`} hl="Applications" />
        <Numbered items={p.applications} cols />
      </div>
    </section>
  );
}

function ProductRange() {
  const list = site.home.focus === 'range' ? siteProducts : siteProducts.slice(1);
  if (!list.length) return null;
  const title = site.home.focus === 'range' ? site.productsTitle : `Also from ${company.name}`;
  return (
    <section className="section section-white" id="products">
      <div className="wrap">
        <div className="head-row">
          <SectionHead title={title} hl={site.home.focus === 'range' ? undefined : company.name} />
          <Link href="/products/" className="btn btn-outline">All products</Link>
        </div>
        <div className="pgrid">
          {list.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}

/** For range sites: every product's published CAS number, formula and headline specification side by side. */
function RangeTable() {
  return (
    <section className="section" id="compare">
      <div className="wrap">
        <SectionHead title="Specifications at a glance" hl="at a glance" lead="Figures as published on adityachemicals.in." />
        <div className="card card-flush">
          <div className="table-wrap">
            <table className="table compare">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">CAS No.</th>
                  <th scope="col">Formula</th>
                  <th scope="col">Content / assay</th>
                  <th scope="col">Shelf life</th>
                </tr>
              </thead>
              <tbody>
                {siteProducts.map((p) => {
                  const k = keySpec(p);
                  return (
                    <tr key={p.slug}>
                      <th scope="row"><Link href={productPath(p)}>{p.name}</Link></th>
                      <td className="mono">{p.cas}</td>
                      <td className="mono">{p.formula}</td>
                      <td>{k ? `${k.label}: ${k.value}` : '–'}</td>
                      <td>{p.shelfLife}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mirrors the "Chemistry that Performs" section of adityachemicals.in: photo, intro text and three cards. */
function CompanyBlock() {
  const a = company.addresses;
  const places = [
    { x: a.office, icon: 'pin' as const },
    { x: a.plant, icon: 'factory' as const },
    { x: a.usa, icon: 'flag' as const },
  ];
  return (
    <section className="section">
      <div className="wrap split company">
        <div className="split-copy">
          <h2><Hl text={`Made by ${company.name}`} hl={company.name} /></h2>
          <p className="lead">{company.text.intro}</p>
          <ul className="info-cards">
            {places.map(({ x, icon }) => (
              <li key={x.label}>
                <Icon name={icon} size={26} />
                <div>
                  <h3>{x.label}</h3>
                  <p>{fullAddress(x)}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/about/" className="link-line">About {company.name} <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="company-side">
          <div className="split-media split-media-round">
            <Image src="/img/scenes/plant.jpg" alt={`${company.name} manufacturing plant`} fill sizes="(max-width: 960px) 100vw, 50vw" />
          </div>
          <Stats />
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section tint" id="faq">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <h2><Hl text="Frequently asked questions" hl="questions" /></h2>
          <p className="lead">Can’t find your answer? Email <a href={`mailto:${company.email}`}>{company.email}</a> or call {company.phoneIntl}.</p>
        </div>
        <FaqList faqs={homeFaqs()} />
      </div>
    </section>
  );
}

export function HomeSections() {
  const product = site.home.focus === 'product';
  return (
    <>
      <TrustStrip />
      {product ? (
        <>
          <ProductIntro />
          <ProductSpecs />
          <ProductFeatures />
          <ProductApplications />
        </>
      ) : (
        <RangeTable />
      )}
      <ProductRange />
      <CompanyBlock />
      <Faq />
      <CtaBand
        title={product ? `Ready to source ${flagship.name}?` : 'Ready to source with us?'}
        hl={product ? flagship.name : undefined}
        text={company.text.reply.replace('Fill out the form below', 'Fill out the enquiry form')}
      />
    </>
  );
}
