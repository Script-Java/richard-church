"use client";
import Image from "next/image";
import one from "@/assets/1.png";

export default function Visions() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F6EFA6] bg-[#F5C400]/10 px-3 py-1 text-sm font-semibold text-slate-800">
            Fundamento bíblico • Acción • Fe
          </span>
          <div className="mt-4 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5C400]" />
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Nuestra Visión
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-slate-700">
            Una iglesia centrada en Cristo, encendida por el Espíritu y comprometida con el
            discipulado que transforma hogares y ciudades.
          </p>
        </div>

        {/* Main grid */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {/* Left / Content */}
          <article className="md:col-span-2 card p-6 md:p-8 relative overflow-hidden">
            {/* Soft gradient edge for depth */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-black/0 [mask-image:radial-gradient(80%_80%_at_50%_0%,#000_0%,transparent_70%)]" />

            <p className="text-slate-800">
              Somos una obra misionera. Proclamamos a Jesucristo con claridad y formamos
              discípulos que viven la fe con carácter, obediencia y poder del Espíritu.
            </p>
            <p className="mt-3 text-slate-800">
              Edificamos sobre la Roca: la Biblia guía nuestras convicciones; la oración es
              nuestra respiración; el servicio, nuestra manera de amar.
            </p>

            {/* Pull-quote */}
            <blockquote className="mt-6 rounded-xl bg-gradient-to-r from-[#F5C400]/15 to-transparent border border-[#F6EFA6] p-5">
              <p className="text-slate-900 font-semibold">
                “No construimos sobre emociones, sino sobre la Palabra. Buscamos su Presencia y
                obedecemos su voz.”
              </p>
              <footer className="mt-2 text-sm text-slate-600">Visión pastoral</footer>
            </blockquote>

            {/* Checklist */}
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-slate-800">
              {[
                "Predicamos a Cristo con gracia y verdad.",
                "Oramos con perseverancia y dependencia.",
                "Acompañamos con discipulado intencional.",
                "Servimos a nuestra comunidad con compasión.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-[2px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F5C400] text-slate-900 ring-1 ring-[#F6EFA6]">
                    {/* check icon */}
                    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
                      <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.25 7.25a1 1 0 0 1-1.414 0l-3-3a1 1 0 1 1 1.414-1.414l2.293 2.293 6.543-6.543a1 1 0 0 1 1.414 0z" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {["Palabra", "Oración", "Presencia", "Santidad", "Misión"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#F5C400]/15 border border-[#F6EFA6] text-slate-800 text-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>

          {/* Right / Image card with depth */}
          <aside className="relative">
            <div className="relative h-full card overflow-hidden group">
              {/* subtle gradient frame */}
              <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-b from-[#F5C400]/25 to-transparent blur-[2px]" />
              <div className="relative w-full aspect-square">
                <Image
                  src={one}
                  alt="Predicación al aire libre"
                  fill
                  placeholder="blur"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  priority={false}
                />
                {/* corner badge */}
                <div className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  Cristo al centro
                </div>
              </div>
              <div className="p-5 md:p-6">
                <h3 className="font-bold text-lg text-slate-900">Cristo al centro</h3>
                <p className="text-sm text-slate-700">
                  Predicamos la verdad con gracia; caminamos en poder y mansedumbre.
                </p>
                <a href="#contacto" className="btn-yellow mt-3">Conectar</a>
              </div>
            </div>
          </aside>
        </div>

        {/* Mini “fundamentos” row */}
        <div className="mt-10 grid md:grid-cols-3 gap-4">
          {FUNDAMENTOS.map((f) => (
            <div key={f.title} className="card p-5 flex items-start gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5C400]/20 ring-1 ring-[#F6EFA6] text-slate-900">
                {f.icon}
              </span>
              <div>
                <h4 className="font-bold text-slate-900">{f.title}</h4>
                <p className="text-sm text-slate-700">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FUNDAMENTOS = [
  {
    title: "Biblia",
    text: "La Palabra como fundamento: predicación expositiva y obediencia práctica.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M6 2h9a3 3 0 0 1 3 3v14.5a.5.5 0 0 1-.8.4L15 18H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2a0 0 0 0 0 0 0v12h9.2l1.8 1.35V5a1 1 0 0 0-1-1H6z" />
      </svg>
    ),
  },
  {
    title: "Oración",
    text: "Intercesión constante: dependencia, perseverancia y adoración.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 2a5 5 0 0 1 5 5 5.01 5.01 0 0 1-4 4.9V22h-2v-7.1A5.01 5.01 0 0 1 7 7a5 5 0 0 1 5-5z" />
      </svg>
    ),
  },
  {
    title: "Servicio",
    text: "Manos abiertas a la ciudad: compasión práctica y misión integral.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 12a5 5 0 0 1 5 5v3H7v-3a5 5 0 0 1 5-5zm0-8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
      </svg>
    ),
  },
];
