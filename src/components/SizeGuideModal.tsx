import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Ruler, Check, Footprints } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useStore();
  const [selectedTab, setSelectedTab] = useState<'men' | 'women'>('men');

  if (!isSizeGuideOpen) return null;

  const sizeChartMen = [
    { uk: 6, ind: 6, us: 7, eu: 40, cm: 25.0 },
    { uk: 7, ind: 7, us: 8, eu: 41, cm: 25.8 },
    { uk: 8, ind: 8, us: 9, eu: 42, cm: 26.7 },
    { uk: 9, ind: 9, us: 10, eu: 43, cm: 27.5 },
    { uk: 10, ind: 10, us: 11, eu: 44, cm: 28.3 },
    { uk: 11, ind: 11, us: 12, eu: 45, cm: 29.2 },
  ];

  const sizeChartWomen = [
    { uk: 4, ind: 4, us: 6, eu: 37, cm: 23.0 },
    { uk: 5, ind: 5, us: 7, eu: 38, cm: 23.8 },
    { uk: 6, ind: 6, us: 8, eu: 39, cm: 24.6 },
    { uk: 7, ind: 7, us: 9, eu: 40, cm: 25.4 },
    { uk: 8, ind: 8, us: 10, eu: 41, cm: 26.2 },
  ];

  const activeChart = selectedTab === 'men' ? sizeChartMen : sizeChartWomen;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSizeGuideOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl bg-[#11131c] border border-white/15 text-white rounded-3xl shadow-2xl overflow-hidden z-10 p-6 sm:p-8 space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[#ff3b30]/15 text-[#ff3b30]">
                <Ruler className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight">
                  KICKS Size Conversion Guide
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  All KICKS shoes follow standard UK / IND sizing
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsSizeGuideOpen(false)}
              className="p-1 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Gender Tab Switcher */}
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setSelectedTab('men')}
              className={`flex-1 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                selectedTab === 'men'
                  ? 'bg-[#ff3b30] text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Men's Sizing
            </button>
            <button
              onClick={() => setSelectedTab('women')}
              className={`flex-1 py-2 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                selectedTab === 'women'
                  ? 'bg-[#ff3b30] text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Women's Sizing
            </button>
          </div>

          {/* Sizing Table */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#161824]">
            <table className="w-full text-center text-xs font-mono">
              <thead className="bg-[#1c1f2e] text-zinc-400 border-b border-white/10">
                <tr>
                  <th className="py-3 px-2 font-bold text-white">UK / IND</th>
                  <th className="py-3 px-2">US</th>
                  <th className="py-3 px-2">EU</th>
                  <th className="py-3 px-2 text-[#ff3b30]">Foot Length (CM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {activeChart.map((row) => (
                  <tr key={row.uk} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-2 font-extrabold text-white">UK {row.uk}</td>
                    <td className="py-3 px-2 text-zinc-300">{row.us}</td>
                    <td className="py-3 px-2 text-zinc-300">{row.eu}</td>
                    <td className="py-3 px-2 text-emerald-400 font-bold">{row.cm} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* How to Measure Your Feet */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
            <h4 className="font-bold text-white flex items-center gap-1.5 font-mono uppercase">
              <Footprints className="w-4 h-4 text-[#ff3b30]" /> How to measure correctly:
            </h4>
            <p className="text-zinc-400 leading-relaxed">
              1. Stand on a sheet of paper with your heel against the wall. <br />
              2. Mark the tip of your longest toe on the paper. <br />
              3. Measure the distance in centimeters (CM) and match with our table above.
            </p>
            <p className="text-[11px] text-emerald-400 font-mono pt-1">
              💡 Tip: If you have wider feet or like relaxed fitting, order 1 size up.
            </p>
          </div>

          <button
            onClick={() => setIsSizeGuideOpen(false)}
            className="w-full py-3 rounded-2xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-[#ff3b30] hover:text-white transition-colors"
          >
            GOT IT, THANKS
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
