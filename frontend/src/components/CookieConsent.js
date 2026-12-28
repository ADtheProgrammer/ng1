import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const KEY = 'ngel_cookie_consent';

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let v = null;
    try {
      v = localStorage.getItem(KEY);
    } catch {
      v = null;
    }
    if (!v) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
    return undefined;
  }, []);

  const decide = (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* storage unavailable; dismiss for this visit */
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          data-testid="cookie-consent-dialog"
          className="fixed bottom-4 left-4 right-4 z-[60] border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.25)] sm:right-auto sm:max-w-md"
        >
          <p className="chip text-brand-primary">Cookies</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            This site uses only essential cookies, plus one preference cookie that remembers your choice. We do not run
            advertising or cross-site trackers. See our{' '}
            <Link to="/privacy-policy" data-testid="cookie-privacy-link" className="font-semibold text-brand-primary underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-5 flex gap-3">
            <button
              data-testid="cookie-accept-btn"
              onClick={() => decide('accepted')}
              className="rounded-full bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Accept
            </button>
            <button
              data-testid="cookie-decline-btn"
              onClick={() => decide('declined')}
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-primary hover:text-brand-primary"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
