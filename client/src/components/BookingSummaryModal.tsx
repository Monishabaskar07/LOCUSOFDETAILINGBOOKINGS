import React from 'react';
import { SlotItem, BookingFormData } from '../types/booking';
import { ShieldCheck, Calendar, Car, User, X, Check, Loader2 } from 'lucide-react';

interface BookingSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting: boolean;
  selectedSlot: SlotItem;
  selectedDate: string;
  formData: BookingFormData;
}

export const BookingSummaryModal: React.FC<BookingSummaryModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isSubmitting,
  selectedSlot,
  selectedDate,
  formData,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-neutral-950 border border-neutral-800 shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Top Glow Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-electric to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-850">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-electric">FINAL VERIFICATION</span>
            <h3 className="text-lg font-display font-bold uppercase tracking-tight text-white mt-0.5">
              CONFIRM APPOINTMENT SUMMARY
            </h3>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 text-xs">
          {/* Slot & Time Card */}
          <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-electric/10 border border-electric/30 text-electric">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 block">APPOINTMENT DATE & TIME</span>
                <span className="text-sm font-semibold text-white font-mono">{selectedDate}</span>
                <span className="text-gray-400 ml-2 font-mono">&bull; {selectedSlot.time} ({selectedSlot.label})</span>
              </div>
            </div>
          </div>

          {/* Vehicle Information */}
          <div className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-electric" />
              <span>VEHICLE DETAILS</span>
            </span>
            <div className="grid grid-cols-2 gap-2 pt-1 text-sm">
              <div>
                <span className="text-gray-400 text-xs block">Brand & Model:</span>
                <span className="font-semibold text-white">
                  {formData.carBrand} {formData.carModel}
                </span>
              </div>
              <div>
                <span className="text-gray-400 text-xs block">Registration Number:</span>
                <span className="font-mono font-semibold text-electric">
                  {formData.vehicleRegistrationNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800 space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-electric" />
              <span>CLIENT DETAILS</span>
            </span>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <span className="text-gray-400 text-xs block">Full Name:</span>
                <span className="text-white font-medium">{formData.customerName}</span>
              </div>
              <div>
                <span className="text-gray-400 text-xs block">Mobile Number:</span>
                <span className="font-mono text-white font-medium">+91 {formData.mobileNumber}</span>
              </div>
              <div className="col-span-2">
                <span className="text-gray-400 text-xs block">Email Address:</span>
                <span className="text-gray-200">{formData.email}</span>
              </div>
            </div>
          </div>

          {/* Payment Method Banner */}
          <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div>
              <span className="font-semibold text-emerald-300 block uppercase tracking-wider text-[11px]">
                Payment Method: Pay at Business Location
              </span>
              <span className="text-emerald-400/80 text-[11px]">
                No prepayment required. Payment is collected at the shop after detailing.
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 border-t border-neutral-850 flex items-center justify-end gap-3 bg-neutral-950">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
          >
            Edit Details
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="px-7 py-3 rounded-lg bg-electric hover:bg-electric-glow text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all shadow-glow-electric flex items-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-black" />
                <span>CONFIRMING...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4 text-black" />
                <span>CONFIRM APPOINTMENT</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
