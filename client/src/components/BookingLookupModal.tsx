import React, { useState } from 'react';
import { verifyBooking } from '../services/api';
import { BookingConfirmationData } from '../types/booking';
import { Search, X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface BookingLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingLookupModal: React.FC<BookingLookupModalProps> = ({ isOpen, onClose }) => {
  const [bookingId, setBookingId] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingConfirmationData | null>(null);

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingId.trim() || !mobileNumber.trim()) {
      setError('Please provide both Booking ID and registered Mobile Number.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await verifyBooking(bookingId.trim(), mobileNumber.trim());
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'No appointment matched those details.');
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setBookingId('');
    setMobileNumber('');
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-neutral-950 border border-neutral-800 shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Top Glow Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-electric to-transparent" />

        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-850">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-electric">SECURE PORTAL</span>
            <h3 className="text-lg font-display font-bold uppercase tracking-tight text-white mt-0.5">
              LOOKUP APPOINTMENT DETAILS
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!result ? (
            <form onSubmit={handleSearch} className="space-y-4">
              <p className="text-xs text-gray-300">
                To retrieve your confirmed booking pass, please enter your Booking ID and the 10-digit mobile number used during reservation.
              </p>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                  Booking ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. LOD-20261124-XXXX"
                  value={bookingId}
                  onChange={(e) => setBookingId(e.target.value.toUpperCase())}
                  className="w-full bg-neutral-900/90 border border-neutral-700 focus:border-electric rounded-lg px-3.5 py-2.5 text-sm text-white font-mono uppercase placeholder-gray-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                  Registered Mobile Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-xs">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="9876543210"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-neutral-900/90 border border-neutral-700 focus:border-electric rounded-lg pl-11 pr-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-950/40 border border-red-800/60 flex items-center gap-2 text-xs text-red-300">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-lg bg-electric hover:bg-electric-glow text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all shadow-glow-electric flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-black" />
                      <span>VERIFYING...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 text-black" />
                      <span>FIND APPOINTMENT</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-neutral-900/90 border border-emerald-800/60">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>VERIFIED APPOINTMENT</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-electric">{result.bookingId}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 text-xs">
                  <div>
                    <span className="text-gray-400 block">Date</span>
                    <span className="text-white font-semibold font-mono">{result.appointmentDate}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Slot Time</span>
                    <span className="text-white font-semibold font-mono">{result.appointmentTime}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Customer</span>
                    <span className="text-white font-medium">{result.customerName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Vehicle</span>
                    <span className="text-white font-medium">
                      {result.carModelMake || [result.carBrand, result.carModel].filter(Boolean).join(' ')}
                      {result.vehicleRegistrationNumber ? ` (${result.vehicleRegistrationNumber})` : ''}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-neutral-800 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Payment:</span>
                  <span className="text-emerald-400 font-medium">Pay at Business</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 rounded-lg text-xs uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
                >
                  Search Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs uppercase tracking-wider transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
