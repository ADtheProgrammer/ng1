import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | NextGen Energy Labs';
  }, []);
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FAFBFB] px-5 pt-24">
      <div className="text-center">
        <p className="chip text-brand-primary">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 lg:text-5xl">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="mt-4 text-slate-600">The link may be outdated. Let&rsquo;s get you back to solid ground.</p>
        <Link
          data-testid="notfound-home-link"
          to="/"
          className="mt-8 inline-flex rounded-full bg-brand-primary px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
