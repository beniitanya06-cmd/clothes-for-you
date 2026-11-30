import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS, PRICE_RANGES } from './data/products';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import FilterBar from './components/FilterBar';
import ProductGrid from './components/ProductGrid';
import QuickViewDrawer from './components/QuickViewDrawer';
import ShoppingBagDrawer from './components/ShoppingBagDrawer';
import SearchModal from './components/SearchModal';
import SizeGuideModal from './components/SizeGuideModal';
import InfoModal from './components/InfoModal';
import Footer from './components/Footer';

const INITIAL_BAG = [
  {
    key: 'kl-merino-cardigan-M-terracotta',
    id: 'kl-merino-cardigan',
    title: 'Merino Waffle Knit Cardigan',
    priceInr: 7800,
    size: 'M',
    colorId: 'terracotta',
    colorName: 'Terracotta',
    gsm: 380,
    image: PRODUCTS[0].studioImage,
    quantity: 1,
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [wishlistIds, setWishlistIds] = useState(['kl-merino-cardigan', 'kl-archival-mockneck']);
  const [isLoading, setIsLoading] = useState(false);
  const [currency, setCurrency] = useState('INR');

  // Modals & Drawers
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [infoModalTopic, setInfoModalTopic] = useState(null);
  const [quickViewState, setQuickViewState] = useState(null);

  // Shopping Bag State
  const [bagItems, setBagItems] = useState(INITIAL_BAG);
  const [recentlyAddedKey, setRecentlyAddedKey] = useState(null);
  const [recentlyAddedLabel, setRecentlyAddedLabel] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');

  // Cmd+K / Ctrl+K shortcut for live search
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const filteredProducts = useMemo(() => {
    const priceRule =
      PRICE_RANGES.find((r) => r.id === selectedPriceRange) || PRICE_RANGES[0];
    const query = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (
        activeCategory !== 'All' &&
        !product.collections.includes(activeCategory) &&
        product.category !== activeCategory
      ) {
        return false;
      }

      if (selectedSize !== 'all' && product.outOfStockSizes.includes(selectedSize)) {
        return false;
      }

      if (
        selectedColor !== 'all' &&
        !product.colorways.some((c) => c.id === selectedColor)
      ) {
        return false;
      }

      if (product.priceInr < priceRule.min || product.priceInr > priceRule.max) {
        return false;
      }

      if (showWishlistOnly && !wishlistIds.includes(product.id)) {
        return false;
      }

      if (query) {
        const matchesQuery =
          product.title.toLowerCase().includes(query) ||
          product.fabricSummary.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'price-desc') return b.priceInr - a.priceInr;
      if (sortBy === 'newest') return b.releaseOrder - a.releaseOrder;
      return a.featuredRank - b.featuredRank;
    });
  }, [
    activeCategory,
    selectedSize,
    selectedColor,
    selectedPriceRange,
    sortBy,
    searchQuery,
    showWishlistOnly,
    wishlistIds,
  ]);

  const hasActiveFilters =
    activeCategory !== 'All' ||
    selectedSize !== 'all' ||
    selectedColor !== 'all' ||
    selectedPriceRange !== 'all' ||
    showWishlistOnly ||
    Boolean(searchQuery.trim());

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSelectedSize('all');
    setSelectedColor('all');
    setSelectedPriceRange('all');
    setSortBy('featured');
    setSearchQuery('');
    setShowWishlistOnly(false);
    setIsLoading(false);
  };

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToBag = (product, size, color) => {
    const selectedColor = color || product.colorways[0];
    const key = `${product.id}-${size}-${selectedColor.id}`;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          title: product.title,
          priceInr: product.priceInr,
          size,
          colorId: selectedColor.id,
          colorName: selectedColor.name,
          gsm: product.gsm,
          image: product.studioImage,
          quantity: 1,
        },
      ];
    });

    setRecentlyAddedKey(key);
    setRecentlyAddedLabel(`${product.title} (Size ${size} · ${selectedColor.name})`);
    setBagOpen(true);
  };

  const handleUpdateQuantity = (key, nextQty) => {
    if (nextQty <= 0) {
      setBagItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (key) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setShowWishlistOnly(false);
          setActiveCategory(cat);
        }}
        searchQuery={searchQuery}
        onOpenSearch={() => setSearchOpen(true)}
        wishlistCount={wishlistIds.length}
        showWishlistOnly={showWishlistOnly}
        onToggleWishlistFilter={() => setShowWishlistOnly((prev) => !prev)}
        bagCount={bagCount}
        onOpenBag={() => {
          setRecentlyAddedLabel('');
          setBagOpen(true);
        }}
        onOpenAccountInfo={() => setInfoModalTopic('account')}
      />

      <main className="flex-1">
        <HeroBanner
          onShopKnitwear={() => {
            setShowWishlistOnly(false);
            setActiveCategory('Knitwear');
            document
              .getElementById('catalog')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <section
          id="catalog"
          className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-14"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent block mb-1">
                Seasonal Catalog
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                {showWishlistOnly
                  ? 'Saved Apparel'
                  : activeCategory === 'All'
                    ? 'Everyday Apparel & Knitwear'
                    : activeCategory}
              </h2>
            </div>
            <p className="text-xs text-stone max-w-sm">
              Hover or tap any garment card to toggle studio and fabric detail views, select XS–XXL sizes, or open Quick View.
            </p>
          </div>

          <FilterBar
            activeCategory={activeCategory}
            onSelectCategory={(cat) => {
              setShowWishlistOnly(false);
              setActiveCategory(cat);
            }}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
            selectedColor={selectedColor}
            onSelectColor={setSelectedColor}
            selectedPriceRange={selectedPriceRange}
            onSelectPriceRange={setSelectedPriceRange}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showWishlistOnly={showWishlistOnly}
            onToggleWishlistFilter={() => setShowWishlistOnly((prev) => !prev)}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            totalCount={PRODUCTS.length}
            filteredCount={filteredProducts.length}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            isLoading={isLoading}
            onToggleLoadingPreview={() => setIsLoading((prev) => !prev)}
          />

          <ProductGrid
            products={filteredProducts}
            isLoading={isLoading}
            currency={currency}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={handleAddToBag}
            onOpenQuickView={(product, size, color) =>
              setQuickViewState({ product, size, color })
            }
            onResetFilters={handleResetFilters}
          />
        </section>
      </main>

      <Footer
        currency={currency}
        onCurrencyChange={setCurrency}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onOpenCareModal={(topic) => setInfoModalTopic(topic)}
      />

      <QuickViewDrawer
        product={quickViewState?.product}
        initialSize={quickViewState?.size}
        initialColor={quickViewState?.color}
        currency={currency}
        isWishlisted={
          quickViewState?.product
            ? wishlistIds.includes(quickViewState.product.id)
            : false
        }
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setQuickViewState(null)}
        onAddToBag={handleAddToBag}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      <ShoppingBagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        currency={currency}
        recentlyAddedKey={recentlyAddedKey}
        recentlyAddedLabel={recentlyAddedLabel}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onRemovePromo={() => setAppliedPromo('')}
        onClearBag={() => {
          setBagItems([]);
          setAppliedPromo('');
          setRecentlyAddedKey(null);
          setRecentlyAddedLabel('');
        }}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        products={PRODUCTS}
        currency={currency}
        onSelectProduct={(product) =>
          setQuickViewState({
            product,
            size: 'M',
            color: product.colorways[0],
          })
        }
      />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />

      <InfoModal
        topic={infoModalTopic}
        onClose={() => setInfoModalTopic(null)}
      />
    </div>
  );
}
