"use client";
import { motion } from "framer-motion";
import { ShoppingBag, ShieldCheck, Zap } from "lucide-react";

const products = [
  {
    category: "APPAREL",
    name: "XEON RACING JACKET",
    price: "Rp 450.000",
    desc: "Windbreaker premium dengan protektor standar Yamaha.",
    tag: "Best Seller",
  },
  {
    category: "PARTS",
    name: "YAMALUBE SUPER SPORT",
    price: "Rp 85.000",
    desc: "Oli full sintetis untuk performa mesin Xeon RC tetap maksimal.",
    tag: "Essential",
  },
  {
    category: "ACCESSORIES",
    name: "XEON CARBON VISOR",
    price: "Rp 120.000",
    desc: "Visor model carbon untuk tampilan lebih racy.",
    tag: "New Arrival",
  },
];

export default function PartswearSection() {
  return (
    <section className="pt-32 pb-20 px-6 md:px-[100px] min-h-screen text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-sm font-black tracking-[0.5em] text-red-600 uppercase mb-2">
            Collection
          </h2>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter">
            Parts & <span className="text-red-600">Wear</span>
          </h1>
          <div className="h-1 w-20 bg-red-600 mt-4"></div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative border border-white/5 bg-white/[0.02] p-1 overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative p-6 border border-transparent group-hover:border-white/10 transition-all">
                <div className="flex justify-between items-start mb-12">
                  <span className="text-[10px] font-black tracking-widest text-red-600 border border-red-600/30 px-2 py-1 uppercase">
                    {item.tag}
                  </span>
                  <ShoppingBag
                    size={20}
                    className="text-gray-600 group-hover:text-white transition-colors"
                  />
                </div>

                <p className="text-[10px] font-bold text-gray-500 tracking-[0.3em] mb-2">
                  {item.category}
                </p>
                <h3 className="text-xl font-black italic mb-4 leading-tight group-hover:text-red-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-gray-400 mb-8 leading-relaxed line-clamp-2">
                  {item.desc}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <span className="text-lg font-bold tracking-tighter">
                    {item.price}
                  </span>
                  <button className="text-[9px] font-black uppercase tracking-widest text-red-600 hover:text-white transition-colors">
                    Add to Cart +
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/10 pt-10">
          <div className="flex gap-4 items-center">
            <ShieldCheck size={40} className="text-red-600" />
            <div>
              <h4 className="font-bold text-sm">100% GENUINE GUARANTEE</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                Semua produk asli dari Yamaha Genuine Parts.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <Zap size={40} className="text-red-600" />
            <div>
              <h4 className="font-bold text-sm">FAST MAINTENANCE</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                Tersedia di seluruh jaringan dealer resmi.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
