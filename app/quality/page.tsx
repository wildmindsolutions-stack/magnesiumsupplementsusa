import type { Metadata } from 'next';
import { companyKeywords, pageMeta } from '@/lib/seo';
import Image from 'next/image';
import Icon from '@/components/Icon';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { company } from '@/lib/company';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = pageMeta({
  path: '/quality/',
  title: 'Quality and certifications: GMP, ICH Q7, ISO 9001, FSSC 22000',
  description: `${company.name} certifications: ${company.certifications.map((c) => c.name).join(', ')}. ${company.text.compliance}`,
  keywords: companyKeywords([...company.certifications.map((c) => `${c.name} certified manufacturer`), 'BP EP USP FCC compliant', 'COA available', 'Halal and Kosher certified ingredients']),
});

// Text on this page is taken from adityachemicals.in/certificates.
export default function QualityPage() {
  const crumbs: [string, string][] = [['/', 'Home'], ['/quality/', 'Quality']];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero title="Our certifications" hl="certifications" lead={company.text.certificates} crumbs={crumbs} />

      <section className="section section-tight">
        <div className="wrap cert-grid">
          {company.certifications.map((c) => (
            <article key={c.name} className="cert">
              {c.logo ? <Image src={c.logo} alt={`${c.name} logo`} width={64} height={64} /> : <span className="feature-icon"><Icon name="doc" size={26} /></span>}
              <div>
                <h2>{c.name}</h2>
                <p>{c.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="wrap">
          <p className="small-note">The certificates can be viewed and downloaded on the <a href={company.certificatesUrl}>{company.name} certificates page</a>.</p>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div className="split-copy">
            <h2>Quality &amp; regulatory <em className="hl">compliance</em></h2>
            <p>{company.text.compliance}</p>
            <h3>Looking for specific documentation?</h3>
            <p>{company.text.documents}</p>
            <ul className="ticks">
              {company.documents.map((d) => <li key={d}><Icon name="doc" size={18} /><span>{d}</span></li>)}
            </ul>
          </div>
          <div className="split-media split-media-round">
            <Image src="/img/scenes/lab-quality.jpg" alt={`${company.name} laboratory`} fill sizes="(max-width: 960px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <CtaBand title="Need a document?" text={company.text.documents} button="Contact us" />
    </>
  );
}
