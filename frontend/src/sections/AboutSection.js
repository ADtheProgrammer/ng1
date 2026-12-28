import SpotlightFrame from '../components/SpotlightFrame';
import { Reveal } from '../components/Reveal';
import { IMAGES } from '../lib/site';

const STEPS = [
  {
    t: 'Site assessment & feasibility',
    d: 'Structural review, shadow analysis and load study — the numbers before the promise.',
  },
  {
    t: 'Engineering & design',
    d: 'System sizing, layout and electrical design prepared for approvals and net-metering.',
  },
  {
    t: 'Installation & synchronisation',
    d: 'Executed by trained crews with safety protocols, then synchronised with the grid.',
  },
  {
    t: 'Monitoring & lifetime care',
    d: 'Generation tracked remotely, with maintenance and support for the long run.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" data-testid="about-section" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">About NextGen Energy Labs</p>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Engineering discipline, applied to energy.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-slate-600">
              We approach every rooftop as an engineering problem — structure, load, generation and return, measured
              before anything is installed.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SpotlightFrame
              src={IMAGES.engineers}
              alt="Engineers reviewing solar module installation quality at a project site"
              caption="Site engineering review"
              meta="Quality control"
              imgClassName="aspect-[5/4]"
            />
          </Reveal>

          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-slate-700">
                NextGen Energy Labs designs and delivers rooftop solar for businesses and homes. Our work begins with
                your consumption and your structure — not with a catalogue.
              </p>
              <p className="mt-5 leading-relaxed text-slate-600">
                From the first survey to years of monitored operation, one team stays responsible for the outcome. No
                inflated claims, no pressure — just clear engineering and honest numbers.
              </p>
            </Reveal>

            <div className="mt-10">
              {STEPS.map((s, i) => (
                <Reveal key={s.t} delay={i * 0.08}>
                  <div className="flex items-start gap-6 border-t border-slate-200 py-5 last:border-b" data-testid={`about-step-${i + 1}`}>
                    <span className="chip pt-1 text-brand-primary">0{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{s.t}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
