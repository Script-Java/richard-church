"use client";
import Image from "next/image";
import heroBg from "@/assets/10.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[82vh] flex items-center">
      {/* Background image + dark gradient overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={heroBg}
          alt="Ministerio Cristo Es La Roca"
          placeholder="blur"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
      </div>

      {/* Content container aligned with navbar left margin */}
      <div className="relative w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-20 md:py-28">
          <div className=" animate-fade-in-up">
            <span className="inline-block max-w-2xl rounded-full bg-[#F5C400]/25 text-gray-100 font-semibold px-3 py-1 mb-4 border border-[#F5C400]/40">
              Presencia • Oración • Avivamiento
            </span>

            <h1 className="text-4xl max-w-3xl md:text-6xl font-extrabold leading-tight text-white">
              El Señor es mi roca, mi fortaleza y mi libertador.
            </h1>

            <p className="mt-4 text-lg max-w-2xl text-gray-200">
              Salmos 18:2 — Cristo es nuestro fundamento. Amamos la Palabra, 
              buscamos Su Presencia y servimos con compasión.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#vision"
                className="inline-flex items-center justify-center rounded-full bg-[#F5C400] text-black font-semibold px-6 py-3 hover:bg-[#e0b800] transition"
              >
                Conócenos
              </a>

              <a
                href="#creencias"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold border border-white/30 text-white hover:bg-white/10 transition"
              >
                Lo que creemos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
