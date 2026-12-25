'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { logo } from '@/lib/theme';
import Icon from './Icon';

type Props = {
  name: string;
  nav: { label: string; href: string }[];
};

// Floating pill header, as on adityachemicals.in: white glass bar, logo left, uppercase links, one blue button.
export default function Header({ name, nav }: Props) {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => setOpen(false), [path]);

  // Highlight one link only: the most specific one that matches this page. On /products/magnesium-creatine/
  // that is the product link, not the general /products/ link.
  const matches = (href: string) => (href === '/' ? path === '/' : !href.startsWith('/#') && !!path?.startsWith(href));
  const activeHref = nav.map((n) => n.href).filter(matches).sort((a, b) => b.length - a.length)[0];
  const isActive = (href: string) => href === activeHref;

  return (
    <header className="header">
      <div className="header-in">
        <Link href="/" className="brand" aria-label={`${name} by Aditya Chemicals, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-logo" src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} />
          <span className="brand-sep" aria-hidden="true" />
          <span className="brand-name">{name}</span>
        </Link>
        <nav className={`nav${open ? ' is-open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={isActive(n.href) ? 'is-active' : undefined}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact/" className="btn btn-primary nav-cta">Request a quote</Link>
        </nav>
        <button className="nav-toggle" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>
    </header>
  );
}
