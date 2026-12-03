import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Car,
  Clock,
  Gem,
  Shield,
  Wrench,
  Sun,
  AlertCircle,
} from 'lucide-react';
import { BookingStepData, DayAvailability, DetailingPackage, ServiceCategory, CarType, SlotItem } from '../types/booking';
import { getSlotsAvailability } from '../services/api';
import { useSocket } from '../context/SocketContext';

const LOCATIONS = [
  'Adambakkam',
  'Adyar',
  'Alandur',
  'Alapakkam',
  'Alwarpet',
  'Ambattur',
  'Aminjikarai',
  'Anakaputhur',
  'Anna Nagar',
  'Anna Nagar East',
  'Anna Nagar West',
  'Annanur',
  'Arumbakkam',
  'Ashok Nagar',
  'Avadi',
  'Ayanavaram',
  'Ayyapakkam',
  'Ayyavoo Colony',
  'Besant Nagar',
  'Broadway',
  'Chepauk',
  'Chetpet',
  'Chinna Nolambur',
  'Chitlapakkam',
  'Choolai',
  'Choolaimedu',
  'Chromepet',
  'CIT Nagar',
  'Egmore',
  'Ekkattuthangal',
  'Ennore',
  'Foreshore Estate',
  'George Town',
  'Gopalapuram',
  'Guduvancheri',
  'Guindy',
  'Hasthinapuram',
  'IIT Madras',
  'Injambakkam',
  'Irumbuliyur',
  'Iyyappanthangal',
  'Jafferkhanpet',
  'K.K. Nagar',
  'K.K. Nagar West',
  'Kallikuppam',
  'Kandanchavadi',
  'Karapakkam',
  'Kattupakkam',
  'Keelkattalai',
  'Kilpauk',
  'Kodambakkam',
  'Kolathur',
  'Korattur',
  'Kottivakkam',
  'Koyambedu',
  'Madambakkam',
  'Madhavaram',
  'Madipakkam',
  'Mahalingapuram',
  'Manali',
  'Mandaveli',
  'Medavakkam',
  'Meenambakkam',
  'Mogappair',
  'Mogappair East',
  'Mogappair West',
  'Moolakadai',
  'Moulivakkam',
  'Mylapore',
  'Nandanam',
  'Nanganallur',
  'Navalur',
  'Neelankarai',
  'Nerkundram',
  'Nolambur',
  'Nungambakkam',
  'Padi',
  'Pallavaram',
  'Pallikaranai',
  'Pammal',
  'Park Town',
  'Parrys Corner',
  'Perambur',
  'Perungalathur',
  'Perungudi',
  'Poonamallee',
  'Porur',
  'Pozhichalur',
  'Purasawalkam',
  'Puzhal',
  'Ramapuram',
  'Red Hills',
  'Royapettah',
  'Royapuram',
  'Saidapet',
  'Saligramam',
  'Santhome',
  'Selaiyur',
  'Shenoy Nagar',
  'Sholinganallur',
  'Sithalapakkam',
  'Sowcarpet',
  'St. Thomas Mount',
  'T. Nagar',
  'Tambaram',
  'Teynampet',
  'Thirumangalam',
  'Thiruvanmiyur',
  'Thiruvottiyur',
  'Thoraipakkam',
  'Tondiarpet',
  'Triplicane',
  'Vadapalani',
  'Valasaravakkam',
  'Velachery',
  'Vepery',
  'Villivakkam',
  'Virugambakkam',
  'Vyasarpadi',
  'Washermanpet',
  'West Mambalam',
  'Wimco Nagar',
].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

// Service categories with descriptions
const SERVICE_CATEGORIES = [
  {
    id: 'detailing' as ServiceCategory,
    label: 'Detailing',
    icon: Wrench,
    description: 'Premium interior & exterior detailing packages',
    quoteOnly: false,
    packages: [
      {
        id: 'express_detail' as const,
        label: 'SIGNATURE CLEAN - INT AND EXT',
        description: 'Interior and exterior detailing.',
      },
      {
        id: 'decontamination' as const,
        label: 'CERAMIC WASH',
        description: 'Ceramic wash package.',
      },
      {
        id: 'full_detail' as const,
        label: 'DEEP CLEANING - INT + EXT',
        description: 'Interior and exterior deep cleaning.',
      },
    ],
  },
  {
    id: 'sun_film' as ServiceCategory,
    label: 'Sun Film',
    icon: Sun,
    description: 'UV and heat protection film installation',
    quoteOnly: false,
    packages: [],
  },
  {
    id: 'ceramic_coating' as ServiceCategory,
    label: 'Ceramic Coating',
    icon: Shield,
    description: 'Protective ceramic paint coating',
    quoteOnly: true,
    packages: [],
  },
  {
    id: 'graphene_coating' as ServiceCategory,
    label: 'Graphene Coating',
    icon: Gem,
    description: 'Graphene-enhanced gloss and paint protection',
    quoteOnly: true,
    packages: [],
  },
  {
    id: 'ppf_film' as ServiceCategory,
    label: 'PPF',
    icon: Car,
    description: 'Paint protection film for vulnerable panels',
    quoteOnly: true,
    packages: [],
  },
];

