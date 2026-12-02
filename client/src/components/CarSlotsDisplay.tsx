import React from 'react';
import { SlotItem } from '../types/booking';
import { CarSlotItem } from './CarSlotItem';
import { AlertCircle, Info } from 'lucide-react';

interface CarSlotsDisplayProps {
  slots: SlotItem[];
  selectedSlot: SlotItem | null;
  onSelectSlot: (slot: SlotItem) => void;
  isFullyBooked: boolean;
  selectedDate: string;
}

export const CarSlotsDisplay: React.FC<CarSlotsDisplayProps> = ({
  slots,
  selectedSlot,
  onSelectSlot,
  isFullyBooked,
  selectedDate,
}) => {
  return (
    <div className="w-full">
      {/* Showroom Status Indicator */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-6 border-b border-white/5 gap-3">
        <div>
          <h3 className="text-sm font-display font-semibold uppercase tracking-widest text-gray-200">
            SHOWROOM SERVICE BAYS
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Select an available supercar bay to book your scheduled appointment
          </p>
        </div>

        {/* Status Legend */}
        <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-wider">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5 text-electric">
            <span className="w-2.5 h-2.5 rounded-full bg-electric shadow-[0_0_8px_rgba(0,210,255,0.8)]" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-500">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
            <span>Booked</span>
          </div>
        </div>
      </div>

      {/* Fully Booked Notice if all 5 are occupied */}
      {isFullyBooked && (
        <div className="mb-6 p-4 rounded-lg bg-red-950/40 border border-red-800/60 flex items-center gap-3 text-red-300">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400" />
          <div className="text-xs sm:text-sm">
            <p className="font-semibold">All 5 appointment slots are fully booked for {selectedDate}.</p>
            <p className="text-red-400/80 text-xs mt-0.5">Please select another upcoming date from the calendar above.</p>
          </div>
        </div>
      )}

      {/* The 5 Car Bays - Desktop 5 columns in 1 row, Tablets/Mobile responsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {slots.map((slot) => (
          <CarSlotItem
            key={slot.slotId}
            slot={slot}
            isSelected={selectedSlot?.slotId === slot.slotId}
            onSelect={onSelectSlot}
          />
        ))}
      </div>

      {/* Instructional helper below the cars */}
      <div className="mt-6 flex items-center justify-between text-xs text-gray-500 font-light px-1">
        <span className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-gray-400" />
          <span>Each vehicle receives a dedicated 90-minute bespoke detailing session</span>
        </span>
        <span className="font-mono text-gray-400">Asia/Kolkata (IST)</span>
      </div>
    </div>
  );
};
