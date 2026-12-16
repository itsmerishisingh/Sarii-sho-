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
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="text-left group cursor-pointer"
        >
          <span
            className="block font-wordmark text-xl sm:text-2xl font-bold tracking-[0.18em] leading-none"
            style={{ color: brand.theme.primary }}
          >
            {brand.name}
          </span>
          <span className="mt-1 block text-[9px] font-medium tracking-[0.25em] uppercase text-stone-500">
            {brand.originSubtitle}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: `${brand.theme.accent}35`,
                        border: `1px solid ${brand.theme.accent}70`,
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
            className="relative flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-stone-400 transition cursor-pointer"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="h-4 w-4" style={{ color: brand.theme.primary }} />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span
                className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
                style={{ backgroundColor: brand.theme.primary }}
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => scrollTo('visit-store')}
            className="hidden sm:inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:opacity-95 cursor-pointer"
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
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="block w-full text-left rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo('visit-store')}
            className="mt-2 block w-full rounded-full py-2.5 text-center text-xs font-semibold text-white"
            style={{ backgroundColor: brand.theme.primary }}
          >
            Visit the Store
          </button>
        </div>
      )}
    </header>
  );
}
