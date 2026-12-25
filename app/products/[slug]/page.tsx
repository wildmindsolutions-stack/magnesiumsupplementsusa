import type { Metadata } from 'next';
import { pageMeta, productKeywords, regionLine } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { Crumbs, CtaBand, FaqList, Hl, JsonLd, Numbered, ProductCard, SectionHead, SpecTable } from '@/components/ui';
import { company } from '@/lib/company';
import { breadcrumbSchema, faqSchema, productSchema } from '@/lib/schema';
import { casShort, companyFaqs, keySpec, mainProductUrl, productCanonical, productFaqs, productHome, productPath, quotePath, site, siteProducts } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => siteProducts.map((p) => ({ slug: p.slug }));

const find = (slug: string) => siteProducts.find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return pageMeta({
    path: productCanonical(p.slug),
    title: `${p.name} (CAS ${casShort(p)}) Manufacturer & Bulk Supplier`,
    description: `${p.name} (CAS ${casShort(p)}, ${p.formula}) manufacturer and bulk supplier: ${company.name}, GMP-certified. ${regionLine} ${p.summary}`,
    keywords: productKeywords(p),
    image: { url: p.image, alt: `${p.name} (CAS ${casShort(p)})` },
  });
}

export default async function ProductPage({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  const crumbs: [string, string][] = [['/', 'Home'], ['/products/', 'Products'], [productPath(p), p.name]];
  const faqs = [...productFaqs(p), ...companyFaqs.slice(1)];
  const home = productHome(p.slug);
  const related = siteProducts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const k = keySpec(p);

  return (
    <>
      <JsonLd data={[productSchema(p), breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <section className="pd-hero">
        <div className="wrap">
          <Crumbs items={crumbs} />
          <div className="pd-grid">
            <div>
              <span className="pill">{p.category}</span>
              <h1 className={p.name.split(/\s+/).some((w) => w.length > 13) ? 'h1-long' : undefined}><Hl text={p.name} /></h1>
              {p.altNames && <p className="pd-aka">Also known as {p.altNames.join(' · ')}</p>}
              <p className="pd-summary">{p.summary}</p>
              <dl className="pd-quick">
                <div><dt>CAS No.</dt><dd className="mono">{p.cas}</dd></div>
                <div><dt>Formula</dt><dd className="mono">{p.formula}</dd></div>
                {k && <div><dt>{k.label}</dt><dd>{k.value}</dd></div>}
                <div><dt>Shelf life</dt><dd>{p.shelfLife}</dd></div>
              </dl>
              <div className="hero-actions">
                <Link href={quotePath(p)} className="btn btn-primary btn-lg">Request Quote / COA / Samples <Icon name="arrow" size={18} /></Link>
                <a href={`mailto:${company.email}?subject=${encodeURIComponent(p.name)}`} className="btn btn-ghost btn-lg">Email us</a>
              </div>
              <p className="site-note">
                <Icon name="factory" size={16} />
                <span>Manufacturer&apos;s page: <a href={mainProductUrl(p)}>{p.name} on adityachemicals.in</a></span>
              </p>
              {home && (
                <p className="site-note"><Icon name="globe" size={16} /> <span>{p.name} also has its own website: <a href={`https://${home}/`}>{home}</a>.</span></p>
              )}
            </div>
            <div className="pd-img">
              <Image src={p.image} alt={p.name} fill priority sizes="(max-width: 960px) 100vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap prose-grid">
          <div className="prose">
            <h2 className="prose-title"><Hl text={`About ${p.name}`} hl={p.name} /></h2>
            <p>{p.description}</p>
            <div className="card docs-card">
              <h3>Quality &amp; regulatory compliance</h3>
              <p>{company.text.compliance}</p>
              <ul className="ticks docs-ticks">
                {company.documents.map((d) => <li key={d}><Icon name="doc" size={18} /><span>{d} on request</span></li>)}
              </ul>
              <Link href={quotePath(p)} className="btn btn-primary">Request Quote / COA / Samples <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
          <aside className="card card-flush aside-spec">
            <h2 className="card-title">Specification</h2>
            <SpecTable p={p} />
          </aside>
        </div>
      </section>

      {p.features.length > 0 && (
        <section className="section tint">
          <div className="wrap">
            <SectionHead title={`Key features of ${p.name}`} hl={p.name} />
            <Numbered items={p.features} cols />
          </div>
        </section>
      )}

      {p.applications.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead title={`Applications of ${p.name}`} hl="Applications" />
            <Numbered items={p.applications} cols />
          </div>
        </section>
      )}

      <section className="section tint">
        <div className="wrap faq-grid">
          <SectionHead title="Frequently asked questions" hl="questions" />
          <FaqList faqs={faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHead title="Other products" hl="products" />
            <div className="pgrid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
          </div>
        </section>
      )}

      <CtaBand title={`Request ${p.name}`} hl={p.name} text={company.text.reply.replace('Fill out the form below', 'Fill out the enquiry form')} />
    </>
  );
}
