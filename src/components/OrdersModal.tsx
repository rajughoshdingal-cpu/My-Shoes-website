import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Package, Truck, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const OrdersModal: React.FC = () => {
  const { isOrdersOpen, setIsOrdersOpen, orders, setSelectedCategory } = useStore();

  if (!isOrdersOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOrdersOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#11131c] border border-white/15 text-white rounded-3xl shadow-2xl overflow-hidden z-10 p-6 sm:p-8 space-y-6 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[#ff3b30]/15 text-[#ff3b30]">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight">
                  MY ORDERS & TRACKING
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  {orders.length} Active / Past Orders Recorded
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOrdersOpen(false)}
              className="p-1 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Orders List */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {orders.length > 0 ? (
              orders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">ORDER NUMBER</span>
                      <span className="font-mono text-sm font-bold text-[#ff3b30]">#{ord.orderId}</span>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] font-mono text-zinc-500 block">ORDER DATE</span>
                      <span className="text-xs text-zinc-300 font-mono">{ord.date}</span>
                    </div>
                  </div>

                  {/* Tracking timeline */}
                  <div className="bg-[#181a26] p-3 rounded-xl border border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-zinc-400 flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-[#ff3b30]" /> Status:
                      </span>
                      <span className="text-emerald-400 font-bold">Packed & Ready for Dispatch</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1 pt-1">
                      <div className="h-1.5 rounded-full bg-emerald-500" title="Order Confirmed" />
                      <div className="h-1.5 rounded-full bg-emerald-500" title="Packed" />
                      <div className="h-1.5 rounded-full bg-white/20 animate-pulse" title="In Transit" />
                      <div className="h-1.5 rounded-full bg-white/10" title="Delivered" />
                    </div>
                    <p className="text-[11px] text-zinc-400 font-mono pt-1">
                      📍 Shipping to: {ord.shippingDetails.city}, {ord.shippingDetails.state} ({ord.shippingDetails.pinCode})
                    </p>
                  </div>

                  {/* Item Rows */}
                  <div className="space-y-2">
                    {ord.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-2 rounded-xl bg-white/5">
                        <img
                          src={item.selectedImage}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-lg object-contain bg-black/40 p-1"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-xs text-white truncate">{item.product.name}</h5>
                          <p className="text-[11px] text-zinc-400 font-mono">
                            UK {item.selectedSize} • {item.selectedColor} • Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold text-white">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-mono">
                    <span className="text-zinc-400">Total Paid ({ord.paymentStatus}):</span>
                    <span className="font-mono text-base font-extrabold text-white">
                      ₹{ord.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-zinc-500">
                  <Package className="w-8 h-8" />
                </div>
                <h4 className="font-display text-lg font-bold text-white uppercase">
                  No Active Orders Yet
                </h4>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                  When you checkout sneakers on KICKS, your live order status and tracking receipts will appear here.
                </p>
                <button
                  onClick={() => {
                    setIsOrdersOpen(false);
                    setSelectedCategory('All');
                    const elem = document.getElementById('best-sellers-section');
                    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#ff3b30] text-white font-extrabold text-xs uppercase tracking-wider"
                >
                  START SHOPPING
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
