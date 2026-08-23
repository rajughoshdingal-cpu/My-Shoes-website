import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    moveToCartFromWishlist,
    openProductQuickView,
  } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsWishlistOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Drawer Window */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-[#11131c] border-l border-white/10 text-white shadow-2xl z-10 flex flex-col h-full overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#151824]/90 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#ff3b30]/15 text-[#ff3b30]">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight">
                  SAVED KICKS
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  {wishlist.length} Items Saved
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlist.length > 0 ? (
              wishlist.map((item) => (
                <div
                  key={item.productId}
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/15 transition-all flex gap-4 relative group"
                >
                  <div
                    className="w-20 h-20 rounded-xl bg-[#1c1f2e] p-1.5 flex items-center justify-center flex-shrink-0 cursor-pointer"
                    onClick={() => {
                      setIsWishlistOpen(false);
                      openProductQuickView(item.product);
                    }}
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          onClick={() => {
                            setIsWishlistOpen(false);
                            openProductQuickView(item.product);
                          }}
                          className="font-display text-sm font-bold text-white line-clamp-1 cursor-pointer hover:text-[#ff3b30]"
                        >
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => toggleWishlist(item.product)}
                          className="text-zinc-500 hover:text-rose-400 p-1"
                          title="Remove from saved"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-zinc-400 font-mono">
                        {item.product.category} • {item.product.gender}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5">
                      <span className="font-mono text-sm font-bold text-white">
                        ₹{item.product.price.toLocaleString('en-IN')}
                      </span>

                      <button
                        onClick={() => moveToCartFromWishlist(item.product)}
                        className="px-3 py-1.5 rounded-xl bg-white text-black font-extrabold text-[11px] uppercase tracking-wider hover:bg-[#ff3b30] hover:text-white transition-colors flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-zinc-500">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="font-display text-lg font-bold text-white uppercase">
                  Wishlist is Empty
                </h4>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  Click the heart icon on any sneaker card to save your favorite pairs for later.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
