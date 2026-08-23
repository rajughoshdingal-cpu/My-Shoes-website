import React from 'react';
import { motion } from 'motion/react';
import { Flame, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export const TrendingSection: React.FC = () => {
  const { products, setSelectedCategory } = useStore();

  // Top trending products as requested: Aero One, Street X, Urban Pro, Velocity
  const trendingIds = ['kicks-aero-one', 'kicks-street-x', 'kicks-urban-pro', 'kicks-velocity'];
  const trendingProducts = products.filter((p) => trendingIds.includes(p.id));

  const handleViewAllTrending = () => {
    setSelectedCategory('All');
    const elem = document.getElementById('best-sellers-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-[#0c0d10] border-b border-white/5 relative" id="trending-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase mb-2">
              <Flame className="w-4 h-4 fill-[#ff3b30]" />
              <span>HYPE RADAR 2026</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
              TRENDING NOW
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
              The hottest silhouettes dominating Indian campus fits, street jams, and underground cyphers this week.
            </p>
          </div>

          <button
            onClick={handleViewAllTrending}
            className="group inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 hover:text-[#ff3b30] transition-colors self-start md:self-auto"
          >
            <span>EXPLORE ALL HYPE</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Trending Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <ProductCard product={product} badgeText={idx === 0 ? '🔥 #1 TRENDING' : undefined} />
            </motion.div>
          ))}
        </div>

        {/* Live Drop Alert Marquee Banner */}
        <div className="mt-12 p-4 rounded-2xl bg-gradient-to-r from-[#171a24] via-[#1f2433] to-[#171a24] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-[#ff3b30]/20 text-[#ff3b30]">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-sm font-bold text-white tracking-wide">
                Next Limited Drop Releasing Friday 8:00 PM IST
              </h4>
              <p className="text-xs text-zinc-400">
                Exclusive 100-pair release of KICKS Cyber High & Stealth Slides.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              const newsletter = document.getElementById('newsletter-section');
              if (newsletter) newsletter.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-5 py-2 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#ff3b30] hover:text-white transition-colors whitespace-nowrap"
          >
            GET DROP ALERT
          </button>
        </div>

      </div>
    </section>
  );
};
