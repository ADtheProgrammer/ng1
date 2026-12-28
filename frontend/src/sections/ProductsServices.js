import { ArrowUpRight } from 'lucide-react';
import SpotlightFrame from '../components/SpotlightFrame';
import { Reveal } from '../components/Reveal';
import { useAnchorNav } from '../components/Header';
import { IMAGES } from '../lib/site';

const COMPONENTS = [
  { n: '01', t: 'Tier-1 solar modules', d: 'High-efficiency mono PERC modules selected for Indian conditions.' },
  { n: '02', t: 'Grid-tied inverters', d: 'Reliable conversion with remote diagnostics and alerting.' },
  { n: '03', t: 'Energy storage options', d: 'Battery backup designed in, where the load demands it.' },
  { n: '04', t: 'Remote monitoring', d: 'Your generation, visible from day one — tracked over the years.' },
];

function ServiceCard({ index, tag, title, copy, specs, image, alt, testid, ctaTid, onCta, className = '' }) {
  return (
    <article data-testid={testid} className={`group flex h-full flex-col border border-slate-200 bg-white ${className}`}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={alt}
          width={1600}
          height={900}
          loading="lazy"
          className="aspect-[16/8] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7 lg:p-9">
        <span className="chip text-brand-primary">{index} — {tag}</span>
        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 lg:text-2xl">{title}</h3>
        <p className="mt-3 leading-relaxed text-slate-600">{copy}</p>
        <ul className="mt-6 divide-y divide-slate-100 border-t border-slate-100 text-sm">
          {specs.map((s) => (
            <li key={s} className="flex items-start gap-3 py-3 text-slate-700">
              <span className="pt-0.5 text-brand-mid" aria-hidden="true">
                —
              </span>
              {s}
            </li>
          ))}
        </ul>
        <button
          data-testid={ctaTid}
          onClick={onCta}
          className="mt-auto inline-flex items-center gap-2 pt-7 text-left text-sm font-semibold text-brand-primary transition-colors hover:text-brand-dark"
        >
          Get a quote for your facility
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

export default function ProductsServices() {
  const nav = useAnchorNav();

  return (
    <section id="products-services" data-testid="products-services-section" className="border-y border-slate-200 bg-[#FAFBFB] py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Products &amp; Services</p>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Built for business. Right-sized for any roof.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-slate-600">
              Complete rooftop systems — modules, structures, inverters, approvals and monitoring — engineered around
              how your facility actually consumes power.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ServiceCard
              index="01"
              tag="Primary focus"
              testid="service-commercial-card"
              ctaTid="service-commercial-cta"
              title="Commercial Solar Installations"
              copy="Offices, retail spaces, hotels, schools and institutions — net-metered rooftop systems engineered around your consumption profile and premises."
              specs={[
                'Rooftop & elevated-structure systems',
                'Net-metering and discom liaison',
                'Tier-1 modules with grid-tied inverters',
                'Installation planned around business hours',
              ]}
              image={IMAGES.commercial}
              alt="Aerial view of commercial warehouse rooftops fully covered with solar panels"
              onCta={() => nav('contact')}
            />
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5">
            <ServiceCard
              index="02"
              tag="Primary focus"
              testid="service-industrial-card"
              ctaTid="service-industrial-cta"
              title="Industrial Solar Installations"
              copy="Factories, warehouses and manufacturing units — high-capacity arrays that hold up to real operating conditions and heavy loads."
              specs={[
                'High-capacity rooftop arrays',
                'Structural load assessment',
                'Export limitation & grid compliance where required',
                'Remote generation telemetry',
              ]}
              image={IMAGES.industrial}
              alt="Aerial view of an industrial building with a large rooftop solar installation"
              onCta={() => nav('contact')}
            />
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="border border-slate-200 bg-white" data-testid="system-components-band">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <span className="chip text-slate-600">Inside every NextGen system</span>
              <span className="chip hidden text-slate-400 sm:block">Specified · sourced · warranted</span>
            </div>
            <div className="grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {COMPONENTS.map((c) => (
                <div key={c.n} className="bg-white p-6 lg:p-7">
                  <span className="chip text-brand-primary">{c.n}</span>
                  <h3 className="mt-3 font-semibold text-slate-900">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16">
          <div className="grid overflow-hidden rounded-2xl bg-brand-navy lg:grid-cols-12" data-testid="residential-band">
            <div className="p-8 text-slate-100 lg:col-span-7 lg:p-12">
              <span className="chip text-brand-highlight">For homeowners</span>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white lg:text-3xl">
                Residential rooftop solar with the same engineering rigour.
              </h3>
              <p className="mt-4 max-w-lg leading-relaxed text-slate-300">
                Right-sized systems for homes — designed around your consumption, your roof and your future needs,
                with the same components and care we bring to industrial sites.
              </p>
              <button
                data-testid="service-residential-cta"
                onClick={() => nav('contact')}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-mid px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5"
              >
                Discuss your home project
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
            <div className="relative min-h-[260px] lg:col-span-5">
              <img
                src={IMAGES.residential}
                alt="Modern building facade with integrated solar panels"
                width={1200}
                height={900}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
