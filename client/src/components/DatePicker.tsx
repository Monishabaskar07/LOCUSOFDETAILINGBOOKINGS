import React, { useMemo } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';

interface DatePickerProps {
  selectedDate: string; // YYYY-MM-DD
  onDateChange: (date: string) => void;
  minDate: string; // YYYY-MM-DD
}

export const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onDateChange, minDate }) => {
  const upcomingDays = useMemo(() => {
    const list: { dateStr: string; dayName: string; dayNumber: string; monthName: string; isToday: boolean }[] = [];
    const base = new Date(minDate + 'T00:00:00');

    for (let i = 0; i < 14; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;

      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNumber = String(d.getDate());
      const monthName = d.toLocaleDateString('en-US', { month: 'short' });

      list.push({
        dateStr,
        dayName,
        dayNumber,
        monthName,
        isToday: i === 0,
      });
    }
    return list;
  }, [minDate]);

  return (
    <div className="w-full mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <label className="block text-xs uppercase tracking-[0.2em] font-semibold text-gray-300">
            APPOINTMENT DATE
          </label>
          <span className="text-xs text-gray-400">Select an upcoming service day</span>
        </div>

        {/* Standard native date selector fallback / direct chooser */}
        <div className="relative inline-flex items-center">
          <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-700 hover:border-gray-500 rounded-lg px-3 py-2 text-xs transition-colors">
            <CalendarIcon className="w-4 h-4 text-electric" />
            <span className="text-gray-300 font-mono">{selectedDate}</span>
            <input
              type="date"
              min={minDate}
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value) {
                  onDateChange(e.target.value);
                }
              }}
              className="absolute inset-0 opacity-0 cursor-pointer w-full"
            />
          </div>
        </div>
      </div>

      {/* Horizontal Interactive Date Carousel / Strip */}
      <div className="relative">
        <div className="flex items-center gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none scroll-smooth">
          {upcomingDays.map((item) => {
            const isSelected = item.dateStr === selectedDate;

            return (
              <button
                key={item.dateStr}
                type="button"
                onClick={() => onDateChange(item.dateStr)}
                className={`flex-shrink-0 flex flex-col items-center justify-center w-16 sm:w-20 py-3 rounded-xl border transition-all duration-200 select-none ${
                  isSelected
                    ? 'bg-electric-dark/20 border-electric shadow-[0_0_15px_rgba(0,210,255,0.35)] text-white scale-[1.04]'
                    : 'bg-neutral-950 border-neutral-800 text-gray-400 hover:border-neutral-600 hover:text-gray-200 hover:bg-neutral-900'
                }`}
              >
                <span className={`text-[10px] uppercase tracking-wider font-semibold ${isSelected ? 'text-electric' : 'text-gray-400'}`}>
                  {item.isToday ? 'TODAY' : item.dayName}
                </span>
                <span className={`text-lg sm:text-xl font-display font-bold mt-0.5 ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                  {item.dayNumber}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400">
                  {item.monthName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
