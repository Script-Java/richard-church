"use client";
import Image from "next/image";
import logo from "@/assets/4.png";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-[#F6EFA6]/60 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid md:grid-cols-2 gap-10 items-center">
        {/* Left: Logo and verse */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-3 mb-4">
            <Image
              src={logo}
              alt="Cristo Es La Roca Logo"
              width={140}
              height={140}
              className="object-contain drop-shadow-md"
              priority
            />
          </div>
          <p className="text-sm md:text-base text-slate-400 leading-relaxed max-w-sm">
            “El Señor es mi roca, mi fortaleza y mi libertador.” <br />
            <span className="text-[#F5C400] font-semibold">Salmo 18:2</span>
          </p>
        </div>

        {/* Right: Text and button */}
        <div className="flex flex-col items-center md:items-end justify-center text-center md:text-right">
          <p className="text-sm md:text-base text-slate-400">
            © {new Date().getFullYear()}{" "}
            <span className="text-[#F5C400] font-semibold">
              Ministerio Cristo Es La Roca
            </span>
            <br />
            Todos los derechos reservados.
          </p>

          <a
            href="#hero"
            className="mt-5 inline-block bg-[#F5C400] text-slate-900 font-semibold px-6 py-2.5 rounded-full hover:brightness-110 transition-all shadow-md"
          >
            Volver arriba
          </a>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="mt-10 border-t border-slate-800/70 pt-6 text-center text-xs text-slate-500">
        <p>
          Construido con fe y propósito — Ministerio Cristo Es La Roca.
        </p>
      </div>
    </footer>
  );
}