// Car types
const CAR_TYPES = [
  { id: 'hatchback' as CarType, label: 'HATCHBACK' },
  { id: 'sedan' as CarType, label: 'SEDAN' },
  { id: 'suv' as CarType, label: 'SUV' },
  { id: 'premium' as CarType, label: 'PREMIUM' },
];

const DETAILING_PACKAGE_PRICES: Record<DetailingPackage, Record<CarType, number>> = {
  express_detail: { hatchback: 1499, sedan: 1999, suv: 2499, premium: 2999 },
  decontamination: { hatchback: 2499, sedan: 2999, suv: 3499, premium: 3999 },
  full_detail: { hatchback: 5499, sedan: 6999, suv: 8999, premium: 9999 },
};

const SLOT_TIME_LABELS = [
  '7:00 AM – 9:00 AM',
  '9:00 AM – 11:00 AM',
  '11:00 AM – 1:00 PM',
  '1:00 PM – 3:00 PM',
  '3:00 PM – 5:00 PM',
  '5:00 PM – 7:00 PM',
];

interface BookingFlowProps {
  onComplete: (data: BookingStepData) => Promise<void>;
  initialService?: ServiceCategory;
}

function getTodayInIndia(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value || '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

// On Mondays only the 3 morning slots (7-9 AM, 9-11 AM, 11 AM-1 PM) are removed,
// keeping the afternoon slots (1-3 PM, 3-5 PM, 5-7 PM). All other days show all 6 slots.
function isSlotAvailableForDay(dateString: string, slotTime: string): boolean {
  const dayOfWeek = new Date(`${dateString}T00:00:00`).getDay(); // 1 = Monday, 0 = Sunday
  const isMonday = dayOfWeek === 1;

  if (isMonday) {
    const mondayMorningSlots = new Set([
      '7:00 AM – 9:00 AM',
      '9:00 AM – 11:00 AM',
      '11:00 AM – 1:00 PM',
    ]);
    return !mondayMorningSlots.has(slotTime);
  }

  return true;
}

export const BookingFlow: React.FC<BookingFlowProps> = ({ onComplete, initialService }) => {
  const [bookingData, setBookingData] = useState<BookingStepData>(() => ({
    serviceSelection: initialService ? { category: initialService } : null,
    carType: null,
    selectedDate: null,
    selectedSlot: null,
    customerName: '',
    phoneNumber: '',
    carModelMake: '',
    location: '',
    address: '',
    additionalMessage: '',
  }));

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dayData, setDayData] = useState<DayAvailability | null>(null);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const today = getTodayInIndia();
    return new Date(`${today.slice(0, 7)}-01T00:00:00`);
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const availabilityRequestId = useRef(0);
  const { socket, subscribeToDate, unsubscribeFromDate } = useSocket();
  const today = getTodayInIndia();
  const monthStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const calendarOffset = monthStart.getDay();
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const previousMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
  const canGoToPreviousMonth =
    previousMonth.getFullYear() > Number(today.slice(0, 4)) ||
    (previousMonth.getFullYear() === Number(today.slice(0, 4)) &&
      previousMonth.getMonth() >= Number(today.slice(5, 7)) - 1);

  const currentService = SERVICE_CATEGORIES.find(
    (s) => s.id === bookingData.serviceSelection?.category
  );
  const selectedPackage = bookingData.serviceSelection?.category === 'detailing'
    ? bookingData.serviceSelection.package
    : undefined;
  const selectedPackagePrice = selectedPackage && bookingData.carType
    ? DETAILING_PACKAGE_PRICES[selectedPackage][bookingData.carType]
    : null;
  const estimatedPrice = currentService?.id === 'detailing' ? selectedPackagePrice : null;
  const dateTimeStepNumber = currentService?.id === 'detailing' ? 4 : 3;
  const detailsStepNumber = dateTimeStepNumber + 1;

  const handleServiceSelect = (categoryId: ServiceCategory, packageId?: DetailingPackage) => {
    setErrors({});
    setBookingData((prev) => ({
      ...prev,
      serviceSelection: {
        category: categoryId,
        package: categoryId === 'detailing' ? packageId : undefined,
      },
    }));
  };

  const handleCarSelect = (carType: CarType) => {
    setBookingData((prev) => ({ ...prev, carType }));
    setErrors((previous) => {
      const { car: _removed, ...remaining } = previous;
      return remaining;
    });
    setSubmissionError('');
  };

  const handleDateSelect = async (date: string) => {
    if (date < today) return;
    const requestId = ++availabilityRequestId.current;
    setSubmissionError('');
    setSelectedDate(date);
    setBookingData((prev) => ({ ...prev, selectedDate: date, selectedSlot: null }));
    setDayData(null);
    setErrors({});
    setIsLoadingSlots(true);
    try {
      const data = await getSlotsAvailability(date);
      if (requestId === availabilityRequestId.current) setDayData(data);
    } catch (err: any) {
      if (requestId === availabilityRequestId.current) {
        setErrors({ date: err.message || 'Failed to load availability' });
      }
    } finally {
      if (requestId === availabilityRequestId.current) setIsLoadingSlots(false);
    }
  };

  const handleSlotSelect = (slot: SlotItem) => {
    setBookingData((prev) => ({ ...prev, selectedSlot: slot }));
    setErrors({});
    setSubmissionError('');
  };

  const handleInputChange = (field: string, value: string) => {
    setBookingData((prev) => ({ ...prev, [field]: value }));
    setErrors((previous) => {
      const { [field]: _removed, ...remaining } = previous;
      return remaining;
    });
  };

  const handleSubmitDetails = () => {
    if (isSubmitting) return;
    const newErrors: Record<string, string> = {};
    if (!bookingData.serviceSelection) newErrors.service = 'Select a service category';
    if (
      bookingData.serviceSelection?.category === 'detailing' &&
      !bookingData.serviceSelection.package
    ) {
      newErrors.service = 'Select a detailing package';
    }
    if (!bookingData.carType) newErrors.car = 'Select a car type';
    if (!bookingData.selectedDate) newErrors.date = 'Select a booking date';
    if (!bookingData.selectedSlot) newErrors.slot = 'Select an available time slot';
    if (bookingData.customerName.trim().length < 2) newErrors.customerName = 'Enter a name with at least 2 characters';
    if (!/^[6-9]\d{9}$/.test(bookingData.phoneNumber.trim())) {
      newErrors.phoneNumber = 'Enter a valid 10-digit Indian phone number';
    }
    if (bookingData.carModelMake.trim().length < 2) newErrors.carModelMake = 'Car model & make is required';
    if (!bookingData.location.trim()) newErrors.location = 'Please select a location';
    if (bookingData.address.trim().length < 5) newErrors.address = 'Enter a detailed address';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmissionError('');
    setIsSubmitting(true);
    void onComplete(bookingData)
      .catch(async (err: unknown) => {
        const message = err instanceof Error ? err.message : 'Booking could not be completed. Please try again.';
        setSubmissionError(message);
        if (selectedDate) {
          try {
            const refreshedAvailability = await getSlotsAvailability(selectedDate);
            setDayData(refreshedAvailability);
            const reservedSlot = refreshedAvailability.slots.find(
              (slot) => slot.slotId === bookingData.selectedSlot?.slotId && slot.status === 'BOOKED',
            );
            if (reservedSlot) {
              setBookingData((previous) => ({ ...previous, selectedSlot: null }));
              setErrors({ slot: 'That time slot is no longer available. Please choose another time.' });
            }
          } catch {
            setErrors({ date: 'Could not refresh availability. Please try again.' });
          }
        }
      })
      .finally(() => setIsSubmitting(false));
  };

  useEffect(() => {
    if (!selectedDate) return undefined;
    subscribeToDate(selectedDate);
    return () => unsubscribeFromDate(selectedDate);
  }, [selectedDate, subscribeToDate, unsubscribeFromDate]);

  useEffect(() => {
    if (!socket) return undefined;
    const handleSlotChanged = (payload: { date: string; slotId: number; status: 'AVAILABLE' | 'BOOKED' }) => {
      if (payload.date !== selectedDate) return;
      setDayData((previous) => {
        if (!previous) return previous;
        const slots = previous.slots.map((slot) =>
          slot.slotId === payload.slotId ? { ...slot, status: payload.status } : slot,
        );
        const availableSlots = slots.filter((slot) => slot.status === 'AVAILABLE').length;
        return { ...previous, slots, availableSlots, isFullyBooked: availableSlots === 0 };
      });
      if (payload.status === 'BOOKED' && bookingData.selectedSlot?.slotId === payload.slotId) {
        setBookingData((previous) => ({ ...previous, selectedSlot: null }));
        setErrors({ slot: 'That time slot was just booked. Please choose another available time.' });
      }
    };
    socket.on('slot_status_changed', handleSlotChanged);
    return () => {
      socket.off('slot_status_changed', handleSlotChanged);
    };
  }, [socket, selectedDate, bookingData.selectedSlot]);

  const renderServiceStep = () => (
    <>
    <section className="space-y-5 border-b border-neutral-800 pb-8">
      <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-black text-black">1</span>
        <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-white">
          SELECT SERVICE
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {SERVICE_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = bookingData.serviceSelection?.category === cat.id;
          const cardContent = (
            <>
              <div className="mb-2 flex flex-col items-center gap-2">
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-neutral-200 text-black' : 'bg-neutral-900 text-neutral-300'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-center font-display font-black text-sm uppercase tracking-wide">
                  {cat.label}
                </span>
              </div>
              <p className={`text-center text-xs font-medium ${isSelected ? 'text-neutral-700' : 'text-neutral-400'}`}>
                {cat.description}
              </p>
              {cat.quoteOnly && (
                <span className="mt-4 block text-center text-xs font-black uppercase tracking-wider text-white underline decoration-neutral-600 underline-offset-4">
                  GET QUOTE
                </span>
              )}
            </>
          );

          if (cat.quoteOnly) {
            return (
              <a
                key={cat.id}
                href={`https://wa.me/917200772103?text=${encodeURIComponent(`Hi, I would like to get a quote for ${cat.label}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-left text-white transition-all hover:border-neutral-600 hover:bg-neutral-900 sm:p-5"
              >
                {cardContent}
              </a>
            );
          }

          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleServiceSelect(cat.id)}
              className={`p-4 sm:p-5 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-white border-white text-black shadow-[0_8px_24px_rgba(255,255,255,0.08)]'
                  : 'bg-neutral-950 border-neutral-800 text-white hover:border-neutral-600 hover:bg-neutral-900'
              }`}
            >
              {cardContent}
            </button>
          );
        })}
      </div>

    </section>
    {currentService?.id === 'detailing' && (
        <section className="space-y-5 border-b border-neutral-800 py-8">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-black text-black">
              2
            </span>
            <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-white">
              SELECT DETAILING PACKAGE
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {currentService.packages.map((pkg) => {
              const selected = bookingData.serviceSelection?.package === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleServiceSelect('detailing', pkg.id)}
                  className={`p-4 sm:p-5 rounded-xl border text-left transition-all ${
                    selected
                      ? 'bg-white border-white text-black shadow-[0_8px_24px_rgba(255,255,255,0.08)]'
                      : 'bg-neutral-950 border-neutral-800 text-white hover:border-neutral-600 hover:bg-neutral-900'
                  }`}
                >
                  <span className="block font-display font-black text-sm uppercase tracking-wider">
                    {pkg.label}
                  </span>
                  <p className={`text-xs mt-2 font-medium leading-relaxed ${selected ? 'text-neutral-700' : 'text-neutral-400'}`}>
                    {pkg.description}
                  </p>
                  <span className={`block mt-4 text-base font-black ${selected ? 'text-black' : 'text-white'}`}>
                    From ₹{DETAILING_PACKAGE_PRICES[pkg.id].hatchback.toLocaleString('en-IN')}
                  </span>
                  {selected && (
                    <div className="mt-2 inline-flex items-center gap-1 text-neutral-600 text-[10px] font-black uppercase tracking-wider">
                      <Check className="w-3.5 h-3.5" /> SELECTED
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}
    </>
  );

  const renderCarStep = () => (
    <section className="space-y-5 border-b border-neutral-800 py-8">
      <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-black text-black">
          {currentService?.id === 'detailing' ? 3 : 2}
        </span>
        <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-white">
          SELECT CAR
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CAR_TYPES.map((car) => {
          const selected = bookingData.carType === car.id;
          return (
            <button
              key={car.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleCarSelect(car.id)}
              className={`p-4 sm:p-5 rounded-xl border text-center transition-all ${
                selected
                  ? 'bg-white border-white text-black shadow-[0_8px_24px_rgba(255,255,255,0.08)]'
                  : 'bg-neutral-950 border-neutral-800 text-white hover:border-neutral-600 hover:bg-neutral-900'
              }`}
            >
              <span className="font-display font-black text-sm uppercase tracking-wider">
                {car.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );

  const renderSlotPlaceholders = (status: 'SELECT DATE' | 'CHECKING' | 'UNAVAILABLE') => (
    <div className="grid grid-cols-1 gap-2" aria-live="polite">
      {SLOT_TIME_LABELS.map((time) => (
        <div
          key={time}
          aria-disabled="true"
          className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-3 text-neutral-500"
        >
          <span className="flex min-w-0 items-center gap-1 text-xs font-bold sm:text-sm">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span className="whitespace-nowrap">{time}</span>
          </span>
          <span className="flex-shrink-0 text-[10px] font-black uppercase tracking-wide">
            {status}
          </span>
        </div>
      ))}
    </div>
  );

  const renderDateTimeStep = () => (
    <section className="space-y-5 border-b border-neutral-800 py-8">
      <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-black text-black">
          {dateTimeStepNumber}
        </span>
        <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-white">
          SELECT DATE & PREFERRED TIME
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 rounded-xl border border-neutral-800 bg-neutral-950 p-4 sm:p-6">
        <div className="rounded-lg bg-neutral-900 p-3 sm:p-4">
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => setVisibleMonth(previousMonth)}
              disabled={!canGoToPreviousMonth}
              aria-label="Previous month"
              className="px-3 py-2 rounded-lg text-xs font-bold text-neutral-300 hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span className="inline-flex items-center gap-1"><ChevronLeft className="w-4 h-4" /> Prev</span>
            </button>
            <h4 className="text-sm font-black text-white uppercase tracking-wider">
              {visibleMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h4>
            <button
              type="button"
              onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
              aria-label="Next month"
              className="px-3 py-2 rounded-lg text-xs font-bold text-neutral-300 hover:bg-neutral-800"
            >
              <span className="inline-flex items-center gap-1">Next <ChevronRight className="w-4 h-4" /></span>
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
              <span key={day} className="py-2 text-[10px] font-black tracking-wider text-neutral-500">
                {day}
              </span>
            ))}
            {Array.from({ length: calendarOffset }, (_, index) => (
              <span key={`blank-${index}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInMonth }, (_, index) => {
              const day = index + 1;
              const date = `${visibleMonth.getFullYear()}-${String(visibleMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const isDisabled = date < today;
              const isSelected = selectedDate === date;
              return (
                <button
                  key={date}
                  type="button"
                  disabled={isDisabled}
                  aria-label={new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                  aria-pressed={isSelected}
                  onClick={() => void handleDateSelect(date)}
                  className={`aspect-square rounded-lg text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:text-neutral-600 ${
                    isSelected
                      ? 'bg-white text-black shadow-md'
                      : isDisabled
                      ? 'text-neutral-700'
                      : 'text-neutral-200 hover:bg-neutral-700'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-semibold text-neutral-400 text-center mt-4">
            Bookings are available Monday through Sunday.
          </p>
        </div>

        <div className="flex min-h-[260px] flex-col">
          <div className="mb-4 border-b border-neutral-800 pb-3">
          <h4 className="text-sm font-black uppercase tracking-wide text-white">
              AVAILABLE TIME SLOTS
            </h4>
            <p className="text-xs font-semibold text-neutral-400 mt-1">
              {selectedDate ? `Selected date: ${selectedDate}` : 'Select a date to view availability'}
            </p>
          </div>

          {isLoadingSlots && renderSlotPlaceholders('CHECKING')}

          {!isLoadingSlots && !selectedDate && (
            <>
              <p className="mb-2 text-center text-xs font-semibold text-neutral-400">
                Choose a date to check availability.
              </p>
              {renderSlotPlaceholders('SELECT DATE')}
            </>
          )}

          {!isLoadingSlots && selectedDate && !dayData && renderSlotPlaceholders('UNAVAILABLE')}

          {!isLoadingSlots && selectedDate && dayData && (
            <>
              {dayData.isFullyBooked && (
                <p className="mb-2 rounded-lg bg-neutral-900 px-3 py-2 text-xs font-bold text-neutral-300">
                  All time slots are booked for this date. Please choose another date.
                </p>
              )}
              <div className="grid grid-cols-1 gap-2">
                {dayData.slots.filter((slot) => isSlotAvailableForDay(selectedDate, slot.time)).map((slot) => {
                  const isSelected = bookingData.selectedSlot?.slotId === slot.slotId;
                  const isBooked = slot.status === 'BOOKED';
                  return (
                    <button
                      key={slot.slotId}
                      type="button"
                      disabled={isBooked}
                      aria-pressed={isSelected}
                      onClick={() => handleSlotSelect(slot)}
                      className={`flex min-w-0 items-center justify-between gap-3 rounded-lg border px-3 py-3 text-left transition-colors ${
                        isSelected
                          ? 'border-white bg-white text-black'
                          : isBooked
                          ? 'border-neutral-800 bg-neutral-950 text-neutral-600 cursor-not-allowed'
                          : 'border-neutral-700 bg-neutral-900 text-white hover:border-neutral-400 hover:bg-neutral-800'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-1 text-xs font-bold sm:text-sm">
                        <Clock className={`h-4 w-4 flex-shrink-0 ${isSelected ? 'text-black' : 'text-neutral-400'}`} />
                        <span className="whitespace-nowrap">{slot.time}</span>
                      </span>
                      <span className={`flex-shrink-0 text-[10px] font-black uppercase tracking-wide ${isSelected ? 'text-neutral-600' : isBooked ? 'text-neutral-600' : 'text-neutral-400'}`}>
                        {isBooked ? 'BOOKED' : isSelected ? 'SELECTED' : 'AVAILABLE'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {(errors.date || errors.slot) && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 text-sm font-bold text-neutral-300">
          <p>{errors.date || errors.slot}</p>
          {errors.date && selectedDate && (
            <button
              type="button"
              onClick={() => void handleDateSelect(selectedDate)}
              className="rounded-md border border-neutral-600 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
            >
              Retry
            </button>
          )}
        </div>
      )}
    </section>
  );

  const renderDetailsStep = () => (
    <section className="space-y-5 py-8">
      <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-black text-black">
          {detailsStepNumber}
        </span>
        <h3 className="text-lg sm:text-xl font-display font-black uppercase tracking-tight text-white">
          YOUR DETAILS
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-name" className="block text-xs uppercase tracking-wider text-neutral-200 mb-1.5 font-black">
            Full Name *
          </label>
          <input
            id="booking-name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={bookingData.customerName}
            onChange={(e) => handleInputChange('customerName', e.target.value)}
            aria-invalid={Boolean(errors.customerName)}
            className={`w-full bg-neutral-900 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
              errors.customerName ? 'border-white' : 'border-neutral-700 focus:border-white'
            }`}
            placeholder="Your full name"
          />
          {errors.customerName && <p className="text-xs font-bold text-neutral-300 mt-1">{errors.customerName}</p>}
        </div>

        <div>
          <label htmlFor="booking-phone" className="block text-xs uppercase tracking-wider text-neutral-200 mb-1.5 font-black">
            Phone Number *
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            inputMode="numeric"
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            value={bookingData.phoneNumber}
            onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
            aria-invalid={Boolean(errors.phoneNumber)}
            className={`w-full bg-neutral-900 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
              errors.phoneNumber ? 'border-white' : 'border-neutral-700 focus:border-white'
            }`}
            placeholder="9876543210"
          />
          {errors.phoneNumber && <p className="text-xs font-bold text-neutral-300 mt-1">{errors.phoneNumber}</p>}
        </div>

        <div>
          <label htmlFor="booking-car-model" className="block text-xs uppercase tracking-wider text-neutral-200 mb-1.5 font-black">
            Car Model & Make *
          </label>
          <input
            id="booking-car-model"
            type="text"
            required
            minLength={2}
            maxLength={120}
            value={bookingData.carModelMake}
            onChange={(e) => handleInputChange('carModelMake', e.target.value)}
            aria-invalid={Boolean(errors.carModelMake)}
            className={`w-full bg-neutral-900 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
              errors.carModelMake ? 'border-white' : 'border-neutral-700 focus:border-white'
            }`}
            placeholder="Enter car make and model"
          />
          {errors.carModelMake && <p className="text-xs font-bold text-neutral-300 mt-1">{errors.carModelMake}</p>}
        </div>

        <div>
          <label htmlFor="booking-location" className="block text-xs uppercase tracking-wider text-neutral-200 mb-1.5 font-black">
            Select Your Location *
          </label>
          <select
            id="booking-location"
            required
            value={bookingData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            aria-invalid={Boolean(errors.location)}
            className={`w-full bg-neutral-900 border rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none transition-colors ${
              errors.location ? 'border-white' : 'border-neutral-700 focus:border-white'
            }`}
          >
            <option value="" disabled>
              Select your location
            </option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {errors.location && <p className="text-xs font-bold text-neutral-300 mt-1">{errors.location}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-address" className="block text-xs uppercase tracking-wider text-neutral-200 mb-1.5 font-black">
            Detailed Address *
          </label>
          <textarea
            id="booking-address"
            rows={2}
            required
            minLength={5}
            maxLength={500}
            value={bookingData.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            aria-invalid={Boolean(errors.address)}
            className={`w-full bg-neutral-900 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
              errors.address ? 'border-white' : 'border-neutral-700 focus:border-white'
            }`}
            placeholder="Full service address"
          />
          {errors.address && <p className="text-xs font-bold text-neutral-300 mt-1">{errors.address}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="booking-additional-message" className="block text-xs uppercase tracking-wider text-neutral-200 mb-1.5 font-black">
            Additional Message / Special Instructions (Optional)
          </label>
          <textarea
            id="booking-additional-message"
            rows={2}
            maxLength={500}
            value={bookingData.additionalMessage}
            onChange={(e) => handleInputChange('additionalMessage', e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-700 focus:border-white rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors"
            placeholder="Special instructions..."
          />
        </div>
      </div>
    </section>
  );

  return (
    <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
      <aside className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 shadow-[0_12px_35px_rgba(0,0,0,0.35)] lg:sticky lg:top-24">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400">
          Estimated Price
        </p>
        <p aria-live="polite" className="mt-2 text-4xl sm:text-5xl font-display font-black tracking-tight text-white">
          {estimatedPrice === null
            ? currentService?.id === 'detailing'
              ? selectedPackage ? 'SELECT CAR' : 'SELECT PACKAGE'
              : currentService ? 'GET QUOTE' : 'SELECT SERVICE'
            : `₹${estimatedPrice.toLocaleString('en-IN')}`}
        </p>
        <div className="mt-4 inline-flex rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-neutral-200">
          {selectedPackage
            ? `DETAILING • ${currentService?.packages.find((pkg) => pkg.id === selectedPackage)?.label}`
            : currentService?.label || 'SELECT A SERVICE'}
        </div>
        <p className="mt-4 text-xs font-semibold leading-relaxed text-neutral-400">
          {currentService?.id !== 'detailing'
            ? 'Pricing for this service is confirmed by the detailing team.'
            : !selectedPackage
              ? 'Choose a package and car type to view the exact price.'
              : !bookingData.carType
                ? 'Select a car type to view the exact package price.'
                : 'Price shown for the selected package and vehicle type.'}
        </p>
      </aside>

      <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5 shadow-[0_12px_35px_rgba(0,0,0,0.35)] sm:p-8">
        {renderServiceStep()}
        {renderCarStep()}
        {renderDateTimeStep()}
        {renderDetailsStep()}

        {(errors.service || errors.car) && (
          <div role="alert" className="mt-4 flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 p-3 text-sm font-bold text-neutral-200">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {errors.service || errors.car}
          </div>
        )}
        {submissionError && (
          <div role="alert" className="mt-4 rounded-lg border border-neutral-700 bg-neutral-900 p-3 text-sm font-bold text-neutral-200">
            {submissionError}
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmitDetails}
          disabled={isSubmitting}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-black transition-colors hover:bg-neutral-200 disabled:cursor-wait disabled:opacity-60"
        >
          <Check className="h-4 w-4" />
          {isSubmitting ? 'RESERVING SLOT...' : 'SUBMIT REQUEST'}
        </button>
      </div>
    </div>
  );
};
