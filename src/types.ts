export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: 'Sneakers' | 'Running' | 'Casual' | 'Streetwear' | 'Slides';
  gender: 'Men' | 'Women' | 'Unisex';
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  colors: { name: string; hex: string; imageIndex: number }[];
  sizes: number[]; // UK/IND sizes e.g. [6, 7, 8, 9, 10, 11]
  description: string;
  materials: string[];
  features: string[];
  inStock: boolean;
  isNewDrop?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isLimited?: boolean;
  dropDate?: string;
}

export interface CartItem {
  id: string; // unique combo of productId_size_color
  product: Product;
  selectedSize: number;
  selectedColor: string;
  selectedImage: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  productName: string;
  verified: boolean;
  avatarUrl?: string;
  sizeBought: string;
  likes: number;
}

export interface StreetPost {
  id: string;
  handle: string;
  city: string;
  imageUrl: string;
  caption: string;
  likes: number;
  taggedProduct: {
    id: string;
    name: string;
    price: number;
  };
}

export interface CheckoutDetails {
  fullName: string;
  mobileNumber: string;
  email: string;
  address: string;
  landmark: string;
  city: string;
  state: string;
  pinCode: string;
  paymentMethod: 'upi' | 'card' | 'cod' | 'netbanking';
  upiApp?: 'gpay' | 'phonepe' | 'paytm' | 'other';
  upiId?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

export interface OrderRecord {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  shippingDetails: CheckoutDetails;
  paymentStatus: string;
  estimatedDelivery: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}
