import { Mail, Phone } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { Reveal } from '../components/Reveal';
import { socials, WhatsAppIcon } from '../components/icons';
import { SITE } from '../lib/site';

export default function ContactSection() {
  return (
    <section id="contact" data-testid="contact-section" className="border-t border-slate-200 bg-[#FAFBFB] py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Contact Us</p>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Let&rsquo;s discuss your project.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
              Tell us about your facility and energy goals — an engineer, not a sales script, will respond.
            </p>

            <div className="mt-10 border-t border-slate-200">
              <a
                data-testid="contact-phone-link"
                href={SITE.phoneHref}
                className="group flex items-center gap-5 border-b border-slate-200 py-5"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-slate-200 bg-white text-brand-primary transition-colors group-hover:border-brand-primary">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="chip block text-slate-500">Call us</span>
                  <span className="mt-1 block font-semibold text-slate-900">{SITE.phoneDisplay}</span>
                </span>
              </a>
              <a
                data-testid="contact-email-link"
                href={`mailto:${SITE.email}`}
                className="group flex items-center gap-5 border-b border-slate-200 py-5"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-slate-200 bg-white text-brand-primary transition-colors group-hover:border-brand-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="chip block text-slate-500">Email us</span>
                  <span className="mt-1 block break-all font-semibold text-slate-900">{SITE.email}</span>
                </span>
              </a>
              <a
                data-testid="contact-whatsapp-link"
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 border-b border-slate-200 py-5"
              >
                <span className="flex h-11 w-11 items-center justify-center border border-slate-200 bg-white text-[#25D366] transition-colors group-hover:border-[#25D366]">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <span>
                  <span className="chip block text-slate-500">Chat with us</span>
                  <span className="mt-1 block font-semibold text-slate-900">WhatsApp — usually fastest</span>
                </span>
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`NextGen Energy Labs on ${label}`}
                  data-testid={`contact-${id}-link`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
