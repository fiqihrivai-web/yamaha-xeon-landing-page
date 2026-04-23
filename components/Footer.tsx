"use client";

export default function Footer() {
  return (
    <footer className="w-full bg-transparent py-16 px-6 md:px-[100px] relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        {/* KIRI: COPYRIGHT & BRANDING */}
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white/20 select-none leading-none">
            YAMAHA <span className="text-red-600/20">XEON</span>
          </h2>
          <p className="text-[9px] font-black tracking-[0.4em] text-gray-600 uppercase">
            Copyright © 2023 PT. Yamaha Indonesia Motor Manufacturing All Rights
            Reserved
          </p>
        </div>

        {/* KANAN: INFO KONTAK + LEGAL LINKS */}
        <div className="flex flex-col items-end gap-8 text-right pr-4">
          {/* Baris Atas: Contact & Region */}
          <div className="flex gap-10">
            <div className="space-y-1">
              <h4 className="text-[8px] font-black tracking-[0.3em] text-red-600 uppercase">
                Contact
              </h4>
              <div className="text-[9px] text-gray-500 uppercase font-medium">
                <p>customer.service@yamaha.id</p>
                <p>+62 1234 1234 0987</p>
              </div>
              <div />
            </div>
            <div className="space-y-1">
              <h4 className="text-[8px] font-black tracking-[0.3em] text-red-600 uppercase">
                Region
              </h4>
              <p className="text-[9px] text-gray-500 uppercase font-medium">
                Jakarta, Indonesia
              </p>
            </div>
          </div>

          {/* Baris Bawah: Legal (Terms, Privacy, Cookies) */}
          <div className="flex gap-6 pt-4 border-t border-white/[0.10] w-full justify-end">
            <a
              href="#"
              className="text-[7px] font-bold tracking-[0.2em] text-gray-700 hover:text-white transition-colors uppercase"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-[7px] font-bold tracking-[0.2em] text-gray-700 hover:text-white transition-colors uppercase"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-[7px] font-bold tracking-[0.2em] text-gray-700 hover:text-white transition-colors uppercase"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>

      {/* Watermark halus di ujung */}
      <div className="absolute -bottom-10 -right-1 opacity-[0.02] pointer-events-none">
        <h3 className="text-[15vw] font-black italic uppercase">RC125</h3>
      </div>
    </footer>
  );
}
