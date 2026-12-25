import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { flagship, site } from '@/lib/site';
import { logo, theme as t } from '@/lib/theme';

export const dynamic = 'force-static';
export const alt = site.home.metaTitle;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Social share card, generated at build time, with the Aditya Chemicals logo.
export default async function OgImage() {
  const png = await readFile(join(process.cwd(), 'public', logo.src));
  const logoSrc = `data:image/png;base64,${png.toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: `linear-gradient(135deg, ${t.ink} 0%, ${t.brandDeep} 100%)`, color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ display: 'flex', background: '#fff', borderRadius: 18, padding: '16px 22px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={230} height={66} alt="" />
          </div>
          <div style={{ fontSize: 38, fontWeight: 700 }}>{site.domain}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{site.home.heroTitle}</div>
          <div style={{ fontSize: 30, opacity: 0.85 }}>{site.home.focus === 'range' ? 'GMP · ICH Q7 · ISO 9001-2015 · FSSC 22000 · Halal · Kosher' : `CAS ${flagship.cas.split(' ')[0]} · ${flagship.formula} · GMP · ISO 9001-2015 · Halal · Kosher`}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, opacity: 0.8 }}>
          <span>Aditya Chemicals · Established 1992</span>
          <span style={{ color: t.accent }}>USA warehouse · Boca Raton, FL</span>
        </div>
      </div>
    ),
    size,
  );
}
