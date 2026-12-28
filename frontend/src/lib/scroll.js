let lenisInstance = null;

export const setLenis = (l) => {
  lenisInstance = l;
};

export const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return false;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: -84, duration: 1.1 });
  else {
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  return true;
};

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
