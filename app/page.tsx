import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Footer from "../components/Footer";

export default function Home() {
  return (
    // Gradasi 4 lapis biar smooth parah:
    // Merah Tua -> Merah Terang -> Abu Gelap (Jembatan) -> Hitam Charcoal (Gak pekat)
    <main
      className="relative h-screen w-full text-white 
      bg-[linear-gradient(135deg,_#450a0a_0%,_#991b1b_20%,_#1f1f1f_65%,_#121212_100%)]"
    >
      {/* Overlay Vignette diperhalus biar gak bikin pinggiran terlalu gelap */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_rgba(220,38,38,0.08)_0%,_transparent_60%)] pointer-events-none"></div>

      {/* 2. BACKGROUND LAYER: WATERMARK 2026 */}
      <div className="absolute inset-0 w-full h-full flex justify-center items-center z-0 pointer-events-none px-10">
        {/* Pake putih sangat tipis biar tetep muncul di atas abu-abu gelap */}
        <h2
          className="w-full text-center text-[23vw] font-black italic select-none leading-none tracking-[-0.01em] text-white/[0.090]
                       [mask-image:linear-gradient(to_bottom,white_25%,transparent_88%)]
                       transform -translate-y-13"
        >
          2013
        </h2>
      </div>

      <Navbar />
      <Sidebar />
      <Hero />
      <Features />
      <Footer />
    </main>
  );
}
