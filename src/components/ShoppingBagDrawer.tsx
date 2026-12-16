import { useState } from 'react';
import { CheckCircle2, Gift, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/presets';
import type { BrandConfig, CartItem } from '../types/brand';

interface ShoppingBagDrawerProps {
  brand: BrandConfig;
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function ShoppingBagDrawer({
  brand,
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: ShoppingBagDrawerProps) {
  const [muslinWrap, setMuslinWrap] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    onClear();
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
      <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5" style={{ color: brand.theme.primary }} />
            <h3 className="font-editorial text-2xl font-semibold text-stone-900">
              Your Boutique Bag
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100 cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {orderPlaced ? (
            <div className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h4 className="font-editorial text-2xl font-semibold text-stone-900">
                Trousseau Order Reserved
              </h4>
              <p className="text-xs leading-relaxed text-stone-600">
                Your handwoven selections from <span className="font-semibold">{brand.name}</span>{' '}
                have been reserved for quality inspection, complimentary fall-pico finishing, and
                insured dispatch.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 rounded-full px-6 py-2 text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: brand.theme.primary }}
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-16 text-center space-y-3">
              <ShoppingBag className="mx-auto h-10 w-10 text-stone-300" />
              <p className="font-editorial text-2xl text-stone-800">Your bag is empty</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore “Try the Look”, “Pick a Silk”, or “The Rack” to add handloom sarees and
                styled pieces.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-stone-200 p-3"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-16 shrink-0 rounded-xl object-cover object-top bg-stone-50"
                    />
                  ) : (
                    <div
                      className="h-20 w-16 shrink-0 rounded-xl border border-black/10"
                      style={{ backgroundColor: item.swatchColor ?? brand.theme.accent }}
                    />
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-stone-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-stone-500 truncate">{item.subtitle}</p>
                    <p className="mt-1 text-xs font-bold text-stone-900">
                      {formatINR(item.price * item.quantity)}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-stone-200 bg-stone-50">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="p-1 text-stone-600 hover:text-stone-900 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="p-1 text-stone-600 hover:text-stone-900 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-stone-400 hover:text-red-600 transition cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !orderPlaced && (
          <div className="border-t border-stone-200 bg-stone-50 px-5 py-4 space-y-3">
            <label className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-xs text-stone-700 cursor-pointer">
              <span className="flex items-center gap-2">
                <Gift className="h-4 w-4" style={{ color: brand.theme.primary }} />
                <span>Complimentary Heirloom Muslin Box</span>
              </span>
              <input
                type="checkbox"
                checked={muslinWrap}
                onChange={(e) => setMuslinWrap(e.target.checked)}
                className="accent-stone-900"
              />
            </label>

            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-600">Subtotal (Insured Delivery Free)</span>
              <span className="text-lg font-bold text-stone-900">{formatINR(subtotal)}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-full py-3 text-xs font-bold tracking-[0.18em] uppercase text-white shadow-md transition hover:opacity-95 cursor-pointer"
              style={{ backgroundColor: brand.theme.primary }}
            >
              Reserve & Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
