import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import BlueprintCanvas from '../components/BlueprintCanvas';
import SpotlightFrame from '../components/SpotlightFrame';
import { MaskLine } from '../components/Reveal';
import { useAnchorNav } from '../components/Header';
import { SITE, IMAGES } from '../lib/site';

export default function Hero() {
  const nav = useAnchorNav();
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 64]);

  return (
    <section ref={ref} id="home" data-testid="hero-section" className="relative overflow-hidden bg-[#FAFBFB]">
      <BlueprintCanvas className="absolute inset-0 h-full w-full" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 pb-20 pt-28 lg:grid-cols-12 lg:px-10 lg:pb-28 lg:pt-40">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="eyebrow flex items-center gap-3"
          >
            <span className="h-px w-10 bg-brand-mid" aria-hidden="true" /> Clean-Energy Engineering Studio
          </motion.p>

          <h1 className="mt-6 font-display text-[clamp(3.2rem,9vw,7.2rem)] font-extrabold leading-[0.98] tracking-tight text-slate-900">
            <MaskLine delay={0.15}>Power</MaskLine>
            <MaskLine delay={0.3}>
              {'What\u2019s'} <span className="text-brand-primary">Next.</span>
            </MaskLine>
          </h1>

          <motion.p
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600"
          >
            Engineering-led rooftop solar for factories, offices and institutions — designed, built and maintained by
            one accountable team. Residential systems, engineered with the same rigour.
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              data-testid="hero-get-quote-btn"
              onClick={() => nav('contact')}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-primary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <a
              data-testid="hero-discuss-whatsapp-link"
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-semibold text-slate-800 transition-colors hover:border-brand-primary hover:text-brand-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Discuss Your Project
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <a data-testid="hero-phone-link" href={SITE.phoneHref} className="chip text-slate-600 transition-colors hover:text-brand-primary">
              {SITE.phoneDisplay}
            </a>
            <span className="text-brand-mid" aria-hidden="true">
              /
            </span>
            <a data-testid="hero-email-link" href={`mailto:${SITE.email}`} className="chip text-slate-600 transition-colors hover:text-brand-primary">
              {SITE.email}
            </a>
          </motion.div>
        </div>

        <motion.div style={{ y: yImg }} className="relative lg:col-span-5">
          <SpotlightFrame
            eager
            src={IMAGES.heroAerial}
            alt="Aerial view of a large industrial rooftop covered with high-efficiency solar panels"
            caption="Industrial rooftop array"
            meta="Grid-interactive · 3-phase"
            imgClassName="aspect-[4/3]"
          />
          <div className="chip absolute -top-5 right-6 hidden border border-slate-300 bg-white px-3 py-2 text-slate-600 lg:block">
            Rooftop PV / Tier-1
          </div>
        </motion.div>
      </div>
    </section>
  );
}
