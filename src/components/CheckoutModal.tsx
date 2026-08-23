import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  X,
  ShieldCheck,
  CreditCard,
  QrCode,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  Smartphone,
  Building,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CheckoutDetails, OrderRecord } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    cartDiscount,
    deliveryFee,
    cartTotal,
    placeOrder,
    showToast,
  } = useStore();

  const [formData, setFormData] = useState<CheckoutDetails>({
    fullName: '',
    mobileNumber: '',
    email: '',
    address: '',
    landmark: '',
    city: '',
    state: 'Maharashtra',
    pinCode: '',
    paymentMethod: 'upi',
    upiApp: 'gpay',
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const indianStates = [
    'Maharashtra',
    'Delhi NCR',
    'Karnataka',
    'Tamil Nadu',
    'Telangana',
    'Gujarat',
    'Uttar Pradesh',
    'West Bengal',
    'Rajasthan',
    'Kerala',
    'Punjab',
    'Haryana',
    'Goa',
    'Madhya Pradesh',
    'Other States',
  ];

  if (!isCheckoutOpen) return null;

  const handleInputChange = (field: keyof CheckoutDetails, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Pin code auto-fill helper for major Indian cities
    if (field === 'pinCode' && value.length === 6) {
      const pin = parseInt(value, 10);
      if (pin >= 400001 && pin <= 400104) {
        setFormData((prev) => ({ ...prev, city: 'Mumbai', state: 'Maharashtra' }));
      } else if (pin >= 560001 && pin <= 560100) {
        setFormData((prev) => ({ ...prev, city: 'Bengaluru', state: 'Karnataka' }));
      } else if (pin >= 110001 && pin <= 110096) {
        setFormData((prev) => ({ ...prev, city: 'New Delhi', state: 'Delhi NCR' }));
      } else if (pin >= 500001 && pin <= 500099) {
        setFormData((prev) => ({ ...prev, city: 'Hyderabad', state: 'Telangana' }));
      } else if (pin >= 600001 && pin <= 600130) {
        setFormData((prev) => ({ ...prev, city: 'Chennai', state: 'Tamil Nadu' }));
      } else if (pin >= 411001 && pin <= 411060) {
        setFormData((prev) => ({ ...prev, city: 'Pune', state: 'Maharashtra' }));
      }
    }
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.fullName || !formData.mobileNumber || !formData.address || !formData.city || !formData.pinCode) {
      showToast('Incomplete Address', 'Please fill in all mandatory delivery fields.', 'error');
      return;
    }

    if (formData.mobileNumber.length < 10) {
      showToast('Invalid Mobile Number', 'Please provide a valid 10-digit Indian mobile number.', 'warning');
      return;
    }

    if (formData.pinCode.length !== 6) {
      showToast('Invalid PIN Code', 'Please enter a 6-digit postal PIN code.', 'warning');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const order = placeOrder(formData);
      setCompletedOrder(order);
      setIsProcessing(false);

      // Trigger Confetti Celebration!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ff3b30', '#ff9500', '#30d158', '#0a84ff', '#bf5af2'],
        });
      } catch (err) {
        console.log('Confetti triggered');
      }

      showToast('Order Placed Successfully! 🎉', `Order #${order.orderId} confirmed.`);
    }, 1200);
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#11131c] border border-white/15 text-white rounded-3xl shadow-2xl overflow-hidden z-10 my-auto max-h-[94vh] flex flex-col"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#151824] sticky top-0 z-20">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-tight text-white">
                KICKS CHECKOUT
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Lock className="w-3 h-3" /> 256-Bit Encrypted
              </span>
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="overflow-y-auto p-6 sm:p-8">
            
            {/* SUCCESS / ORDER CONFIRMATION STATE */}
            {completedOrder ? (
              <div className="py-8 text-center space-y-6 max-w-lg mx-auto">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 animate-pulse shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-full bg-[#ff3b30]/20 text-[#ff3b30] text-xs font-mono font-bold uppercase">
                    ORDER CONFIRMED
                  </span>
                  <h2 className="font-display text-3xl font-extrabold text-white uppercase tracking-tight">
                    YOU'RE STEPPING INTO YOUR ERA.
                  </h2>
                  <p className="text-sm text-zinc-400">
                    Thanks <strong className="text-white">{completedOrder.shippingDetails.fullName}</strong>! We’ve received your order and our dispatch team is prepping your pair in Bengaluru.
                  </p>
                </div>

                {/* Order Receipt Box */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left space-y-3 text-xs font-mono">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-zinc-400">Order ID:</span>
                    <span className="font-bold text-[#ff3b30]">{completedOrder.orderId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Estimated Delivery:</span>
                    <span className="text-emerald-400 font-bold">{completedOrder.estimatedDelivery}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Payment Status:</span>
                    <span className="text-white font-bold">{completedOrder.paymentStatus}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-2 text-sm">
                    <span className="text-zinc-300 font-bold">Total Paid / COD:</span>
                    <span className="font-extrabold text-white">₹{completedOrder.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Items in order */}
                <div className="space-y-2 text-left">
                  <span className="text-xs font-mono text-zinc-400 uppercase">Items Ordered:</span>
                  <div className="space-y-2">
                    {completedOrder.items.map((it) => (
                      <div key={it.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5">
                        <img src={it.selectedImage} alt={it.product.name} className="w-12 h-12 object-contain rounded-lg bg-black/40" />
                        <div className="flex-1">
                          <h5 className="text-xs font-bold text-white">{it.product.name}</h5>
                          <p className="text-[11px] text-zinc-400 font-mono">UK {it.selectedSize} • {it.selectedColor} • Qty: {it.quantity}</p>
                        </div>
                        <span className="font-mono text-xs font-bold text-white">₹{(it.product.price * it.quantity).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={handleClose}
                    className="px-8 py-3.5 rounded-2xl bg-[#ff3b30] hover:bg-[#ff2416] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-lg"
                  >
                    CONTINUE SHOPPING
                  </button>
                </div>
              </div>
            ) : (
              /* CHECKOUT FORM */
              <form onSubmit={handleOrderSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Form: Delivery Address */}
                <div className="lg:col-span-7 space-y-6">
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#ff3b30] text-white text-xs font-mono font-bold flex items-center justify-center">
                        1
                      </span>
                      <h3 className="font-display text-base font-bold text-white uppercase tracking-wide">
                        Shipping Address (India)
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                          FULL NAME *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Aryan Sharma"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          className="w-full bg-[#161824] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                          id="checkout-fullname"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                          MOBILE NUMBER (+91) *
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-xs font-mono text-zinc-400">
                            +91
                          </span>
                          <input
                            type="tel"
                            required
                            maxLength={10}
                            placeholder="98765 43210"
                            value={formData.mobileNumber}
                            onChange={(e) => handleInputChange('mobileNumber', e.target.value.replace(/\D/g, ''))}
                            className="w-full bg-[#161824] border border-white/10 rounded-xl pl-12 pr-3.5 py-2.5 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-[#ff3b30]"
                            id="checkout-mobile"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                        EMAIL ADDRESS (FOR INVOICE & TRACKING) *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full bg-[#161824] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                        id="checkout-email"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                        STREET ADDRESS / FLAT / BUILDING *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Flat 402, Skyline Heights, 12th Main Rd"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="w-full bg-[#161824] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                        id="checkout-address"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                          PIN CODE *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          placeholder="560038"
                          value={formData.pinCode}
                          onChange={(e) => handleInputChange('pinCode', e.target.value.replace(/\D/g, ''))}
                          className="w-full bg-[#161824] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-[#ff3b30]"
                          id="checkout-pincode"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                          CITY *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Bengaluru"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className="w-full bg-[#161824] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30]"
                          id="checkout-city"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                          STATE *
                        </label>
                        <select
                          value={formData.state}
                          onChange={(e) => handleInputChange('state', e.target.value)}
                          className="w-full bg-[#161824] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#ff3b30]"
                          id="checkout-state"
                        >
                          {indianStates.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Payment Options Section */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#ff3b30] text-white text-xs font-mono font-bold flex items-center justify-center">
                        2
                      </span>
                      <h3 className="font-display text-base font-bold text-white uppercase tracking-wide">
                        Payment Method
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleInputChange('paymentMethod', 'upi')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          formData.paymentMethod === 'upi'
                            ? 'bg-[#ff3b30]/15 border-[#ff3b30] text-white ring-1 ring-[#ff3b30]'
                            : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <QrCode className="w-5 h-5 text-[#ff3b30]" />
                        <span className="text-xs font-bold font-mono">UPI / QR</span>
                        <span className="text-[9px] text-emerald-400">Fast & Free</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleInputChange('paymentMethod', 'card')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          formData.paymentMethod === 'card'
                            ? 'bg-[#ff3b30]/15 border-[#ff3b30] text-white ring-1 ring-[#ff3b30]'
                            : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <CreditCard className="w-5 h-5 text-sky-400" />
                        <span className="text-xs font-bold font-mono">Cards</span>
                        <span className="text-[9px] text-zinc-500">Credit / Debit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleInputChange('paymentMethod', 'netbanking')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          formData.paymentMethod === 'netbanking'
                            ? 'bg-[#ff3b30]/15 border-[#ff3b30] text-white ring-1 ring-[#ff3b30]'
                            : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Building className="w-5 h-5 text-amber-400" />
                        <span className="text-xs font-bold font-mono">Net Banking</span>
                        <span className="text-[9px] text-zinc-500">All Banks</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleInputChange('paymentMethod', 'cod')}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          formData.paymentMethod === 'cod'
                            ? 'bg-[#ff3b30]/15 border-[#ff3b30] text-white ring-1 ring-[#ff3b30]'
                            : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Truck className="w-5 h-5 text-purple-400" />
                        <span className="text-xs font-bold font-mono">Cash on Delivery</span>
                        <span className="text-[9px] text-zinc-500">Pay at Door</span>
                      </button>
                    </div>

                    {/* Dynamic Payment Details UI */}
                    {formData.paymentMethod === 'upi' && (
                      <div className="p-4 rounded-2xl bg-[#181a26] border border-white/10 space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
                          <span>Pay using UPI Apps</span>
                          <span className="text-[#ff3b30]">Zero Gateway Fees</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => handleInputChange('upiApp', 'gpay')}
                            className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                              formData.upiApp === 'gpay'
                                ? 'bg-white/20 border-white text-white'
                                : 'bg-white/5 border-white/10 text-zinc-400'
                            }`}
                          >
                            Google Pay
                          </button>
                          <button
                            type="button"
                            onClick={() => handleInputChange('upiApp', 'phonepe')}
                            className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                              formData.upiApp === 'phonepe'
                                ? 'bg-purple-600/30 border-purple-500 text-white'
                                : 'bg-white/5 border-white/10 text-zinc-400'
                            }`}
                          >
                            PhonePe
                          </button>
                          <button
                            type="button"
                            onClick={() => handleInputChange('upiApp', 'paytm')}
                            className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                              formData.upiApp === 'paytm'
                                ? 'bg-blue-600/30 border-blue-500 text-white'
                                : 'bg-white/5 border-white/10 text-zinc-400'
                            }`}
                          >
                            Paytm UPI
                          </button>
                        </div>
                        <input
                          type="text"
                          placeholder="Or enter UPI ID (e.g. mobile@okhdfcbank)"
                          value={formData.upiId}
                          onChange={(e) => handleInputChange('upiId', e.target.value)}
                          className="w-full bg-[#12141e] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-[#ff3b30]"
                        />
                      </div>
                    )}

                    {formData.paymentMethod === 'card' && (
                      <div className="p-4 rounded-2xl bg-[#181a26] border border-white/10 space-y-3">
                        <input
                          type="text"
                          maxLength={19}
                          placeholder="Card Number (4000 1234 5678 9010)"
                          value={formData.cardNumber}
                          onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                          className="w-full bg-[#12141e] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-[#ff3b30]"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            maxLength={5}
                            placeholder="MM/YY"
                            value={formData.cardExpiry}
                            onChange={(e) => handleInputChange('cardExpiry', e.target.value)}
                            className="bg-[#12141e] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-[#ff3b30]"
                          />
                          <input
                            type="password"
                            maxLength={3}
                            placeholder="CVV"
                            value={formData.cardCvv}
                            onChange={(e) => handleInputChange('cardCvv', e.target.value)}
                            className="bg-[#12141e] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 font-mono focus:outline-none focus:border-[#ff3b30]"
                          />
                        </div>
                      </div>
                    )}

                    {formData.paymentMethod === 'cod' && (
                      <div className="p-4 rounded-2xl bg-[#181a26] border border-white/10 flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          Cash on Delivery is available for your PIN code. You can pay via Cash or UPI at the doorstep during delivery.
                        </p>
                      </div>
                    )}
                  </div>

                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <div className="p-6 rounded-3xl bg-[#161824] border border-white/10 space-y-4">
                    <h4 className="font-display text-base font-bold text-white uppercase tracking-tight pb-3 border-b border-white/10 flex items-center justify-between">
                      <span>Order Summary</span>
                      <span className="text-xs font-mono text-zinc-400">
                        {cart.length} item{cart.length > 1 ? 's' : ''}
                      </span>
                    </h4>

                    {/* Cart item previews */}
                    <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 text-xs">
                          <img
                            src={item.selectedImage}
                            alt={item.product.name}
                            className="w-12 h-12 rounded-xl object-contain bg-[#11131c] p-1 border border-white/10 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="font-bold text-white truncate">{item.product.name}</h5>
                            <p className="text-[11px] text-zinc-400 font-mono">
                              UK {item.selectedSize} • Qty {item.quantity}
                            </p>
                          </div>
                          <span className="font-mono font-bold text-white">
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Price Breakdown */}
                    <div className="pt-3 border-t border-white/10 space-y-2 text-xs font-mono text-zinc-400">
                      <div className="flex items-center justify-between">
                        <span>Subtotal</span>
                        <span className="text-white font-bold">
                          ₹{cartSubtotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                      {cartDiscount > 0 && (
                        <div className="flex items-center justify-between text-emerald-400">
                          <span>Discount Applied</span>
                          <span>- ₹{cartDiscount.toLocaleString('en-IN')}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span>Delivery</span>
                        <span>
                          {deliveryFee === 0 ? (
                            <span className="text-emerald-400 font-bold uppercase">FREE</span>
                          ) : (
                            `₹${deliveryFee}`
                          )}
                        </span>
                      </div>
                      <div className="pt-3 border-t border-white/10 flex items-baseline justify-between text-white">
                        <span className="font-display text-sm font-bold uppercase">Grand Total</span>
                        <span className="font-mono text-2xl font-extrabold text-[#ff3b30]">
                          ₹{cartTotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing || cart.length === 0}
                    className="w-full py-4 rounded-2xl bg-[#ff3b30] hover:bg-[#ff2416] disabled:opacity-50 text-white font-extrabold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,59,48,0.5)] active:scale-95 cursor-pointer"
                    id="place-order-btn"
                  >
                    {isProcessing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        PROCESSING ORDER...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span>CONFIRM & PLACE ORDER</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    )}
                  </button>

                  <p className="text-[10px] text-zinc-500 text-center font-mono">
                    By confirming your order, you agree to KICKS India terms & 7-day hassle-free return policy.
                  </p>
                </div>

              </form>
            )}

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
