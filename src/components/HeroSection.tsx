import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { BrandConfig } from '../types/brand';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  brand: BrandConfig;
}

export function HeroSection({ brand }: HeroSectionProps) {
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    setHeadlineIndex(0);
    const interval = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % brand.hero.headlines.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [brand]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-[#140B0C] text-white">
      <div className="relative min-h-[80vh] sm:min-h-[86vh] flex flex-col justify-between">
        {/* Background Boutique Cinema Image */}
        <div className="absolute inset-0 overflow-hidden">
          <SmartImage
            priority
            key={brand.id}
            src={brand.hero.image}
            alt={`${brand.name} heritage saree salon`}
            className="h-full w-full object-cover object-center animate-slow-zoom"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,8,9,0.82) 0%, rgba(16,8,9,0.48) 50%, rgba(16,8,9,0.22) 100%), linear-gradient(180deg, rgba(16,8,9,0.16) 0%, rgba(16,8,9,0.68) 100%)',
            }}
          />
        </div>

        {/* Subtle Top Eyebrow */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <span
            className="inline-block border-b pb-1.5 text-[10px] font-semibold tracking-[0.32em] uppercase text-[#E5CFA2]"
            style={{ borderColor: `${brand.theme.accent}70` }}
          >
            {brand.hero.eyebrow}
          </span>
        </div>

        {/* Editorial Headline Block */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 my-auto">
          <div className="max-w-2xl">
            <div className="min-h-[110px] sm:min-h-[150px] flex items-end">
              <h1
                key={headlineIndex}
                className="font-editorial text-4xl sm:text-6xl lg:text-[4.35rem] font-normal leading-[1.06] text-[#FCF9F3] animate-fade-rise"
              >
                {brand.hero.headlines[headlineIndex]}
              </h1>
            </div>

            <p className="mt-5 max-w-lg text-sm sm:text-[15px] leading-relaxed text-[#E7E0D5]/90">
              {brand.hero.subcopy}
            </p>

            {/* Minimal Progress Indicators */}
            <div className="mt-6 flex items-center gap-2">
              {brand.hero.headlines.map((title, idx) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setHeadlineIndex(idx)}
                  aria-label={`Headline ${idx + 1}`}
                  className="h-[2px] transition-all duration-500 cursor-pointer"
                  style={{
                    width: idx === headlineIndex ? '2.25rem' : '0.85rem',
                    backgroundColor:
                      idx === headlineIndex
                        ? brand.theme.accent
                        : 'rgba(255,255,255,0.32)',
                  }}
                />
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('try-the-look')}
                className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-all duration-300 hover:opacity-92 cursor-pointer"
                style={{ backgroundColor: brand.theme.primary }}
              >
                {brand.hero.primaryCta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('the-rack')}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/25 px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/15 cursor-pointer"
              >
                {brand.hero.secondaryCta}
              </button>
            </div>
          </div>
        </div>

        {/* Continuous Marquee Ticker Bar */}
        <div
          className="relative z-10 w-full overflow-hidden border-t py-2.5"
          style={{
            backgroundColor: brand.theme.primary,
            borderColor: `${brand.theme.accent}55`,
          }}
        >
          <div className="animate-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {brand.hero.tickerItems.map((item, idx) => (
                  <span
                    key={`${dup}-${idx}`}
                    className="inline-flex items-center text-[10px] font-medium tracking-[0.26em] uppercase text-[#F5EDE0]/95 px-4"
                  >
                    <span>{item}</span>
                    <span
                      className="ml-8 h-1 w-1 rotate-45 inline-block"
                      style={{ backgroundColor: brand.theme.accent }}
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
