import type { BrandConfig } from '../types/brand';

interface MoodsSectionProps {
  brand: BrandConfig;
  onSelectMood: (moodTag: string) => void;
}

export function MoodsSection({ brand, onSelectMood }: MoodsSectionProps) {
  return (
    <section
      id="moods"
      className="relative py-16 sm:py-24 border-b border-stone-200/70"
      style={{ backgroundColor: brand.theme.surface }}
    >
      {/* Decorative Zari Top Strip */}
      <div
        className="mx-auto mb-10 h-1 w-28 rounded-full opacity-80"
        style={{
          background: `linear-gradient(90deg, transparent, ${brand.theme.accent}, ${brand.theme.primary}, ${brand.theme.accent}, transparent)`,
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-[11px] font-semibold tracking-[0.32em] uppercase"
            style={{ color: brand.theme.primary }}
          >
            {brand.moodsSection.eyebrow}
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-semibold tracking-tight text-stone-900">
            {brand.moodsSection.heading}
          </h2>
        </div>

        {/* Six Arched Cards */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 sm:gap-5">
          {brand.moodsSection.items.map((mood) => (
            <button
              key={mood.id}
              type="button"
              onClick={() => onSelectMood(mood.filterTag)}
              className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
            >
              {/* Arch Frame */}
              <div
                className="relative w-full aspect-[3/4.6] rounded-t-full rounded-b-xl p-1.5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl bg-white"
                style={{
                  border: `1.5px solid ${brand.theme.accent}75`,
                  boxShadow: '0 8px 24px -12px rgba(31, 23, 21, 0.16)',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-lg bg-stone-50">
                  <img
                    src={mood.image}
                    alt={mood.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 opacity-85 transition-opacity group-hover:opacity-95"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(20,12,12,0) 0%, rgba(20,12,12,0.75) 100%)',
                    }}
                  />
                  <span className="absolute bottom-2.5 inset-x-2 text-[10px] font-medium tracking-wider uppercase text-white/90">
                    {mood.subtitle}
                  </span>
                </div>
              </div>

              <span className="mt-3 font-editorial text-lg font-semibold text-stone-900 group-hover:underline decoration-1 underline-offset-4">
                {mood.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
