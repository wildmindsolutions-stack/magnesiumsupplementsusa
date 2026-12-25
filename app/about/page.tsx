import type { Metadata } from 'next';
import { companyKeywords, pageMeta, regionLine } from '@/lib/seo';
import Image from 'next/image';
import Icon from '@/components/Icon';
import { CtaBand, JsonLd, PageHero, SectionHead, Stats } from '@/components/ui';
import { company, fullAddress } from '@/lib/company';
import { breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/about/',
  title: `About ${company.name}: GMP-certified manufacturer since ${company.founded}`,
  description: `${site.name} is a product website of ${company.name}, established in ${company.founded} in Ahmedabad, India. ${regionLine} ${company.text.intro}`,
  keywords: companyKeywords([`about ${company.name}`, 'pharma company in India', 'chemical manufacturer Ahmedabad', 'USA warehouse Boca Raton']),
});

// Text on this page is taken from adityachemicals.in/about.
export default function AboutPage() {
  const crumbs: [string, string][] = [['/', 'Home'], ['/about/', 'About']];
  const a = company.addresses;
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero title={`About ${company.name}`} hl={company.name} lead={`${site.name} is a product website of ${company.name}.`} crumbs={crumbs} />
      <section className="section-stats"><div className="wrap"><Stats /></div></section>
      <section className="section">
        <div className="wrap split">
          <div className="split-copy">
            <h2>Established in <em className="hl">{company.founded}</em></h2>
            {company.text.about.map((t, i) => <p key={i}>{t}</p>)}
            <p>
              See the full range at <a href={company.url}>adityachemicals.in</a>.
            </p>
          </div>
          <div className="split-media split-media-round">
            <Image src="/img/scenes/plant.jpg" alt={`${company.name} manufacturing`} fill sizes="(max-width: 960px) 100vw, 50vw" />
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <SectionHead title="Where we are" hl="we are" />
          <div className="loc-grid">
            {[a.office, a.plant, a.usa].map((x) => (
              <article key={x.label} className="card loc">
                <span className="feature-icon"><Icon name={x.country === 'US' ? 'flag' : x.label.includes('Plant') ? 'factory' : 'pin'} size={20} /></span>
                <h3>{x.label}</h3>
                <p>{fullAddress(x)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Contact Aditya Chemicals" text={company.text.reply.replace('Fill out the form below', 'Fill out the enquiry form')} button="Contact us" />
    </>
  );
}
