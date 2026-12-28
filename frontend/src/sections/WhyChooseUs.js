import { ClipboardCheck, Cpu, ReceiptText, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { IMAGES } from '../lib/site';

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" data-testid="why-choose-us-section" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Chosen for engineering. Kept for reliability.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-slate-600">
              We make a small number of promises — and every one of them is about how we build, not what we claim.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3 md:[grid-auto-rows:1fr]">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="flex h-full flex-col overflow-hidden border border-slate-200 bg-white transition-colors hover:border-brand-mid">
              <div className="p-8 lg:p-10">
                <span className="chip text-brand-primary">01 / Method</span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-slate-900 lg:text-2xl">
                  Engineering-first, always.
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-slate-600">
                  Every proposal starts with a structural and electrical assessment of your site. System size, layout
                  and returns are calculated from your actual consumption — never from a sales template.
                </p>
              </div>
              <img
                src={IMAGES.texture}
                alt="Close-up aerial view of photovoltaic module rows on a rooftop array"
                width={1600}
                height={800}
                loading="lazy"
                className="mt-auto h-52 w-full object-cover lg:h-64"
              />
            </div>
          </Reveal>

          {[
            {
              n: '02',
              Icon: Cpu,
              t: 'Tier-1 hardware only',
              d: 'Proven modules and inverters — components we are confident to stand behind for decades.',
              tid: 'why-hardware-card',
            },
            {
              n: '03',
              Icon: ShieldCheck,
              t: 'Structural & safety discipline',
              d: 'Load calculations, safe access, earthing and surge protection are part of the design — not extras.',
              tid: 'why-safety-card',
            },
            {
              n: '04',
              Icon: ReceiptText,
              t: 'Transparent, itemised pricing',
              d: 'Every quote breaks down equipment, structure, installation and approvals. No hidden charges, ever.',
              tid: 'why-pricing-card',
              wide: true,
            },
            {
              n: '05',
              Icon: ClipboardCheck,
              t: 'Single accountable team',
              d: 'Survey to approvals to installation to aftercare — one team, one number to call.',
              tid: 'why-team-card',
            },
          ].map(({ n, Icon, t, d, tid, wide }, i) => (
            <Reveal key={n} delay={0.08 * (i + 1)} className={wide ? 'md:col-span-2' : ''}>
              <div
                data-testid={tid}
                className="flex h-full flex-col border border-slate-200 bg-white p-8 transition-colors hover:border-brand-mid lg:p-9"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                  <span className="chip text-slate-400">{n}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-slate-900 lg:text-xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 lg:text-base">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
