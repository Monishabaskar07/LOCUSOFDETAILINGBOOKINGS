import React, { useRef, useEffect, useState } from 'react';
import { Play } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isAutoplayBlocked, setIsAutoplayBlocked] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsAutoplayBlocked(false);
        })
        .catch((err) => {
          console.warn('[Hero Video] Autoplay prevented by browser:', err);
          setIsAutoplayBlocked(true);
        });
    }
  }, []);

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video
        .play()
        .then(() => setIsAutoplayBlocked(false))
        .catch((e) => console.error('Manual play error:', e));
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full mt-[86px] sm:mt-[94px] h-[calc(100svh-86px)] sm:h-[calc(100svh-94px)] min-h-[580px] max-h-[1100px] overflow-hidden bg-black select-none flex items-center justify-center"
    >
      {/* 1. FULL-WIDTH EDGE-TO-EDGE CINEMATIC HERO VIDEO (ORIGINAL FULL COVER PRESENTATION) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          src="/videos/Video%20Project%202.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-position-[55%_50%] pointer-events-none"
          onEnded={(e) => {
            e.currentTarget.pause();
          }}
        />

        {/* 2. SUBTLE CINEMATIC DARK OVERLAY & EDGE BLENDING */}
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 via-black/20 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
      </div>

      {/* 3. AUTOPLAY BLOCKED FALLBACK OVERLAY */}
      {isAutoplayBlocked && (
        <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
          <button
            onClick={handleManualPlay}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>PLAY CINEMATIC REVEAL</span>
          </button>
          <p className="text-xs text-gray-400 tracking-wider">Click to play cinematic reveal</p>
        </div>
      )}

      {/* 4. HERO CONTENT (ALIGNED SLIGHTLY UP TOWARDS THE CENTRE) */}
      <div className="absolute inset-x-0 bottom-16 sm:bottom-24 md:bottom-28 lg:bottom-32 z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center">
        {/* Small Tagline above main heading */}
        <span className="text-xs sm:text-sm uppercase tracking-[0.32em] sm:tracking-[0.38em] text-gray-300 font-medium mb-3 sm:mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
          THE BEST DETAILING FOR YOUR CAR
        </span>

        {/* Main Heading */}
        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] mb-6 sm:mb-8">
          YOUR CAR. <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-400">OUR CRAFT.</span>
        </h1>

        {/* Let's connect button: transparent normally, full white when touched/hovered */}
        <button
          onClick={scrollToContact}
          className="px-8 py-3.5 sm:px-9 sm:py-4 rounded-full bg-transparent text-white border border-white font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 active:bg-white active:text-black active:scale-95 shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:shadow-[0_4px_25px_rgba(255,255,255,0.35)] flex items-center gap-1.5 cursor-pointer group"
        >
          <span>Let's connect</span>
          <span className="text-sm font-bold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
        </button>
      </div>
    </section>
  );
};
