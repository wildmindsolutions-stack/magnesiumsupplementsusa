import type { Metadata } from 'next';
import { companyKeywords, pageMeta, productKeywords, regionLine } from '@/lib/seo';
import { CtaBand, JsonLd, PageHero, ProductCard } from '@/components/ui';
import { company } from '@/lib/company';
import { breadcrumbSchema, itemListSchema } from '@/lib/schema';
import { mainProductsUrl, site, siteProducts } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  path: '/products/',
  title: `${site.productsTitle}: manufacturer and bulk supplier`,
  description: `Bulk ${siteProducts.map((p) => p.name).join(', ')} from ${company.name}, GMP-certified manufacturer. ${regionLine} Specifications, CAS numbers and COA on request.`,
  keywords: [...siteProducts.flatMap((p) => productKeywords(p).slice(0, 4)), ...companyKeywords()],
});

export default function ProductsPage() {
  const crumbs: [string, string][] = [['/', 'Home'], ['/products/', 'Products']];
  return (
    <>
      <JsonLd data={[itemListSchema(siteProducts, '/products/'), breadcrumbSchema(crumbs)]} />
      <PageHero title={site.productsTitle} lead={company.text.compliance} crumbs={crumbs} />
      <section className="section section-tight">
        <div className="wrap pgrid">
          {siteProducts.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 3} />)}
        </div>
      </section>
      <CtaBand title="Looking for another product?" text={`See the full ${company.name} range at adityachemicals.in, or ask us.`} button="See the full range" href={mainProductsUrl} />
    </>
  );
}
