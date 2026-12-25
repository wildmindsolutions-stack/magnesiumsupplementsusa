import Link from 'next/link';
import { company, fullAddress, network } from '@/lib/company';
import { mainProductsUrl, mainProductUrl, productPath, site, siteProducts } from '@/lib/site';
import { logo } from '@/lib/theme';
import Icon from './Icon';

// Same structure as the adityachemicals.in footer: deep-navy panel with rounded top corners, white logo,
// small uppercase column headings, addresses with pin icons.
export default function Footer() {
  const a = company.addresses;
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label={`${site.name} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} loading="lazy" />
          </Link>
          <p>
            {site.name} is a product website of <a href={company.url}>{company.name}</a>, a GMP-certified chemical manufacturer
            established in {company.founded}.
          </p>
        </div>

        <div>
          <h2 className="footer-h">Products</h2>
          <ul className="footer-list">
            {siteProducts.slice(0, 8).map((p) => (
              <li key={p.slug}><Link href={productPath(p)}>{p.name}</Link></li>
            ))}
            <li><a href={mainProductsUrl}>All products on adityachemicals.in</a></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-h">Company</h2>
          <ul className="footer-list">
            <li><Link href="/about/">About us</Link></li>
            <li><Link href="/quality/">Certificates</Link></li>
            <li><Link href="/contact/">Contact us</Link></li>
            <li><a href={company.url}>Aditya Chemicals main website</a></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-h">Locations</h2>
          <ul className="footer-contact">
            {[a.office, a.plant, a.usa].map((x) => (
              <li key={x.label}>
                <Icon name="pin" size={15} />
                <span><b>{x.label}</b>{fullAddress(x)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-h">Contact us</h2>
          <ul className="footer-contact">
            <li><Icon name="phone" size={15} /><a href={company.phoneHref}>{company.phoneIntl}</a></li>
            <li><Icon name="mail" size={15} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><Icon name="mail" size={15} /><a href={`mailto:${company.salesEmail}`}>{company.salesEmail}</a></li>
            <li><Icon name="clock" size={15} /><span>{company.hours}</span></li>
          </ul>
        </div>
      </div>

      <div className="wrap footer-network">
        {network
          .filter((n) => n.domain !== site.domain)
          .map((n) => (
            <a key={n.domain} href={`https://${n.domain === 'adityachemicals.in' ? 'www.' : ''}${n.domain}/`}>{n.domain}</a>
          ))}
      </div>

      <div className="wrap footer-bottom">
        <span>© {year} {company.name}. All rights reserved.</span>
        <span className="footer-legal">
          <Link href="/privacy-policy/">Privacy policy</Link>
          <span aria-hidden="true">|</span>
          <a href="/sitemap.xml">Sitemap</a>
        </span>
      </div>
      <div className="wrap">
        <p className="disclaimer">
          {site.market === 'us'
            ? '*These statements have not been evaluated by the Food and Drug Administration. The ingredients described are supplied to manufacturers in bulk and are not intended to diagnose, treat, cure or prevent any disease. Finished-product claims are the responsibility of the brand owner.'
            : 'Ingredients are supplied in bulk to manufacturers. Information on this site describes the ingredient and its typical uses; it is not medical advice. Finished-product claims are the responsibility of the brand owner and must comply with local regulations.'}
        </p>
      </div>
    </footer>
  );
}
