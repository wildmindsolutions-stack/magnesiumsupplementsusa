import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/ui';
import { company } from '@/lib/company';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/privacy-policy/',
  title: 'Privacy policy',
  description: `How ${company.name} handles information submitted through ${site.domain}.`,
  noindex: true,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" crumbs={[['/', 'Home'], ['/privacy-policy/', 'Privacy policy']]} />
      <section className="section section-tight">
        <div className="wrap narrow prose">
          <p>This website, {site.domain}, is operated by {company.name}, {company.addresses.office.street}, {company.addresses.office.city}, India.</p>
          <h2>Information we collect</h2>
          <p>When you send an enquiry we receive the details you enter, such as your name, company, email address, phone number, country and message. We use them only to answer your enquiry and to follow up on quotations, samples and orders.</p>
          <h2>Analytics</h2>
          <p>We may use Google Analytics to understand how visitors use the site. It collects anonymous usage data such as pages viewed and device type. You can block it with your browser settings or the Google Analytics opt-out add-on.</p>
          <h2>Sharing</h2>
          <p>We do not sell or rent your information. We share it only with service providers who help us run the website and email, and where the law requires it.</p>
          <h2>Retention and your rights</h2>
          <p>We keep enquiry data for as long as needed for our business relationship. You can ask us to access, correct or delete your data by emailing <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
          <h2>Contact</h2>
          <p>Questions about this policy: <a href={`mailto:${company.email}`}>{company.email}</a>, {company.phoneIntl}.</p>
        </div>
      </section>
    </>
  );
}
