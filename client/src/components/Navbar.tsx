import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'hero' | 'services' | 'booking' | 'contact'>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section highlight calculation
      const sections: ('hero' | 'services' | 'booking' | 'contact')[] = ['contact', 'booking', 'services', 'hero'];
      const scrollPosition = window.scrollY + 180;

      // Bottom of page check -> activate contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact');
        return;
      }

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: 'hero' | 'services' | 'booking' | 'contact') => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems: { id: 'hero' | 'services' | 'booking' | 'contact'; label: string }[] = [
    { id: 'hero', label: 'HOME' },
    { id: 'services', label: 'SERVICES' },
    { id: 'booking', label: 'BOOK' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[86px] sm:h-[94px] transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-surface-border shadow-2xl'
          : 'bg-black/80 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="relative w-full px-2 sm:px-5 lg:px-7 h-full flex items-center justify-between">
        {/* Left: Brand Logo Alone (Significantly larger, highly visible, situated at the left corner) */}
        <div
          onClick={() => scrollTo('hero')}
          className="flex items-center cursor-pointer group select-none z-10 pl-0"
        >
          <img
            src="/images/logo.png"
            alt="LOCUS OF DETAILING"
            className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto object-contain brightness-115 group-hover:brightness-130 transition-all duration-200"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>

        {/* Center: Desktop Navigation Links (Centered in the top bar) */}
        <nav className="hidden md:flex items-center space-x-2 absolute left-1/2 -translate-x-1/2 z-10">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-4 py-1.5 rounded-md text-xs uppercase tracking-[0.2em] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right side: Mobile Menu Toggle Button */}
        <div className="flex items-center z-10">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-surface-border bg-black/95 backdrop-blur-xl px-6 py-5 space-y-2 shadow-2xl">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center justify-between w-full text-left py-2.5 px-4 text-xs uppercase tracking-widest rounded-md transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-gray-300 hover:text-white hover:bg-neutral-900/60'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
