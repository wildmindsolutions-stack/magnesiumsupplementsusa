import type { NextConfig } from 'next';

// STATIC_EXPORT=1 (npm run export) writes plain HTML to out/ for hosts without Node, e.g. cPanel.
const staticExport = process.env.STATIC_EXPORT === '1';

const nextConfig: NextConfig = {
  trailingSlash: true,
  ...(staticExport ? { output: 'export' as const } : {}),
  // *.node.ts files are server-only routes (app/api/contact/route.node.ts sends the enquiry form). A static
  // export can't run them, so it leaves them out and the form falls back to the visitor's email app.
  pageExtensions: staticExport ? ['tsx', 'ts', 'jsx', 'js'] : ['tsx', 'ts', 'jsx', 'js', 'node.ts'],
  // Images in public/img are already compressed, so no runtime optimisation is needed.
  images: { unoptimized: true },
  poweredByHeader: false,
  // Next.js upgrade reminders: security releases only (set by `next upgrade --agent=security`).
  experimental: { agentUpgrade: 'security' },
};

export default nextConfig;
