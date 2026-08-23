import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ShoppingBag,
  Trash2,
  Heart,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Tag,
  Truck,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    toggleWishlist,
    cartSubtotal,
    cartDiscount,
    deliveryFee,
    cartTotal,
    freeShippingThreshold,
    couponCode,
    applyCoupon,
    removeCoupon,
    setIsCheckoutOpen,
    setSelectedCategory,
  } = useStore();

  const [inputCoupon, setInputCoupon] = useState('');

  if (!isCartOpen) return null;

  const freeShippingLeft = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const success = applyCoupon(inputCoupon);
    if (success) {
      setInputCoupon('');
    }
  };

  const handleMoveToWishlist = (item: typeof cart[0]) => {
    toggleWishlist(item.product);
    removeFromCart(item.id);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Drawer Container */}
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
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white uppercase tracking-tight">
                  YOUR BAG
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)} Items Selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Milestone Progress Bar */}
          <div className="px-6 py-3 bg-[#181b28] border-b border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Truck className="w-3.5 h-3.5 text-[#ff3b30]" />
                {freeShippingLeft === 0 ? (
                  <span className="text-emerald-400 font-bold">You unlocked FREE Express Delivery! 🚀</span>
                ) : (
                  <span>
                    Add <strong className="text-white">₹{freeShippingLeft.toLocaleString('en-IN')}</strong> for Free Delivery
                  </span>
                )}
              </span>
              <span className="text-[10px] text-zinc-500 font-bold">{freeShippingProgress}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#ff3b30] to-emerald-400 transition-all duration-500 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/15 transition-all flex gap-4 relative group"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-xl bg-[#1c1f2e] p-1.5 flex items-center justify-center flex-shrink-0 border border-white/10">
                    <img
                      src={item.selectedImage}
                      alt={item.product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Item Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm font-bold text-white line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-zinc-500 hover:text-rose-400 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-xs text-zinc-400 font-mono mt-0.5 space-x-2">
                        <span>Size: UK {item.selectedSize}</span>
                        <span>•</span>
                        <span>{item.selectedColor}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
                      {/* Quantity Stepper */}
                      <div className="flex items-center bg-white/5 rounded-lg border border-white/10 p-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded hover:bg-white/10 text-zinc-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-mono font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded hover:bg-white/10 text-zinc-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price & Move to Wishlist */}
                      <div className="text-right flex items-center gap-3">
                        <button
                          onClick={() => handleMoveToWishlist(item)}
                          className="text-[10px] text-zinc-500 hover:text-white flex items-center gap-1 transition-colors"
                          title="Move to saved list"
                        >
                          <Heart className="w-3 h-3" /> Save
                        </button>

                        <span className="font-mono text-sm font-extrabold text-white">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-zinc-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-display text-lg font-bold text-white uppercase">
                  Your Bag is Empty
                </h4>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  You haven't added any heat yet. Check out the latest 2026 streetwear sneaker drops!
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setSelectedCategory('All');
                    const elem = document.getElementById('best-sellers-section');
                    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#ff3b30] hover:text-white transition-colors shadow-lg"
                >
                  EXPLORE DROPS
                </button>
              </div>
            )}
          </div>

          {/* Bottom Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-[#151824] space-y-4">
              {/* Coupon Form */}
              <div>
                {couponCode ? (
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-between text-xs font-mono">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <Tag className="w-3.5 h-3.5" /> Coupon '{couponCode}' Applied
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-zinc-400 hover:text-white underline text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Coupon code (try GENZ10)"
                        value={inputCoupon}
                        onChange={(e) => setInputCoupon(e.target.value)}
                        className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-zinc-500 uppercase font-mono focus:outline-none focus:border-[#ff3b30]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {/* One click coupon pills */}
                {!couponCode && (
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-[10px] text-zinc-500 font-mono">Try:</span>
                    <button
                      onClick={() => applyCoupon('GENZ10')}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 hover:bg-white/15 text-[#ff3b30] border border-[#ff3b30]/30"
                    >
                      GENZ10 (10% OFF)
                    </button>
                    <button
                      onClick={() => applyCoupon('KICKS500')}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 hover:bg-white/15 text-emerald-400 border border-emerald-500/30"
                    >
                      KICKS500 (₹500 OFF)
                    </button>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs font-mono text-zinc-400 pt-2 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-bold">
                    ₹{cartSubtotal.toLocaleString('en-IN')}
                  </span>
                </div>

                {cartDiscount > 0 && (
                  <div className="flex items-center justify-between text-emerald-400 font-semibold">
                    <span>Discount</span>
                    <span>- ₹{cartDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span>Estimated Delivery</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-400 font-bold uppercase">FREE</span>
                    ) : (
                      `₹${deliveryFee}`
                    )}
                  </span>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-baseline justify-between text-white">
                  <span className="font-display text-sm font-bold uppercase tracking-wider">
                    Total (INR)
                  </span>
                  <span className="font-mono text-xl font-extrabold text-white">
                    ₹{cartTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-4 rounded-2xl bg-[#ff3b30] hover:bg-[#ff2416] text-white font-extrabold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,59,48,0.5)] active:scale-95"
                id="cart-proceed-checkout-btn"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
