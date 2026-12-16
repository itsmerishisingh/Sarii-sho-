import { useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/presets';
import type { BrandConfig, CartItem } from '../types/brand';

interface PickASilkSectionProps {
  brand: BrandConfig;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export function PickASilkSection({ brand, onAddToCart }: PickASilkSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="pick-a-silk"
      className="py-16 sm:py-24 border-b border-stone-200/70"
      style={{ backgroundColor: brand.theme.surface }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p
              className="text-[11px] font-semibold tracking-[0.3em] uppercase"
              style={{ color: brand.theme.primary }}
            >
              SIGNATURE COLLECTION
            </p>
            <h2 className="mt-1 font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900">
              {brand.pickASilk.heading}
            </h2>
            <p className="mt-1.5 text-sm text-stone-600">{brand.pickASilk.subheading}</p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Scroll silks left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 hover:bg-stone-100 transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Scroll silks right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 hover:bg-stone-100 transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Poster Card Carousel */}
        <div
          ref={scrollRef}
          className="mt-10 flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
        >
          {brand.pickASilk.items.map((item) => (
            <article
              key={item.id}
              className="group relative flex w-[235px] sm:w-[255px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl p-4 shadow-md transition-transform duration-300 hover:-translate-y-1.5"
              style={{ backgroundColor: item.cardBg, color: item.textColor }}
            >
              {/* Bold Poster Headline */}
              <div className="text-center pt-1 pb-2 leading-[0.95]">
                <span className="block font-wordmark text-xl sm:text-2xl font-bold tracking-wider uppercase">
                  {item.line1}
                </span>
                <span className="block font-wordmark text-xl sm:text-2xl font-bold tracking-wider uppercase">
                  {item.line2}
                </span>
              </div>

              {/* Framed Saree Portrait */}
              <div className="relative mx-auto my-2 h-64 w-full overflow-hidden rounded-xl bg-white shadow-inner">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Footer Price + Add to Bag */}
              <div className="mt-2 flex items-center justify-between gap-2 pt-1">
                <div>
                  <p className="text-[10px] uppercase tracking-wider opacity-85 line-clamp-1">
                    {item.weave}
                  </p>
                  <p className="text-sm font-bold tracking-tight">
                    {formatINR(item.price)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      id: item.id,
                      name: item.title,
                      subtitle: item.weave,
                      price: item.price,
                      image: item.image,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-stone-900 shadow-sm transition hover:bg-white cursor-pointer"
                >
                  <ShoppingBag className="h-3 w-3" />
                  Add
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
