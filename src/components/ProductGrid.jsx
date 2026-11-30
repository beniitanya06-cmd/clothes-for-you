import React from 'react';
import { FilterX } from 'lucide-react';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';

export default function ProductGrid({
  products,
  isLoading,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenQuickView,
  onResetFilters,
}) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6"
        aria-busy="true"
        aria-label="Loading apparel catalog"
      >
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-surface border border-border rounded-md py-16 px-6 text-center max-w-xl mx-auto my-8">
        <div className="w-12 h-12 rounded-full bg-surface-muted border border-border mx-auto flex items-center justify-center text-stone mb-4">
          <FilterX className="w-5 h-5" />
        </div>
        <h3 className="font-display text-lg font-medium text-ink mb-2">
          No garments match your current filters
        </h3>
        <p className="text-sm text-stone mb-6 leading-relaxed">
          Try widening your size, color swatch, or price range selection to browse the complete Kora &amp; Loom collection.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.09em] transition-colors"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          currency={currency}
          isWishlisted={wishlistIds.includes(product.id)}
          onToggleWishlist={onToggleWishlist}
          onQuickAdd={onQuickAdd}
          onOpenQuickView={onOpenQuickView}
        />
      ))}
    </div>
  );
}
