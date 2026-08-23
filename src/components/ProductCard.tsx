import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBag, Star, Eye, Zap, Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  badgeText?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, badgeText }) => {
  const { toggleWishlist, isInWishlist, addToCart, openProductQuickView } = useStore();
  const isSaved = isInWishlist(product.id);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isQuickSizeOpen, setIsQuickSizeOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const currentColor = product.colors[selectedColorIdx] || product.colors[0];
  const currentImage = product.images[currentColor.imageIndex || 0] || product.images[0];

  const handleQuickAdd = (sizeToUse: number) => {
    addToCart(product, sizeToUse, currentColor.hex, currentColor.name, 1);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      setIsQuickSizeOpen(false);
    }, 900);
  };

  return (
    <div
      className="group relative flex flex-col rounded-3xl bg-[#13151e]/80 hover:bg-[#181b26] border border-white/5 hover:border-white/20 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl"
      id={`product-card-${product.id}`}
    >
      {/* Top Media Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-[#1c1f2b] to-[#12141c] p-4 flex items-center justify-center">
        
        {/* Badges on Top */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {badgeText ? (
            <span className="px-2.5 py-1 rounded-lg bg-[#ff3b30] text-white text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-md">
              {badgeText}
            </span>
          ) : product.isNewDrop ? (
            <span className="px-2.5 py-1 rounded-lg bg-[#ff3b30] text-white text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-md">
              NEW DROP
            </span>
          ) : product.isLimited ? (
            <span className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-md">
              LIMITED
            </span>
          ) : null}

          {product.discountPercentage > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-emerald-400 text-[10px] font-mono font-bold tracking-tight backdrop-blur-md border border-emerald-500/20">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-20 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 active:scale-90 ${
            isSaved
              ? 'bg-[#ff3b30] text-white shadow-[0_0_15px_rgba(255,59,48,0.5)]'
              : 'bg-black/40 text-zinc-300 hover:text-white hover:bg-black/70 border border-white/10'
          }`}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
        </button>

        {/* Sneaker Image */}
        <div
          className="relative z-0 w-full h-full flex items-center justify-center cursor-pointer"
          onClick={() => openProductQuickView(product)}
        >
          <img
            src={currentImage}
            alt={product.name}
            className="max-h-[85%] max-w-[88%] object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)] group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-500 rounded-xl"
            loading="lazy"
          />
        </div>

        {/* Hover Quick View Overlay Action */}
        <button
          onClick={() => openProductQuickView(product)}
          className="absolute inset-x-4 bottom-3 z-10 py-2 rounded-xl bg-black/80 hover:bg-black text-white text-xs font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center gap-1.5 backdrop-blur-md border border-white/15"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Card Info Details */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Category, Gender, Rating */}
          <div className="flex items-center justify-between text-xs text-zinc-400 font-mono mb-1">
            <span className="uppercase tracking-wider text-zinc-400">
              {product.category} • {product.gender}
            </span>
            <div className="flex items-center gap-1 text-amber-400 font-semibold">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{product.rating}</span>
              <span className="text-[10px] text-zinc-500 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => openProductQuickView(product)}
            className="font-display text-lg font-bold text-white tracking-tight cursor-pointer group-hover:text-[#ff3b30] transition-colors line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
            {product.tagline}
          </p>
        </div>

        {/* Colorway Switcher */}
        {product.colors.length > 1 && (
          <div className="flex items-center gap-1.5 py-0.5">
            {product.colors.map((c, i) => (
              <button
                key={c.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColorIdx(i);
                }}
                className={`w-3.5 h-3.5 rounded-full transition-all border ${
                  selectedColorIdx === i
                    ? 'ring-2 ring-white ring-offset-2 ring-offset-[#13151e] scale-110 border-white'
                    : 'border-white/30 hover:scale-105'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
                aria-label={`Select color ${c.name}`}
              />
            ))}
            <span className="text-[10px] text-zinc-500 font-mono ml-1">
              {product.colors.length} colors
            </span>
          </div>
        )}

        {/* Price & Quick Add */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between mt-auto">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-lg font-extrabold text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="font-mono text-xs text-zinc-500 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          {/* Quick Add Button / Trigger */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsQuickSizeOpen(!isQuickSizeOpen);
              }}
              className={`p-2.5 rounded-xl font-bold transition-all duration-200 flex items-center justify-center active:scale-95 ${
                addedAnimation
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white text-black hover:bg-[#ff3b30] hover:text-white shadow-md'
              }`}
              aria-label="Quick Add to cart"
              id={`quick-add-btn-${product.id}`}
            >
              {addedAnimation ? (
                <Check className="w-4 h-4" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
            </button>

            {/* Quick Size Popover */}
            <AnimatePresence>
              {isQuickSizeOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="absolute bottom-12 right-0 z-30 w-56 p-3 rounded-2xl bg-[#1c1f2b] border border-white/20 shadow-2xl backdrop-blur-xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                      Select UK Size
                    </span>
                    <button
                      onClick={() => setIsQuickSizeOpen(false)}
                      className="text-[10px] text-zinc-400 hover:text-white font-mono"
                    >
                      Close
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                          selectedSize === s
                            ? 'bg-[#ff3b30] text-white shadow-sm'
                            : 'bg-white/5 text-zinc-300 hover:bg-white/15'
                        }`}
                      >
                        UK {s}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handleQuickAdd(selectedSize)}
                    className="w-full py-2 rounded-xl bg-white text-black font-extrabold text-xs tracking-wider uppercase hover:bg-[#ff3b30] hover:text-white transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5" /> Add UK {selectedSize}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
