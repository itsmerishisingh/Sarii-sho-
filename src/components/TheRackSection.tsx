import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/presets';
import type { BrandConfig, CartItem } from '../types/brand';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface TheRackSectionProps {
  brand: BrandConfig;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export function TheRackSection({ brand, onAddToCart }: TheRackSectionProps) {
  const items = brand.theRack.items;
  const [activeIndex, setActiveIndex] = useState(1);

  const safeIndex = Math.min(activeIndex, items.length - 1);
  const current = items[safeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="the-rack"
      className="bg-white py-16 sm:py-24 border-b border-stone-900/8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-stone-900">
            {brand.theRack.heading}
          </h2>
          <p className="mt-2 text-sm text-stone-600">{brand.theRack.subheading}</p>
        </Reveal>

        <div className="relative mt-12">
          {/* Brushed Antique Brass Garment Rail */}
          <div className="relative mx-auto max-w-5xl">
            <div
              className="h-2 w-full rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, #D4BE92 0%, #967437 55%, #5C4319 100%)',
              }}
            />
            <div className="absolute -left-1.5 -top-1 h-4 w-4 rounded-full bg-stone-900 border border-[#C6A769]/70" />
            <div className="absolute -right-1.5 -top-1 h-4 w-4 rounded-full bg-stone-900 border border-[#C6A769]/70" />
          </div>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous saree on rail"
            className="absolute left-0 sm:left-4 top-[42%] -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-stone-300/90 bg-white/95 text-stone-800 shadow-sm hover:border-stone-500 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next saree on rail"
            className="absolute right-0 sm:right-4 top-[42%] -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-stone-300/90 bg-white/95 text-stone-800 shadow-sm hover:border-stone-500 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Hanging Silk Sarees */}
          <div className="-mt-2.5 flex items-start justify-center gap-2 sm:gap-5 px-8 py-4">
            {items.map((item, idx) => {
              const distance = Math.abs(idx - safeIndex);
              const isCenter = idx === safeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex flex-col items-center cursor-pointer focus:outline-none ${
                    isCenter
                      ? 'z-10 w-52 sm:w-64'
                      : distance === 1
                      ? 'w-32 sm:w-44 hover:opacity-80'
                      : 'hidden md:flex w-28 sm:w-36 hover:opacity-55'
                  }`}
                  style={{
                    transform: isCenter
                      ? 'scale3d(1, 1, 1) translate3d(0, 0, 0)'
                      : distance === 1
                      ? 'scale3d(0.88, 0.88, 1) translate3d(0, 6px, 0)'
                      : 'scale3d(0.76, 0.76, 1) translate3d(0, 12px, 0)',
                    opacity: isCenter ? 1 : distance === 1 ? 0.52 : 0.28,
                    transition:
                      'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease',
                  }}
                >
                  <div className="relative w-full aspect-[3/3.9] bg-transparent">
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain object-top mix-blend-multiply drop-shadow-[0_14px_18px_rgba(23,19,17,0.12)]"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {current && (
            <div key={current.id} className="mt-4 mx-auto max-w-md text-center animate-fade-rise">
              <span
                className="inline-block rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
                style={{
                  backgroundColor: '#EFE9DD',
                  color: brand.theme.primaryDark,
                }}
              >
                {current.colorTag} · {current.lengthInfo}
              </span>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-stone-900">
                {current.name}
              </h3>
              <p className="mt-1 text-xs text-stone-500">{current.weave}</p>
              <p className="mt-2 text-lg font-semibold text-stone-900">
                {formatINR(current.price)}
              </p>

              {/* Rail Dots */}
              <div className="mt-3 flex items-center justify-center gap-1.5">
                {items.map((it, idx) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select ${it.name}`}
                    className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      width: idx === safeIndex ? '1.5rem' : '0.375rem',
                      backgroundColor:
                        idx === safeIndex ? brand.theme.primary : '#D6D0C4',
                    }}
                  />
                ))}
              </div>

              <div className="mt-5 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      id: current.id,
                      name: current.name,
                      subtitle: current.weave,
                      price: current.price,
                      image: current.image,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full px-7 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-opacity hover:opacity-92 cursor-pointer"
                  style={{ backgroundColor: brand.theme.primary }}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add to Bag
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
