import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Sparkles, Zap, Flame } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const NewDropsSection: React.FC = () => {
  const { products, openProductQuickView } = useStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Products with isNewDrop flag
  const newDropProducts = products.filter((p) => p.isNewDrop || p.isLimited);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0a0b0e] overflow-hidden relative" id="new-drops-section">
      
      {/* Background Neon Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ff3b30]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase mb-2">
              <Sparkles className="w-4 h-4" />
              <span>FRESH FROM THE LAB</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
              THE NEW DROP
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-lg">
              Bold, futuristic silhouettes and runway-ready color palettes engineered for peak self-expression.
            </p>
          </div>

          {/* Nav Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => handleScroll('left')}
              className="p-3 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 transition-colors"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="p-3 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 transition-colors"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Editorial Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory scroll-smooth"
        >
          {newDropProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex-shrink-0 w-[280px] sm:w-[360px] lg:w-[400px] snap-start"
            >
              <div className="group relative rounded-3xl bg-gradient-to-b from-[#161822] to-[#0f1118] border border-white/10 p-6 flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-300 hover:border-white/25">
                
                {/* Top Badge & Number */}
                <div className="flex items-center justify-between z-10">
                  <span className="px-3 py-1 rounded-full bg-[#ff3b30] text-white text-xs font-mono font-extrabold tracking-wider flex items-center gap-1 shadow-lg">
                    <Flame className="w-3 h-3 fill-white" /> NEW
                  </span>
                  <span className="font-mono text-xs font-bold text-zinc-500">
                    DROP 0{index + 1}
                  </span>
                </div>

                {/* Big Editorial Sneaker Image */}
                <div
                  className="relative my-6 aspect-[4/3] flex items-center justify-center cursor-pointer"
                  onClick={() => openProductQuickView(product)}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#ff3b30]/15 to-transparent rounded-2xl filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="max-h-[90%] max-w-[95%] object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.8)] group-hover:scale-105 group-hover:rotate-[-3deg] transition-transform duration-500 rounded-xl"
                  />
                </div>

                {/* Card Content & Action */}
                <div className="space-y-3 z-10">
                  <div>
                    <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">
                      {product.category} • {product.gender}
                    </span>
                    <h3
                      onClick={() => openProductQuickView(product)}
                      className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight cursor-pointer hover:text-[#ff3b30] transition-colors"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block">PRICE</span>
                      <span className="font-mono text-xl font-extrabold text-white">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <button
                      onClick={() => openProductQuickView(product)}
                      className="group/btn px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#ff3b30] hover:text-white transition-all flex items-center gap-2 shadow-lg"
                    >
                      <span>SHOP NOW</span>
                      <Zap className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
