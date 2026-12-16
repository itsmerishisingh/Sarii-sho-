import { useEffect, useState } from 'react';
import type { BrandConfig } from '../types/brand';

interface CurtainRevealProps {
  brand: BrandConfig;
  isOpen: boolean;
  onComplete: () => void;
}

export function CurtainReveal({ brand, isOpen, onComplete }: CurtainRevealProps) {
  const [parting, setParting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setParting(false);
    const startTimer = window.setTimeout(() => {
      setParting(true);
    }, 950);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2300);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const handleSkip = () => {
    setParting(true);
    window.setTimeout(onComplete, 900);
  };

  return (
    <div
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      aria-label="Enter boutique"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleSkip();
      }}
      className="fixed inset-0 z-50 flex overflow-hidden cursor-pointer select-none"
    >
      {/* Left Silk Curtain */}
      <div
        className={`relative h-full w-1/2 transition-transform duration-[1350ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          parting ? '-translate-x-full' : 'translate-x-0'
        }`}
        style={{ backgroundColor: brand.theme.primaryDark }}
      >
        <img
          src={brand.curtainImage}
          alt=""
          className="h-full w-full object-cover object-left opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, rgba(0,0,0,0.35) 0%, ${brand.theme.primary}88 70%, rgba(0,0,0,0.25) 100%)`,
          }}
        />
        {/* Vertical Zari Trim */}
        <div
          className="absolute inset-y-0 right-0 w-3 md:w-5 border-l-2"
          style={{
            borderColor: brand.theme.accent,
            background: `repeating-linear-gradient(180deg, ${brand.theme.accent} 0px, ${brand.theme.accent} 6px, ${brand.theme.primaryDark} 6px, ${brand.theme.primaryDark} 12px)`,
            opacity: 0.9,
          }}
        />
      </div>

      {/* Right Silk Curtain */}
      <div
        className={`relative h-full w-1/2 transition-transform duration-[1350ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          parting ? 'translate-x-full' : 'translate-x-0'
        }`}
        style={{ backgroundColor: brand.theme.primaryDark }}
      >
        <img
          src={brand.curtainImage}
          alt=""
          className="h-full w-full object-cover object-right opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(270deg, rgba(0,0,0,0.35) 0%, ${brand.theme.primary}88 70%, rgba(0,0,0,0.25) 100%)`,
          }}
        />
        {/* Vertical Zari Trim */}
        <div
          className="absolute inset-y-0 left-0 w-3 md:w-5 border-r-2"
          style={{
            borderColor: brand.theme.accent,
            background: `repeating-linear-gradient(180deg, ${brand.theme.accent} 0px, ${brand.theme.accent} 6px, ${brand.theme.primaryDark} 6px, ${brand.theme.primaryDark} 12px)`,
            opacity: 0.9,
          }}
        />
      </div>

      {/* Center Heritage Crest */}
      <div
        className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ${
          parting ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
        }`}
      >
        <div
          className="px-8 py-6 rounded-sm backdrop-blur-xs border"
          style={{
            borderColor: `${brand.theme.accent}66`,
            backgroundColor: 'rgba(18, 6, 8, 0.45)',
          }}
        >
          <p
            className="font-wordmark text-3xl sm:text-5xl md:text-6xl tracking-[0.26em] font-semibold"
            style={{ color: '#F7E7B4' }}
          >
            {brand.name}
          </p>
          <p
            className="mt-2 text-[11px] sm:text-xs tracking-[0.4em] uppercase"
            style={{ color: brand.theme.accent }}
          >
            {brand.originSubtitle}
          </p>
          <p className="mt-4 text-[10px] tracking-[0.28em] uppercase text-white/70">
            Tap anywhere to enter
          </p>
        </div>
      </div>
    </div>
  );
}
