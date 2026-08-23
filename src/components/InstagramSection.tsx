import React from 'react';
import { motion } from 'motion/react';
import { Instagram, ArrowUpRight, Heart, Tag, Sparkles } from 'lucide-react';
import { STREET_POSTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export const InstagramSection: React.FC = () => {
  const { products, openProductQuickView } = useStore();

  const handlePostClick = (productId: string) => {
    const found = products.find((p) => p.id === productId);
    if (found) {
      openProductQuickView(found);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0c0d10] border-t border-white/5 relative" id="instagram-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff3b30] uppercase mb-2">
              <Instagram className="w-4 h-4" />
              <span>COMMUNITY LOOKBOOK</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
              KICKS ON THE STREETS
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-md">
              Tag <strong className="text-white">@KICKSOFFICIAL</strong> on Instagram with your drip to get featured on our national billboard and feed.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold uppercase tracking-wider border border-white/10 transition-colors self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4 text-[#ff3b30]" />
            <span>@KICKSOFFICIAL</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Street Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STREET_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#161824] border border-white/10 cursor-pointer shadow-xl"
              onClick={() => handlePostClick(post.taggedProduct.id)}
            >
              {/* Photo */}
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.85] group-hover:brightness-100"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Top Handle & City */}
              <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono text-zinc-200 font-bold border border-white/10">
                  {post.handle}
                </span>
                <span className="text-[10px] font-mono text-zinc-400 bg-black/60 px-2 py-1 rounded-md backdrop-blur-sm">
                  {post.city}
                </span>
              </div>

              {/* Shoppable Tag Hotspot in Middle */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="p-2.5 rounded-2xl bg-black/80 border border-[#ff3b30]/50 text-white backdrop-blur-md shadow-2xl flex items-center gap-2 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-auto">
                  <Tag className="w-3.5 h-3.5 text-[#ff3b30]" />
                  <span className="text-xs font-bold font-mono uppercase">{post.taggedProduct.name}</span>
                  <span className="text-xs font-extrabold text-[#ff3b30]">₹{post.taggedProduct.price.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Bottom Caption & Likes */}
              <div className="absolute inset-x-0 bottom-0 p-5 z-10 space-y-2">
                <p className="text-xs text-zinc-200 line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[11px] font-mono text-zinc-400">
                  <span className="flex items-center gap-1 text-rose-400">
                    <Heart className="w-3.5 h-3.5 fill-rose-400" /> {post.likes.toLocaleString('en-IN')} likes
                  </span>
                  <span className="text-white font-bold underline group-hover:text-[#ff3b30] flex items-center gap-0.5">
                    Shop Sneaker <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
