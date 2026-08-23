import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Flame, ArrowRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    products,
    openProductQuickView,
    setSearchQuery: setGlobalSearchQuery,
    setSelectedCategory,
  } = useStore();

  const [localQuery, setLocalQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setLocalQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const searchResults = localQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(localQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(localQuery.toLowerCase()) ||
          p.gender.toLowerCase().includes(localQuery.toLowerCase()) ||
          p.tagline.toLowerCase().includes(localQuery.toLowerCase())
      )
    : [];

  const trendingTags = [
    'Aero One',
    'Street X',
    'Chunky Sole',
    'Running',
    'Slides',
    'Under ₹3000',
    'High-Tops',
  ];

  const handleTagClick = (tag: string) => {
    if (tag === 'Under ₹3000') {
      setGlobalSearchQuery('');
      setSelectedCategory('All');
    } else {
      setLocalQuery(tag);
    }
  };

  const handleSelectProduct = (product: typeof products[0]) => {
    setIsSearchOpen(false);
    openProductQuickView(product);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Search Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl bg-[#11131c] border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 space-y-6"
        >
          {/* Search Input Bar */}
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search sneakers, drops, categories..."
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="w-full bg-[#181a26] border border-white/15 rounded-2xl pl-12 pr-12 py-4 text-sm sm:text-base text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30] shadow-inner"
            />
            {localQuery ? (
              <button
                onClick={() => setLocalQuery('')}
                className="absolute right-4 text-zinc-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute right-4 text-zinc-400 hover:text-white p-1 text-xs font-mono"
              >
                ESC
              </button>
            )}
          </div>

          {/* Trending Searches Pills */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <Flame className="w-3 h-3 text-[#ff3b30]" /> Trending Searches
            </span>
            <div className="flex flex-wrap gap-2">
              {trendingTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white text-xs font-mono transition-colors border border-white/5"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Search Results */}
          {localQuery.trim() && (
            <div className="space-y-3 pt-2 border-t border-white/10 max-h-80 overflow-y-auto pr-1">
              <span className="text-[11px] font-mono text-zinc-400 uppercase">
                {searchResults.length} Match{searchResults.length !== 1 ? 'es' : ''} Found
              </span>

              {searchResults.length > 0 ? (
                searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(product)}
                    className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer border border-transparent hover:border-white/10 group"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-14 h-14 object-contain rounded-xl bg-[#181a26] p-1 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-sm font-bold text-white group-hover:text-[#ff3b30] transition-colors truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs text-zinc-400 font-mono">
                        {product.category} • {product.gender}
                      </p>
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-sm font-bold text-white block">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] text-amber-400 justify-end">
                        <Star className="w-2.5 h-2.5 fill-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-zinc-400 font-mono">
                  No sneakers found matching "{localQuery}". Try searching for 'Aero', 'Street' or 'Slide'.
                </div>
              )}
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
