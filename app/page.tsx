import type { Metadata } from 'next';
import { pageMeta, siteKeywords } from '@/lib/seo';
import { Hero, HomeSections, homeFaqs } from '@/components/Sections';
import { JsonLd } from '@/components/ui';
import { faqSchema, itemListSchema, productSchema } from '@/lib/schema';
import { flagship, site, siteDescription, siteProducts } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/',
  title: site.home.metaTitle,
  absoluteTitle: true,
  description: siteDescription,
  keywords: siteKeywords(),
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          site.home.focus === 'product' && site.owns.includes(flagship.slug) ? productSchema(flagship) : itemListSchema(siteProducts, '/'),
          faqSchema(homeFaqs()),
        ]}
      />
      <Hero />
      <HomeSections />
    </>
  );
}
