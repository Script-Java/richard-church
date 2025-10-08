"use client";
import Image from "next/image";
import img5 from "@/assets/5.png";
import img7 from "@/assets/7.png";
import img9 from "@/assets/9.png";

export default function About() {
  return (
    <section className="py-24 bg-[#F5F7F8]"> {/* Softer background for contrast */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid lg:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5C400]" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              ¿Quiénes Somos?
            </h2>
          </div>

          <p className="text-slate-800 leading-relaxed">
            Somos una comunidad hispana con un corazón pentecostal. Amamos la Palabra, buscamos
            Su Presencia y servimos a nuestra comunidad con pasión y fe. Creemos que el poder del
            Espíritu Santo puede restaurar, sanar y transformar vidas.
          </p>

          <p className="mt-4 text-slate-700 leading-relaxed">
            Nuestra visión es construir una iglesia fundada en la verdad bíblica, comprometida con la oración
            y dedicada a extender el amor de Cristo en cada hogar y ciudad. Buscamos un avivamiento que
            impacte generaciones con fe, esperanza y propósito.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="px-3 py-1 rounded-full bg-[#F5C400]/15 border border-[#F6EFA6] text-slate-800 text-sm">
              Fe
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F5C400]/15 border border-[#F6EFA6] text-slate-800 text-sm">
              Esperanza
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F5C400]/15 border border-[#F6EFA6] text-slate-800 text-sm">
              Amor
            </span>
          </div>

          <div className="mt-10">
            <a
              href="#contacto"
              className="inline-block bg-[#F5C400] text-slate-900 font-semibold px-6 py-3 rounded-full hover:brightness-105 transition-all"
            >
              Contáctanos
            </a>
          </div>
        </div>

        {/* Right side image collage */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 relative rounded-2xl overflow-hidden shadow-md border border-[#F6EFA6]/60">
            <Image
              src={img5}
              alt="Culto principal"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>

          <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-md border border-[#F6EFA6]/60">
            <Image
              src={img7}
              alt="Ministerio en acción"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 25vw, 100vw"
              placeholder="blur"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>

          <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-md border border-[#F6EFA6]/60">
            <Image
              src={img9}
              alt="Adoración congregacional"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 25vw, 100vw"
              placeholder="blur"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
