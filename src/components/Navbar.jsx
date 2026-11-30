import React, { useState } from 'react';
import {
  Search,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react';
import { NAV_CATEGORIES } from '../data/products';

export default function Navbar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onOpenSearch,
  wishlistCount,
  showWishlistOnly,
  onToggleWishlistFilter,
  bagCount,
  onOpenBag,
  onOpenAccountInfo,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (cat) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 inset-x-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-border">
      {/* Top utility announcement */}
      <div className="bg-ink text-canvas text-center py-1.5 px-4">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em]">
          Complimentary express shipping across India above ₹4,000 • 14-day studio returns
        </p>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu + Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden p-1.5 -ml-1.5 text-ink hover:text-accent rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('All');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-baseline gap-2 group"
          >
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-ink uppercase">
              Kora &amp; Loom
            </span>
            <span className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-[0.14em] text-stone border-l border-border pl-2">
              Studio
            </span>
          </a>
        </div>

        {/* Center: Category Links (Desktop) */}
        <nav
          aria-label="Primary Categories"
          className="hidden xl:flex items-center gap-7 h-full"
        >
          {NAV_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleNavClick(category)}
                className={`relative h-full flex items-center text-xs font-medium uppercase tracking-[0.09em] transition-colors focus:outline-none focus-visible:text-accent ${
                  isActive
                    ? 'text-accent font-semibold'
                    : 'text-stone hover:text-ink'
                }`}
              >
                {category}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-accent" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search Trigger, Saved/Account Icons, Bag Counter */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-sm border border-border bg-surface text-stone hover:text-ink hover:border-border-strong transition-colors text-xs"
            aria-label="Search garments"
          >
            <Search className="w-4 h-4 text-ink" />
            <span className="hidden sm:inline max-w-[120px] truncate">
              {searchQuery ? `"${searchQuery}"` : 'Search'}
            </span>
            <kbd className="hidden md:inline-block text-[10px] font-medium bg-surface-muted text-stone px-1.5 py-0.5 rounded-xs border border-border">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleWishlistFilter}
            className={`relative p-2 rounded-sm border transition-colors ${
              showWishlistOnly
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-transparent text-stone hover:text-ink hover:bg-surface-muted'
            }`}
            aria-label="Toggle saved items"
            title="Saved items"
          >
            <Heart
              className="w-4 h-4"
              fill={showWishlistOnly ? 'currentColor' : 'none'}
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-accent text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccountInfo}
            className="hidden sm:flex p-2 rounded-sm text-stone hover:text-ink hover:bg-surface-muted transition-colors"
            aria-label="Account"
            title="Studio Account"
          >
            <User className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-3 sm:px-3.5 py-1.5 rounded-sm transition-colors text-xs font-medium uppercase tracking-[0.08em]"
            aria-label={`Open shopping bag with ${bagCount} items`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums font-semibold">({bagCount})</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-border bg-surface px-4 py-4 space-y-1">
          {['All', ...NAV_CATEGORIES].map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleNavClick(cat)}
                className={`w-full text-left px-3 py-2.5 rounded-sm text-xs font-medium uppercase tracking-[0.08em] transition-colors flex items-center justify-between ${
                  isActive
                    ? 'bg-accent-soft text-accent font-semibold'
                    : 'text-ink hover:bg-surface-muted'
                }`}
              >
                <span>{cat === 'All' ? 'All Apparel' : cat}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
