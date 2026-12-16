import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { AtelierAndStoreSection } from './components/AtelierAndStoreSection';
import { CurtainReveal } from './components/CurtainReveal';
import { HeroSection } from './components/HeroSection';
import { MoodsSection } from './components/MoodsSection';
import { Navbar } from './components/Navbar';
import { PickASilkSection } from './components/PickASilkSection';
import { TheRackSection } from './components/TheRackSection';
import { TryTheLookSection } from './components/TryTheLookSection';
import { BRAND_PRESETS } from './data/presets';
import type { BrandConfig, CartItem } from './types/brand';

const ShoppingBagDrawer = lazy(() =>
  import('./components/ShoppingBagDrawer').then((m) => ({
    default: m.ShoppingBagDrawer,
  }))
);

const TemplateStudioDrawer = lazy(() =>
  import('./components/TemplateStudioDrawer').then((m) => ({
    default: m.TemplateStudioDrawer,
  }))
);

const SECTION_IDS = [
  'home',
  'moods',
  'try-the-look',
  'pick-a-silk',
  'the-rack',
  'atelier',
  'visit-store',
];

export function App() {
  const [brand, setBrand] = useState<BrandConfig>(BRAND_PRESETS[0]);
  const [curtainOpen, setCurtainOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedLookId, setSelectedLookId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', brand.theme.primary);
    root.style.setProperty('--brand-primary-dark', brand.theme.primaryDark);
    root.style.setProperty('--brand-accent', brand.theme.accent);
    root.style.setProperty('--brand-surface', brand.theme.surface);
    root.style.setProperty('--brand-ink', brand.theme.ink);
    document.title = `${brand.name} — ${brand.tagline}`;
  }, [brand]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [brand.id]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added "${item.name}" to bag`);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSelectMood = (moodTag: string) => {
    const match = brand.tryTheLook.looks.find(
      (l) => l.moodTag.toLowerCase() === moodTag.toLowerCase()
    );
    if (match) {
      setSelectedLookId(match.id);
    }
    document.getElementById('try-the-look')?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const addedIds = useMemo(() => new Set(cart.map((c) => c.id)), [cart]);

  return (
    <div className="min-h-screen flex flex-col">
      <CurtainReveal
        brand={brand}
        isOpen={curtainOpen}
        onComplete={() => setCurtainOpen(false)}
      />

      <Navbar
        brand={brand}
        activeSection={activeSection}
        cartCount={totalItems}
        onOpenCart={() => setBagOpen(true)}
      />

      <main className="flex-1">
        <HeroSection brand={brand} />

        <MoodsSection brand={brand} onSelectMood={handleSelectMood} />

        <TryTheLookSection
          brand={brand}
          selectedLookId={selectedLookId}
          onSelectLook={setSelectedLookId}
          onAddToCart={handleAddToCart}
          addedIds={addedIds}
        />

        <PickASilkSection brand={brand} onAddToCart={handleAddToCart} />

        <TheRackSection brand={brand} onAddToCart={handleAddToCart} />

        <AtelierAndStoreSection
          brand={brand}
          onOpenHouseStudio={() => setStudioOpen(true)}
        />
      </main>

      <Suspense fallback={null}>
        {bagOpen && (
          <ShoppingBagDrawer
            brand={brand}
            isOpen={bagOpen}
            items={cart}
            onClose={() => setBagOpen(false)}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveItem}
            onClear={() => setCart([])}
          />
        )}

        {studioOpen && (
          <TemplateStudioDrawer
            brand={brand}
            isOpen={studioOpen}
            onClose={() => setStudioOpen(false)}
            onSelectPreset={(preset) => {
              setBrand(preset);
              setSelectedLookId(null);
              showToast(`Switched atelier to ${preset.name}`);
            }}
            onUpdateBrand={setBrand}
          />
        )}
      </Suspense>

      {toastMessage && (
        <div
          className="fixed bottom-4 right-4 z-50 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-xl animate-fade-rise"
          style={{ backgroundColor: brand.theme.primary }}
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
