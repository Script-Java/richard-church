"use client";
import Image from "next/image";
import heroBg from "@/assets/background.jpg"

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
              Cristo Es La Roca Que Abre Caminos
            </h1>

            <p className="mt-4 text-lg max-w-2xl text-gray-200">
              Salmos 18:2 Jehová, roca mía y castillo mío, y mi libertador;Dios mío, fortaleza mía, en él confiaré;Mi escudo, y la fuerza de mi salvación, mi alto refugio.
            </p>


          </div>
        </div>
      </div>
    </section>
  );
}
