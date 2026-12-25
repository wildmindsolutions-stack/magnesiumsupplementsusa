import type { Metadata } from 'next';
import { companyKeywords, pageMeta, regionLine } from '@/lib/seo';
import EnquiryForm from '@/components/EnquiryForm';
import Icon from '@/components/Icon';
import { JsonLd, PageHero } from '@/components/ui';
import { company, fullAddress } from '@/lib/company';
import { breadcrumbSchema } from '@/lib/schema';
import { formEndpoint, site, siteProducts } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/contact/',
  title: 'Contact: request a quote, COA or samples',
  description: `Request a quote, COA or samples of ${siteProducts.map((p) => p.name).slice(0, 4).join(', ')} from ${company.name}. ${regionLine} ${company.email}, ${company.phoneIntl}.`,
  keywords: companyKeywords([...siteProducts.slice(0, 4).flatMap((p) => [`${p.name} quote`, `${p.name} sample`]), 'request COA', 'bulk ingredient quote']),
});

export default function ContactPage() {
  const crumbs: [string, string][] = [['/', 'Home'], ['/contact/', 'Contact']];
  const a = company.addresses;
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero title="Request Quote / COA / Samples" hl="COA" lead={company.text.reply} crumbs={crumbs} />
      <section className="section section-tight">
        <div className="wrap contact-grid">
          <div className="card form-card">
            <EnquiryForm products={siteProducts.map((p) => p.name)} email={company.email} endpoint={formEndpoint} siteName={site.domain} />
          </div>
          <aside className="contact-side">
            <div className="card">
              <h2 className="card-title">Phone &amp; email</h2>
              <ul className="contact-list">
                <li><Icon name="mail" size={18} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
                <li><Icon name="mail" size={18} /><a href={`mailto:${company.salesEmail}`}>{company.salesEmail}</a></li>
                <li><Icon name="phone" size={18} /><a href={company.phoneHref}>{company.phoneIntl}</a></li>
                <li><Icon name="clock" size={18} /><span>{company.hours}</span></li>
              </ul>
            </div>
            {(site.market === 'us' ? [a.usa, a.office, a.plant] : [a.office, a.plant, a.usa]).map((x) => (
              <div className="card" key={x.label}>
                <h2 className="card-title">{x.label}</h2>
                <p>{fullAddress(x)}</p>
                <a className="link-arrow" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(x))}`} target="_blank" rel="noopener">
                  Open in Google Maps <Icon name="arrow" size={16} />
                </a>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
