import React from 'react';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrendingSection } from './components/TrendingSection';
import { NewDropsSection } from './components/NewDropsSection';
import { CategorySection } from './components/CategorySection';
import { GenZBanner } from './components/GenZBanner';
import { BestSellersSection } from './components/BestSellersSection';
import { ReviewsSection } from './components/ReviewsSection';
import { InstagramSection } from './components/InstagramSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SearchModal } from './components/SearchModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SizeGuideModal } from './components/SizeGuideModal';
import { OrdersModal } from './components/OrdersModal';
import { ToastContainer } from './components/ToastContainer';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-[#0c0d10] text-[#f3f4f6] flex flex-col selection:bg-[#ff3b30] selection:text-white relative">
        
        {/* Sticky Header Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-grow">
          {/* 1. Cinematic Hero Section with Studio Lighting Sneaker */}
          <HeroSection />

          {/* 2. Trending Sneakers (Aero One, Street X, Urban Pro, Velocity) */}
          <TrendingSection />

          {/* 3. The New Drop Editorial Slider */}
          <NewDropsSection />

          {/* 4. Shop By Category (Sneakers, Running, Casual, Streetwear, Slides, New Arrivals) */}
          <CategorySection />

          {/* 5. Gen-Z Banner: YOUR STYLE. YOUR RULES. */}
          <GenZBanner />

          {/* 6. Best Sellers & Complete Filterable Collection */}
          <BestSellersSection />

          {/* 7. Street Reviews & Testimonials */}
          <ReviewsSection />

          {/* 8. Instagram Style Community Lookbook (@KICKSOFFICIAL) */}
          <InstagramSection />

          {/* 9. Newsletter Early Drop Alert */}
          <NewsletterSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Overlays, Drawers & Modals */}
        <ProductDetailModal />
        <CartDrawer />
        <CheckoutModal />
        <SearchModal />
        <WishlistDrawer />
        <SizeGuideModal />
        <OrdersModal />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
}
