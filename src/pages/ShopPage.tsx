import { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ModelSeries, StorageOption } from '../types';
import { formatETB } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const MODEL_OPTIONS: (ModelSeries | 'All')[] = [
  'All',
  'iPhone 17',
  'iPhone 16',
  'iPhone 15',
  'iPhone 14',
  'iPhone 13',
  'Older models',
];

const STORAGE_OPTIONS: (StorageOption | 'All')[] = [
  'All',
  '64GB',
  '128GB',
  '256GB',
  '512GB',
  '1TB',
];

export function ShopPage() {
  const { products, shopFilters, setShopFilters, resetShopFilters } = useStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const uniqueColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      p.colors.forEach((c) => {
        if (!map.has(c.name)) {
          map.set(c.name, c.hex);
        }
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = shopFilters.searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (query) {
        const hay = `${p.name} ${p.series} ${p.shortDescription} ${p.specs.processor}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      if (shopFilters.series !== 'All' && p.series !== shopFilters.series) {
        return false;
      }

      if (p.basePriceETB > shopFilters.maxPriceETB) {
        return false;
      }

      if (
        shopFilters.storage !== 'All' &&
        !p.storageOptions.includes(shopFilters.storage)
      ) {
        return false;
      }

      if (
        shopFilters.color !== 'All' &&
        !p.colors.some((c) => c.name === shopFilters.color)
      ) {
        return false;
      }

      if (shopFilters.availability === 'In Stock' && !p.inStock) {
        return false;
      }
      if (shopFilters.availability === 'Out of Stock' && p.inStock) {
        return false;
      }

      return true;
    });

    if (shopFilters.sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePriceETB - b.basePriceETB);
    }
    if (shopFilters.sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePriceETB - a.basePriceETB);
    }
    return [...list].sort((a, b) => b.releaseOrder - a.releaseOrder);
  }, [products, shopFilters]);

  const FilterControls = () => (
    <div className="space-y-6">
      {/* Model Series */}
      <div>
        <h3 className="text-xs font-bold text-[#111113] mb-3">iPhone Model</h3>
        <div className="space-y-1.5">
          {MODEL_OPTIONS.map((model) => {
            const active = shopFilters.series === model;
            return (
              <button
                key={model}
                type="button"
                onClick={() => setShopFilters((prev) => ({ ...prev, series: model }))}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
                  active
                    ? 'bg-[#FF6A00] text-white font-semibold'
                    : 'text-[#111113]/80 hover:bg-[#F5F5F7]'
                }`}
              >
                <span>{model === 'All' ? 'All Models' : model}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="pt-5 border-t border-black/[0.07]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-[#111113]">Max Price</h3>
          <span className="text-xs font-semibold text-[#FF6A00] tabular-nums">
            {formatETB(shopFilters.maxPriceETB)}
          </span>
        </div>
        <input
          type="range"
          min={50000}
          max={270000}
          step={5000}
          value={shopFilters.maxPriceETB}
          onChange={(e) =>
            setShopFilters((prev) => ({
              ...prev,
              maxPriceETB: Number(e.target.value),
            }))
          }
          aria-label="Maximum price in Ethiopian Birr"
          className="w-full accent-[#FF6A00] cursor-pointer"
        />
        <div className="flex items-center justify-between text-[11px] text-[#6E6E73] tabular-nums mt-1">
          <span>50,000 ETB</span>
          <span>270,000 ETB</span>
        </div>
      </div>

      {/* Storage Capacity */}
      <div className="pt-5 border-t border-black/[0.07]">
        <h3 className="text-xs font-bold text-[#111113] mb-3">Storage Capacity</h3>
        <div className="grid grid-cols-3 gap-2">
          {STORAGE_OPTIONS.map((cap) => {
            const active = shopFilters.storage === cap;
            return (
              <button
                key={cap}
                type="button"
                onClick={() => setShopFilters((prev) => ({ ...prev, storage: cap }))}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[#111113] text-white border-[#111113]'
                    : 'bg-white text-[#111113] border-black/10 hover:border-[#FF6A00]'
                }`}
              >
                {cap}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Finish */}
      <div className="pt-5 border-t border-black/[0.07]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-[#111113]">Color</h3>
          {shopFilters.color !== 'All' && (
            <button
              type="button"
              onClick={() => setShopFilters((prev) => ({ ...prev, color: 'All' }))}
              className="text-xs text-[#FF6A00] hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShopFilters((prev) => ({ ...prev, color: 'All' }))}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              shopFilters.color === 'All'
                ? 'bg-[#111113] text-white border-[#111113]'
                : 'bg-white text-[#111113] border-black/10 hover:border-[#FF6A00]'
            }`}
          >
            All
          </button>
          {uniqueColors.map((c) => {
            const active = shopFilters.color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() =>
                  setShopFilters((prev) => ({
                    ...prev,
                    color: active ? 'All' : c.name,
                  }))
                }
                title={c.name}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs border transition-colors ${
                  active
                    ? 'border-[#FF6A00] bg-[#FF6A00]/10 font-semibold text-[#111113]'
                    : 'border-black/10 bg-white text-[#111113]/80 hover:border-black/25'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="truncate max-w-[100px]">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-5 border-t border-black/[0.07]">
        <h3 className="text-xs font-bold text-[#111113] mb-3">Availability</h3>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F5F5F7] rounded-xl">
          {(['All', 'In Stock', 'Out of Stock'] as const).map((status) => {
            const active = shopFilters.availability === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() =>
                  setShopFilters((prev) => ({ ...prev, availability: status }))
                }
                className={`py-2 px-2 rounded-lg text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-white text-[#111113] shadow-sm'
                    : 'text-[#6E6E73] hover:text-[#111113]'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reset Button */}
      <button
        type="button"
        onClick={resetShopFilters}
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-black/10 text-xs font-semibold text-[#111113] hover:bg-[#F5F5F7] transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Reset Filters</span>
      </button>
    </div>
  );

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Header Banner */}
      <div className="bg-[#F5F5F7] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111113]">
            Shop Apple iPhones
          </h1>
          <p className="text-sm sm:text-base text-[#6E6E73] mt-2">
            Filter by model, storage capacity, color finish, and Ethiopian Birr budget.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Search & Sort Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-black/[0.07]">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#6E6E73] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={shopFilters.searchQuery}
              onChange={(e) =>
                setShopFilters((prev) => ({ ...prev, searchQuery: e.target.value }))
              }
              placeholder="Search by iPhone model name..."
              aria-label="Search by iPhone name"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm text-[#111113] placeholder:text-[#6E6E73] focus:outline-none transition-colors"
            />
            {shopFilters.searchQuery && (
              <button
                type="button"
                onClick={() =>
                  setShopFilters((prev) => ({ ...prev, searchQuery: '' }))
                }
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#111113]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* Mobile Filter Button */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((o) => !o)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 text-xs font-semibold text-[#111113] hover:bg-[#F5F5F7]"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#FF6A00]" />
              <span>Filters</span>
            </button>

            <span className="text-xs text-[#6E6E73] tabular-nums hidden sm:inline">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'model' : 'models'}
            </span>

            {/* Sort Select */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-medium text-[#6E6E73]">
                Sort:
              </label>
              <select
                id="sort-select"
                value={shopFilters.sortBy}
                onChange={(e) =>
                  setShopFilters((prev) => ({
                    ...prev,
                    sortBy: e.target.value as 'newest' | 'price-asc' | 'price-desc',
                  }))
                }
                className="px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-black/10 text-xs font-semibold text-[#111113] focus:outline-none focus:border-[#FF6A00]"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Filters Collapsible Panel */}
        {mobileFiltersOpen && (
          <div className="lg:hidden my-6 p-5 rounded-2xl border border-black/10 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-[#111113]">Filter iPhones</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="text-xs font-semibold text-[#FF6A00]"
              >
                Done
              </button>
            </div>
            <FilterControls />
          </div>
        )}

        {/* Main 2-Column Catalog Layout */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 p-6 rounded-2xl border border-black/[0.07] bg-white">
            <FilterControls />
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 px-6 rounded-2xl bg-[#F5F5F7] border border-black/[0.05]">
                <h2 className="text-lg font-bold text-[#111113]">No products found</h2>
                <p className="text-sm text-[#6E6E73] mt-2 max-w-md mx-auto">
                  No iPhones matched your current filters. Try raising the maximum price or clearing model and color filters.
                </p>
                <button
                  type="button"
                  onClick={resetShopFilters}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-xs font-semibold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
