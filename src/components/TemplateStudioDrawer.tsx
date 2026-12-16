import { useState } from 'react';
import { Check, Copy, Palette, Sparkles, X } from 'lucide-react';
import { BRAND_PRESETS } from '../data/presets';
import type { BrandConfig } from '../types/brand';

interface TemplateStudioDrawerProps {
  brand: BrandConfig;
  onSelectPreset: (preset: BrandConfig) => void;
  onUpdateBrand: (updater: (prev: BrandConfig) => BrandConfig) => void;
}

export function TemplateStudioDrawer({
  brand,
  onSelectPreset,
  onUpdateBrand,
}: TemplateStudioDrawerProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(brand, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/95 px-4 py-2 text-xs font-semibold text-stone-900 shadow-lg backdrop-blur-md hover:bg-stone-50 transition cursor-pointer"
      >
        <Palette className="h-3.5 w-3.5" style={{ color: brand.theme.primary }} />
        <span>Template Studio</span>
      </button>

      {/* Studio Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-start bg-black/40 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" style={{ color: brand.theme.primary }} />
                <h3 className="font-editorial text-2xl font-semibold text-stone-900">
                  Boutique Template Studio
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100 cursor-pointer"
                aria-label="Close studio"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Preset Switcher */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-2.5">
                  1. Switch Brand Preset
                </p>
                <div className="space-y-2">
                  {BRAND_PRESETS.map((preset) => {
                    const active = preset.id === brand.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onSelectPreset(preset)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition cursor-pointer ${
                          active
                            ? 'border-stone-900 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div>
                          <p className="font-wordmark text-sm font-bold text-stone-900">
                            {preset.name}
                          </p>
                          <p className="text-[10px] tracking-wider uppercase text-stone-500">
                            {preset.originSubtitle}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: preset.theme.primary }}
                          />
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: preset.theme.accent }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Brand Customization */}
              <div className="space-y-3 border-t border-stone-200 pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">
                  2. Customize Live Copy & Palette
                </p>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Brand Name
                  </label>
                  <input
                    type="text"
                    value={brand.name}
                    onChange={(e) =>
                      onUpdateBrand((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Origin / Established Line
                  </label>
                  <input
                    type="text"
                    value={brand.originSubtitle}
                    onChange={(e) =>
                      onUpdateBrand((prev) => ({
                        ...prev,
                        originSubtitle: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Primary Silk Color
                    </label>
                    <div className="flex items-center gap-2 rounded-lg border border-stone-300 px-2.5 py-1.5">
                      <input
                        type="color"
                        value={brand.theme.primary}
                        onChange={(e) =>
                          onUpdateBrand((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              primary: e.target.value,
                              primaryDark: e.target.value,
                            },
                          }))
                        }
                        className="h-6 w-6 cursor-pointer border-0 bg-transparent"
                      />
                      <span className="text-xs font-mono text-stone-700">
                        {brand.theme.primary}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Zari Accent Color
                    </label>
                    <div className="flex items-center gap-2 rounded-lg border border-stone-300 px-2.5 py-1.5">
                      <input
                        type="color"
                        value={brand.theme.accent}
                        onChange={(e) =>
                          onUpdateBrand((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, accent: e.target.value },
                          }))
                        }
                        className="h-6 w-6 cursor-pointer border-0 bg-transparent"
                      />
                      <span className="text-xs font-mono text-stone-700">
                        {brand.theme.accent}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Export Config */}
            <div className="border-t border-stone-200 bg-stone-50 p-4">
              <button
                type="button"
                onClick={handleCopyJson}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 py-2.5 text-xs font-semibold text-white hover:bg-stone-800 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Brand Config JSON Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy BrandConfig JSON
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
