import React, { useState, useEffect } from 'react';
import { X, Ruler, Check, Heart } from 'lucide-react';
import { SIZES } from '../data/products';
import { formatPrice } from '../utils/currency';

export default function QuickViewDrawer({
  product,
  initialSize,
  initialColor,
  currency,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToBag,
  onOpenSizeGuide,
}) {
  const [selectedSize, setSelectedSize] = useState(initialSize || 'M');
  const [selectedColor, setSelectedColor] = useState(
    initialColor || product?.colorways?.[0]
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (!product) return;
    const fallbackSize =
      initialSize ||
      SIZES.find((s) => !product.outOfStockSizes.includes(s)) ||
      'M';
    setSelectedSize(fallbackSize);
    setSelectedColor(initialColor || product.colorways[0]);
    setActiveImageIndex(0);
  }, [product, initialSize, initialColor]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isSelectedSizeOos = product.outOfStockSizes.includes(selectedSize);
  const images = [
    { src: product.studioImage, label: 'Studio View' },
    { src: product.alternateImage, label: product.alternateLabel },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-lg bg-surface h-full shadow-drawer border-l border-border flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-canvas">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
              {product.category}
            </span>
            <span className="text-border-strong">•</span>
            <span className="text-[11px] font-medium text-stone uppercase tracking-wider">
              {product.sku}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-sm text-stone hover:text-ink hover:bg-surface-muted transition-colors"
            aria-label="Close quick view"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Image Viewer + Switcher */}
          <div className="space-y-2.5">
            <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden bg-surface-muted border border-border">
              <img
                src={images[activeImageIndex].src}
                alt={`${product.title} — ${images[activeImageIndex].label}`}
                className="w-full h-full object-cover object-center"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-surface/95 border border-border px-2 py-0.5 rounded-xs text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                  {product.badge}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {images.map((img, idx) => (
                <button
                  key={img.label}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`py-2 px-3 rounded-sm border text-xs font-medium transition-colors ${
                    activeImageIndex === idx
                      ? 'border-accent bg-accent-soft text-accent font-semibold'
                      : 'border-border bg-canvas text-stone hover:text-ink'
                  }`}
                >
                  {img.label}
                </button>
              ))}
            </div>
          </div>

          {/* Title, Price, Fabric */}
          <div className="space-y-1.5">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="quick-view-title"
                className="font-display text-xl font-medium text-ink leading-tight"
              >
                {product.title}
              </h2>
              <span className="text-lg font-semibold text-ink tabular-nums shrink-0">
                {formatPrice(product.priceInr, currency)}
              </span>
            </div>
            <p className="text-xs font-medium text-accent uppercase tracking-[0.06em]">
              {product.fabricSummary}
            </p>
            <p className="text-sm text-stone leading-relaxed pt-1">
              {product.description}
            </p>
          </div>

          {/* Colorway Selector */}
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-[0.08em] text-ink">
                Colorway
              </span>
              <span className="text-stone">{selectedColor?.name}</span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.colorways.map((color) => {
                const active = selectedColor?.id === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select ${color.name}`}
                    className={`w-7 h-7 rounded-full border flex items-center justify-center transition-transform ${
                      active
                        ? 'ring-2 ring-accent ring-offset-2 border-ink/40 scale-105'
                        : 'border-border-strong hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {active && (
                      <Check
                        className={`w-3.5 h-3.5 ${
                          color.id === 'oatmeal' || color.id === 'chalk'
                            ? 'text-ink'
                            : 'text-white'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size XS-XXL Selector */}
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold uppercase tracking-[0.08em] text-ink">
                  Size
                </span>
                {isSelectedSizeOos && (
                  <span className="px-1.5 py-0.5 rounded-xs bg-surface-muted border border-border text-[10px] font-semibold uppercase text-accent">
                    Out of Stock
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="inline-flex items-center gap-1 text-stone hover:text-accent underline underline-offset-4"
              >
                <Ruler className="w-3.5 h-3.5" />
                Size Guide
              </button>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {SIZES.map((sz) => {
                const oos = product.outOfStockSizes.includes(sz);
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2 rounded-sm border text-xs font-semibold transition-colors ${
                      oos
                        ? active
                          ? 'bg-surface-muted border-accent text-stone-light line-through'
                          : 'bg-surface-muted border-border text-stone-light line-through'
                        : active
                          ? 'bg-accent border-accent text-white'
                          : 'bg-canvas border-border text-ink hover:border-ink'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
            {product.outOfStockSizes.length > 0 && (
              <p className="text-[11px] text-stone">
                Sizes {product.outOfStockSizes.join(', ')} are currently sold out in this batch.
              </p>
            )}
          </div>

          {/* Fabric & Fit Specs */}
          <div className="bg-canvas border border-border rounded-sm p-3.5 space-y-2 text-xs">
            <div className="flex justify-between gap-4">
              <span className="text-stone">Fit &amp; Silhouette</span>
              <span className="text-ink font-medium text-right">{product.fit}</span>
            </div>
            <div className="flex justify-between gap-4 border-t border-border pt-2">
              <span className="text-stone">Origin</span>
              <span className="text-ink font-medium text-right">{product.origin}</span>
            </div>
            <div className="flex justify-between gap-4 border-t border-border pt-2">
              <span className="text-stone">Care</span>
              <span className="text-ink font-medium text-right">{product.care}</span>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="p-5 border-t border-border bg-canvas flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from saved' : 'Save item'}
            className={`p-3 rounded-sm border transition-colors ${
              isWishlisted
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-border bg-surface text-ink hover:border-ink'
            }`}
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            disabled={isSelectedSizeOos}
            onClick={() => {
              if (isSelectedSizeOos) return;
              onAddToBag(product, selectedSize, selectedColor);
              onClose();
            }}
            className={`flex-1 py-3 px-5 rounded-sm text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
              isSelectedSizeOos
                ? 'bg-surface-muted text-stone-light border border-border cursor-not-allowed'
                : 'bg-accent hover:bg-accent-hover text-white'
            }`}
          >
            {isSelectedSizeOos
              ? `Size ${selectedSize} Out of Stock`
              : `Add to Bag · ${formatPrice(product.priceInr, currency)}`}
          </button>
        </div>
      </div>
    </div>
  );
}
