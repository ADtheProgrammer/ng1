import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import EditorialMarquee from '../components/EditorialMarquee';
import AboutSection from '../sections/AboutSection';
import ProductsServices from '../sections/ProductsServices';
import WhyChooseUs from '../sections/WhyChooseUs';
import SolarCalculator from '../sections/SolarCalculator';
import ContactSection from '../sections/ContactSection';
import { scrollToSection } from '../lib/scroll';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    document.title = "NextGen Energy Labs | Commercial & Industrial Solar — Power What's Next.";
    const pendingSection = location.state?.scrollTo;
    if (pendingSection) {
      requestAnimationFrame(() => scrollToSection(pendingSection));
    }
  }, [location.state]);

  return (
    <main>
      <Hero />
      <EditorialMarquee />
      <AboutSection />
      <ProductsServices />
      <WhyChooseUs />
      <SolarCalculator />
      <ContactSection />
    </main>
  );
}
