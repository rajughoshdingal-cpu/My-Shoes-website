import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, WishlistItem, CustomerReview, CheckoutDetails, OrderRecord, ToastMessage } from '../types';
import { PRODUCTS, CUSTOMER_REVIEWS } from '../data/products';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: WishlistItem[];
  reviews: CustomerReview[];
  orders: OrderRecord[];
  
  // Modals / Drawers state
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  isOrdersOpen: boolean;
  setIsOrdersOpen: (open: boolean) => void;

  // Active navigation / filters
  activeNavTab: string;
  setActiveNavTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedGender: string;
  setSelectedGender: (gender: string) => void;

  // Cart operations
  addToCart: (product: Product, size: number, colorHex: string, colorName: string, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, newQuantity: number) => void;
  clearCart: () => void;
  
  // Coupon
  couponCode: string;
  setCouponCode: (code: string) => void;
  appliedDiscount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  // Pricing calculations
  cartSubtotal: number;
  cartDiscount: number;
  deliveryFee: number;
  cartTotal: number;
  freeShippingThreshold: number;

  // Wishlist operations
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCartFromWishlist: (product: Product, size?: number) => void;

  // Checkout & Orders
  placeOrder: (details: CheckoutDetails) => OrderRecord;
  
  // Review submission
  addReview: (review: Omit<CustomerReview, 'id' | 'date' | 'likes'>) => void;

  // Toast
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;

  // Quick Action
  openProductQuickView: (product: Product) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEY_CART = 'kicks_cart_v1';
const STORAGE_KEY_WISHLIST = 'kicks_wishlist_v1';
const STORAGE_KEY_ORDERS = 'kicks_orders_v1';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [reviews, setReviews] = useState<CustomerReview[]>(CUSTOMER_REVIEWS);

  // Cart state initialized from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state initialized from localStorage
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders state initialized from localStorage
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  // Navigation & Filter
  const [activeNavTab, setActiveNavTab] = useState('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGender, setSelectedGender] = useState('All');

  // Coupons
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in INR or percentage

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to save wishlist to localStorage', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  }, [orders]);

  // Toast dispatch
  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 5);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (product: Product, size: number, colorHex: string, colorName: string, quantity: number = 1) => {
    const colorObj = product.colors.find((c) => c.hex === colorHex) || product.colors[0];
    const imageToUse = product.images[colorObj?.imageIndex || 0] || product.images[0];
    const itemId = `${product.id}_${size}_${colorName}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [
          ...prev,
          {
            id: itemId,
            product,
            selectedSize: size,
            selectedColor: colorName,
            selectedImage: imageToUse,
            quantity,
          },
        ];
      }
    });

    showToast('Added to Bag ⚡️', `${product.name} (UK ${size}, ${colorName}) is in your cart.`);
  };

  const removeFromCart = (itemId: string) => {
    const item = cart.find((i) => i.id === itemId);
    setCart((prev) => prev.filter((i) => i.id !== itemId));
    if (item) {
      showToast('Removed from Bag', `${item.product.name} was removed.`, 'info');
    }
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedDiscount(0);
    setCouponCode('');
  };

  // Coupons
  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'GENZ10') {
      setCouponCode('GENZ10');
      setAppliedDiscount(0.1); // 10% off
      showToast('Coupon Applied! 🔥', 'You unlocked 10% OFF with code GENZ10.', 'success');
      return true;
    } else if (cleanCode === 'KICKS500') {
      setCouponCode('KICKS500');
      setAppliedDiscount(500); // flat ₹500 off
      showToast('Special Drop Discount! ⚡️', 'Flat ₹500 discount applied.', 'success');
      return true;
    } else if (cleanCode === 'DROPDAY') {
      setCouponCode('DROPDAY');
      setAppliedDiscount(0.15); // 15% off
      showToast('VIP Drop Day Code! 🎉', '15% OFF applied to your hype order.', 'success');
      return true;
    } else {
      showToast('Invalid Coupon', 'Try codes: GENZ10, KICKS500, or DROPDAY', 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setAppliedDiscount(0);
    showToast('Coupon Removed', 'Discount removed from bag.', 'info');
  };

  // Pricing calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  let cartDiscount = 0;
  if (appliedDiscount > 0) {
    if (appliedDiscount < 1) {
      cartDiscount = Math.round(cartSubtotal * appliedDiscount);
    } else {
      cartDiscount = Math.min(appliedDiscount, cartSubtotal);
    }
  }

  const freeShippingThreshold = 1999;
  const deliveryFee = cartSubtotal === 0 || cartSubtotal >= freeShippingThreshold ? 0 : 149;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + deliveryFee);

  // Wishlist
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.productId === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.productId !== product.id));
      showToast('Removed from Wishlist', `${product.name} removed from your saved list.`, 'info');
    } else {
      setWishlist((prev) => [...prev, { productId: product.id, product, addedAt: Date.now() }]);
      showToast('Saved to Wishlist ❤️', `${product.name} added to your wishlist.`);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.productId === productId);
  };

  const moveToCartFromWishlist = (product: Product, size: number = 8) => {
    const defaultColor = product.colors[0];
    addToCart(product, size, defaultColor.hex, defaultColor.name, 1);
    setWishlist((prev) => prev.filter((item) => item.productId !== product.id));
  };

  // Quick view
  const openProductQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  // Place Order
  const placeOrder = (details: CheckoutDetails): OrderRecord => {
    const newOrder: OrderRecord = {
      orderId: `KICKS-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...cart],
      subtotal: cartSubtotal,
      discount: cartDiscount,
      deliveryFee,
      total: cartTotal,
      shippingDetails: details,
      paymentStatus: details.paymentMethod === 'cod' ? 'Pending (COD)' : 'Paid (Verified)',
      estimatedDelivery: 'Within 2-4 business days (Express BlueDart/Delhivery)',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Add Review
  const addReview = (newReviewData: Omit<CustomerReview, 'id' | 'date' | 'likes'>) => {
    const review: CustomerReview = {
      ...newReviewData,
      id: `rev-${Date.now()}`,
      date: 'Just now',
      likes: 0,
    };
    setReviews((prev) => [review, ...prev]);
    showToast('Review Submitted! 🌟', 'Thanks for sharing your vibe with the KICKS community.');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        reviews,
        orders,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        selectedProduct,
        setSelectedProduct,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isSearchOpen,
        setIsSearchOpen,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        isOrdersOpen,
        setIsOrdersOpen,
        activeNavTab,
        setActiveNavTab,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedGender,
        setSelectedGender,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        couponCode,
        setCouponCode,
        appliedDiscount,
        applyCoupon,
        removeCoupon,
        cartSubtotal,
        cartDiscount,
        deliveryFee,
        cartTotal,
        freeShippingThreshold,
        toggleWishlist,
        isInWishlist,
        moveToCartFromWishlist,
        placeOrder,
        addReview,
        toasts,
        showToast,
        removeToast,
        openProductQuickView,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
