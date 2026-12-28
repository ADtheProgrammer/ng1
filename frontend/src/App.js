import React, { Component, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Toaster } from 'sonner';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CookieConsent from './components/CookieConsent';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';
import NotFound from './pages/NotFound';
import { setLenis } from './lib/scroll';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FAFBFB] px-6">
          <div className="text-center">
            <p className="chip text-brand-primary">System notice</p>
            <h1 className="mt-4 font-display text-3xl font-bold text-slate-900">Something went wrong.</h1>
            <p className="mt-3 text-slate-600">
              Please refresh the page. If the problem persists, call us at{' '}
              <a className="text-brand-primary underline" href="tel:+918104265287">
                +91 8104265287
              </a>
              .
            </p>
            <button
              data-testid="error-reload-btn"
              onClick={() => window.location.reload()}
              className="mt-8 rounded-full bg-brand-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    setLenis(lenis);
    let id = requestAnimationFrame(function raf(t) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = null;
      setLenis(null);
    };
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollManager />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy-policy" element={<LegalPage doc="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage doc="terms" />} />
          <Route path="/refund-and-cancellation" element={<LegalPage doc="refund" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <FloatingWhatsApp />
        <CookieConsent />
        <Toaster position="bottom-right" richColors closeButton />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
