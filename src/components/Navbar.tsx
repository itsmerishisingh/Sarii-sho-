import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { BrandConfig } from '../types/brand';

interface NavbarProps {
  brand: BrandConfig;
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'moods', label: 'The Mood' },
  { id: 'try-the-look', label: 'Try the Look' },
  { id: 'pick-a-silk', label: 'Pick a Silk' },
  { id: 'the-rack', label: 'The Rack' },
  { id: 'atelier', label: 'The Atelier' },
];

export function Navbar({ brand, activeSection, cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-900/8 bg-[#FCFBF8]/92 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Couture Wordmark */}
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <span
            className="block font-wordmark text-2xl sm:text-[1.7rem] font-semibold tracking-[0.22em] leading-none transition-opacity group-hover:opacity-80"
            style={{ color: brand.theme.primary }}
          >
            {brand.name}
          </span>
          <span className="mt-1 block text-[9px] font-medium tracking-[0.28em] uppercase text-stone-500">
            {brand.originSubtitle}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-[12px] font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-stone-950'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: '#EFE9DD',
                        boxShadow: `inset 0 0 0 1px ${brand.theme.accent}55`,
                      }
                    : undefined
                }
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-800 hover:border-stone-500 transition-colors cursor-pointer"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="h-3.5 w-3.5" style={{ color: brand.theme.primary }} />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span
                className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white"
                style={{ backgroundColor: brand.theme.primary }}
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => scrollTo('visit-store')}
            className="hidden sm:inline-flex items-center rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-white transition-all duration-300 hover:opacity-92 cursor-pointer"
            style={{ backgroundColor: brand.theme.primary }}
          >
            Visit the Store
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden rounded-full p-2 text-stone-700 hover:bg-stone-100 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-[#FCFBF8] px-4 py-4 space-y-1 animate-fade-rise">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo('visit-store')}
            className="mt-2 block w-full rounded-full py-2.5 text-center text-xs font-semibold tracking-wider uppercase text-white"
            style={{ backgroundColor: brand.theme.primary }}
          >
            Visit the Store
          </button>
        </div>
      )}
    </header>
  );
}
