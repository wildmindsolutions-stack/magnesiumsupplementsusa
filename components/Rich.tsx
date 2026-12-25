import Link from 'next/link';
import { Fragment } from 'react';

// Renders strings with **bold** and [link text](/path/) markup.
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const [, label, href] = m;
          if (href.startsWith('http')) return <a key={i} href={href} target="_blank" rel="noopener">{label}</a>;
          if (href.startsWith('mailto:') || href.startsWith('tel:')) return <a key={i} href={href}>{label}</a>;
          return <Link key={i} href={href}>{label}</Link>;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
