import React from 'react';
import { Instagram, Youtube, Twitter, ArrowUp, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { setSelectedCategory, setIsSizeGuideOpen, setIsOrdersOpen } = useStore();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08090d] border-t border-white/10 text-zinc-400 text-xs relative overflow-hidden">
      
      {/* Top Banner Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#ff3b30] via-purple-600 to-[#ff3b30]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-3xl sm:text-4xl font-black text-white tracking-tighter">
                KICKS
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff3b30]" />
            </div>

            <p className="font-display text-lg text-white font-bold tracking-tight">
              “Walk different.”
            </p>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              India’s homegrown high-energy streetwear sneaker company. Built for the new era of underground hip-hop, college campuses, skate alleys, and urban pioneers.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#ff3b30] text-zinc-300 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#ff3b30] text-zinc-300 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#ff3b30] text-zinc-300 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="X (Twitter)"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Shop Links */}
          <div className="space-y-3">
            <h4 className="font-mono text-white font-bold uppercase tracking-widest text-xs">
              Collections
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setSelectedCategory('Sneakers')}
                  className="hover:text-white transition-colors"
                >
                  Sneakers
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('Streetwear')}
                  className="hover:text-white transition-colors"
                >
                  Streetwear High-Tops
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('Running')}
                  className="hover:text-white transition-colors"
                >
                  Running & Carbon Plate
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('Casual')}
                  className="hover:text-white transition-colors"
                >
                  Casual Essentials
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('Slides')}
                  className="hover:text-white transition-colors"
                >
                  HydroFoam Slides
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('New Drops')}
                  className="hover:text-[#ff3b30] transition-colors font-bold"
                >
                  Latest Drops 🔥
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div className="space-y-3">
            <h4 className="font-mono text-white font-bold uppercase tracking-widest text-xs">
              Support & Help
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  Size Guide (UK / IND)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsOrdersOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  Track My Order
                </button>
              </li>
              <li>
                <a href="#trending-section" className="hover:text-white transition-colors">
                  Shipping & 48h Dispatch
                </a>
              </li>
              <li>
                <a href="#reviews-section" className="hover:text-white transition-colors">
                  7-Day Return Policy
                </a>
              </li>
              <li>
                <a href="#newsletter-section" className="hover:text-white transition-colors">
                  FAQ & Care Instructions
                </a>
              </li>
              <li>
                <a href="mailto:support@kicks.in" className="hover:text-white transition-colors">
                  Contact: support@kicks.in
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: About & Legal */}
          <div className="space-y-3">
            <h4 className="font-mono text-white font-bold uppercase tracking-widest text-xs">
              About KICKS
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#genz-banner" className="hover:text-white transition-colors">
                  About Us & Story
                </a>
              </li>
              <li>
                <a href="#instagram-section" className="hover:text-white transition-colors">
                  Community & Creators
                </a>
              </li>
              <li>
                <a href="#trending-section" className="hover:text-white transition-colors">
                  Authenticity Guarantee
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Copyright & Currency */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px]">
          
          <div className="flex items-center gap-4 text-zinc-500">
            <span>© 2026 KICKS. All rights reserved.</span>
            <span>•</span>
            <span className="text-zinc-400">Currency: ₹ INR</span>
            <span>•</span>
            <span>Made with passion in India 🇮🇳</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </footer>
  );
};
