import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/presets';
import type { BrandConfig, CartItem } from '../types/brand';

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
    <section id="the-rack" className="bg-white py-16 sm:py-24 border-b border-stone-200/70 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900">
            {brand.theRack.heading}
          </h2>
          <p className="mt-2 text-sm text-stone-600">{brand.theRack.subheading}</p>
        </div>

        {/* Garment Rail Container */}
        <div className="relative mt-12">
          {/* Brushed Brass & Walnut Rail Bar */}
          <div className="relative mx-auto max-w-5xl">
            <div
              className="h-2.5 w-full rounded-full shadow-sm"
              style={{
                background:
                  'linear-gradient(180deg, #D9C398 0%, #9E7B3B 55%, #6A4E1F 100%)',
              }}
            />
            {/* Rail End Caps */}
            <div className="absolute -left-2 -top-1 h-4.5 w-4.5 rounded-full bg-stone-800 border border-amber-300/60" />
            <div className="absolute -right-2 -top-1 h-4.5 w-4.5 rounded-full bg-stone-800 border border-amber-300/60" />
          </div>

          {/* Left / Right Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous saree on rail"
            className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white/95 text-stone-800 shadow-md hover:bg-stone-50 transition cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next saree on rail"
            className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white/95 text-stone-800 shadow-md hover:bg-stone-50 transition cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Hanging Silk Sarees */}
          <div className="-mt-3 flex items-start justify-center gap-2 sm:gap-5 px-8 py-4">
            {items.map((item, idx) => {
              const distance = Math.abs(idx - safeIndex);
              const isCenter = idx === safeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex flex-col items-center transition-all duration-500 cursor-pointer focus:outline-none ${
                    isCenter
                      ? 'z-10 w-52 sm:w-64 scale-100 opacity-100'
                      : distance === 1
                      ? 'w-32 sm:w-44 scale-90 opacity-55 hover:opacity-80'
                      : 'hidden md:flex w-28 sm:w-36 scale-80 opacity-30 hover:opacity-55'
                  }`}
                >
                  <div className="relative w-full aspect-[3/3.9] bg-transparent">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain object-top mix-blend-multiply drop-shadow-md"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Silk Card Details */}
          {current && (
            <div className="mt-4 mx-auto max-w-md text-center">
              <span
                className="inline-block rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em]"
                style={{
                  backgroundColor: `${brand.theme.accent}25`,
                  color: brand.theme.primaryDark,
                }}
              >
                {current.colorTag} · {current.lengthInfo}
              </span>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-stone-900">
                {current.name}
              </h3>
              <p className="mt-1 text-xs text-stone-500">{current.weave}</p>
              <p className="mt-2 text-lg font-bold text-stone-900">
                {formatINR(current.price)}
              </p>

              <div className="mt-4 flex items-center justify-center gap-3">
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
                  className="inline-flex items-center gap-2 rounded-full px-7 py-2.5 text-xs font-bold tracking-[0.16em] uppercase text-white shadow-md transition hover:opacity-95 cursor-pointer"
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
