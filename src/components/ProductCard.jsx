import React, { useState } from 'react';
import { Heart, Eye, Layers } from 'lucide-react';
import { SIZES } from '../data/products';
import { formatPrice } from '../utils/currency';

export default function ProductCard({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenQuickView,
}) {
  const firstInStockSize =
    SIZES.find((s) => !product.outOfStockSizes.includes(s)) || SIZES[0];

  const [selectedColor, setSelectedColor] = useState(product.colorways[0]);
  const [selectedSize, setSelectedSize] = useState(firstInStockSize);
  const [showAlternate, setShowAlternate] = useState(false);
  const [mobileSizesOpen, setMobileSizesOpen] = useState(false);

  const isSelectedSizeOos = product.outOfStockSizes.includes(selectedSize);
  const hasOosSizes = product.outOfStockSizes.length > 0;

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (isSelectedSizeOos) return;
    onQuickAdd(product, selectedSize, selectedColor);
  };

  return (
    <article className="group flex flex-col bg-surface border border-border rounded-md overflow-hidden shadow-card hover:border-border-strong transition-colors">
      {/* Image Frame with Studio / On-Model / Fabric Close-up Toggle */}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden bg-surface-muted cursor-pointer"
        onMouseEnter={() => setShowAlternate(true)}
        onMouseLeave={() => setShowAlternate(false)}
        onClick={() => onOpenQuickView(product, selectedSize, selectedColor)}
      >
        <img
          src={product.studioImage}
          alt={product.title}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ${
            showAlternate ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <img
          src={product.alternateImage}
          alt={`${product.title} — ${product.alternateLabel}`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ${
            showAlternate ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-11 flex flex-wrap gap-1 pointer-events-none">
          {product.badge && (
            <span className="bg-surface/95 backdrop-blur-xs text-ink border border-border px-1.5 py-0.5 rounded-xs text-[10px] font-semibold uppercase tracking-[0.08em]">
              {product.badge}
            </span>
          )}
          {hasOosSizes && (
            <span className="bg-surface-muted/95 text-stone border border-border px-1.5 py-0.5 rounded-xs text-[10px] font-medium uppercase tracking-[0.06em]">
              {product.outOfStockSizes.join('/')} Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist & View Toggle Buttons */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? 'Remove from saved items' : 'Save item'}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-colors ${
              isWishlisted
                ? 'bg-accent text-white border-accent'
                : 'bg-surface/90 text-ink border-border hover:bg-surface'
            }`}
          >
            <Heart
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowAlternate((prev) => !prev);
            }}
            aria-label={`Toggle ${product.alternateLabel} view`}
            title={`View ${product.alternateLabel}`}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-colors ${
              showAlternate
                ? 'bg-ink text-white border-ink'
                : 'bg-surface/90 text-stone border-border hover:text-ink'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* View Label Indicator */}
        <span className="hidden sm:inline-block absolute bottom-2.5 left-2.5 bg-ink/75 text-white px-2 py-0.5 rounded-xs text-[10px] font-medium uppercase tracking-[0.08em] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          {showAlternate ? product.alternateLabel : 'Studio View'}
        </span>

        {/* Desktop Hover Quick Size Selector Overlay */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="hidden lg:flex absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-ink/80 via-ink/45 to-transparent opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex-col gap-1.5"
        >
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-white/95 font-medium px-0.5">
            <span>Select Size</span>
            <button
              type="button"
              onClick={() => onOpenQuickView(product, selectedSize, selectedColor)}
              className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-white"
            >
              <Eye className="w-3 h-3" />
              Quick View
            </button>
          </div>
          <div className="grid grid-cols-6 gap-1">
            {SIZES.map((sz) => {
              const oos = product.outOfStockSizes.includes(sz);
              const active = selectedSize === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  disabled={oos}
                  onClick={() => setSelectedSize(sz)}
                  title={oos ? `Size ${sz} — Out of stock` : `Select size ${sz}`}
                  className={`py-1 rounded-xs text-[10px] font-semibold transition-colors ${
                    oos
                      ? 'bg-surface/60 text-stone line-through cursor-not-allowed opacity-60'
                      : active
                        ? 'bg-accent text-white'
                        : 'bg-surface text-ink hover:bg-surface-muted'
                  }`}
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Card Body */}
      <div className="p-2.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <button
              type="button"
              onClick={() => onOpenQuickView(product, selectedSize, selectedColor)}
              className="text-left text-xs sm:text-sm font-medium text-ink hover:text-accent transition-colors leading-snug line-clamp-2"
            >
              {product.title}
            </button>
            <span className="text-xs sm:text-sm font-semibold text-ink tabular-nums shrink-0">
              {formatPrice(product.priceInr, currency)}
            </span>
          </div>
          <p className="text-[11px] text-stone leading-snug line-clamp-2">
            {product.fabricSummary}
          </p>
        </div>

        {/* Mobile Tap Size Row (when toggled or compact selector) */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <button
              type="button"
              onClick={() => setMobileSizesOpen((prev) => !prev)}
              className="text-[10px] font-medium uppercase tracking-[0.07em] text-stone hover:text-ink underline underline-offset-2"
            >
              Size: {selectedSize} {mobileSizesOpen ? '▲' : '▼'}
            </button>
            {isSelectedSizeOos && (
              <span className="text-[10px] font-semibold text-accent uppercase">
                Out of Stock
              </span>
            )}
          </div>
          {mobileSizesOpen && (
            <div className="grid grid-cols-6 gap-1 mb-2">
              {SIZES.map((sz) => {
                const oos = product.outOfStockSizes.includes(sz);
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={oos}
                    onClick={() => {
                      setSelectedSize(sz);
                      setMobileSizesOpen(false);
                    }}
                    className={`py-1 rounded-xs text-[10px] font-semibold border ${
                      oos
                        ? 'bg-surface-muted text-stone-light border-border line-through cursor-not-allowed'
                        : active
                          ? 'bg-accent text-white border-accent'
                          : 'bg-canvas text-ink border-border'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Colorway Swatches + Quick Add */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`Colorways for ${product.title}`}
          >
            {product.colorways.map((color) => {
              const active = selectedColor.id === color.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  aria-pressed={active}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                    active
                      ? 'ring-2 ring-accent ring-offset-1 border-ink/30 scale-110'
                      : 'border-border-strong hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>

          <button
            type="button"
            disabled={isSelectedSizeOos}
            onClick={handleQuickAdd}
            className={`px-2.5 py-1.5 rounded-sm text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors shrink-0 ${
              isSelectedSizeOos
                ? 'bg-surface-muted text-stone-light border border-border cursor-not-allowed'
                : 'bg-accent hover:bg-accent-hover text-white'
            }`}
          >
            {isSelectedSizeOos ? 'Out of Stock' : `Quick Add · ${selectedSize}`}
          </button>
        </div>
      </div>
    </article>
  );
}
