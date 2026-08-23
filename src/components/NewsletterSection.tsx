import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Sparkles, CheckCircle2, Flame, Bell } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const NewsletterSection: React.FC = () => {
  const { showToast, applyCoupon } = useStore();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
      return;
    }

    setIsSubscribed(true);
    showToast('Welcome to the KICKS Club! 🎉', 'Use VIP code DROPDAY for 15% OFF your first order.');
  };

  return (
    <section className="py-20 bg-[#0c0d10] border-t border-white/5 relative overflow-hidden" id="newsletter-section">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#ff3b30]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase">
          <Bell className="w-3.5 h-3.5" />
          <span>VIP ACCESS LIST</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-[0.95]">
          DON’T MISS THE NEXT DROP.
        </h2>

        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Get early access to new sneakers, limited drops and exclusive offers directly on your inbox & WhatsApp.
        </p>

        {isSubscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 max-w-md mx-auto space-y-3"
          >
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>You're on the list for next Friday's drop!</span>
            </div>
            <p className="text-xs text-zinc-300">
              Here is your exclusive secret welcome code:
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="px-4 py-2 rounded-xl bg-black border border-white/20 font-mono font-black text-lg text-[#ff3b30] tracking-widest">
                DROPDAY
              </span>
              <button
                onClick={() => applyCoupon('DROPDAY')}
                className="px-4 py-2 rounded-xl bg-[#ff3b30] hover:bg-[#ff2416] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Apply (15% OFF)
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              placeholder="Enter your email for drop alerts..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-[#161824] border border-white/15 rounded-2xl px-5 py-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#ff3b30] shadow-inner"
              id="newsletter-email-input"
            />
            <button
              type="submit"
              className="px-8 py-4 rounded-2xl bg-[#ff3b30] hover:bg-[#ff2416] text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,59,48,0.4)] active:scale-95 whitespace-nowrap"
              id="join-kicks-btn"
            >
              <span>JOIN KICKS</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono text-zinc-500 pt-2">
          <span>🔒 No spam, ever</span>
          <span>•</span>
          <span>⚡️ Secret drops 1 hour early</span>
          <span>•</span>
          <span>👟 Exclusive student perks</span>
        </div>

      </div>
    </section>
  );
};
