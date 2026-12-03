import { lazy, Suspense, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { Footer } from './components/Footer';
import { findServiceBySlug } from './data/services';

const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage'));

export function App() {
  const serviceRoute = /^\/services\/([^/]+)\/?$/.exec(window.location.pathname);

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (!sectionId) return undefined;

    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  if (serviceRoute) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-black text-sm font-bold uppercase tracking-wider text-neutral-300">
            Loading service...
          </div>
        }
      >
        <ServiceDetailPage service={findServiceBySlug(serviceRoute[1])} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-electric selection:text-black">
      <Navbar />

      <HeroSection />

      <ServicesSection />

      <Footer />
    </div>
  );
}

export default App;
