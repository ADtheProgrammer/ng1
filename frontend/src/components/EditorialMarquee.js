import Marquee from 'react-fast-marquee';
import { useReducedMotion } from 'framer-motion';

const ITEMS = [
  'Commercial Solar EPC',
  'Industrial Rooftop Systems',
  'Grid Synchronisation',
  'Structural Engineering',
  'Tier-1 Components',
  'Net-Metering Liaison',
  'Remote Monitoring',
  "Power What's Next",
];

export default function EditorialMarquee() {
  const reduced = useReducedMotion();

  const strip = (keyPrefix) => (
    <div className="flex items-center" key={keyPrefix} aria-hidden={keyPrefix === 'b'}>
      {ITEMS.map((t) => (
        <span key={`${keyPrefix}-${t}`} className="flex items-center">
          <span className="whitespace-nowrap px-8 font-mono text-xs uppercase tracking-[0.28em] text-slate-700">{t}</span>
          <span className="text-brand-mid" aria-hidden="true">
            +
          </span>
        </span>
      ))}
    </div>
  );

  if (reduced) {
    return (
      <div className="overflow-hidden border-y border-slate-200 bg-[#F0F9FF] py-4" data-testid="editorial-marquee">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-2 px-5">
          {ITEMS.map((t, i) => (
            <span key={t} className="flex items-center font-mono text-xs uppercase tracking-[0.28em] text-slate-700">
              {t}
              {i < ITEMS.length - 1 && <span className="ml-2 text-brand-mid">+</span>}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="border-y border-slate-200 bg-[#F0F9FF] py-4" data-testid="editorial-marquee" aria-label="Our capabilities">
      <Marquee speed={32} gradient={false} pauseOnHover direction="left">
        {strip('a')}
        {strip('b')}
      </Marquee>
    </div>
  );
}
