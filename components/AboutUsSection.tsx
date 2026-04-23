"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="pt-40 pb-20 px-6 md:px-[100px] min-h-screen text-white flex flex-col justify-center">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Kiri: Judul Gede & Branding */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-black tracking-[0.5em] text-red-600 uppercase mb-4">
            The Legacy
          </h2>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.8] mb-8">
            Fastest <br />
            <span className="text-red-600">Evolution.</span>
          </h1>
          <div className="w-24 h-1 bg-white/20 mb-8"></div>
        </motion.div>

        {/* Kanan: Deskripsi Cerita */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <p className="text-xl italic font-bold text-gray-300 leading-tight">
            "Bukan sekadar skutik, ini adalah statement kecepatan dan teknologi
            masa depan."
          </p>

          <div className="space-y-4 text-gray-500 text-sm uppercase tracking-wider leading-relaxed">
            <p>
              Lahir pada tahun 2013, Yamaha Xeon RC 125 membawa revolusi
              teknologi YMJET-FI yang legendaris ke jalanan Indonesia.
            </p>
            <p>
              Dengan desain yang terinspirasi dari pesawat tempur, setiap
              lekukan bodi Xeon RC dirancang untuk membelah angin, memberikan
              performa maksimal tanpa kompromi pada efisiensi.
            </p>
          </div>

          <div className="pt-8 grid grid-cols-2 gap-6 border-t border-white/5">
            <div>
              <h4 className="text-2xl font-black italic text-white">2013</h4>
              <p className="text-[10px] text-gray-600 tracking-widest font-bold">
                FIRST LAUNCH
              </p>
            </div>
            <div>
              <h4 className="text-2xl font-black italic text-white">
                YMJET-FI
              </h4>
              <p className="text-[10px] text-gray-600 tracking-widest font-bold">
                CORE TECHNOLOGY
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Watermark Background buat About */}
      <div className="absolute bottom-0 right-0 opacity-[0.02] pointer-events-none select-none">
        <h3 className="text-[21vw] font-black italic leading-none translate-y-20">
          YAMAHA
        </h3>
      </div>
    </section>
  );
}
