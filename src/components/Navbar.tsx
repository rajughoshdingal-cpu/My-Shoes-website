import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Flame,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const {
    cart,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsOrdersOpen,
    activeNavTab,
    setActiveNavTab,
    setSelectedCategory,
    setSelectedGender,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Home', tab: 'Home', gender: 'All', category: 'All' },
    { name: 'Men', tab: 'Men', gender: 'Men', category: 'All' },
    { name: 'Women', tab: 'Women', gender: 'Women', category: 'All' },
    { name: 'Sneakers', tab: 'Sneakers', gender: 'All', category: 'Sneakers' },
    { name: 'Streetwear', tab: 'Streetwear', gender: 'All', category: 'Streetwear' },
    { name: 'New Drops', tab: 'New Drops', gender: 'All', category: 'New Drops' },
    { name: 'Sale', tab: 'Sale', gender: 'All', category: 'Sale', highlight: true },
  ];

  const handleNavClick = (link: typeof navLinks[0]) => {
    setActiveNavTab(link.tab);
    setSelectedGender(link.gender);
    setSelectedCategory(link.category);
    setMobileMenuOpen(false);

    if (link.tab === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const bestSellersElem = document.getElementById('best-sellers-section');
      if (bestSellersElem) {
        bestSellersElem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#ff3b30] via-[#ff6b00] to-[#ff0055] text-white py-1.5 px-4 text-xs font-semibold tracking-wider text-center flex items-center justify-center gap-2 overflow-hidden shadow-sm">
        <Flame className="w-3.5 h-3.5 animate-bounce" />
        <span className="truncate">
          ⚡️ GEN-Z DROP: GET 10% OFF WITH CODE <span className="underline font-extrabold tracking-widest">GENZ10</span> | FREE DISPATCH IN 48H ACROSS INDIA 🇮🇳
        </span>
        <Sparkles className="w-3.5 h-3.5 hidden sm:inline" />
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0c0d10]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5'
            : 'bg-[#0c0d10]/70 backdrop-blur-md border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavClick(navLinks[0])}
              className="group flex items-center gap-1.5 text-left focus:outline-none"
              id="kicks-brand-logo"
            >
              <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tighter text-white group-hover:text-[#ff3b30] transition-colors duration-200">
                KICKS
              </span>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ff3b30] animate-pulse" />
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeNavTab === link.tab;
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 relative ${
                    link.highlight
                      ? 'text-[#ff3b30] hover:bg-[#ff3b30]/10'
                      : isActive
                      ? 'text-white bg-white/10 shadow-inner'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#ff3b30] rounded-full"
                    />
                  )}
                  {link.highlight && (
                    <span className="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-[#ff3b30]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-all border border-white/5 hover:border-white/20 active:scale-95"
              aria-label="Search sneakers"
              id="search-btn"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-all border border-white/5 hover:border-white/20 relative active:scale-95"
              aria-label="View wishlist"
              id="wishlist-btn"
            >
              <Heart className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#ff3b30] text-white text-[10px] font-bold flex items-center justify-center shadow-lg animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#ff3b30] hover:bg-[#ff2416] text-white font-bold text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(255,59,48,0.4)] hover:shadow-[0_0_25px_rgba(255,59,48,0.6)] active:scale-95"
              aria-label="View shopping bag"
              id="shopping-bag-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-mono">
                BAG {totalCartCount > 0 ? `(${totalCartCount})` : ''}
              </span>
              {totalCartCount > 0 && (
                <span className="sm:hidden w-4 h-4 rounded-full bg-white text-[#ff3b30] text-[10px] font-extrabold flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Account / Orders Button */}
            <button
              onClick={() => setIsOrdersOpen(true)}
              className="p-2 sm:p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-all border border-white/5 hover:border-white/20 active:scale-95"
              aria-label="My Account & Orders"
              id="account-btn"
              title="Orders & Account"
            >
              <User className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-white/5 text-zinc-300 hover:text-white transition-colors"
              aria-label="Toggle menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0e1017] border-b border-white/10 overflow-hidden px-6 py-5 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                Explore Categories
              </span>
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link)}
                  className={`flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-bold tracking-wide transition-all ${
                    activeNavTab === link.tab
                      ? 'bg-[#ff3b30]/15 text-[#ff3b30] border border-[#ff3b30]/30'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {link.name}
                    {link.highlight && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#ff3b30] text-white">
                        HOT
                      </span>
                    )}
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-500" />
                </button>
              ))}

              <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsOrdersOpen(true);
                  }}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <User className="w-4 h-4" /> My Orders & Profile
                </button>
                <span className="text-zinc-600 font-mono">KICKS INDIA</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
