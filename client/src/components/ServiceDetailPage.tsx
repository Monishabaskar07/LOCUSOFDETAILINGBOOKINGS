import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ServiceInfo } from '../data/services';

interface ServiceDetailPageProps {
  service: ServiceInfo | undefined;
}

const DETAILING_EXTERIOR_SERVICES = [
  '100% Hand Wash',
  'Wheels Thoroughly Cleaned',
  'Application of Premium Tire Dressing for a Satin Finish',
];

const DETAILING_INTERIOR_SERVICES = [
  'Air Blow Cleaning for All Cracks & Crevices',
  'Door Jambs Thoroughly Cleaned',
  'Complete Wipe Down of All Surfaces (Dashboard, Center Console, Steering Wheel, Door Panels, Seats & Cup Holders)',
  'Deep Vacuuming of Seats & Carpets',
  'Streak-Free Interior & Exterior Glass Cleaning',
];

const SIGNATURE_CLEAN_PRICES = [
  { carType: 'Hatchback', amount: 1499 },
  { carType: 'Sedan', amount: 1999 },
  { carType: 'SUV', amount: 2499 },
  { carType: 'Premium', amount: 2999 },
];

const CERAMIC_WASH_PRICES = [
  { carType: 'Hatchback', amount: 2499 },
  { carType: 'Sedan', amount: 2999 },
  { carType: 'SUV', amount: 3499 },
  { carType: 'Premium', amount: 3999 },
];

