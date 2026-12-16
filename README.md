# Heritage Silk & Saree Boutique — Reusable Multi-Brand Template

A config-driven React + Vite + Tailwind CSS website template designed for luxury Indian saree ateliers and heritage textile boutiques.

## Included Features
- **Silk Curtain Intro (`CurtainReveal.tsx`)**: Theatrical Banarasi silk curtain parting animation with replay option.
- **Editorial Hero & Marquee (`HeroSection.tsx`)**: Slow-zoom boutique showcase with rotating editorial headlines and continuous scrolling ticker.
- **Six Moods (`MoodsSection.tsx`)**: Arched collection frames that link directly into matching curated looks.
- **Interactive Try the Look (`TryTheLookSection.tsx`)**: Click any studio model to inspect the complete styled ensemble (saree, blouse, jewelry, potli, footwear) and add individual pieces or the full look to the bag.
- **Pick a Silk (`PickASilkSection.tsx`)**: Bold editorial poster carousel with horizontal navigation.
- **The Rack (`TheRackSection.tsx`)**: Interactive garment rail with hanging silk drapes on wooden hangers.
- **The Atelier & Visit the Store (`AtelierAndStoreSection.tsx`)**: Craftsmanship story, flagship store cards, and private styling appointment booking form.
- **Template Studio (`TemplateStudioDrawer.tsx`)**: Live preset switcher (**ZARIYA**, **KANCHI MANDIR**, **NILA ATELIER**), real-time color & copy editor, and one-click `BrandConfig` JSON export.

## Adding Your Own Brand
Add a new `BrandConfig` object in `src/data/presets.ts` following the schema in `src/types/brand.ts`.

## Development
```bash
pnpm install
pnpm dev
pnpm build
```
