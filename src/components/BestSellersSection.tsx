import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SlidersHorizontal,
  ArrowUpDown,
  Search,
  Sparkles,
  RotateCcw,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export const BestSellersSection: React.FC = () => {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    selectedGender,
    setSelectedGender,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const [sortOption, setSortOption] = useState<'popular' | 'newest' | 'price-asc' | 'price-desc'>('popular');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<number | null>(null);
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(5000);

  const categories = ['All', 'Sneakers', 'Running', 'Casual', 'Streetwear', 'Slides'];
  const genders = ['All', 'Men', 'Women', 'Unisex'];
  const availableSizes = [5, 6, 7, 8, 9, 10, 11];

  // Filtering & Sorting Logic
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category Filter
    if (selectedCategory && selectedCategory !== 'All') {
      if (selectedCategory === 'New Drops') {
        list = list.filter((p) => p.isNewDrop || p.isLimited);
      } else if (selectedCategory === 'Sale') {
        list = list.filter((p) => p.discountPercentage >= 35);
      } else {
        list = list.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
      }
    }

    // Gender Filter
    if (selectedGender && selectedGender !== 'All') {
      list = list.filter(
        (p) => p.gender === selectedGender || p.gender === 'Unisex'
      );
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      );
    }

    // Size Filter
    if (selectedSizeFilter !== null) {
      list = list.filter((p) => p.sizes.includes(selectedSizeFilter));
    }

    // Max Price Filter
    list = list.filter((p) => p.price <= maxPriceFilter);

    // Sorting
    if (sortOption === 'popular') {
      list.sort((a, b) => b.rating * b.reviewsCount - a.rating * a.reviewsCount);
    } else if (sortOption === 'newest') {
      list.sort((a, b) => (b.isNewDrop ? 1 : 0) - (a.isNewDrop ? 1 : 0));
    } else if (sortOption === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, selectedCategory, selectedGender, searchQuery, selectedSizeFilter, maxPriceFilter, sortOption]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedGender('All');
    setSearchQuery('');
    setSelectedSizeFilter(null);
    setMaxPriceFilter(5000);
    setSortOption('popular');
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0c0d10]" id="best-sellers-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Subtitle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>THE VAULT</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
              BEST SELLERS & SNEAKERS
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-lg">
              Precision engineered kicks crafted with shock-absorbent cushioning and unapologetic design.
            </p>
          </div>

          <div className="text-xs font-mono text-zinc-400 self-start sm:self-auto bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            SHOWING <span className="text-white font-bold">{filteredProducts.length}</span> OF {products.length} STYLES
          </div>
        </div>

        {/* Category Pills & Filters Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-white text-black shadow-lg scale-105'
                      : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
                  }`}
                  id={`cat-filter-${cat.toLowerCase()}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Controls: Gender, Sort, Size Filter */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Gender Toggle */}
            <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10">
              {genders.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
                    selectedGender === g
                      ? 'bg-[#ff3b30] text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400 absolute left-3 pointer-events-none" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="bg-[#141721] text-zinc-200 text-xs font-mono font-semibold pl-8 pr-7 py-2 rounded-xl border border-white/15 focus:outline-none focus:border-[#ff3b30] appearance-none cursor-pointer"
                id="sort-select"
              >
                <option value="popular">Sort: Popular</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Quick Size Filter Pills */}
            <div className="hidden xl:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              <span className="text-[10px] font-mono text-zinc-500 px-1 uppercase">UK Size:</span>
              {availableSizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSizeFilter(selectedSizeFilter === s ? null : s)}
                  className={`w-6 h-6 rounded-md text-[10px] font-mono font-bold transition-all ${
                    selectedSizeFilter === s
                      ? 'bg-white text-black'
                      : 'text-zinc-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Reset Filters if any active */}
            {(selectedCategory !== 'All' ||
              selectedGender !== 'All' ||
              searchQuery ||
              selectedSizeFilter !== null ||
              sortOption !== 'popular') && (
              <button
                onClick={handleResetFilters}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 transition-colors"
                title="Reset Filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}

          </div>

        </div>

        {/* Active Search Query Tag */}
        {searchQuery && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-xs text-zinc-400 font-mono">Searching for:</span>
            <span className="px-2.5 py-1 rounded-lg bg-[#ff3b30]/20 text-[#ff3b30] text-xs font-mono font-bold flex items-center gap-1.5">
              "{searchQuery}"
              <button onClick={() => setSearchQuery('')} className="hover:text-white">
                ✕
              </button>
            </span>
          </div>
        )}

        {/* Product Cards Grid */}
        <div className="mt-8">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl bg-white/5 border border-white/10 p-8 max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-zinc-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-white uppercase">
                No Kicks Found
              </h3>
              <p className="text-sm text-zinc-400">
                No sneakers match your selected filters. Try resetting the filters or searching for something else.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-[#ff3b30] hover:text-white transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
