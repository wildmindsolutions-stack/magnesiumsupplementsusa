import Image from 'next/image';
import Link from 'next/link';
import { company } from '@/lib/company';
import { casShort, keySpec, productPath, quotePath } from '@/lib/site';
import type { Faq, Product } from '@/lib/types';
import Icon from './Icon';
import { Rich } from './Rich';

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Renders a title with one phrase in the main site's italic blue, e.g. "Core Industry <em>Markets</em>". */
export function Hl({ text, hl }: { text: string; hl?: string }) {
  // Words with a hyphen ("L-Carnitine") are kept whole so a line never breaks after "L-".
  const words = (t: string) =>
    t.split(/(\s+)/).map((w, i) => (w.includes('-') ? <span key={i} className="nw">{w}</span> : w));
  if (!hl || !text.includes(hl)) return <>{words(text)}</>;
  const [a, b] = text.split(hl);
  return <>{words(a)}<em className="hl">{words(hl)}</em>{words(b)}</>;
}

export function SectionHead({ title, hl, lead, center }: { kicker?: string; title: string; hl?: string; lead?: string; center?: boolean }) {
  return (
    <div className={`section-head${center ? ' is-center' : ''}`}>
      <h2><Hl text={title} hl={hl} /></h2>
      {lead && <p className="lead"><Rich text={lead} /></p>}
    </div>
  );
}

/** Product card in the style of the main site's product carousel: photo with the name and CAS set on it. */
export function ProductCard({ p, priority }: { p: Product; priority?: boolean }) {
  const k = keySpec(p);
  return (
    <article className="pcard">
      <Link href={productPath(p)} className="pcard-img">
        <Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" priority={priority} />
        <span className="pcard-over">
          <span className="pcard-cat">{p.category.replace(/ and Derivatives$/, '')}</span>
          <span className="pcard-name">{p.name}</span>
          <span className="pcard-cas">CAS: {casShort(p)}</span>
        </span>
      </Link>
      <div className="pcard-body">
        <p>{p.summary}</p>
        {k && <p className="pcard-spec"><span>{k.label.split(' (')[0]}</span>{k.value}</p>}
        <div className="pcard-actions">
          <Link href={productPath(p)} className="link-arrow">Specification <Icon name="arrow" size={16} /></Link>
          <Link href={quotePath(p)} className="link-plain">Request quote</Link>
        </div>
      </div>
    </article>
  );
}

/** The specification exactly as published on adityachemicals.in. */
export function SpecTable({ p }: { p: Product }) {
  const rows: [string, string][] = [
    ['Product', p.name],
    ...(p.altNames?.length ? [['Also known as', p.altNames.join(', ')] as [string, string]] : []),
    ['CAS Registry No.', p.cas],
    ['Molecular formula', p.formula],
    ...(p.iupac ? [['IUPAC name', p.iupac] as [string, string]] : []),
    ...p.specs.map((a) => [a.label, a.value] as [string, string]),
    ...(p.grade ? [['Grade', p.grade] as [string, string]] : []),
    ['Shelf life', p.shelfLife],
  ];
  return (
    <div className="table-wrap">
      <table className="table spec">
        <caption className="sr-only">{p.name} specification</caption>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td className={k === 'Molecular formula' || k === 'CAS Registry No.' ? 'mono' : undefined}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Numbered points, like "01 Pioneering Solutions" on the main site's home page. */
export function Numbered({ items, cols }: { items: { title: string; text: string }[]; cols?: boolean }) {
  return (
    <ol className={`numbered${cols ? ' numbered-cols' : ''}`}>
      {items.map((f, i) => (
        <li key={f.title}>
          <span className="num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{f.title}</h3>
            {f.text && <p>{f.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function TrustStrip() {
  return (
    <section className="trust" aria-label="Certifications">
      <div className="wrap trust-in">
        <p className="trust-label">Certifications</p>
        <ul className="trust-logos">
          {company.certifications.filter((c) => c.logo).map((c) => (
            <li key={c.name} title={`${c.name}: ${c.detail}`}>
              <Image src={c.logo!} alt={`${c.name} certified`} width={72} height={72} />
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <dl className="stats">
      {company.stats.map((s) => (
        <div key={s.label} className="stat">
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq">
      {faqs.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary>
            {q}
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <p><Rich text={a} /></p>
        </details>
      ))}
    </div>
  );
}

export function Crumbs({ items }: { items: [string, string][] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(([href, label], i) => (
          <li key={href}>
            {i < items.length - 1 ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ title, hl, lead, crumbs, children }: { kicker?: string; title: string; hl?: string; lead?: string; crumbs: [string, string][]; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Crumbs items={crumbs} />
        <h1><Hl text={title} hl={hl} /></h1>
        {lead && <p className="lead"><Rich text={lead} /></p>}
        {children}
      </div>
    </section>
  );
}

/** Navy call-to-action box, as at the bottom of the adityachemicals.in home page. */
export function CtaBand({ title, hl, text, button = 'Request Quote / COA / Samples', href = '/contact/' }: { title: string; hl?: string; text: string; button?: string; href?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="cta-box">
          <h2><Hl text={title} hl={hl} /></h2>
          <p>{text}</p>
          <div className="cta-actions">
            <Link href={href} className="btn btn-primary btn-lg">{button}</Link>
            <a href={`mailto:${company.email}`} className="cta-mail">{company.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
