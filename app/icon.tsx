import { ImageResponse } from 'next/og';
import { theme } from '@/lib/theme';

export const dynamic = 'force-static';
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

// Favicon: the Aditya Chemicals roof symbol in white on the brand blue (same on every product site).
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: theme.brand, borderRadius: 14 }}>
        <svg width="52" height="20" viewBox="440 380 655 250" fill="#fff">
          <path d="M445.5,384.53h495.02v54.01l-144.65-.98c-.13,0-.19.15-.1.24l202.8,201.67c-17.17-6.73-25.68-13.25-35.07-14.92h-48.02s-189.57-182-189.57-182c-.55-.53-1.42-.53-1.97,0l-187.34,181.92-91.1.2s0-240.26,0-240.16Z" />
          <polygon points="971.51 384.53 1090.5 384.53 1090.5 624.48 1039.51 624.48 876.48 477.51 972.52 477.49 971.51 384.53" />
        </svg>
      </div>
    ),
    size,
  );
}
