import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  RotateCcw,
  ShieldCheck,
  Ruler,
  Check,
  Minus,
  Plus,
  Share2,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsCheckoutOpen,
    setIsCartOpen,
    setIsSizeGuideOpen,
    reviews,
    addReview,
    showToast,
  } = useStore();

  if (!selectedProduct) return null;

  const isSaved = isInWishlist(selectedProduct.id);

  // States
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number>(
    selectedProduct.sizes[1] || selectedProduct.sizes[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'materials' | 'reviews'>('details');

  // Review Form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  const currentColor = selectedProduct.colors[selectedColorIdx] || selectedProduct.colors[0];

  const handleColorChange = (index: number) => {
    setSelectedColorIdx(index);
    const colorObj = selectedProduct.colors[index];
    if (colorObj && colorObj.imageIndex !== undefined) {
      setActiveImageIdx(colorObj.imageIndex % selectedProduct.images.length);
    }
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct, selectedSize, currentColor.hex, currentColor.name, quantity);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, selectedSize, currentColor.hex, currentColor.name, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Check out ${selectedProduct.name} on KICKS`,
        text: selectedProduct.tagline,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied! 📋', 'Product link copied to clipboard.');
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewTitle || !reviewComment) {
      showToast('Missing Fields', 'Please fill in all review details.', 'error');
      return;
    }
    addReview({
      author: reviewName,
      city: reviewCity || 'India',
      rating: reviewRating,
      title: reviewTitle,
      comment: reviewComment,
      productName: selectedProduct.name,
      verified: true,
      sizeBought: `UK ${selectedSize}`,
    });
    setShowReviewForm(false);
    setReviewName('');
    setReviewTitle('');
    setReviewComment('');
  };

  // Product reviews
  const productReviews = reviews.filter((r) => r.productName === selectedProduct.name);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-2 sm:p-4 lg:p-6">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl rounded-3xl bg-[#11131b] border border-white/15 text-white shadow-2xl overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#151824]/80 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase">
              <span>{selectedProduct.category}</span>
              <span>/</span>
              <span>{selectedProduct.gender}</span>
              <span>/</span>
              <span className="text-[#ff3b30] font-bold">{selectedProduct.name}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                title="Share product"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              
              {/* Left Column: Gallery */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Main Large Image */}
                <div className="relative aspect-[4/3] rounded-3xl bg-gradient-to-b from-[#1c1f2e] to-[#12141d] p-6 flex items-center justify-center border border-white/10 overflow-hidden group">
                  {selectedProduct.discountPercentage > 0 && (
                    <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-xl bg-[#ff3b30] text-white text-xs font-mono font-extrabold tracking-wider shadow-lg">
                      {selectedProduct.discountPercentage}% OFF
                    </span>
                  )}

                  {selectedProduct.isNewDrop && (
                    <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-xl bg-black/80 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30">
                      NEW 2026 DROP
                    </span>
                  )}

                  <img
                    src={selectedProduct.images[activeImageIdx] || selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    className="max-h-[85%] max-w-[90%] object-contain drop-shadow-[0_25px_30px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                  />
                </div>

                {/* Thumbnails Row */}
                <div className="grid grid-cols-4 gap-3">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative aspect-[4/3] rounded-2xl bg-[#181a26] border overflow-hidden p-2 flex items-center justify-center transition-all ${
                        activeImageIdx === idx
                          ? 'border-[#ff3b30] ring-2 ring-[#ff3b30]/40 scale-105'
                          : 'border-white/10 hover:border-white/30 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Angle ${idx + 1}`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </button>
                  ))}
                </div>

                {/* Trust Highlights */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5">
                    <Truck className="w-5 h-5 text-[#ff3b30] flex-shrink-0" />
                    <div>
                      <h5 className="text-xs font-bold text-white">Free Express Shipping</h5>
                      <p className="text-[10px] text-zinc-400">On all orders above ₹1,999</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5">
                    <RotateCcw className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <div>
                      <h5 className="text-xs font-bold text-white">7-Day Free Returns</h5>
                      <p className="text-[10px] text-zinc-400">Easy size replacement</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5">
                    <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <div>
                      <h5 className="text-xs font-bold text-white">100% Authentic</h5>
                      <p className="text-[10px] text-zinc-400">Verified sneaker guarantee</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Details & Actions */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                
                {/* Title, Rating, Price */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#ff3b30] font-bold">
                      {selectedProduct.category} • {selectedProduct.gender}
                    </span>

                    <button
                      onClick={() => toggleWishlist(selectedProduct)}
                      className={`p-2.5 rounded-full border transition-all ${
                        isSaved
                          ? 'bg-[#ff3b30] border-[#ff3b30] text-white shadow-lg'
                          : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white'
                      }`}
                      title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase tracking-tight">
                    {selectedProduct.name}
                  </h1>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {selectedProduct.tagline}
                  </p>

                  {/* Rating Score */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(selectedProduct.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-zinc-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-sm font-bold text-white">
                      {selectedProduct.rating}
                    </span>
                    <span className="text-xs text-zinc-400">
                      ({selectedProduct.reviewsCount} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="pt-2 flex items-baseline gap-3">
                    <span className="font-mono text-3xl font-extrabold text-white">
                      ₹{selectedProduct.price.toLocaleString('en-IN')}
                    </span>
                    {selectedProduct.originalPrice > selectedProduct.price && (
                      <span className="font-mono text-lg text-zinc-500 line-through">
                        ₹{selectedProduct.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                      SAVE ₹{(selectedProduct.originalPrice - selectedProduct.price).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-mono">
                    Inclusive of all taxes. Free shipping on this item.
                  </p>
                </div>

                {/* Color Selector */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-zinc-400 uppercase">
                      Colorway:{' '}
                      <strong className="text-white font-semibold">{currentColor.name}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    {selectedProduct.colors.map((color, idx) => (
                      <button
                        key={color.name}
                        onClick={() => handleColorChange(idx)}
                        className={`group relative p-1 rounded-full transition-all ${
                          selectedColorIdx === idx
                            ? 'ring-2 ring-[#ff3b30] ring-offset-2 ring-offset-[#11131b]'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                        title={color.name}
                      >
                        <span
                          className="block w-6 h-6 rounded-full border border-white/20 shadow-inner"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-zinc-400 uppercase">
                      Select Size (UK/IND):
                    </span>
                    <button
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="text-[#ff3b30] hover:underline flex items-center gap-1 font-mono"
                    >
                      <Ruler className="w-3.5 h-3.5" /> Size Guide
                    </button>
                  </div>

                  <div className="grid grid-cols-6 gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-3 rounded-2xl text-xs font-mono font-bold transition-all ${
                          selectedSize === size
                            ? 'bg-[#ff3b30] text-white shadow-[0_0_15px_rgba(255,59,48,0.5)] scale-105'
                            : 'bg-white/5 text-zinc-300 hover:bg-white/15 border border-white/5'
                        }`}
                      >
                        UK {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4 pt-2">
                  <span className="text-xs font-mono text-zinc-400 uppercase">Quantity:</span>
                  <div className="flex items-center bg-white/5 rounded-xl border border-white/10 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-mono font-bold text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Primary CTA Action Buttons */}
                <div className="space-y-3 pt-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleAddToCart}
                      className="w-full py-4 rounded-2xl bg-white text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 shadow-xl active:scale-95"
                      id="modal-add-to-cart-btn"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD TO BAG</span>
                    </button>

                    <button
                      onClick={handleBuyNow}
                      className="w-full py-4 rounded-2xl bg-[#ff3b30] hover:bg-[#ff2416] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,59,48,0.5)] active:scale-95"
                      id="modal-buy-now-btn"
                    >
                      <Zap className="w-4 h-4 fill-white" />
                      <span>BUY NOW</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Bottom Tabs: Description, Materials, Reviews */}
            <div className="pt-8 border-t border-white/10 space-y-6">
              <div className="flex items-center gap-4 border-b border-white/10 pb-3">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`text-sm font-bold uppercase tracking-wider pb-1 transition-colors ${
                    activeTab === 'details'
                      ? 'text-[#ff3b30] border-b-2 border-[#ff3b30]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Product Details
                </button>
                <button
                  onClick={() => setActiveTab('materials')}
                  className={`text-sm font-bold uppercase tracking-wider pb-1 transition-colors ${
                    activeTab === 'materials'
                      ? 'text-[#ff3b30] border-b-2 border-[#ff3b30]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Materials & Tech
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`text-sm font-bold uppercase tracking-wider pb-1 transition-colors ${
                    activeTab === 'reviews'
                      ? 'text-[#ff3b30] border-b-2 border-[#ff3b30]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Reviews ({productReviews.length})
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'details' && (
                <div className="space-y-4 text-zinc-300 text-sm leading-relaxed max-w-3xl">
                  <p>{selectedProduct.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {selectedProduct.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff3b30]" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'materials' && (
                <div className="space-y-3 text-sm text-zinc-300 max-w-3xl">
                  <h4 className="font-bold text-white uppercase text-xs font-mono tracking-wider">
                    Engineered Composition
                  </h4>
                  <ul className="space-y-2">
                    {selectedProduct.materials.map((mat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-400 font-mono">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-base">
                      Customer Feedback for {selectedProduct.name}
                    </h4>
                    <button
                      onClick={() => setShowReviewForm(!showReviewForm)}
                      className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider"
                    >
                      {showReviewForm ? 'Cancel' : 'Write a Review'}
                    </button>
                  </div>

                  {/* Add Review Form */}
                  {showReviewForm && (
                    <form
                      onSubmit={handleSubmitReview}
                      className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4"
                    >
                      <h5 className="text-sm font-bold text-white">Share your thoughts</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Your Name *"
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          className="bg-[#181a24] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Your City (e.g. Mumbai, Delhi) *"
                          value={reviewCity}
                          onChange={(e) => setReviewCity(e.target.value)}
                          className="bg-[#181a24] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                          required
                        />
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-zinc-400 font-mono">Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setReviewRating(star)}
                              className="p-1"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  star <= reviewRating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-zinc-600'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        placeholder="Headline / Summary (e.g. Design is crazy 🔥) *"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        className="w-full bg-[#181a24] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                        required
                      />

                      <textarea
                        placeholder="Write your honest review on comfort, fit and street reactions... *"
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        className="w-full bg-[#181a24] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                        required
                      />

                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#ff3b30] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#ff2416] transition-colors"
                      >
                        Submit Review
                      </button>
                    </form>
                  )}

                  {/* Reviews List */}
                  <div className="space-y-4">
                    {productReviews.length > 0 ? (
                      productReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white text-xs">{rev.author}</span>
                              <span className="text-[10px] text-zinc-500 font-mono">
                                ({rev.city})
                              </span>
                              {rev.verified && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono">
                                  ✓ Verified Buyer
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-zinc-500">{rev.date}</span>
                          </div>

                          <div className="flex items-center gap-1 text-amber-400">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400" />
                            ))}
                          </div>

                          <h5 className="font-bold text-xs text-zinc-200">{rev.title}</h5>
                          <p className="text-xs text-zinc-400 leading-relaxed">{rev.comment}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-zinc-500 italic">
                        Be the first to review the {selectedProduct.name}!
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
