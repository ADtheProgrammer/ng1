import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SITE } from '../lib/site';
import { scrollToSection } from '../lib/scroll';

export const NAV = [
  { id: 'about', label: 'About Us' },
  { id: 'products-services', label: 'Products & Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function useAnchorNav() {
  const navigate = useNavigate();
  const location = useLocation();
  return (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      scrollToSection(id);
    }
  };
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useAnchorNav();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const go = (id) => {
    setOpen(false);
    nav(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/90 bg-white/90 shadow-[0_4px_24px_-8px_rgba(18,99,163,0.14)] backdrop-blur-xl'
          : 'border-b border-transparent bg-white/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 lg:h-20 lg:px-10">
        <a
          href="#home"
          data-testid="header-logo-link"
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
          className="flex items-center gap-3"
          aria-label="NextGen Energy Labs — home"
        >
          <img
            src="./logo-symbol-transparent.svg"
            alt=""
            className="h-12 w-auto"
            width="312"
            height="344"
          />
          <img
            src="./logo-text-transparent.svg"
            alt="NextGen Energy Labs"
            className="h-9 w-auto"
            width="554"
            height="132"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {NAV.map((n) => (
            <button
              key={n.id}
              data-testid={`nav-${n.id}-link`}
              onClick={() => go(n.id)}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-primary"
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a data-testid="header-phone-link" href={SITE.phoneHref} className="chip text-slate-700 transition-colors hover:text-brand-primary">
            {SITE.phoneDisplay}
          </a>
          <button
            data-testid="header-get-quote-btn"
            onClick={() => go('contact')}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Get a Quote
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        <button
          data-testid="menu-toggle-btn"
          className="rounded-md p-2 text-slate-800 lg:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-slate-200 bg-white px-5 pb-8 pt-2 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV.map((n, i) => (
                <button
                  key={n.id}
                  data-testid={`mobile-nav-${n.id}-link`}
                  onClick={() => go(n.id)}
                  className="flex items-center justify-between border-b border-slate-100 py-4 text-left font-display text-lg font-bold text-slate-900"
                >
                  {n.label}
                  <span className="chip text-slate-400">0{i + 1}</span>
                </button>
              ))}
            </nav>
            <div className="mt-6 space-y-3">
              <a data-testid="mobile-phone-link" href={SITE.phoneHref} className="block chip text-slate-700">
                {SITE.phoneDisplay}
              </a>
              <a data-testid="mobile-email-link" href={`mailto:${SITE.email}`} className="block chip text-slate-700">
                {SITE.email}
              </a>
            </div>
            <button
              data-testid="mobile-get-quote-btn"
              onClick={() => go('contact')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
