import React from 'react';
import { SlotStatus } from '../types/booking';

interface CarSilhouetteSvgProps {
  status: SlotStatus;
  slotNumber?: number;
}

export const CarSilhouetteSvg: React.FC<CarSilhouetteSvgProps> = ({ status }) => {
  const isAvailable = status === 'AVAILABLE';
  const isSelected = status === 'SELECTED';
  const isBooked = status === 'BOOKED';

  const strokeColor = isSelected
    ? '#00d2ff'
    : isAvailable
    ? '#22c55e'
    : '#4b5563';

  const glowColor = isSelected
    ? 'rgba(0, 210, 255, 0.7)'
    : isAvailable
    ? 'rgba(34, 197, 94, 0.5)'
    : 'rgba(239, 68, 68, 0.2)';

  const fillColor = isSelected
    ? '#0a1622'
    : isAvailable
    ? '#09150d'
    : '#0f0f10';

  const glassFill = isSelected
    ? 'rgba(0, 210, 255, 0.22)'
    : isAvailable
    ? 'rgba(34, 197, 94, 0.18)'
    : 'rgba(50, 50, 50, 0.4)';

  const lightColor = isSelected
    ? '#00e5ff'
    : isAvailable
    ? '#4ade80'
    : '#ef4444';

  return (
    <div className="relative w-full flex items-center justify-center p-2 select-none">
      {/* Dynamic Underglow Floor Effect */}
      <div
        className="absolute inset-0 rounded-3xl transition-all duration-500 pointer-events-none"
        style={{
          background: isSelected
            ? 'radial-gradient(ellipse at center, rgba(0, 210, 255, 0.28) 0%, rgba(0, 210, 255, 0.05) 50%, transparent 75%)'
            : isAvailable
            ? 'radial-gradient(ellipse at center, rgba(34, 197, 94, 0.18) 0%, rgba(34, 197, 94, 0.03) 50%, transparent 75%)'
            : 'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.1) 0%, transparent 60%)',
        }}
      />

      <svg
        viewBox="0 0 160 320"
        className="w-28 sm:w-32 md:w-36 h-auto drop-shadow-md transition-all duration-300 transform group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id={`glow-${status}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 4 Tires Inset Under Fenders */}
        <rect x="18" y="55" width="12" height="42" rx="4" fill="#141414" stroke="#222" strokeWidth="1" />
        <rect x="130" y="55" width="12" height="42" rx="4" fill="#141414" stroke="#222" strokeWidth="1" />
        <rect x="16" y="210" width="14" height="48" rx="4" fill="#141414" stroke="#222" strokeWidth="1" />
        <rect x="130" y="210" width="14" height="48" rx="4" fill="#141414" stroke="#222" strokeWidth="1" />

        {/* Main Aerodynamic Outer Monocoque Body Shell */}
        <path
          d="M 80 14 
             C 65 14, 48 20, 38 32 
             C 32 39, 28 48, 27 62 
             C 26 78, 29 96, 33 108 
             C 35 114, 34 122, 33 132 
             C 32 144, 31 160, 31 176 
             C 31 190, 33 200, 31 214 
             C 28 228, 24 242, 26 256 
             C 28 270, 35 285, 46 295 
             C 56 304, 68 308, 80 308 
             C 92 308, 104 304, 114 295 
             C 125 285, 132 270, 134 256 
             C 136 242, 132 228, 129 214 
             C 127 200, 129 190, 129 176 
             C 129 160, 128 144, 127 132 
             C 126 122, 125 114, 127 108 
             C 131 96, 134 78, 133 62 
             C 132 48, 128 39, 122 32 
             C 112 20, 95 14, 80 14 Z"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={isSelected ? '2.5' : '1.8'}
          style={{
            filter: isSelected || isAvailable ? `drop-shadow(0 0 6px ${glowColor})` : undefined,
          }}
        />

        {/* Front Splitter Wings */}
        <path d="M 50 20 L 80 23 L 110 20" stroke={strokeColor} strokeWidth="1.2" opacity="0.7" />
        <path d="M 68 18 L 80 15 L 92 18" stroke={strokeColor} strokeWidth="1.5" />

        {/* Sculpted Hood Recesses & Aerodynamic Vents */}
        <path d="M 56 38 C 65 52, 65 72, 60 84" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.6" />
        <path d="M 104 38 C 95 52, 95 72, 100 84" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.6" />
        <path d="M 72 45 L 80 36 L 88 45" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.8" />

        {/* Dual Signature Supercar Headlights */}
        <path
          d="M 37 36 C 40 44, 46 54, 52 58 L 47 62 C 41 55, 36 46, 34 38 Z"
          fill={lightColor}
          opacity={isBooked ? 0.3 : 0.95}
        />
        <path
          d="M 123 36 C 120 44, 114 54, 108 58 L 113 62 C 119 55, 124 46, 126 38 Z"
          fill={lightColor}
          opacity={isBooked ? 0.3 : 0.95}
        />

        {/* Side Mirrors */}
        <path d="M 28 106 L 16 102 C 14 100, 15 97, 18 97 L 31 101" fill="#181818" stroke={strokeColor} strokeWidth="1.2" />
        <path d="M 132 106 L 144 102 C 146 100, 145 97, 142 97 L 129 101" fill="#181818" stroke={strokeColor} strokeWidth="1.2" />

        {/* Windshield & Canopy */}
        <path
          d="M 43 102 
             C 47 92, 60 88, 80 88 
             C 100 88, 113 92, 117 102 
             L 112 145 
             C 102 148, 58 148, 48 145 Z"
          fill={glassFill}
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeOpacity="0.85"
        />

        {/* Cabin Roofline */}
        <rect x="52" y="140" width="56" height="38" rx="6" fill="#0d0d0e" stroke={strokeColor} strokeWidth="1" strokeOpacity="0.6" />

        {/* Mid-Engine Louver / Rear Glass Hatch */}
        <path
          d="M 50 182 
             L 110 182 
             L 106 230 
             C 96 234, 64 234, 54 230 Z"
          fill={glassFill}
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
        <line x1="56" y1="194" x2="104" y2="194" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="59" y1="206" x2="101" y2="206" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="63" y1="218" x2="97" y2="218" stroke={strokeColor} strokeWidth="1.2" strokeOpacity="0.6" />

        {/* Rear Aerodynamic Haunches & Diffuser */}
        <path d="M 38 274 C 52 282, 108 282, 122 274" stroke={strokeColor} strokeWidth="1.5" strokeOpacity="0.7" />

        {/* Dual Exhaust Pipes */}
        <ellipse cx="73" cy="298" rx="4" ry="2.5" fill="#101010" stroke={strokeColor} strokeWidth="1" />
        <ellipse cx="87" cy="298" rx="4" ry="2.5" fill="#101010" stroke={strokeColor} strokeWidth="1" />

        {/* Rear LED Taillight Blade */}
        <path
          d="M 44 286 C 60 292, 100 292, 116 286"
          stroke={lightColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          style={{
            filter: isSelected || isAvailable ? `drop-shadow(0 0 5px ${lightColor})` : undefined,
          }}
        />

        {/* Rear Diffuser Vertical Fins */}
        <line x1="64" y1="300" x2="64" y2="307" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="80" y1="301" x2="80" y2="308" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="96" y1="300" x2="96" y2="307" stroke={strokeColor} strokeWidth="1.2" />
      </svg>
    </div>
  );
};
