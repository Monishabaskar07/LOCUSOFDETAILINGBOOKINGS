import React, { useEffect, useState } from 'react';
import { BookingConfirmationData } from '../types/booking';
import { CheckCircle2, Copy, Check, Calendar, Clock, MapPin, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: BookingConfirmationData | null;
}

export const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({
  isOpen,
  onClose,
  bookingData,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && bookingData) {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#00d2ff', '#ffffff', '#22c55e', '#a855f7'],
        });
      } catch (e) {
        // Safe fallback
      }
    }
  }, [isOpen, bookingData]);

  if (!isOpen || !bookingData) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(bookingData.bookingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl rounded-2xl bg-neutral-950 border border-neutral-800 shadow-[0_25px_70px_rgba(0,0,0,0.98)] overflow-hidden">
        {/* Top Electric Glow Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-electric to-emerald-500" />

        {/* Success Header */}
        <div className="p-8 pb-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-950/70 border border-emerald-600/60 text-emerald-400 mb-4 shadow-[0_0_25px_rgba(34,197,94,0.4)]">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-emerald-400 block font-bold">
            CONFIRMED &bull; PAY AT BUSINESS
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-black uppercase tracking-tight text-white mt-1">
            APPOINTMENT BOOKED SUCCESSFULLY!
          </h2>
          <p className="text-sm text-gray-300 mt-2 max-w-md mx-auto">
            Please arrive at your scheduled appointment time. Payment can be made at our business location.
          </p>

          {/* Booking ID Highlight Pill */}
          <div className="mt-5 inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700">
            <div className="text-left">
              <span className="text-[9px] uppercase tracking-widest text-gray-400 block">UNIQUE BOOKING ID</span>
              <span className="text-base sm:text-lg font-mono font-bold tracking-wider text-electric">
                {bookingData.bookingId}
              </span>
            </div>
            <button
              onClick={handleCopyId}
              className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-gray-300 hover:text-white transition-colors"
              title="Copy Booking ID"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Detailed Ticket Card */}
        <div className="px-8 py-4">
          <div className="p-6 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-4">
            {/* Date & Time Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-neutral-800">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-electric mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">APPOINTMENT DATE</span>
                  <span className="text-sm font-semibold text-white font-mono">{bookingData.appointmentDate}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-electric mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 block">APPOINTMENT TIME</span>
                  <span className="text-sm font-semibold text-white font-mono">
                    {bookingData.appointmentTime} (Slot {bookingData.slotId})
                  </span>
                </div>
              </div>
            </div>

            {/* Vehicle & Customer Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-gray-400 block">Customer Name</span>
                <span className="text-white font-semibold text-sm">{bookingData.customerName}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Mobile Number</span>
                <span className="text-white font-mono font-semibold">+91 {bookingData.mobileNumber}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Vehicle</span>
                <span className="text-white font-semibold">
                  {bookingData.carBrand} {bookingData.carModel}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block">Vehicle Registration</span>
                <span className="text-electric font-mono font-bold tracking-wider">
                  {bookingData.vehicleRegistrationNumber}
                </span>
              </div>
            </div>

            {/* Location Notice */}
            <div className="pt-3 border-t border-neutral-800 flex items-start gap-2.5 text-xs text-gray-400">
              <MapPin className="w-4 h-4 text-electric flex-shrink-0 mt-0.5" />
              <span>
                LOCUS OF DETAILING Studio &bull; Service Bay Reserved. Please arrive 10 minutes prior to your slot.
              </span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-6 sm:p-8 pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-gray-500 text-gray-300 hover:text-white text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
          >
            <Printer className="w-4 h-4 text-gray-400" />
            <span>Print / Save Pass</span>
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-white hover:bg-electric text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all shadow-glow-electric hover:scale-[1.02]"
          >
            BACK TO HOME
          </button>
        </div>
      </div>
    </div>
  );
};
