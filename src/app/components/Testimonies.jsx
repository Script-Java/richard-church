"use client";

const DATA = [
  { n: "María",  c: "Salmo 34:4",  t: "El Señor sanó mi corazón y llenó mi vida con su paz. Ahora sirvo con gozo." },
  { n: "Jorge",  c: "Mateo 7:24",  t: "Dios restauró nuestro hogar; él es fiel para sostenernos cada día." },
  { n: "Ana",    c: "Isaías 43:19",t: "En la prueba, su Presencia me sostuvo. Dios abrió puerta donde no la había." },
];

export default function Testimonies() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F5C400]" />
          <h2 className="text-3xl md:text-4xl font-extrabold">Testimonios</h2>
        </div>
        <p className="text-slate-700 max-w-3xl mb-8">Jesucristo sigue obrando con poder. Su gracia transforma vidas.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {DATA.map((d, i) => (
            <article key={d.n} className="card p-6 animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <span className="text-xs font-extrabold uppercase text-[#8a6b00]">{d.c}</span>
              <p className="mt-2 text-slate-800">“{d.t}”</p>
              <p className="mt-3 font-bold">— {d.n}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
