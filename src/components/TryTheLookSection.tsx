import { ArrowLeft, Check, Plus, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/presets';
import type { BrandConfig, CartItem, LookItem, StyledPiece } from '../types/brand';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface TryTheLookSectionProps {
  brand: BrandConfig;
  selectedLookId: string | null;
  onSelectLook: (lookId: string | null) => void;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  addedIds: Set<string>;
}

export function TryTheLookSection({
  brand,
  selectedLookId,
  onSelectLook,
  onAddToCart,
  addedIds,
}: TryTheLookSectionProps) {
  const looks = brand.tryTheLook.looks;
  const activeLook: LookItem | undefined = looks.find((l) => l.id === selectedLookId);

  const handleAddPiece = (look: LookItem, piece: StyledPiece) => {
    onAddToCart({
      id: piece.id,
      name: piece.name,
      subtitle: `${piece.category} · ${look.title}`,
      price: piece.price,
      image: piece.category === 'Saree' ? look.image : undefined,
      swatchColor: piece.swatchColor,
    });
  };

  const handleAddCompleteLook = (look: LookItem) => {
    look.pieces.forEach((piece) => handleAddPiece(look, piece));
  };

  const completeLookTotal = activeLook
    ? activeLook.pieces.reduce((sum, p) => sum + p.price, 0)
    : 0;

  return (
    <section id="try-the-look" className="bg-white py-16 sm:py-24 border-b border-stone-900/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-stone-900">
              {brand.tryTheLook.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-stone-600">
              {brand.tryTheLook.subheading}
            </p>
          </div>

          {activeLook && (
            <button
              type="button"
              onClick={() => onSelectLook(null)}
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-stone-300 bg-[#FAF8F4] px-4 py-2 text-xs font-medium text-stone-800 hover:border-stone-500 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all looks
            </button>
          )}
        </Reveal>

        {!activeLook ? (
          <div className="mt-10 flex items-stretch gap-4">
            <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
              {looks.map((look, idx) => (
                <Reveal key={look.id} delayMs={idx * 55}>
                  <button
                    type="button"
                    onClick={() => onSelectLook(look.id)}
                    className="group relative w-full flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <div className="relative w-full aspect-[3/4.3] overflow-hidden rounded-2xl bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:shadow-[0_20px_38px_-20px_rgba(23,19,17,0.28)] border border-transparent group-hover:border-stone-200/80">
                      <SmartImage
                        src={look.image}
                        alt={look.title}
                        className="h-full w-full object-contain object-bottom mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                      <span
                        className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-sm"
                        style={{ backgroundColor: brand.theme.primary }}
                      >
                        View Pieces
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-stone-900 line-clamp-1">
                      {look.title}
                    </p>
                    <p className="text-[11px] font-medium text-stone-500">
                      {formatINR(look.price)}
                    </p>
                  </button>
                </Reveal>
              ))}
            </div>

            {/* Subtle Styled Pieces Strip */}
            <div className="hidden xl:flex flex-col justify-center gap-3 pl-4 border-l border-stone-200/80 w-24 shrink-0">
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-stone-400 text-center">
                Styled
              </span>
              {looks[0]?.pieces.map((piece) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => onSelectLook(looks[0].id)}
                  title={`${piece.category}: ${piece.name}`}
                  className="group flex flex-col items-center gap-1.5 rounded-xl border border-stone-200/80 bg-[#FAF8F4] p-2 hover:border-stone-400 transition-colors cursor-pointer"
                >
                  <span
                    className="h-5 w-5 rounded-full border border-black/10"
                    style={{ backgroundColor: piece.swatchColor }}
                  />
                  <span className="text-[9px] font-medium text-stone-600 group-hover:text-stone-950">
                    {piece.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            key={activeLook.id}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-stone-200/90 bg-[#FAF8F4] p-5 sm:p-8 animate-fade-rise"
          >
            {/* Left Look Switcher */}
            <div className="lg:col-span-2 flex lg:flex-col gap-2.5 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
              {looks.map((l) => {
                const isSelected = l.id === activeLook.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onSelectLook(l.id)}
                    className={`flex items-center gap-2.5 rounded-xl p-1.5 text-left transition-all duration-300 shrink-0 cursor-pointer border ${
                      isSelected
                        ? 'bg-white shadow-xs'
                        : 'bg-white/60 border-transparent hover:bg-white opacity-70 hover:opacity-100'
                    }`}
                    style={
                      isSelected ? { borderColor: brand.theme.primary } : undefined
                    }
                  >
                    <SmartImage
                      src={l.image}
                      alt={l.title}
                      className="h-14 w-11 rounded-lg object-cover object-top bg-white"
                    />
                    <div className="hidden lg:block min-w-0 pr-1">
                      <p className="text-[11px] font-semibold text-stone-900 truncate">
                        {l.title}
                      </p>
                      <p className="text-[10px] text-stone-500">{formatINR(l.price)}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Center Zoomed Portrait */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl bg-white p-4 shadow-xs border border-stone-200/70">
                <SmartImage
                  priority
                  key={activeLook.image}
                  src={activeLook.image}
                  alt={activeLook.title}
                  className="h-full w-full object-contain mix-blend-multiply animate-fade-rise"
                />
                <span
                  className="absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white"
                  style={{ backgroundColor: brand.theme.primary }}
                >
                  {activeLook.moodTag}
                </span>
              </div>
            </div>

            {/* Right Styled Pieces Stack */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: brand.theme.primary }}
                >
                  {activeLook.weave}
                </p>
                <h3 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-medium text-stone-900">
                  {activeLook.title}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {activeLook.description}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                  Curated Pieces
                </p>

                {activeLook.pieces.map((piece) => {
                  const isAdded = addedIds.has(piece.id);
                  return (
                    <div
                      key={piece.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white px-4 py-3 transition-colors hover:border-stone-300"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-8 w-8 shrink-0 rounded-full border border-black/10"
                          style={{ backgroundColor: piece.swatchColor }}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">
                              {piece.category}
                            </span>
                            <span className="text-xs font-semibold text-stone-900 truncate">
                              {piece.name}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-500 truncate">{piece.note}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-semibold text-stone-900">
                          {formatINR(piece.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddPiece(activeLook, piece)}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white transition-all duration-200 cursor-pointer"
                          style={{
                            backgroundColor: isAdded ? '#1F5C3A' : brand.theme.primary,
                          }}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3 w-3" /> Added
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3" /> Add
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-stone-500">
                    Complete Ensemble
                  </span>
                  <span className="text-lg font-semibold text-stone-900">
                    {formatINR(completeLookTotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddCompleteLook(activeLook)}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-opacity hover:opacity-92 cursor-pointer"
                  style={{ backgroundColor: brand.theme.primary }}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add Complete Look
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
