# PRD — NextGen Energy Labs Website Redesign

## Original Problem Statement
Redesign the NextGen Energy Labs website into a premium, distinctive, modern clean-energy website. Tagline: "Power What's Next." Must look unlike average solar / generic AI sites; feel like an established, forward-thinking engineering brand. Primary audience: commercial businesses & factories/industries; secondary: residential homeowners. Preserve relevant existing content, restructure where necessary.

## Key Requirements (static)
1. Brand palette from official logo: #1263A3 / #4AA3D8 / #0E5A9B / #2A82C4 / #88D0F8 on #FFFFFF/#FAFBFB.
2. Official logos: symbol + text in header (symbol first), symbol as favicon. Proportions/colors preserved.
3. Structure: single-flow homepage with anchored sections (Home, About, Products & Services, Why Choose Us, Contact) + dedicated legal pages. (User-confirmed choice.)
4. Products: commercial + industrial solar emphasized; residential secondary; Solar Water Heaters removed; nothing invented.
5. All fabricated stats/testimonials/urgency tactics removed (12+ yrs, 4,800+ systems, 98%, CO2 offsets as claims, etc.). No new invented figures.
6. Contact: +91 8104265287, nextgen.epost@gmail.com, clickable. Business Hours / Visit Us sections removed. No address invented (footer ready to add when provided).
7. Forms: Name + Phone compulsory, consent checkbox compulsory, honeypot + rate limiting, validation, success/error messaging, auto timestamp. Google Sheets recording wired via backend (activates when the user authorises their Google account — user chose build-first, connect-at-end).
8. Social: WhatsApp / Instagram / Facebook only (YouTube, LinkedIn removed). Floating WhatsApp button site-wide.
9. SEO: title, meta description, keywords, OG + Twitter cards, branded og-image.jpg (1200x630), favicon set, canonical, sitemap.xml, robots.txt, JSON-LD Organization, semantic headings.
10. Legal: Privacy Policy, Terms & Conditions, Refund & Cancellation pages; cookie consent banner; grievance officer contact; DPDP Act 2023 framing; flagged for professional legal review (not claiming verified compliance).
11. Accessibility: alt text, contrast, keyboard navigation, labels, prefers-reduced-motion respected (lenis, marquee, canvas, reveals all gated).
12. Tech: React (CRA) + FastAPI + MongoDB retained; framer-motion reveals, lenis smooth scroll, Syne / Plus Jakarta Sans / JetBrains Mono type system.

## Architecture
- Frontend: /app/frontend (React 19 + Tailwind). Sections: Hero (masked line reveal + blueprint canvas + parallax spotlight frame), EditorialMarquee, AboutSection, ProductsServices, WhyChooseUs (asymmetric bento), SolarCalculator (indicative estimator with disclosed assumptions), ContactSection + EnquiryForm. Legal pages via LegalPage + legalContent.js. CookieConsent, FloatingWhatsApp, glass Header, navy Footer.
- Backend: /app/backend/server.py — POST /api/enquiries (validation, consent enforcement, honeypot, per-IP rate limit, Mongo persistence, best-effort Google Sheets append via Emergent connector token when GOOGLESHEETS_CONNECTION_ID + GOOGLE_SHEETS_ID are set), GET /api/health.
- Design system: /app/design_guidelines.json (design_agent output).

## Implemented (2026-12-26)
- Full homepage (all sections above), 3 legal routes + 404, SEO shell (index.html meta, sitemap, robots, favicon set, og-image).
- Official logos: optimized derivatives for header/footer/favicon; symbol extracted from uploaded SVG.
- Enquiry pipeline verified end-to-end (form → API → Mongo, ref IDs returned).
- Google Sheets sync code complete; awaiting user's Google account connection (connect card shown on request).

## Backlog / Next
- P0: Connect Google Sheets (card flow), set GOOGLESHEETS_CONNECTION_ID / GOOGLE_SHEETS_ID / GOOGLE_SHEETS_TAB in backend env, create/configure the Enquiries tab with headers.
- P0: Registered address once provided → footer + privacy page placeholder.
- P1: Swap stock imagery with real company/project photos when supplied.
- P1: Update canonical/og:url/sitemap/JSON-LD URLs to the live domain at deploy (currently preview URL).
- P2: Enquiry email alerts; admin enquiry list (only if requested).

## Verification Notes
- curl: /api/health ok; valid enquiry stored (ref NGE-F1662346); 422 on missing consent/short name; honeypot returns fake success with zero DB writes; rate limit per IP.
- Screenshots: desktop 1440 + mobile 390 (hero, products, contact, menu, form submit success toast + reference, privacy page). No horizontal overflow.
- Test records removed after verification (enquiries collection empty).
