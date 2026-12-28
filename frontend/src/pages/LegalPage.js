import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LEGAL } from './legalContent';

export default function LegalPage({ doc }) {
  const d = LEGAL[doc];

  useEffect(() => {
    document.title = `${d.title} | NextGen Energy Labs`;
    window.scrollTo(0, 0);
  }, [d]);

  return (
    <main className="bg-white pb-24 pt-28 lg:pt-36">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <Link data-testid="legal-back-link" to="/" className="chip inline-flex items-center gap-2 text-brand-primary hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </Link>
        <p className="eyebrow mt-12">{d.eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 lg:text-5xl">{d.title}</h1>
        <p className="chip mt-5 text-slate-500">Last updated: {d.updated}</p>
        <div className="legal-prose mt-10" data-testid="legal-page-content">
          {d.sections.map((sec) => (
            <section key={sec.h}>
              <h2>{sec.h}</h2>
              {sec.p.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}
          {d.note && (
            <p className="mt-12 border-l-2 border-brand-mid pl-4 text-sm leading-relaxed text-slate-600" data-testid="legal-review-note">
              {d.note}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
