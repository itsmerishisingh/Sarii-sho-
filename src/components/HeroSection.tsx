import { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import type { BrandConfig } from '../types/brand';

interface HeroSectionProps {
  brand: BrandConfig;
  onReplayCurtain: () => void;
}

export function HeroSection({ brand, onReplayCurtain }: HeroSectionProps) {
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    setHeadlineIndex(0);
    const interval = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % brand.hero.headlines.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [brand]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-stone-950 text-white">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[78vh] sm:min-h-[84vh] flex flex-col justify-between">
        {/* Background Image with Slow Zoom */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            key={brand.id}
            src={brand.hero.image}
            alt={`${brand.name} luxury silk boutique`}
            className="h-full w-full object-cover object-center animate-slow-zoom"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,8,8,0.82) 0%, rgba(16,8,8,0.52) 48%, rgba(16,8,8,0.28) 100%), linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.65) 100%)',
            }}
          />
        </div>

        {/* Top subtle replay button */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-6 sm:px-6 lg:px-8">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-semibold tracking-[0.26em] uppercase backdrop-blur-sm"
            style={{
              borderColor: `${brand.theme.accent}70`,
              backgroundColor: 'rgba(20, 10, 10, 0.45)',
              color: '#F8E4AE',
            }}
          >
            <Sparkles className="h-3 w-3" />
            {brand.hero.eyebrow}
          </span>

          <button
            type="button"
            onClick={onReplayCurtain}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur-sm transition hover:bg-black/55 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Replay Curtain
          </button>
        </div>

        {/* Editorial Headline Block */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 my-auto">
          <div className="max-w-2xl">
            <div className="min-h-[120px] sm:min-h-[155px] flex items-end">
              <h1
                key={headlineIndex}
                className="font-editorial text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.06] tracking-tight text-white transition-opacity duration-500"
              >
                {brand.hero.headlines[headlineIndex]}
              </h1>
            </div>

            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-stone-200/90">
              {brand.hero.subcopy}
            </p>

            {/* Headline Slide Dots */}
            <div className="mt-6 flex items-center gap-2">
              {brand.hero.headlines.map((title, idx) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setHeadlineIndex(idx)}
                  aria-label={`Show headline ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === headlineIndex ? 'w-8' : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                  style={
                    idx === headlineIndex
                      ? { backgroundColor: brand.theme.accent }
                      : undefined
                  }
                />
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('try-the-look')}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide text-white shadow-lg transition hover:scale-[1.02] cursor-pointer"
                style={{ backgroundColor: brand.theme.primary }}
              >
                {brand.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('the-rack')}
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition hover:bg-white/20 cursor-pointer"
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
            borderColor: `${brand.theme.accent}60`,
          }}
        >
          <div className="animate-marquee">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {brand.hero.tickerItems.map((item, idx) => (
                  <span
                    key={`${dup}-${idx}`}
                    className="inline-flex items-center text-[11px] font-semibold tracking-[0.22em] uppercase text-white/95 px-4"
                  >
                    <span>{item}</span>
                    <span
                      className="ml-8 h-1.5 w-1.5 rotate-45 inline-block"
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
