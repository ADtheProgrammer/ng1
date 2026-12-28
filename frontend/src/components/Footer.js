import { Link } from 'react-router-dom';
import { useAnchorNav } from './Header';
import { socials, WhatsAppIcon } from './icons';
import { SITE } from '../lib/site';

const explore = [
  { id: 'about', label: 'About Us' },
  { id: 'products-services', label: 'Products & Services' },
  { id: 'why-choose-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
];

const services = [
  { id: 'products-services', label: 'Commercial Solar Installations' },
  { id: 'products-services', label: 'Industrial Solar Installations' },
  { id: 'products-services', label: 'Residential Rooftop Solar' },
];

const legal = [
  { to: '/privacy-policy', label: 'Privacy Policy', tid: 'footer-privacy-link' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions', tid: 'footer-terms-link' },
  { to: '/refund-and-cancellation', label: 'Refund & Cancellation Policy', tid: 'footer-refund-link' },
];

export default function Footer() {
  const nav = useAnchorNav();
  return (
    <footer className="bg-brand-navy text-slate-300">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#home"
              data-testid="footer-logo-link"
              onClick={(e) => {
                e.preventDefault();
                nav('home');
              }}
              className="flex items-center gap-3"
              aria-label="NextGen Energy Labs — home"
            >
              <img
                src="./logo-complete-transparent.svg"
                alt="NextGen Energy Labs"
                className="h-32 w-auto object-contain"
                width="1120"
                height="200"
              />
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">
              Engineering-led solar for factories, offices and homes. Designed, installed and maintained by one
              accountable team.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`NextGen Energy Labs on ${label}`}
                  data-testid={`footer-${id}-link`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition-colors hover:border-brand-highlight hover:text-brand-highlight"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="chip text-slate-500">Explore</h3>
            <ul className="mt-5 space-y-3">
              {explore.map((l) => (
                <li key={l.label}>
                  <a
                    href={`#${l.id}`}
                    data-testid={`footer-nav-${l.id}-link`}
                    onClick={(e) => {
                      e.preventDefault();
                      nav(l.id);
                    }}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="chip text-slate-500">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((l) => (
                <li key={l.label}>
                  <a
                    href={`#${l.id}`}
                    data-testid={`footer-service-${l.label.toLowerCase().replace(/[^a-z]+/g, '-')}-link`}
                    onClick={(e) => {
                      e.preventDefault();
                      nav(l.id);
                    }}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="chip text-slate-500">Contact</h3>
            <div className="mt-5 space-y-3 text-sm">
              <a data-testid="footer-phone-link" href={SITE.phoneHref} className="block text-slate-300 transition-colors hover:text-white">
                {SITE.phoneDisplay}
              </a>
              <a data-testid="footer-email-link" href={`mailto:${SITE.email}`} className="block break-all text-slate-300 transition-colors hover:text-white">
                {SITE.email}
              </a>
              <a
                data-testid="footer-whatsapp-chat-link"
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
            <h3 className="chip mt-8 text-slate-500">Legal</h3>
            <ul className="mt-5 space-y-3">
              {legal.map((l) => (
                <li key={l.to}>
                  <Link data-testid={l.tid} to={l.to} className="text-sm text-slate-300 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-slate-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">Grievance officer: {SITE.email} · {SITE.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
