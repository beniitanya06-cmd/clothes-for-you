import React, { useState, useEffect } from 'react';
import {
  X,
  ShoppingBag,
  CheckCircle2,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Tag,
} from 'lucide-react';
import {
  CURRENCIES,
  PROMO_CODES,
  calculatePromoDiscount,
  formatPrice,
} from '../utils/currency';

const FREE_SHIPPING_THRESHOLD_INR = 4000;
const STANDARD_SHIPPING_INR = 250;

export default function ShoppingBagDrawer({
  isOpen,
  onClose,
  items,
  currency,
  recentlyAddedKey,
  recentlyAddedLabel,
  onUpdateQuantity,
  onRemoveItem,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  onClearBag,
}) {
  const [promoInput, setPromoInput] = useState(appliedPromo || '');
  const [promoError, setPromoError] = useState('');
  const [checkoutDone, setCheckoutDone] = useState(false);

  useEffect(() => {
    setPromoInput(appliedPromo || '');
  }, [appliedPromo]);

  useEffect(() => {
    if (!isOpen) {
      setCheckoutDone(false);
      return;
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalInr = items.reduce(
    (sum, item) => sum + item.priceInr * item.quantity,
    0
  );
  const discountInr = calculatePromoDiscount(subtotalInr, appliedPromo);
  const afterDiscountInr = Math.max(0, subtotalInr - discountInr);
  const qualifiesFreeShipping = afterDiscountInr >= FREE_SHIPPING_THRESHOLD_INR;
  const remainingForFreeShippingInr = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_INR - afterDiscountInr
  );
  const shippingProgress = Math.min(
    100,
    Math.round((afterDiscountInr / FREE_SHIPPING_THRESHOLD_INR) * 100)
  );
  const shippingInr =
    items.length === 0 || qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_INR;
  const totalInr = afterDiscountInr + shippingInr;

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      setPromoError('Enter a promo code (try AUTUMN10 or LOOM500).');
      return;
    }
    if (!PROMO_CODES[cleaned]) {
      setPromoError('Code not recognized. Try AUTUMN10 or LOOM500.');
      return;
    }
    setPromoError('');
    onApplyPromo(cleaned);
  };

  const handleCheckout = () => {
    setCheckoutDone(true);
    setTimeout(() => {
      onClearBag();
    }, 300);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shopping-bag-heading"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-Over Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-surface h-full shadow-drawer border-l border-border flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-border bg-canvas flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-accent" />
            <h2
              id="shopping-bag-heading"
              className="font-display text-base font-semibold text-ink tracking-tight"
            >
              Shopping Bag
            </h2>
            <span className="text-xs font-medium text-stone bg-surface-muted border border-border px-2 py-0.5 rounded-xs tabular-nums">
              {totalUnits} {totalUnits === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-sm text-stone hover:text-ink hover:bg-surface-muted transition-colors"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Added-to-bag Confirmation Feedback */}
        {recentlyAddedLabel && (
          <div
            role="status"
            aria-live="polite"
            className="mx-4 mt-3 px-3.5 py-2.5 rounded-sm bg-accent-soft border-l-4 border-accent flex items-center gap-2.5 text-xs text-ink"
          >
            <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
            <span>
              <strong className="font-semibold">Added to bag:</strong>{' '}
              {recentlyAddedLabel}
            </span>
          </div>
        )}

        {/* Free Shipping Progress Bar */}
        {items.length > 0 && !checkoutDone && (
          <div className="px-5 py-3.5 border-b border-border bg-canvas/60">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-ink">
                {qualifiesFreeShipping ? (
                  <span className="text-accent font-semibold">
                    Unlocked: Complimentary express shipping
                  </span>
                ) : (
                  <>
                    <span className="tabular-nums font-semibold text-accent">
                      {formatPrice(remainingForFreeShippingInr, currency)}
                    </span>{' '}
                    away from complimentary shipping
                  </>
                )}
              </span>
              <span className="text-[11px] font-medium text-stone tabular-nums">
                {shippingProgress}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-surface-subtle rounded-xs overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Checkout Confirmation View */}
        {checkoutDone ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-accent-soft text-accent flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-semibold text-ink mb-2">
              Order Reserved for Checkout
            </h3>
            <p className="text-sm text-stone leading-relaxed mb-6">
              Your Kora &amp; Loom pieces have been staged for archival dispatch. Continue browsing or close this drawer.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        ) : items.length === 0 ? (
          /* Empty Bag State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-surface-muted border border-border text-stone flex items-center justify-center mb-4">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h3 className="font-display text-base font-medium text-ink mb-1.5">
              Your shopping bag is empty
            </h3>
            <p className="text-sm text-stone mb-6 max-w-xs">
              Explore heavyweight organic cottons, extrafine merino knitwear, and tailored wool separates.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
            >
              Browse Collection
            </button>
          </div>
        ) : (
          /* Bag Items List */
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
            {items.map((item) => {
              const isJustAdded = item.key === recentlyAddedKey;
              return (
                <div
                  key={item.key}
                  className={`flex gap-3 p-3 rounded-sm border transition-colors ${
                    isJustAdded
                      ? 'bg-accent-soft/50 border-accent/40'
                      : 'bg-canvas border-border'
                  }`}
                >
                  <div className="w-20 h-24 rounded-xs overflow-hidden bg-surface-muted border border-border shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-medium text-ink leading-snug">
                          {item.title}
                        </h3>
                        <span className="text-xs sm:text-sm font-semibold text-ink tabular-nums shrink-0">
                          {formatPrice(item.priceInr * item.quantity, currency)}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone mt-0.5">
                        Size {item.size} · {item.colorName} · {item.gsm} GSM
                      </p>
                      {isJustAdded && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent mt-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          Just added
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center border border-border bg-surface rounded-xs">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity - 1)
                          }
                          className="p-1.5 text-stone hover:text-ink transition-colors"
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium text-ink tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity + 1)
                          }
                          className="p-1.5 text-stone hover:text-ink transition-colors"
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-stone hover:text-accent uppercase tracking-[0.06em] transition-colors"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Promo Code Input */}
            <div className="bg-canvas border border-border rounded-sm p-3 space-y-2">
              <form onSubmit={handlePromoSubmit} className="flex gap-2">
                <label htmlFor="promo-code-input" className="sr-only">
                  Promo code
                </label>
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-stone absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError('');
                    }}
                    placeholder="Promo code (AUTUMN10)"
                    className="w-full bg-surface border border-border rounded-sm pl-8 pr-2.5 py-1.5 text-xs uppercase text-ink placeholder:normal-case placeholder:text-stone-light focus:outline-none focus:border-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 bg-ink hover:bg-accent text-white rounded-sm text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
                >
                  Apply
                </button>
              </form>

              {promoError && (
                <p className="text-[11px] text-accent font-medium">{promoError}</p>
              )}

              {appliedPromo && PROMO_CODES[appliedPromo] && (
                <div className="flex items-center justify-between text-xs pt-1 text-accent">
                  <span>
                    <strong className="font-semibold">{appliedPromo}</strong> —{' '}
                    {PROMO_CODES[appliedPromo].description}
                  </span>
                  <button
                    type="button"
                    onClick={onRemovePromo}
                    className="text-[11px] underline hover:text-accent-hover ml-2 shrink-0"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Drawer Summary & Checkout Button */}
        {items.length > 0 && !checkoutDone && (
          <div className="p-5 border-t border-border bg-canvas space-y-4">
            <div className="space-y-1.5 text-xs text-stone">
              <div className="flex justify-between">
                <span>Subtotal ({totalUnits} garments)</span>
                <span className="text-ink font-medium tabular-nums">
                  {formatPrice(subtotalInr, currency)}
                </span>
              </div>

              {discountInr > 0 && (
                <div className="flex justify-between text-accent font-medium">
                  <span>Promo ({appliedPromo})</span>
                  <span className="tabular-nums">
                    -{formatPrice(discountInr, currency)}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Express Courier</span>
                <span className="text-ink font-medium tabular-nums">
                  {shippingInr === 0
                    ? 'Free'
                    : formatPrice(shippingInr, currency)}
                </span>
              </div>

              <div className="flex justify-between items-baseline pt-2.5 border-t border-border text-sm text-ink font-semibold">
                <span>Estimated Total</span>
                <span className="text-base text-ink tabular-nums">
                  {formatPrice(totalInr, currency)}{' '}
                  <span className="text-[11px] font-medium text-stone">
                    {CURRENCIES[currency]?.code || 'INR'}
                  </span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-accent hover:bg-accent-hover text-white py-3 px-4 rounded-sm text-xs font-semibold uppercase tracking-[0.1em] transition-colors flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