const DEEP_CLEANING_PRICES = [
  { carType: 'Hatchback', amount: 5499 },
  { carType: 'Sedan', amount: 6999 },
  { carType: 'SUV', amount: 8999 },
  { carType: 'Premium', amount: 9999 },
];

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ service }) => {
  useEffect(() => {
    document.title = service
      ? `${service.title} | LOCUS OF DETAILING`
      : 'Service Not Found | LOCUS OF DETAILING';
  }, [service]);

  if (!service) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-4 text-white">
        <div className="text-center">
          <h1 className="font-display text-3xl font-black uppercase">Service not found</h1>
          <a
            href="/#services"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-neutral-300 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to services
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <header className="border-b border-neutral-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <a href="/#services" aria-label="Locus of Detailing home">
            <img src="/images/logo.png" alt="LOCUS OF DETAILING" className="h-14 w-auto object-contain sm:h-16" />
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <a
          href="/#services"
          className="inline-flex items-center gap-2 rounded-md border border-neutral-500 bg-transparent px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:border-white hover:bg-white hover:text-black focus-visible:border-white focus-visible:bg-white focus-visible:text-black active:border-white active:bg-white active:text-black sm:text-sm"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          All Services
        </a>
      </div>

      {service.slug === 'detailing' ? (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div>
              <h1 className="font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
                DETAILING
              </h1>
              <p className="mt-5 text-base font-normal leading-relaxed text-neutral-300 sm:text-lg">
                Give your car the care it deserves with our premium interior and exterior detailing. Experience a spotless finish, lasting shine, and showroom-like freshness—inside and out.
              </p>

              <section className="mt-8 border-t border-neutral-800 pt-6">
                <h2 className="font-display text-2xl font-black uppercase tracking-tight text-white">
                  SERVICES OFFERED
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4">
                  <section className="rounded-xl border border-neutral-800 bg-neutral-950 p-5">
                    <h3 className="text-sm font-black uppercase tracking-wider text-white">EXTERIOR</h3>
                    <ul className="mt-4 space-y-3">
                      {DETAILING_EXTERIOR_SERVICES.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-neutral-300">
                          <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-neutral-200" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                  <section className="rounded-xl border border-neutral-800 bg-neutral-950 p-5">
                    <h3 className="text-sm font-black uppercase tracking-wider text-white">INTERIOR</h3>
                    <ul className="mt-4 space-y-3">
                      {DETAILING_INTERIOR_SERVICES.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-neutral-300">
                          <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-neutral-200" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </section>
            </div>
          </section>

          <section className="mt-12 border-t border-neutral-800 pt-8 sm:mt-16">
            <div className="rounded-lg border border-neutral-700 bg-neutral-950 px-5 py-4">
              <h2 className="font-display text-xl font-black uppercase tracking-wide text-white sm:text-2xl">
                DETAILING PACKAGES OFFERED
              </h2>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <section className="rounded-xl border border-neutral-700 bg-neutral-950 p-5 sm:p-6">
                <h3 className="min-h-14 font-display text-lg font-black uppercase leading-snug text-white">
                  SIGNATURE CLEAN – INTERIOR + EXTERIOR
                </h3>
                <table className="mt-5 w-full table-fixed text-left text-sm">
                  <thead>
                    <tr className="border-b border-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      <th scope="col" className="w-1/2 py-2 pr-3">Car Type</th>
                      <th scope="col" className="w-1/2 py-2 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIGNATURE_CLEAN_PRICES.map((item) => (
                      <tr key={item.carType} className="border-b border-neutral-800 last:border-0">
                        <th scope="row" className="py-3 pr-3 font-semibold text-neutral-300">{item.carType}</th>
                        <td className="py-3 text-right font-black text-white">
                          ₹{item.amount.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section className="rounded-xl border border-neutral-700 bg-neutral-950 p-5 sm:p-6">
                <h3 className="min-h-14 font-display text-lg font-black uppercase leading-snug text-white">
                  CERAMIC WASH
                </h3>
                <table className="mt-5 w-full table-fixed text-left text-sm">
                  <thead>
                    <tr className="border-b border-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      <th scope="col" className="w-1/2 py-2 pr-3">Car Type</th>
                      <th scope="col" className="w-1/2 py-2 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CERAMIC_WASH_PRICES.map((item) => (
                      <tr key={item.carType} className="border-b border-neutral-800 last:border-0">
                        <th scope="row" className="py-3 pr-3 font-semibold text-neutral-300">{item.carType}</th>
                        <td className="py-3 text-right font-black text-white">
                          ₹{item.amount.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section className="rounded-xl border border-neutral-700 bg-neutral-950 p-5 sm:p-6">
                <h3 className="min-h-14 font-display text-lg font-black uppercase leading-snug text-white">
                  DEEP CLEANING – INTERIOR + EXTERIOR
                </h3>
                <table className="mt-5 w-full table-fixed text-left text-sm">
                  <thead>
                    <tr className="border-b border-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      <th scope="col" className="w-1/2 py-2 pr-3">Car Type</th>
                      <th scope="col" className="w-1/2 py-2 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEEP_CLEANING_PRICES.map((item) => (
                      <tr key={item.carType} className="border-b border-neutral-800 last:border-0">
                        <th scope="row" className="py-3 pr-3 font-semibold text-neutral-300">{item.carType}</th>
                        <td className="py-3 text-right font-black text-white">
                          ₹{item.amount.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </div>
          </section>

          <a
            href="/?service=detailing#booking"
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg border border-white bg-white px-5 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-neutral-200"
          >
            BOOK NOW
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      ) : (
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
          <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-neutral-400">
              LOCUS OF DETAILING / PREMIUM SERVICE
            </p>
            <h1 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-white sm:text-5xl">
              {service.detailTitle ?? service.title}
            </h1>
            <p className="mt-5 text-base font-semibold leading-relaxed text-neutral-300 sm:text-lg">
              {service.detailDescription ?? service.overview}
            </p>

            <div className="mt-8 border-t border-neutral-800 pt-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-white">Service Includes</h2>
              <ul className="mt-4 space-y-3">
                {(service.serviceIncludes ?? service.information).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-300">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-shrink-0 text-neutral-200" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.bookingActionLabel === 'GET QUOTE' ? (
              <section className="mt-8 rounded-xl border border-neutral-700 bg-neutral-950 p-5 sm:p-6">
                <h2 className="font-display text-xl font-black uppercase tracking-wide text-white">
                  GET A QUOTE
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Contact our team for pricing and coverage options tailored to your vehicle.
                </p>
                <a
                  href={`https://wa.me/917200772103?text=${encodeURIComponent(`Hi, I would like a quote for ${service.detailTitle ?? service.title}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-3 rounded-lg border border-white bg-white px-5 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-neutral-200"
                >
                  REQUEST A QUOTE ON WHATSAPP
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </section>
            ) : (
              <a
                href={`/?service=${encodeURIComponent(service.bookingCategory)}#booking`}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg border border-white bg-white px-5 py-4 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-neutral-200"
              >
                BOOK NOW
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

export default ServiceDetailPage;
