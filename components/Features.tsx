"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react"; // Import icon panah

// --- DATA KONTEN (MODIFIKASI DI SINI) ---
const featureData = [
  {
    id: "TOP FEATURES",
    type: "carousel", // Kita tandain kalau ini tipe geser-geser
    images: [
      // Daftar foto khusus buat Top Features
      {
        src: "/features.png",
        title: "Aerodynamic Body",
        desc: "Desain tajam membelah angin.",
      },
      {
        src: "/features2.png",
        title: "Sporty Digital Panel",
        desc: "Indikator futuristik & lengkap.",
      },
      {
        src: "/features3.png",
        title: "LED Headlight",
        desc: "Penerangan tajam di malam hari.",
      },
      {
        src: "/features4.png",
        title: "LED Headlight",
        desc: "Penerangan tajam di malam hari.",
      },
    ],
  },
  {
    id: "GALLERY",
    type: "static",
    img: "/xeon.png",
    title: "Sporty Look",
    desc: "Tampilan gahar dari segala sisi.",
  },
  {
    id: "SPECS",
    type: "static",
    img: "/engine.png",
    title: "YMJET-FI Engine",
    desc: "Performa mesin 125cc responsif.",
  },
  {
    id: "ACCESSORIES",
    type: "static",
    img: "/acc.png",
    title: "Carbon Parts",
    desc: "Aksen premium dengan material karbon.",
  },
];

export default function Footer() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  // Logic buat carousel di dalem Top Features
  const [carouselIndex, setCarouselIndex] = useState(0);

  const currentItem = featureData.find((item) => item.id === activeTab);

  // Fungsi buat navigasi carousel
  const nextSlide = (total: number) => {
    setCarouselIndex((prev) => (prev + 1) % total);
  };
  const prevSlide = (total: number) => {
    setCarouselIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none z-30 flex flex-col justify-end pb-10 overflow-hidden">
      {/* --- AREA SLIDER IMAGE --- */}
      <div className="relative w-full h-[350px] flex justify-center items-center pointer-events-auto">
        <AnimatePresence mode="wait">
          {activeTab && currentItem && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.5, y: 100 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 100 }}
              transition={{ duration: 0.4, ease: "backOut" }}
              className="relative w-[600px] h-[320px] rounded-[40px] overflow-hidden border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.9)] bg-black/90 group"
            >
              {/* --- LOGIC: TAMPILAN CAROUSEL (Khusus TOP FEATURES) --- */}
              {currentItem.type === "carousel" && currentItem.images && (
                <div className="relative w-full h-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={carouselIndex}
                      initial={{ opacity: 0, x: 50 }} // Masuk dari kanan
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }} // Keluar ke kiri
                      transition={{ duration: 0.3 }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={currentItem.images[carouselIndex].src}
                        alt={currentItem.images[carouselIndex].title}
                        fill
                        className="object-cover"
                      />

                      {/* Teks Deskripsi (Muncul Halus) */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full px-10"
                      >
                        <p className="text-[10px] font-black tracking-[0.5em] text-red-600 uppercase mb-2">
                          Feature
                        </p>
                        <h4 className="text-2xl font-black italic text-white uppercase tracking-tighter mb-1">
                          {currentItem.images[carouselIndex].title}
                        </h4>
                        <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-[400px] mx-auto opacity-80 uppercase tracking-wider">
                          {currentItem.images[carouselIndex].desc}
                        </p>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Tombol Navigasi Panah (Kiri-Kanan) */}
                  <div className="absolute inset-0 flex items-center justify-between px-6 z-20 pointer-events-none">
                    <button
                      onClick={() => prevSlide(currentItem.images!.length)}
                      className="pointer-events-auto w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition opacity-0 group-hover:opacity-100"
                    >
                      <ArrowLeft size={20} />
                    </button>
                    <button
                      onClick={() => nextSlide(currentItem.images!.length)}
                      className="pointer-events-auto w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition opacity-0 group-hover:opacity-100"
                    >
                      <ArrowRight size={20} />
                    </button>
                  </div>

                  {/* Indikator Titik (Dots) di bawah */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {currentItem.images.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all ${index === carouselIndex ? "bg-red-600 w-6" : "bg-white/30"}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* --- LOGIC: TAMPILAN STATIS (GALLERY, SPECS, ACC) --- */}
              {currentItem.type === "static" && (
                <div className="relative w-full h-full">
                  <Image
                    src={currentItem.img!}
                    alt={currentItem.title!}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full px-10">
                    <p className="text-[10px] font-black tracking-[0.5em] text-red-600 uppercase mb-2">
                      Preview
                    </p>
                    <h4 className="text-2xl font-black italic text-white uppercase tracking-tighter mb-1">
                      {currentItem.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-[400px] mx-auto opacity-80 uppercase tracking-wider">
                      {currentItem.desc}
                    </p>
                  </div>
                </div>
              )}

              {/* Tombol Close (X) di pojok */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(null);
                }}
                className="absolute top-5 right-5 z-30 w-8 h-8 bg-black/50 rounded-full text-white/50 hover:bg-red-600 hover:text-white transition flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- MENU NAVIGASI (Footer Lu) --- */}
      <p className="text-[8px] font-bold text-white/10 text-center mt-4 mb-4 tracking-widest uppercase pointer-events-none">
        {activeTab
          ? "Use arrows to navigate features or 'X' to close"
          : "Click menu below to explore"}
      </p>

      <div className="w-full flex justify-center gap-12 text-[8px] font-black z-40 uppercase tracking-[0.4em] pointer-events-auto">
        {featureData.map((item) => (
          <span
            key={item.id}
            onClick={() => {
              setActiveTab(activeTab === item.id ? null : item.id);
              if (item.id === "TOP FEATURES") setCarouselIndex(0); // Reset index carousel
            }}
            className={`cursor-pointer transition-all duration-300 ${
              activeTab === item.id
                ? "text-red-600 scale-110 drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]"
                : "text-gray-600 hover:text-white"
            }`}
          >
            + {item.id}
          </span>
        ))}
      </div>
    </div>
  );
}
