"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

const dealers = [
  {
    name: "YAMAHA FLAGSHIP SHOP JAKARTA",
    address: "Jl. Letjen Suprapto No.402, Cempaka Putih, Jakarta Pusat",
    phone: "(021) 4215505",
    time: "08:00 - 20:00",
  },
  {
    name: "YAMAHA MEKAR MOTOR",
    address: "Jl. Pajajaran No.17, Bantarjati, Bogor Utara",
    phone: "(0251) 8362666",
    time: "08:30 - 17:30",
  },
  // Lu bisa tambah dealer lain di sini bang
];

export default function DealerSection() {
  return (
    <section className="pt-32 pb-20 px-6 md:px-[100px] min-h-screen text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-8">
          <div>
            <h2 className="text-sm font-black tracking-[0.5em] text-red-600 uppercase mb-2">
              Network
            </h2>
            <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter">
              Authorized <span className="text-red-600">Dealers</span>
            </h1>
          </div>
          <p className="text-gray-500 text-xs uppercase tracking-widest mt-4 md:mt-0 max-w-[300px]">
            Temukan jaringan dealer resmi Yamaha terdekat untuk layanan purna
            jual terbaik.
          </p>
        </div>

        {/* Dealer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dealers.map((dealer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] hover:border-red-600/50 transition-all duration-500"
            >
              <h3 className="text-xl font-black italic mb-6 group-hover:text-red-600 transition-colors">
                {dealer.name}
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4 text-gray-400">
                  <MapPin
                    size={18}
                    className="text-red-600 mt-1 flex-shrink-0"
                  />
                  <p className="text-xs leading-relaxed uppercase tracking-wider">
                    {dealer.address}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-gray-400">
                  <Phone size={18} className="text-red-600 flex-shrink-0" />
                  <p className="text-xs font-bold tracking-widest">
                    {dealer.phone}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-gray-400">
                  <Clock size={18} className="text-red-600 flex-shrink-0" />
                  <p className="text-xs tracking-widest">{dealer.time}</p>
                </div>
              </div>

              {/* Tombol Action */}
              <div className="mt-8 flex gap-4">
                <button className="flex-1 bg-red-600 py-3 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2">
                  Get Direction <ExternalLink size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
