"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative z-10 h-full w-full flex items-center pl-[120px] pr-20 overflow-hidden">
      {/* --- KIRI: AREA MOTOR --- */}
      <div className="flex-[1.5] h-full flex justify-center items-center relative pr-10">
        {/* Glow Merah samar di belakang */}
        <div className="absolute w-[400px] h-[400px] bg-red-600/[0.04] blur-[120px] rounded-full"></div>

        <div className="relative z-10 transform -translate-x-10">
          {/* --- LAYER BAYANGAN (SHADOW) --- */}
          <div className="absolute bottom-0 right-[50%] w-[250px] h-3 bg-black/50 blur-md rounded-full scale-y-[0.5]"></div>
          <div className="absolute bottom-0 left-[49%] w-[250px] h-3 bg-black/50 blur-md rounded-full scale-y-[0.5]"></div>

          {/* Foto Motor */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/xeon.png"
              alt="Yamaha Xeon"
              width={580}
              height={400}
              priority
              className="object-contain bottom-2 relative z-10"
            />
          </motion.div>
        </div>
      </div>

      {/* --- KANAN: AREA TEKS (ANIMASI DARI SAMPING) --- */}
      <motion.div
        initial={{ opacity: 0, x: 100 }} // Mulai dari kanan (100px) dan transparan
        animate={{ opacity: 1, x: 0 }} // Berakhir di posisi asli
        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }} // Muncul setelah motor
        className="flex-1 h-full flex flex-col justify-center items-center text-center -translate-y-6"
      >
        {/* Judul Model */}
        <div className="mb-10">
          <h3 className="mb-2 text-7xl font-black uppercase italic leading-[0.8] tracking-tighter">
            XEON
          </h3>
          <h3 className="text-3xl font-black uppercase italic leading-[0.8] tracking-tighter text-red-600">
            RC 125
          </h3>
        </div>

        {/* Price */}
        <div className="mb-2 flex flex-col items-center">
          <p className="text-gray-600 uppercase tracking-[0.4em] text-[10px] font-black mb-1">
            BASE PRICE
          </p>
          <p className="text-3xl font-bold tracking-tight">Rp 17,5 Juta</p>
        </div>

        {/* Deskripsi */}
        <p className="text-gray-500 text-[10px] max-w-[240px] font-medium leading-relaxed mb-5 uppercase tracking-wider opacity-70">
          Legendary sporty automatic with YMJET-FI technology.
        </p>

        {/* Tombol Finder yang Dipaksa Gerak (Hapus Class Tailwind!) */}
        <motion.button
          whileHover={{
            scale: 1.15,
            x: 10,
            backgroundColor: "#ffffff",
            color: "#000000",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
          style={{
            border: "2px solid white",
            color: "white",
            padding: "12px 40px",
            fontSize: "10px",
            fontWeight: "900",
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            cursor: "pointer",
            background: "transparent",
            marginTop: "20px",
          }}
        >
          FIND A DEALER
        </motion.button>
      </motion.div>
    </div>
  );
}
