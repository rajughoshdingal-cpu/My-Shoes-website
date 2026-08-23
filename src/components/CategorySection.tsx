import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, Layers } from 'lucide-react';
import { CATEGORIES_DATA } from '../data/products';
import { useStore } from '../context/StoreContext';

export const CategorySection: React.FC = () => {
  const { setSelectedCategory, setActiveNavTab } = useStore();

  const handleCategoryClick = (categoryTitle: string) => {
    setSelectedCategory(categoryTitle);
    setActiveNavTab(categoryTitle === 'New Drops' ? 'New Drops' : categoryTitle);
    const elem = document.getElementById('best-sellers-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0c0d10] border-t border-b border-white/5 relative" id="category-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase mb-2">
              <Layers className="w-4 h-4" />
              <span>CURATED SILHOUETTES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
              SHOP BY CATEGORY
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-xl">
              From heavy-duty streetwear high-tops to cloud recovery slides — find the exact energy you need.
            </p>
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES_DATA.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => handleCategoryClick(cat.title)}
              className="group relative h-[300px] sm:h-[340px] rounded-3xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#ff3b30]/50 transition-all duration-500 shadow-xl"
            >
              {/* Background Image with Dark Vignette */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 brightness-[0.65] group-hover:brightness-[0.75]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d10] via-[#0c0d10]/40 to-transparent" />
              </div>

              {/* Top Badge */}
              <div className="absolute top-5 left-5 z-10">
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-mono font-bold border border-white/10">
                  {cat.badge}
                </span>
              </div>

              {/* Top Arrow Button */}
              <div className="absolute top-5 right-5 z-10">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center border border-white/15 group-hover:bg-[#ff3b30] group-hover:border-[#ff3b30] group-hover:rotate-45 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom Card Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 z-10 flex flex-col justify-end">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">
                  {cat.count}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight group-hover:text-[#ff3b30] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-zinc-300 mt-1 line-clamp-1">
                  {cat.subtitle}
                </p>
              </div>

              {/* Glowing Accent Border */}
              <div className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-[#ff3b30]/30 pointer-events-none transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
