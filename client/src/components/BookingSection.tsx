import React from 'react';
import { BookingFlow } from './BookingFlow';
import { BookingStepData, CarType, DetailingPackage, ServiceCategory } from '../types/booking';
import { createBooking } from '../services/api';

const SERVICE_LABELS = {
  detailing: 'Detailing',
  ceramic_coating: 'Ceramic Coating',
  graphene_coating: 'Graphene Coating',
  sun_film: 'Sun Film',
  ppf_film: 'PPF',
} as const;

const PACKAGE_LABELS = {
  express_detail: 'SIGNATURE CLEAN - INT AND EXT',
  decontamination: 'CERAMIC WASH',
  full_detail: 'DEEP CLEANING - INT + EXT',
} as const;

const PACKAGE_PRICES: Record<DetailingPackage, Record<CarType, number>> = {
  express_detail: { hatchback: 1499, sedan: 1999, suv: 2499, premium: 2999 },
  decontamination: { hatchback: 2499, sedan: 2999, suv: 3499, premium: 3999 },
  full_detail: { hatchback: 5499, sedan: 6999, suv: 8999, premium: 9999 },
};

const CAR_LABELS = {
  hatchback: 'HATCHBACK',
  sedan: 'SEDAN',
  suv: 'SUV',
  premium: 'PREMIUM',
} as const;

const WHATSAPP_BUSINESS_NUMBER = '917200772103';

interface BookingSectionProps {
  initialService?: ServiceCategory;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ initialService }) => {
  const submitBooking = async (booking: BookingStepData): Promise<void> => {
    const service = booking.serviceSelection;
    const carType = booking.carType;
    const selectedDate = booking.selectedDate;
    const selectedSlot = booking.selectedSlot;
    if (!service || !carType || !selectedDate || !selectedSlot) {
      throw new Error('Please select a service, car type, date, and available time slot.');
    }

    const reservation = await createBooking({
      customerName: booking.customerName.trim(),
      mobileNumber: booking.phoneNumber.trim(),
      carModelMake: booking.carModelMake.trim(),
      location: booking.location,
      address: booking.address.trim(),
      additionalMessage: booking.additionalMessage.trim(),
      serviceCategory: service.category,
      detailingPackage: service.package,
      carType,
      appointmentDate: selectedDate,
      slotId: selectedSlot.slotId,
    });

    const serviceName = service.category === 'detailing' && service.package
      ? `${SERVICE_LABELS[service.category]} - ${PACKAGE_LABELS[service.package]} (₹${PACKAGE_PRICES[service.package][carType].toLocaleString('en-IN')})`
      : SERVICE_LABELS[service.category];
    const message = [
      'NEW BOOKING REQUEST - LOCUS OF DETAILING',
      '',
      `Booking ID: ${reservation.bookingId}`,
      `Service: ${serviceName}`,
      `Car Type: ${CAR_LABELS[carType]}`,
      `Date: ${selectedDate}`,
      `Time Slot: ${selectedSlot.time}`,
      '',
      `Full Name: ${booking.customerName.trim()}`,
      `Phone Number: +91 ${booking.phoneNumber.trim()}`,
      `Car Model & Make: ${booking.carModelMake.trim()}`,
      `Location: ${booking.location}`,
      `Detailed Address: ${booking.address.trim()}`,
      ...(booking.additionalMessage.trim()
        ? [`Additional Message / Special Instructions: ${booking.additionalMessage.trim()}`]
        : []),
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  };

  return (
    <section id="booking" className="relative overflow-hidden border-t border-neutral-900 bg-black py-20 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 select-none text-[7rem] font-black uppercase tracking-tight text-white/[0.035] sm:text-[12rem]">
        BOOK
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-950 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span>MOBILE SERVICE APPOINTMENT</span>
          </div>
          <h2 className="text-3xl font-display font-black uppercase tracking-tight text-white sm:text-4xl md:text-5xl">
            SCHEDULE YOUR DETAIL
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-semibold text-neutral-400 sm:text-base">
            Choose a service, select a date and time, and enter your details.
          </p>
        </div>

        <BookingFlow initialService={initialService} onComplete={submitBooking} />
      </div>
    </section>
  );
};
