import React from 'react';
import { SlotItem, SlotStatus } from '../types/booking';
import { CarSilhouetteSvg } from './CarSilhouetteSvg';
import { Clock, CheckCircle2, Lock, Sparkles } from 'lucide-react';

interface CarSlotItemProps {
  slot: SlotItem;
  isSelected: boolean;
  onSelect: (slot: SlotItem) => void;
}

export const CarSlotItem: React.FC<CarSlotItemProps> = ({ slot, isSelected, onSelect }) => {
  const isBooked = slot.status === 'BOOKED';
  const effectiveStatus: SlotStatus = isBooked ? 'BOOKED' : isSelected ? 'SELECTED' : 'AVAILABLE';

  const handleClick = () => {
    if (!isBooked) {
      onSelect(slot);
    }
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={isBooked ? -1 : 0}
      onKeyDown={(e) => {
        if (!isBooked && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect(slot);
        }
      }}
      className={`group relative flex flex-col items-center justify-between p-4 rounded-xl transition-all duration-300 border select-none ${
        isBooked
          ? 'bg-neutral-950/60 border-neutral-800/80 opacity-60 cursor-not-allowed'
          : isSelected
          ? 'bg-gradient-to-b from-[#0a1826] to-[#04090f] border-electric shadow-[0_0_30px_rgba(0,210,255,0.35)] scale-[1.03] cursor-pointer z-10'
          : 'bg-neutral-950/90 border-neutral-800 hover:border-emerald-500/60 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:scale-[1.015] cursor-pointer'
      }`}
    >
      {/* Top Slot Header: Slot Number & Status Pill */}
      <div className="w-full flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 font-bold">
            SLOT {slot.slotId}
          </span>
        </div>

        {/* Status Badge */}
        {isBooked ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-red-950/60 text-red-400 border border-red-800/60">
            <Lock className="w-2.5 h-2.5" />
            <span>BOOKED</span>
          </span>
        ) : isSelected ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-electric/20 text-electric border border-electric/60 shadow-[0_0_8px_rgba(0,210,255,0.4)] animate-pulse">
            <Sparkles className="w-2.5 h-2.5 text-electric" />
            <span>SELECTED</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-emerald-950/60 text-emerald-400 border border-emerald-700/60">
            <CheckCircle2 className="w-2.5 h-2.5" />
            <span>AVAILABLE</span>
          </span>
        )}
      </div>

      {/* Center: Custom Top-Down Supercar Silhouette */}
      <div className="my-1 py-1 w-full flex justify-center">
        <CarSilhouetteSvg status={effectiveStatus} slotNumber={slot.slotId} />
      </div>

      {/* Bottom Timing Display */}
      <div className="w-full mt-2 pt-2 border-t border-white/5 flex flex-col items-center text-center">
        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white">
          <Clock className={`w-3.5 h-3.5 ${isSelected ? 'text-electric' : isBooked ? 'text-gray-500' : 'text-emerald-400'}`} />
          <span className="text-sm font-display tracking-wide">{slot.time}</span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-0.5">
          {slot.period === 'morning' ? 'Morning Slot' : 'Afternoon Slot'}
        </span>
      </div>

      {/* Selection Glow Indicator Arrow for Desktop */}
      {isSelected && (
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-electric rotate-45 transform rounded-sm shadow-glow-electric pointer-events-none" />
      )}
    </div>
  );
};
