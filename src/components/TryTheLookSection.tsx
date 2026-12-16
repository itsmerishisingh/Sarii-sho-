import { ArrowLeft, Check, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { formatINR } from '../data/presets';
import type { BrandConfig, CartItem, LookItem, StyledPiece } from '../types/brand';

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
    <section id="try-the-look" className="bg-white py-16 sm:py-24 border-b border-stone-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900">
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
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-stone-300 bg-stone-50 px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 transition cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all looks
            </button>
          )}
        </div>

        {/* OVERVIEW GRID — 6 Studio Models + Right Piece Swatch Strip */}
        {!activeLook ? (
          <div className="mt-10 flex items-stretch gap-4">
            <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
              {looks.map((look) => (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => onSelectLook(look.id)}
                  className="group relative flex flex-col items-center text-center cursor-pointer focus:outline-none"
                >
                  <div className="relative w-full aspect-[3/4.3] overflow-hidden rounded-2xl bg-white transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl border border-transparent group-hover:border-stone-200">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="h-full w-full object-contain object-bottom mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider uppercase text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-md"
                      style={{ backgroundColor: brand.theme.primary }}
                    >
                      Inspect Look
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-stone-900 line-clamp-1">
                    {look.title}
                  </p>
                  <p className="text-[11px] font-medium text-stone-500">
                    {formatINR(look.price)}
                  </p>
                </button>
              ))}
            </div>

            {/* Right-edge Miniature Styled Pieces Strip (seen in video) */}
            <div className="hidden xl:flex flex-col justify-center gap-3 pl-3 border-l border-stone-200/80 w-24 shrink-0">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-stone-400 text-center">
                Pieces
              </span>
              {looks[0]?.pieces.map((piece) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => onSelectLook(looks[0].id)}
                  title={`${piece.category}: ${piece.name}`}
                  className="group flex flex-col items-center gap-1 rounded-xl border border-stone-200 bg-stone-50/70 p-2 hover:border-stone-400 transition cursor-pointer"
                >
                  <span
                    className="h-6 w-6 rounded-full border border-black/10 shadow-xs"
                    style={{ backgroundColor: piece.swatchColor }}
                  />
                  <span className="text-[9px] font-medium text-stone-600 group-hover:text-stone-900">
                    {piece.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* DETAIL VIEW — Zoomed Model + Styled Pieces Stack */
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-stone-200/90 bg-stone-50/60 p-5 sm:p-8">
            {/* Left Quick Look Switcher */}
            <div className="lg:col-span-2 flex lg:flex-col gap-2.5 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
              {looks.map((l) => {
                const isSelected = l.id === activeLook.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onSelectLook(l.id)}
                    className={`flex items-center gap-2.5 rounded-xl p-1.5 text-left transition shrink-0 cursor-pointer border ${
                      isSelected
                        ? 'bg-white shadow-sm'
                        : 'bg-white/50 border-transparent hover:bg-white opacity-70 hover:opacity-100'
                    }`}
                    style={
                      isSelected ? { borderColor: brand.theme.primary } : undefined
                    }
                  >
                    <img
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
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl bg-white p-4 shadow-sm border border-stone-200/70">
                <img
                  src={activeLook.image}
                  alt={activeLook.title}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
                <span
                  className="absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white"
                  style={{ backgroundColor: brand.theme.primary }}
                >
                  {activeLook.moodTag}
                </span>
              </div>
            </div>

            {/* Right Styled Pieces Breakdown */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: brand.theme.primary }}
                >
                  {activeLook.weave}
                </p>
                <h3 className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold text-stone-900">
                  {activeLook.title}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {activeLook.description}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                  Styled Pieces in This Look
                </p>

                {activeLook.pieces.map((piece) => {
                  const isAdded = addedIds.has(piece.id);
                  return (
                    <div
                      key={piece.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-9 w-9 shrink-0 rounded-xl border border-black/10 shadow-inner"
                          style={{ backgroundColor: piece.swatchColor }}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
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
                        <span className="text-xs font-bold text-stone-900">
                          {formatINR(piece.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddPiece(activeLook, piece)}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white transition cursor-pointer"
                          style={{
                            backgroundColor: isAdded ? '#15803D' : brand.theme.primary,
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

              {/* Add Complete Look CTA */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200">
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-stone-500">
                    Complete Ensemble
                  </span>
                  <span className="text-lg font-bold text-stone-900">
                    {formatINR(completeLookTotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddCompleteLook(activeLook)}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wide text-white shadow-md transition hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: brand.theme.primary }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Add Complete Look
                  <ShoppingBag className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
