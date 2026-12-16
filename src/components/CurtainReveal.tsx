import { useEffect, useState } from 'react';
import type { BrandConfig } from '../types/brand';
import { SmartImage } from './SmartImage';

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
    }, 600);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1780);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const handleSkip = () => {
    if (parting) return;
    setParting(true);
    window.setTimeout(onComplete, 950);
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
      className={`fixed inset-0 z-50 flex overflow-hidden select-none ${
        parting ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      {/* Left Silk Curtain */}
      <div
        className="relative h-full w-1/2"
        style={{
          backgroundColor: brand.theme.primaryDark,
          transform: parting ? 'translate3d(-100%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)',
          willChange: 'transform',
        }}
      >
        <SmartImage
          priority
          src={brand.curtainImage}
          alt=""
          className="h-full w-full object-cover object-left opacity-92"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, rgba(14,4,5,0.42) 0%, ${brand.theme.primary}70 72%, rgba(14,4,5,0.28) 100%)`,
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-2.5 md:w-4 border-l"
          style={{
            borderColor: `${brand.theme.accent}B0`,
            background: `repeating-linear-gradient(180deg, ${brand.theme.accent} 0px, ${brand.theme.accent} 5px, ${brand.theme.primaryDark} 5px, ${brand.theme.primaryDark} 11px)`,
            opacity: 0.85,
          }}
        />
      </div>

      {/* Right Silk Curtain */}
      <div
        className="relative h-full w-1/2"
        style={{
          backgroundColor: brand.theme.primaryDark,
          transform: parting ? 'translate3d(100%, 0, 0)' : 'translate3d(0, 0, 0)',
          transition: 'transform 1150ms cubic-bezier(0.76, 0, 0.24, 1)',
          willChange: 'transform',
        }}
      >
        <SmartImage
          priority
          src={brand.curtainImage}
          alt=""
          className="h-full w-full object-cover object-right opacity-92"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(270deg, rgba(14,4,5,0.42) 0%, ${brand.theme.primary}70 72%, rgba(14,4,5,0.28) 100%)`,
          }}
        />
        <div
          className="absolute inset-y-0 left-0 w-2.5 md:w-4 border-r"
          style={{
            borderColor: `${brand.theme.accent}B0`,
            background: `repeating-linear-gradient(180deg, ${brand.theme.accent} 0px, ${brand.theme.accent} 5px, ${brand.theme.primaryDark} 5px, ${brand.theme.primaryDark} 11px)`,
            opacity: 0.85,
          }}
        />
      </div>

      {/* Center Heritage Crest */}
      <div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{
          opacity: parting ? 0 : 1,
          transform: parting ? 'scale3d(1.06, 1.06, 1)' : 'scale3d(1, 1, 1)',
          transition: 'opacity 550ms ease-out, transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          className="px-10 py-7 border backdrop-blur-xs"
          style={{
            borderColor: `${brand.theme.accent}66`,
            backgroundColor: 'rgba(18, 5, 7, 0.52)',
          }}
        >
          <p
            className="font-wordmark text-4xl sm:text-6xl tracking-[0.28em] font-medium"
            style={{ color: '#F3E3C3' }}
          >
            {brand.name}
          </p>
          <p
            className="mt-2.5 text-[10px] sm:text-xs tracking-[0.38em] uppercase"
            style={{ color: '#D3B474' }}
          >
            {brand.originSubtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
