import React, { useEffect, useRef, useState } from 'react';
import { Instagram, Mail, MessageCircle, Phone } from 'lucide-react';

interface FooterProps {
  onOpenLookup?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLookup }) => {
  const contactContentRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const target = contactContentRef.current;
    if (!target) return undefined;
    if (!('IntersectionObserver' in window)) {
      setHasEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const revealClass = hasEntered ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0';
  const revealMotionClass = `transform transition-all duration-700 ease-out ${revealClass} motion-reduce:translate-y-0 motion-reduce:transition-none`;

  return (
    <footer id="contact" aria-labelledby="contact-title" className="border-t border-neutral-800 bg-black text-gray-400">
      <div ref={contactContentRef} className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="relative flex h-36 items-center justify-center overflow-hidden text-center sm:h-44">
          <h2
            id="contact-title"
            className={`whitespace-nowrap font-display text-[clamp(2.6rem,14vw,10rem)] font-black uppercase leading-none tracking-tight text-neutral-800 ${revealMotionClass}`}
          >
            CONTACT US
          </h2>
          <p
            className={`absolute inset-0 flex items-center justify-center px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-300 sm:text-xs sm:tracking-[0.3em] ${revealMotionClass}`}
            style={{ transitionDelay: hasEntered ? '120ms' : '0ms' }}
          >
            GET IN TOUCH WITH LOCUS OF DETAILING
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <section
            className={`flex flex-col items-center rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-center hover:border-neutral-600 sm:p-5 ${revealMotionClass}`}
            style={{ transitionDelay: hasEntered ? '250ms' : '0ms' }}
          >
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-black text-white">
              <Mail aria-hidden="true" className="h-4 w-4" />
            </span>
            <h3 className="mb-2 text-sm font-black uppercase tracking-wider text-white">Email</h3>
            <a
              href="mailto:Locusofdetailing@gmail.com"
              className="break-all text-sm font-medium text-neutral-300 transition-colors hover:text-white"
            >
              Locusofdetailing@gmail.com
            </a>
          </section>

          <section
            className={`flex flex-col items-center rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-center hover:border-neutral-600 sm:p-5 ${revealMotionClass}`}
            style={{ transitionDelay: hasEntered ? '400ms' : '0ms' }}
          >
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-black text-white">
              <Phone aria-hidden="true" className="h-4 w-4" />
            </span>
            <h3 className="mb-2 text-sm font-black uppercase tracking-wider text-white">
              Phone &amp; WhatsApp
            </h3>
            <a
              href="tel:+917200772103"
              className="text-sm font-semibold text-neutral-300 transition-colors hover:text-white"
            >
              + 91 72007 72103
            </a>
            <a
              href="https://wa.me/917200772103"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-neutral-600 underline-offset-4 transition-colors hover:decoration-white"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <p className="mt-4 text-xs text-neutral-400">We&apos;re available Mon-Sat, 9am-7pm.</p>
          </section>

          <section
            className={`flex flex-col items-center rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-center hover:border-neutral-600 sm:p-5 ${revealMotionClass}`}
            style={{ transitionDelay: hasEntered ? '550ms' : '0ms' }}
          >
            <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-black text-white">
              <Instagram aria-hidden="true" className="h-4 w-4" />
            </span>
            <h3 className="mb-2 text-sm font-black uppercase tracking-wider text-white">Instagram</h3>
            <a
              href="https://instagram.com/locus.of.detailing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-300 transition-colors hover:text-white"
            >
              locus.of.detailing
            </a>
          </section>
        </div>
      </div>

      <div className="border-t border-neutral-900 bg-black/90 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center text-[11px] text-gray-500 sm:text-left">
            &copy; {new Date().getFullYear()} LOCUS OF DETAILING. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] text-gray-500">
            {onOpenLookup && (
              <button
                onClick={onOpenLookup}
                className="text-gray-400 transition-colors hover:text-white"
              >
                Lookup Booking
              </button>
            )}
            <a href="#hero" className="transition-colors hover:text-white">Privacy Policy</a>
            <a href="#hero" className="transition-colors hover:text-white">Terms and Conditions</a>
            <a href="#hero" className="transition-colors hover:text-white">Safety Standards</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
