"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Hook buat deteksi halaman aktif
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname(); // Ini kuncinya buat tahu kita lagi di folder mana

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "PRODUCT", href: "/" },
    { name: "PARTS & WEAR", href: "/parts-wear" },
    { name: "DEALER", href: "/dealer" },
    { name: "ABOUT US", href: "/about-us" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-[100px] flex justify-between items-center">
        {/* LOGO */}
        <Link href="/" className="group">
          <h1 className="text-xl md:text-2xl font-black italic tracking-tighter text-white">
            YAMAHA<span className="text-red-600">XEON</span>
          </h1>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href; // Cek apakah link ini yang lagi dibuka

            return (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-[11px] font-bold tracking-[0.2em] transition-colors uppercase py-2"
              >
                <span
                  className={
                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                  }
                >
                  {link.name}
                </span>

                {/* ANIMASI GARIS PENANDA (Hanya muncul kalau isActive) */}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline" // Biar garisnya "lompat" halus antar link
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          <button className="bg-red-600 hover:bg-red-700 text-white text-[10px] font-black tracking-widest px-6 py-2 italic uppercase transition-all transform hover:skew-x-[-10deg]">
            Book Now
          </button>
        </div>

        {/* MOBILE TOGGLE (Abang bisa lanjutin logic mobile-nya di sini) */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
