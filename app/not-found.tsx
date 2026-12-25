import Link from 'next/link';
import { site } from '@/lib/site';

export default function NotFound() {
  return (
    <section className="page-hero notfound">
      <div className="wrap narrow">
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for has moved or doesn’t exist.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">Go to {site.name}</Link>
          <Link href="/products/" className="btn btn-ghost">Browse products</Link>
        </div>
      </div>
    </section>
  );
}
