import type { BrandConfig } from '../types/brand';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface MoodsSectionProps {
  brand: BrandConfig;
  onSelectMood: (moodTag: string) => void;
}

export function MoodsSection({ brand, onSelectMood }: MoodsSectionProps) {
  return (
    <section
      id="moods"
      className="relative py-16 sm:py-24 border-b border-stone-900/8"
      style={{ backgroundColor: brand.theme.surface }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p
            className="text-[10px] font-semibold tracking-[0.34em] uppercase"
            style={{ color: brand.theme.primary }}
          >
            {brand.moodsSection.eyebrow}
          </p>
          <h2 className="mt-2.5 font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-stone-900">
            {brand.moodsSection.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 sm:gap-5">
          {brand.moodsSection.items.map((mood, idx) => (
            <Reveal key={mood.id} delayMs={idx * 60}>
              <button
                type="button"
                onClick={() => onSelectMood(mood.filterTag)}
                className="group w-full flex flex-col items-center text-center cursor-pointer focus:outline-none"
              >
                <div
                  className="relative w-full aspect-[3/4.6] rounded-t-full rounded-b-xl p-1.5 bg-[#FCFBF8] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_36px_-18px_rgba(23,19,17,0.3)]"
                  style={{
                    border: `1px solid ${brand.theme.accent}70`,
                  }}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-lg bg-[#EFE9DD]">
                    <SmartImage
                      src={mood.image}
                      alt={mood.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 transition-opacity duration-300"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(18,10,10,0) 0%, rgba(18,10,10,0.72) 100%)',
                      }}
                    />
                    <span className="absolute bottom-2.5 inset-x-2 text-[9px] font-medium tracking-[0.18em] uppercase text-[#F7F3EB]/95">
                      {mood.subtitle}
                    </span>
                  </div>
                </div>

                <span className="mt-3 font-editorial text-lg font-medium text-stone-900 transition-colors group-hover:text-stone-600">
                  {mood.title}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
