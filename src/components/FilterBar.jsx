import React from 'react';
import { X, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  QUICK_FILTER_PILLS,
  SIZES,
  COLOR_FILTERS,
  PRICE_RANGES,
} from '../data/products';

export default function FilterBar({
  activeCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  selectedColor,
  onSelectColor,
  selectedPriceRange,
  onSelectPriceRange,
  sortBy,
  onSortChange,
  showWishlistOnly,
  onToggleWishlistFilter,
  searchQuery,
  onClearSearch,
  totalCount,
  filteredCount,
  hasActiveFilters,
  onResetFilters,
  isLoading,
  onToggleLoadingPreview,
}) {
  return (
    <div className="space-y-4 mb-6">
      {/* Horizontal Quick-Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {QUICK_FILTER_PILLS.map((pill) => {
          const isActive = activeCategory === pill && !showWishlistOnly;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => onSelectCategory(pill)}
              className={`px-3.5 py-2 rounded-sm text-xs font-medium uppercase tracking-[0.08em] whitespace-nowrap border transition-colors ${
                isActive
                  ? 'bg-accent text-white border-accent'
                  : 'bg-surface text-stone border-border hover:text-ink hover:border-border-strong'
              }`}
            >
              {pill === 'All' ? 'All Apparel' : pill}
            </button>
          );
        })}
      </div>

      {/* Filter & Sort Control Bar */}
      <div className="bg-surface border border-border rounded-md p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-stone mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter
            </span>

            {/* Category Select */}
            <label className="sr-only" htmlFor="filter-category">
              Category
            </label>
            <select
              id="filter-category"
              value={activeCategory}
              onChange={(e) => onSelectCategory(e.target.value)}
              className="bg-canvas border border-border rounded-sm px-2.5 py-1.5 text-xs font-medium text-ink focus:outline-none focus:border-accent"
            >
              {QUICK_FILTER_PILLS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'Category: All' : cat}
                </option>
              ))}
            </select>

            {/* Size XS-XXL */}
            <label className="sr-only" htmlFor="filter-size">
              Size
            </label>
            <select
              id="filter-size"
              value={selectedSize}
              onChange={(e) => onSelectSize(e.target.value)}
              className="bg-canvas border border-border rounded-sm px-2.5 py-1.5 text-xs font-medium text-ink focus:outline-none focus:border-accent"
            >
              <option value="all">Size: All (XS–XXL)</option>
              {SIZES.map((sz) => (
                <option key={sz} value={sz}>
                  Size: {sz}
                </option>
              ))}
            </select>

            {/* Price Range */}
            <label className="sr-only" htmlFor="filter-price">
              Price range
            </label>
            <select
              id="filter-price"
              value={selectedPriceRange}
              onChange={(e) => onSelectPriceRange(e.target.value)}
              className="bg-canvas border border-border rounded-sm px-2.5 py-1.5 text-xs font-medium text-ink focus:outline-none focus:border-accent"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            {/* Color Swatch Filter */}
            <div
              className="flex items-center gap-1.5 bg-canvas border border-border rounded-sm px-2.5 py-1.5"
              role="group"
              aria-label="Filter by color"
            >
              <span className="text-[11px] font-medium text-stone mr-1">Color:</span>
              {COLOR_FILTERS.map((swatch) => {
                const active = selectedColor === swatch.id;
                if (swatch.id === 'all') {
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => onSelectColor('all')}
                      className={`text-[11px] px-1.5 py-0.5 rounded-xs transition-colors ${
                        active
                          ? 'bg-ink text-white font-semibold'
                          : 'text-stone hover:text-ink'
                      }`}
                    >
                      All
                    </button>
                  );
                }
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() =>
                      onSelectColor(active ? 'all' : swatch.id)
                    }
                    title={swatch.label}
                    aria-label={`Filter color ${swatch.label}`}
                    aria-pressed={active}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      active
                        ? 'ring-2 ring-accent ring-offset-1 scale-110 border-ink/40'
                        : 'border-border-strong hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Sort + Skeleton State Toggle */}
          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onToggleLoadingPreview}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border text-[11px] font-medium transition-colors ${
                isLoading
                  ? 'bg-accent-soft border-accent text-accent'
                  : 'bg-canvas border-border text-stone hover:text-ink'
              }`}
              title="Toggle loading skeleton preview"
            >
              <Sparkles className="w-3 h-3" />
              <span>{isLoading ? 'Loading Preview: On' : 'Skeleton State'}</span>
            </button>

            <div className="flex items-center gap-1.5">
              <label
                htmlFor="sort-products"
                className="text-[11px] font-medium uppercase tracking-[0.08em] text-stone hidden sm:inline"
              >
                Sort
              </label>
              <select
                id="sort-products"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="bg-canvas border border-border rounded-sm px-2.5 py-1.5 text-xs font-medium text-ink focus:outline-none focus:border-accent"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Chips + Count Summary */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-border">
          <div className="flex flex-wrap items-center gap-1.5">
            {hasActiveFilters ? (
              <>
                <span className="text-[11px] uppercase tracking-[0.08em] text-stone mr-1">
                  Active:
                </span>
                {activeCategory !== 'All' && (
                  <FilterChip
                    label={activeCategory}
                    onRemove={() => onSelectCategory('All')}
                  />
                )}
                {selectedSize !== 'all' && (
                  <FilterChip
                    label={`Size ${selectedSize}`}
                    onRemove={() => onSelectSize('all')}
                  />
                )}
                {selectedColor !== 'all' && (
                  <FilterChip
                    label={
                      COLOR_FILTERS.find((c) => c.id === selectedColor)?.label ||
                      selectedColor
                    }
                    onRemove={() => onSelectColor('all')}
                  />
                )}
                {selectedPriceRange !== 'all' && (
                  <FilterChip
                    label={
                      PRICE_RANGES.find((p) => p.id === selectedPriceRange)
                        ?.label || selectedPriceRange
                    }
                    onRemove={() => onSelectPriceRange('all')}
                  />
                )}
                {showWishlistOnly && (
                  <FilterChip
                    label="Saved Items"
                    onRemove={onToggleWishlistFilter}
                  />
                )}
                {searchQuery && (
                  <FilterChip
                    label={`Search: "${searchQuery}"`}
                    onRemove={onClearSearch}
                  />
                )}
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent hover:text-accent-hover underline underline-offset-4 ml-1.5"
                >
                  Reset Filters
                </button>
              </>
            ) : (
              <span className="text-xs text-stone">
                Showing complete Autumn / Everyday archive
              </span>
            )}
          </div>

          <span className="text-xs text-stone tabular-nums">
            Showing <strong className="text-ink font-semibold">{filteredCount}</strong> of{' '}
            {totalCount} pieces
          </span>
        </div>
      </div>
    </div>
  );
}

function FilterChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 bg-canvas border border-border px-2 py-0.5 rounded-xs text-[11px] font-medium text-ink">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="text-stone hover:text-accent transition-colors"
        aria-label={`Remove ${label} filter`}
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}
