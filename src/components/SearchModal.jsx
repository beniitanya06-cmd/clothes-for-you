import React, { useEffect, useRef } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { formatPrice } from '../utils/currency';

const SUGGESTED_TERMS = ['Merino', 'Organic Cotton', 'Trouser', 'Overshirt', 'Scarf'];

export default function SearchModal({
  isOpen,
  onClose,
  query,
  onQueryChange,
  products,
  currency,
  onSelectProduct,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.fabricSummary.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed)
      )
    : products.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search apparel catalog"
    >
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl bg-surface border border-border rounded-md shadow-drawer overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border bg-canvas">
          <Search className="w-4 h-4 text-stone shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search merino, 280 GSM cotton, outerwear..."
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-stone-light focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="text-xs text-stone hover:text-ink"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-stone hover:text-ink"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Search Chips */}
        <div className="px-4 py-2.5 border-b border-border flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-stone mr-1">
            Popular:
          </span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onQueryChange(term)}
              className="px-2 py-0.5 rounded-xs bg-surface-muted hover:bg-accent-soft hover:text-accent text-[11px] text-ink transition-colors"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Live Results */}
        <div className="max-h-80 overflow-y-auto divide-y divide-border">
          {matches.length === 0 ? (
            <div className="p-8 text-center text-sm text-stone">
              No pieces matched "{query}". Try searching by fiber (e.g. Merino, Cotton) or garment type.
            </div>
          ) : (
            matches.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="w-full flex items-center gap-3.5 p-3.5 text-left hover:bg-canvas transition-colors"
              >
                <img
                  src={product.studioImage}
                  alt={product.title}
                  className="w-12 h-14 object-cover rounded-xs border border-border shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-ink truncate">
                      {product.title}
                    </p>
                    <span className="text-xs font-semibold text-ink tabular-nums shrink-0">
                      {formatPrice(product.priceInr, currency)}
                    </span>
                  </div>
                  <p className="text-xs text-stone truncate">
                    {product.fabricSummary}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
