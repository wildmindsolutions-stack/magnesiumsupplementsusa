import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Manrope } from 'next/font/google';
import Script from 'next/script';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { JsonLd } from '@/components/ui';
import { company } from '@/lib/company';
import { gaId, origin, site, siteDescription } from '@/lib/site';
import { theme } from '@/lib/theme';
import { organizationSchema, websiteSchema } from '@/lib/schema';
import { pageMeta, siteKeywords } from '@/lib/seo';
import './globals.css';

// Same typefaces as adityachemicals.in: Manrope for headings and text, Hanken Grotesk for buttons and labels.
const manrope = Manrope({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-label', display: 'swap' });

export const metadata: Metadata = {
  ...pageMeta({ path: '/', title: site.home.metaTitle, absoluteTitle: true, description: siteDescription }),
  metadataBase: new URL(origin),
  title: { default: site.home.metaTitle, template: `%s | ${site.name}` },
  keywords: siteKeywords(),
  applicationName: site.name,
  authors: [{ name: company.name, url: company.url }],
  creator: company.name,
  publisher: company.name,
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  category: 'business',
  ...(site.googleVerification || site.bingVerification
    ? {
        verification: {
          ...(site.googleVerification ? { google: site.googleVerification } : {}),
          ...(site.bingVerification ? { other: { 'msvalidate.01': site.bingVerification } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = { themeColor: theme.ink, width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const t = theme;
  const vars = {
    '--brand': t.brand,
    '--brand-deep': t.brandDeep,
    '--accent': t.accent,
    '--tint': t.tint,
    '--ink': t.ink,
  } as React.CSSProperties;
  return (
    <html lang={site.market === 'us' ? 'en-US' : 'en'} className={`${manrope.variable} ${hanken.variable}`} style={vars}>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a className="skip" href="#main">Skip to content</a>
        <div className="topbar">
          <div className="topbar-in">
            <a href={company.url}>Visit adityachemicals.in <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <Header name={site.name} nav={site.nav} />
        <main id="main">{children}</main>
        <Footer />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
