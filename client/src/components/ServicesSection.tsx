import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATALOG } from '../data/services';

export const ServicesSection: React.FC = () => (
  <section
    id="services"
    aria-labelledby="services-title"
    className="relative border-t border-neutral-900 bg-black py-20 text-white selection:bg-white selection:text-black sm:py-24"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto mb-12 flex min-h-36 w-full max-w-7xl items-center justify-center overflow-hidden text-center sm:mb-16 sm:min-h-44">
        <h2
          id="services-title"
          className="whitespace-nowrap font-display text-[clamp(2.4rem,10vw,8rem)] font-black uppercase leading-none tracking-tight text-neutral-800"
        >
          OUR SERVICES
        </h2>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <span className="text-[11px] font-mono font-black uppercase tracking-[0.3em] text-neutral-200 sm:text-sm">
            EXCELLENCE IN AUTOMOTIVE CARE
          </span>

          <p className="mt-3 text-sm font-bold text-white sm:text-base">
            Precision care and protection, tailored to your vehicle.
          </p>
        </div>
      </div>

      {/* Mobile: 2 cards | Desktop: 3 cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
        {SERVICE_CATALOG.map((service, index) => (
          <article
            key={service.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 transition-colors hover:border-neutral-600"
          >
            <a
              href={`/services/${service.slug}`}
              aria-label={`Explore ${service.title}`}
              className="block overflow-hidden bg-neutral-900"
            >
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>

            <div className="flex flex-1 flex-col p-4 sm:p-6">
              <p className="mb-2 text-[10px] font-mono font-bold tracking-[0.2em] text-neutral-500">
                SERVICE 0{index + 1}
              </p>

              <h3 className="font-display text-base font-black uppercase tracking-wide text-white sm:text-xl">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                {service.description}
              </p>

              <a
                href={`/services/${service.slug}`}
                className="mt-5 flex w-full items-center justify-between gap-2 rounded-lg border border-neutral-700 bg-black px-3 py-2.5 text-[10px] font-black uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-neutral-900 sm:px-4 sm:py-3 sm:text-xs"
              >
                <span>EXPLORE</span>

                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 flex-shrink-0 sm:h-4 sm:w-4"
                />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
