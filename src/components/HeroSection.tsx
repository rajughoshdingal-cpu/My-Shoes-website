import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight, Flame, ShieldCheck, Zap, Eye, RotateCw } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const HeroSection: React.FC = () => {
  const { setSelectedGender, setSelectedCategory, openProductQuickView, products } = useStore();
  const heroProduct = products[0]; // KICKS Aero One

  const [activeColorIndex, setActiveColorIndex] = useState(0);
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);

  const heroImages = heroProduct?.images || [
    'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1200&q=80',
  ];

  const handleShopClick = (gender: 'Men' | 'Women') => {
    setSelectedGender(gender);
    setSelectedCategory('All');
    const elem = document.getElementById('best-sellers-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-[#0c0d10] via-[#10121a] to-[#0c0d10]">
      {/* Background Ambient Glows & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ff3b30_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#ff3b30]/20 to-[#ff9500]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[600px]">
          
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-left">
            {/* Hype Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-md self-start text-xs font-mono font-bold tracking-wider text-zinc-300"
            >
              <span className="w-2 h-2 rounded-full bg-[#ff3b30] animate-ping" />
              <span className="text-[#ff3b30]">SEASON 2026</span>
              <span className="text-zinc-600">/</span>
              <span>LIMITED QUANTITIES</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white uppercase leading-[0.95]">
                STEP INTO <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-[#ff3b30]">
                  YOUR ERA.
                </span>
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-zinc-400 max-w-lg leading-relaxed"
            >
              Premium sneakers. Fresh energy. Made for the next generation of Indian streetwear culture.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={() => handleShopClick('Men')}
                className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-extrabold text-sm tracking-wider uppercase hover:bg-[#ff3b30] hover:text-white transition-all duration-300 shadow-[0_10px_30px_rgba(255,255,255,0.15)] active:scale-95"
                id="hero-shop-men-btn"
              >
                <span>SHOP MEN</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>

              <button
                onClick={() => handleShopClick('Women')}
                className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm tracking-wider uppercase border border-white/20 backdrop-blur-md transition-all duration-300 active:scale-95"
                id="hero-shop-women-btn"
              >
                <span>SHOP WOMEN</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-left"
            >
              <div>
                <p className="text-lg font-extrabold text-white font-display">100%</p>
                <p className="text-xs text-zinc-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 inline" /> Authentic Leather
                </p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-white font-display">48H</p>
                <p className="text-xs text-zinc-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400 inline" /> Express Dispatch
                </p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-white font-display">7 DAYS</p>
                <p className="text-xs text-zinc-400">Hassle-Free Returns</p>
              </div>
            </motion.div>
          </div>

          {/* Right Hero Cinematic Product Showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Dramatic Studio Spotlight Canvas */}
            <div className="relative w-full max-w-[540px] aspect-square rounded-3xl p-6 flex items-center justify-center bg-gradient-to-b from-[#181a24]/80 to-[#0e1017]/90 border border-white/10 shadow-2xl backdrop-blur-xl group">
              
              {/* Studio Top Light Flare */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-[#ff3b30] to-transparent shadow-[0_0_30px_#ff3b30]" />
              
              {/* Radial Platform Halo */}
              <div className="absolute bottom-12 w-3/4 h-24 bg-[#ff3b30]/20 rounded-full blur-2xl transform rotate-[-6deg]" />

              {/* Sneaker Image with Float Effect */}
              <motion.div
                animate={{
                  y: [0, -14, 0],
                  rotate: [-4, -1, -4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: 'easeInOut',
                }}
                className="relative z-20 cursor-pointer"
                onClick={() => heroProduct && openProductQuickView(heroProduct)}
              >
                <img
                  src={heroImages[activeAngleIndex % heroImages.length]}
                  alt="KICKS Aero One Flagship"
                  className="w-full max-w-[420px] object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.8)] hover:scale-105 transition-transform duration-500 rounded-2xl"
                />
              </motion.div>

              {/* Floating Element 1: NEW DROP Badge */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute top-6 left-6 z-30 px-3.5 py-1.5 rounded-xl bg-black/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold tracking-wider flex items-center gap-1.5 backdrop-blur-md shadow-lg"
              >
                <Flame className="w-3.5 h-3.5 text-[#ff3b30] fill-[#ff3b30]" />
                <span>NEW DROP</span>
              </motion.div>

              {/* Floating Element 2: LIMITED EDITION Badge */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute top-6 right-6 z-30 px-3.5 py-1.5 rounded-xl bg-[#ff3b30]/90 text-white font-mono text-xs font-extrabold tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,59,48,0.5)]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>LIMITED EDITION</span>
              </motion.div>

              {/* Floating Element 3: Price Tag in INR */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute bottom-6 left-6 z-30 px-4 py-2 rounded-2xl bg-black/85 border border-white/15 text-white backdrop-blur-md shadow-xl"
              >
                <span className="text-[10px] text-zinc-400 font-mono block">STARTING AT</span>
                <span className="text-xl font-extrabold text-white font-mono flex items-baseline gap-1">
                  ₹2,999
                  <span className="text-xs text-zinc-500 line-through font-normal">₹4,999</span>
                </span>
              </motion.div>

              {/* Floating Element 4: Star Rating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute bottom-6 right-6 z-30 px-4 py-2 rounded-2xl bg-black/85 border border-white/15 text-white backdrop-blur-md shadow-xl flex items-center gap-2"
              >
                <div className="text-right">
                  <div className="flex items-center gap-1 text-amber-400 text-sm font-bold">
                    <span>★ 4.9</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono">340+ Reviews</span>
                </div>
              </motion.div>

              {/* Quick Inspect Button on Hover */}
              <button
                onClick={() => heroProduct && openProductQuickView(heroProduct)}
                className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs rounded-3xl"
              >
                <span className="px-5 py-2.5 rounded-xl bg-white text-black font-bold text-xs tracking-wider uppercase flex items-center gap-2 shadow-2xl">
                  <Eye className="w-4 h-4" /> Quick View Sneaker
                </span>
              </button>
            </div>

            {/* Interactive Colorway / Angle Selector below Hero Box */}
            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 rounded-full bg-[#181a24] border border-white/15 shadow-xl backdrop-blur-md">
              <span className="text-[11px] font-mono text-zinc-400 uppercase mr-1 flex items-center gap-1">
                <RotateCw className="w-3 h-3 text-[#ff3b30]" /> Angles:
              </span>
              {heroImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveAngleIndex(idx)}
                  className={`w-6 h-6 rounded-full text-[10px] font-bold transition-all ${
                    activeAngleIndex === idx
                      ? 'bg-[#ff3b30] text-white scale-110 shadow-md'
                      : 'bg-white/10 text-zinc-400 hover:bg-white/20'
                  }`}
                  aria-label={`View angle ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
