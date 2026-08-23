import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const GenZBanner: React.FC = () => {
  const { setSelectedCategory, setActiveNavTab } = useStore();

  const handleExploreClick = () => {
    setSelectedCategory('All');
    setActiveNavTab('Home');
    const elem = document.getElementById('best-sellers-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-black" id="genz-banner">
      {/* Background Streetwear Editorial Image with Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=1600&q=80"
          alt="Streetwear Culture KICKS"
          className="w-full h-full object-cover object-center opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d10] via-transparent to-[#0c0d10]" />
      </div>

      {/* Noise Texture & Subtle Ambient Radial Light */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[300px] bg-[#ff3b30]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase">
            <Flame className="w-3.5 h-3.5 fill-[#ff3b30]" />
            <span>AUTHENTIC INDIAN STREETWEAR</span>
          </div>

          {/* Headline */}
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold text-white uppercase tracking-tight leading-[0.95]">
            YOUR STYLE. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff3b30] via-white to-zinc-300">
              YOUR RULES.
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed">
            Built for late nights, long walks, campus days and everything in between.
          </p>

          {/* Features Pills */}
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono text-zinc-400">
            <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
              ✓ 100% Vegan & Genuine Leather Blends
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
              ✓ Tested on Indian Roads & Concrete
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
              ✓ 48H Fast Dispatch
            </span>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#ff3b30] hover:bg-[#ff2416] text-white font-extrabold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_30px_rgba(255,59,48,0.5)] active:scale-95"
              id="explore-collection-btn"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
