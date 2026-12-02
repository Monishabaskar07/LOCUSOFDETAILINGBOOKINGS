import { lazy, Suspense, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { BookingLookupModal } from './components/BookingLookupModal';
import { SocketProvider } from './context/SocketContext';
import { findServiceBySlug } from './data/services';

const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage'));

export function App() {
  const [isLookupOpen, setIsLookupOpen] = useState(false);
  const serviceRoute = /^\/services\/([^/]+)\/?$/.exec(window.location.pathname);
  const requestedService = new URLSearchParams(window.location.search).get('service');
  const initialService = requestedService === 'detailing' || requestedService === 'sun_film'
    ? requestedService
    : undefined;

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
    <SocketProvider>
      <div className="min-h-screen bg-black text-white font-sans selection:bg-electric selection:text-black">
        {/* Navigation Bar – Minimal Design (Logo + HOME | SERVICES | BOOK | CONTACT with active section highlighting) */}
        <Navbar />

        {/* Hero Section – Full-width McLaren 720S background with centered tagline, heading, and Let's connect button */}
        <HeroSection />

        {/* Services Section – Premium Car Care */}
        <ServicesSection />

        {/* Multi-step booking with live date and time-slot availability */}
        <BookingSection initialService={initialService} />

        {/* Premium Minimal Footer */}
        <Footer onOpenLookup={() => setIsLookupOpen(true)} />

        {/* Client Booking Lookup Modal */}
        <BookingLookupModal
          isOpen={isLookupOpen}
          onClose={() => setIsLookupOpen(false)}
        />
      </div>
    </SocketProvider>
  );
}

export default App;
