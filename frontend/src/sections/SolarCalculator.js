import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useAnchorNav } from '../components/Header';

const TARIFF = 8; // ₹ per unit (indicative)
const UNITS_PER_KWP_MONTH = 120; // ~4 kWh/kWp/day
const CO2_KG_PER_KWH = 0.82; // India grid average

const TYPES = [
  { id: 'commercial', label: 'Commercial' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'residential', label: 'Residential' },
];

export default function SolarCalculator() {
  const nav = useAnchorNav();
  const [type, setType] = useState('commercial');
  const [bill, setBill] = useState('');
  const [area, setArea] = useState('');

  const billNum = parseFloat(bill);
  const areaNum = parseFloat(area);
  const size = billNum > 0 ? Math.max(1, Math.round(billNum / TARIFF / UNITS_PER_KWP_MONTH)) : null;
  const annual = size ? size * UNITS_PER_KWP_MONTH * 12 : null;
  const co2 = annual ? (annual * CO2_KG_PER_KWH) / 1000 : null;
  const areaNeeded = size ? size * 100 : null;

  const fmt = (n) => n.toLocaleString('en-IN');

  return (
    <section id="estimator" data-testid="estimator-section" className="bg-brand-navy py-24 text-slate-100 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-brand-highlight">Feasibility Estimator</p>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Size your system before we visit.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-slate-300">
              Enter your monthly electricity bill for an indicative system size and generation estimate. The formal
              proposal — based on an engineering site assessment — follows.
            </p>
            <p className="mt-8 border-l-2 border-brand-mid pl-4 text-xs leading-relaxed text-slate-400">
              Indicative only. Assumes ₹{TARIFF}/unit average tariff, ~4 kWh/kWp/day generation and India&rsquo;s
              average grid emission factor. Actual figures depend on your site, tariff and consumption pattern.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="border border-slate-700/60 bg-brand-navyCard p-7 lg:p-10" data-testid="calculator-card">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="chip text-slate-400">Facility type</span>
                <div className="flex overflow-hidden rounded-full border border-slate-700" role="group" aria-label="Facility type">
                  {TYPES.map((t) => (
                    <button
                      key={t.id}
                      data-testid={`calculator-type-${t.id}`}
                      onClick={() => setType(t.id)}
                      aria-pressed={type === t.id}
                      className={`px-4 py-2 text-xs font-semibold transition-colors ${
                        type === t.id ? 'bg-brand-primary text-white' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="calc-bill" className="block text-sm font-semibold text-slate-200">
                    Monthly electricity bill (₹)
                  </label>
                  <input
                    id="calc-bill"
                    data-testid="calculator-bill-input"
                    type="number"
                    min="0"
                    value={bill}
                    onChange={(e) => setBill(e.target.value)}
                    placeholder="e.g. 40000"
                    className="mt-2 w-full rounded-lg border border-slate-600 bg-brand-navy px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-highlight focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="calc-area" className="block text-sm font-semibold text-slate-200">
                    Rooftop area available (sq ft) <span className="font-normal text-slate-500">— optional</span>
                  </label>
                  <input
                    id="calc-area"
                    data-testid="calculator-area-input"
                    type="number"
                    min="0"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. 8000"
                    className="mt-2 w-full rounded-lg border border-slate-600 bg-brand-navy px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-highlight focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-8 grid gap-px border border-slate-700/60 bg-slate-700/60 sm:grid-cols-3" data-testid="calculator-outputs">
                {[
                  { label: 'Est. system size', value: size ? `${fmt(size)} kWp` : '—', tid: 'calculator-size-output' },
                  { label: 'Est. annual generation', value: annual ? `${fmt(annual)} kWh` : '—', tid: 'calculator-generation-output' },
                  { label: 'Est. CO₂ offset / year', value: co2 ? `${co2.toFixed(1)} t` : '—', tid: 'calculator-co2-output' },
                ].map((o) => (
                  <div key={o.label} className="bg-brand-navyCard p-5 lg:p-6">
                    <span className="chip text-slate-400">{o.label}</span>
                    <p data-testid={o.tid} className="mt-2 font-display text-2xl font-bold text-brand-highlight lg:text-3xl">
                      {o.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 min-h-[20px] text-sm text-slate-300" aria-live="polite">
                {size && areaNeeded && areaNum > 0 && (
                  <p data-testid="calculator-area-hint">
                    {areaNum >= areaNeeded * 0.8
                      ? `An array of this size typically needs ~${fmt(areaNeeded)} sq ft — your roof looks workable.`
                      : `An array of this size typically needs ~${fmt(areaNeeded)} sq ft — your roof may constrain it; we will optimise during assessment.`}
                  </p>
                )}
                {!size && (
                  <p className="text-slate-400" data-testid="calculator-empty-hint">
                    Enter your monthly bill above to see an indicative system size.
                  </p>
                )}
              </div>

              <button
                data-testid="calculator-cta-btn"
                onClick={() => nav('contact')}
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-primary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Get an exact proposal
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
