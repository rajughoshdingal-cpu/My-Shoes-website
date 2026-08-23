import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, CheckCircle, ThumbsUp, Sparkles, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ReviewsSection: React.FC = () => {
  const { reviews, addReview, showToast, products } = useStore();
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // Form states
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(products[0]?.name || 'KICKS Aero One');
  const [sizeBought, setSizeBought] = useState('UK 9');

  const filteredReviews = filterRating
    ? reviews.filter((r) => r.rating === filterRating)
    : reviews;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !comment.trim()) {
      showToast('Missing details', 'Please fill in all review fields.', 'error');
      return;
    }

    addReview({
      author,
      city: city || 'Mumbai',
      rating,
      title,
      comment,
      productName: selectedProduct,
      verified: true,
      sizeBought,
    });

    setIsWriteModalOpen(false);
    setAuthor('');
    setTitle('');
    setComment('');
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0a0c10] border-t border-white/5 relative" id="reviews-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>VERIFIED SNEAKERHEAD COMMUNITY</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
              STREET REACTS
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-lg">
              Raw, unfiltered verdicts from Indian sneakerheads, creators, and daily commuters wearing KICKS.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsWriteModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#ff3b30] hover:text-white transition-colors flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>DROP A REVIEW</span>
            </button>
          </div>
        </div>

        {/* Featured Big Quote Banner */}
        <div className="mb-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#171a25] via-[#1f2436] to-[#171a25] border border-white/10 relative overflow-hidden">
          <div className="absolute top-4 right-8 text-8xl font-display font-black text-white/5 pointer-events-none select-none">
            “
          </div>
          <div className="max-w-2xl relative z-10 space-y-4">
            <div className="flex items-center gap-1.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              “The design is crazy 🔥 and the comfort is even better.”
            </h3>
            <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
              <span className="text-white font-bold">Aryan Sharma</span>
              <span>•</span>
              <span>Bengaluru</span>
              <span>•</span>
              <span className="text-[#ff3b30]">Copped KICKS Aero One</span>
            </div>
          </div>
        </div>

        {/* Rating Breakdown & Filter Bar */}
        <div className="flex items-center gap-2 pb-6 overflow-x-auto no-scrollbar border-b border-white/5 mb-8">
          <button
            onClick={() => setFilterRating(null)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
              filterRating === null
                ? 'bg-white text-black'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            All Reviews ({reviews.length})
          </button>
          {[5, 4, 3].map((star) => (
            <button
              key={star}
              onClick={() => setFilterRating(star)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                filterRating === star
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              <span>{star} Stars</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredReviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-3xl bg-[#13151f] border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
            >
              <div className="space-y-3">
                {/* Rating & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">{rev.date}</span>
                </div>

                {/* Title & Comment */}
                <div>
                  <h4 className="font-bold text-sm text-white group-hover:text-[#ff3b30] transition-colors line-clamp-1">
                    {rev.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-1 line-clamp-4">
                    "{rev.comment}"
                  </p>
                </div>
              </div>

              {/* Author & Product */}
              <div className="pt-3 border-t border-white/5 flex flex-col gap-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{rev.author}</span>
                  <span className="text-[10px] text-zinc-500 font-mono">{rev.city}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                  <span className="text-[#ff3b30] truncate">{rev.productName}</span>
                  <span>{rev.sizeBought}</span>
                </div>
                {rev.verified && (
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-0.5">
                    <CheckCircle className="w-3 h-3" /> Verified Indian Buyer
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal: Drop a Review */}
        {isWriteModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-3xl bg-[#151824] border border-white/15 p-6 sm:p-8 text-white space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-display text-lg font-bold text-white uppercase">
                  Write a Street Review
                </h3>
                <button
                  onClick={() => setIsWriteModalOpen(false)}
                  className="p-1 text-zinc-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 mb-1">YOUR NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kabir Varma"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 mb-1">CITY *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Delhi NCR"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 mb-1">SELECT SNEAKER *</label>
                    <select
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ff3b30]"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-400 mb-1">SIZE BOUGHT</label>
                    <select
                      value={sizeBought}
                      onChange={(e) => setSizeBought(e.target.value)}
                      className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ff3b30]"
                    >
                      {[6, 7, 8, 9, 10, 11].map((s) => (
                        <option key={s} value={`UK ${s}`}>
                          UK {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 mb-1">RATING</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setRating(s)}
                        className="p-1 text-amber-400"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            s <= rating ? 'fill-amber-400' : 'text-zinc-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 mb-1">REVIEW HEADLINE *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Best daily sneaker in India!"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-zinc-400 mb-1">YOUR REVIEW *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about the cushioning, grip, street reactions, fit..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-[#1c1f2e] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsWriteModalOpen(false)}
                    className="px-5 py-2 rounded-xl bg-white/5 text-zinc-300 text-xs font-bold uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-xl bg-[#ff3b30] hover:bg-[#ff2416] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
