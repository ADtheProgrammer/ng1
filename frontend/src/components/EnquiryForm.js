import { useState } from 'react';
import { toast } from 'sonner';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ENQUIRY_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxfQOFr8_Sa_gkM8Y-6Eq0DCB82ObQPP1j2DxcytrYl8Iiu5OQwbgaTpIiBDFS0qEkq/exec';

const INITIAL = {
  name: '',
  phone: '',
  email: '',
  facility_type: '',
  bill_or_load: '',
  message: '',
  consent: false,
  company_website: '',
};

const FACILITIES = [
  { value: 'commercial', label: 'Commercial — office, retail, institution' },
  { value: 'industrial', label: 'Industrial — factory, warehouse, plant' },
  { value: 'residential', label: 'Residential — independent home' },
];

const labelCls = 'block text-sm font-semibold text-slate-800';
const inputCls =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-primary focus:outline-none focus:ring-[3px] focus:ring-[rgba(18,99,163,0.15)]';
const errorCls = 'mt-1.5 block text-xs font-medium text-red-600';

export default function EnquiryForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);

  const set = (key) => (e) => {
    const value = key === 'consent' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    if (done) setDone(null);
  };

  const digitCount = (s) => (s.match(/\d/g) || []).length;

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please enter your full name.';
    const d = digitCount(form.phone);
    if (d < 8 || d > 13) er.phone = 'Please enter a valid phone number.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = 'Please enter a valid email address.';
    if (!form.consent) er.consent = 'Please tick the consent box so we may contact you.';
    return er;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.values(er).some(Boolean)) {
      toast.error('Please check the highlighted fields.');
      return;
    }
    setSending(true);
    try {
      const payload = new URLSearchParams({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        facility_type: form.facility_type,
        bill_or_load: form.bill_or_load.trim(),
        message: form.message.trim(),
        consent: form.consent ? 'true' : 'false',
        company_website: form.company_website,
      });
      const sent = navigator.sendBeacon(ENQUIRY_ENDPOINT, payload);
      if (!sent) throw new Error('Unable to queue enquiry');
      toast.success('Enquiry received. Our team will reach out shortly.');
      setDone('received');
      setForm(INITIAL);
      setErrors({});
    } catch (err) {
      toast.error('Something went wrong. Please call us or try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div data-testid="enquiry-form-card" className="border border-slate-200 bg-white p-7 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.25)] lg:p-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 lg:text-2xl">Tell us about your project.</h3>
          <p className="mt-2 text-sm text-slate-600">Our team responds personally to every enquiry.</p>
        </div>
        <span className="chip hidden border border-slate-200 px-3 py-2 text-slate-500 sm:block">Free consultation</span>
      </div>

      <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
        {/* Honeypot — hidden from humans */}
        <input
          type="text"
          name="company_website"
          value={form.company_website}
          onChange={set('company_website')}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-name" className={labelCls}>
              Name <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-name"
              data-testid="enquiry-name-input"
              type="text"
              value={form.name}
              onChange={set('name')}
              placeholder="Your full name"
              autoComplete="name"
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              className={inputCls}
            />
            {errors.name && (
              <small role="alert" data-testid="enquiry-name-error" className={errorCls}>
                {errors.name}
              </small>
            )}
          </div>
          <div>
            <label htmlFor="enq-phone" className={labelCls}>
              Phone number <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-phone"
              data-testid="enquiry-phone-input"
              type="tel"
              value={form.phone}
              onChange={set('phone')}
              placeholder="+91 81042 65287"
              autoComplete="tel"
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              className={inputCls}
            />
            {errors.phone && (
              <small role="alert" data-testid="enquiry-phone-error" className={errorCls}>
                {errors.phone}
              </small>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-email" className={labelCls}>
              Email <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="enq-email"
              data-testid="enquiry-email-input"
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="you@company.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className={inputCls}
            />
            {errors.email && (
              <small role="alert" data-testid="enquiry-email-error" className={errorCls}>
                {errors.email}
              </small>
            )}
          </div>
          <div>
            <label htmlFor="enq-facility" className={labelCls}>
              Facility type <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <select id="enq-facility" data-testid="enquiry-facility-select" value={form.facility_type} onChange={set('facility_type')} className={inputCls}>
              <option value="">Select facility type</option>
              {FACILITIES.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="enq-bill" className={labelCls}>
            Monthly electricity bill or rooftop area <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="enq-bill"
            data-testid="enquiry-bill-input"
            type="text"
            value={form.bill_or_load}
            onChange={set('bill_or_load')}
            placeholder="e.g. ₹40,000/month or 8,000 sq ft"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="enq-message" className={labelCls}>
            Enquiry details <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="enq-message"
            data-testid="enquiry-message-input"
            rows={4}
            value={form.message}
            onChange={set('message')}
            placeholder="Tell us about your property, load and plans..."
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="enq-consent" className="flex items-start gap-3 text-sm text-slate-600">
            <input
              id="enq-consent"
              data-testid="enquiry-consent-checkbox"
              type="checkbox"
              checked={form.consent}
              onChange={set('consent')}
              aria-required="true"
              aria-invalid={Boolean(errors.consent)}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-[#1263A3]"
            />
            <span>
              I agree to be contacted about my enquiry and accept the{' '}
              <Link to="/privacy-policy" data-testid="enquiry-privacy-link" className="font-semibold text-brand-primary underline">
                Privacy Policy
              </Link>
              . <span className="text-red-600">*</span>
            </span>
          </label>
          {errors.consent && (
            <small role="alert" data-testid="enquiry-consent-error" className={errorCls}>
              {errors.consent}
            </small>
          )}
        </div>

        <button
          type="submit"
          data-testid="enquiry-submit-btn"
          disabled={sending}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {sending ? 'Sending…' : 'Send Enquiry'}
          {!sending && <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
        </button>

        <p role="status" aria-live="polite" data-testid="enquiry-form-status" className="text-sm">
          {done && done !== 'received' && (
            <span className="font-medium text-teal-700">Enquiry received — reference {done}. We will reach out shortly.</span>
          )}
        </p>
      </form>
    </div>
  );
}
