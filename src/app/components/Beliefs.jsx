"use client";

const CRENCIAS = [
  {
    t: "La Inspiración de las Sagradas Escrituras",
    v: [
      "2 Timoteo 3:16–17",
      "2 Pedro 1:20–21",
      "Salmo 119:105",
    ],
  },
  {
    t: "La Adorable Deidad en Tres Personas",
    v: [
      "Mateo 28:19",
      "2 Corintios 13:14",
      "Deuteronomio 6:4",
    ],
  },
  {
    t: "La Salvación por la fe en Cristo",
    v: [
      "Efesios 2:8–9",
      "Juan 3:16",
      "Hechos 4:12",
      "Romanos 10:9–10",
    ],
  },
  {
    t: "El Nuevo Nacimiento",
    v: [
      "Juan 3:3–7",
      "2 Corintios 5:17",
      "1 Pedro 1:23",
    ],
  },
  {
    t: "La Justificación por la Fe",
    v: [
      "Romanos 5:1",
      "Gálatas 2:16",
      "Romanos 3:24",
    ],
  },
  {
    t: "La Santificación",
    v: [
      "1 Tesalonicenses 4:3",
      "Hebreos 12:14",
      "Juan 17:17",
      "1 Tesalonicenses 5:23",
    ],
  },
  {
    t: "El Bautismo en Agua por Inmersión",
    v: [
      "Mateo 28:19",
      "Romanos 6:4",
      "Hechos 8:36–38",
    ],
  },
  {
    t: "El Bautismo en el Espíritu Santo",
    v: [
      "Hechos 1:8",
      "Hechos 2:4",
      "Hechos 10:44–46",
      "Hechos 19:6",
    ],
  },
  {
    t: "La Segunda Venida de Cristo",
    v: [
      "1 Tesalonicenses 4:16–17",
      "Mateo 24:30",
      "Hechos 1:11",
      "Apocalipsis 22:20",
    ],
  },
  {
    t: "El Reino Milenial",
    v: [
      "Apocalipsis 20:1–6",
      "Isaías 11:6–9",
      "Zacarías 14:9",
    ],
  },
];

export default function Beliefs() {
  return (
    <section id="beliefs" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F5C400]" />
          <h2 className="text-3xl md:text-4xl font-extrabold">Nuestras Creencias</h2>
        </div>
        <p className="text-slate-700 max-w-3xl mb-8">
          Basamos todo en la Palabra de Dios. A continuación presentamos nuestro
          resumen doctrinal con sus pasajes bíblicos de apoyo.
        </p>

        {/* Accordion */}
        <div className="space-y-3">
          {CRENCIAS.map((c, i) => (
            <details
              key={i}
              className="group rounded-2xl border border-[#F6EFA6]/70 bg-white shadow-sm transition"
            >
              <summary
                className="cursor-pointer list-none p-4 sm:p-5 flex items-center justify-between gap-4"
              >
                <span className="font-bold text-slate-900">{c.t}</span>
                <span className="shrink-0 rounded-full border border-[#F6EFA6] bg-[#F5C400]/10 px-2 py-0.5 text-xs font-semibold text-slate-800 group-open:bg-[#F5C400]/20">
                  {c.v.length} textos
                </span>
              </summary>

              <div className="px-4 sm:px-5 pb-5">
                <ul className="mt-2 space-y-1.5">
                  {c.v.map((ref) => (
                    <li key={ref} className="flex items-start gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-[#F5C400]" />
                      <span className="text-slate-800">{ref}</span>
                    </li>
                  ))}
                </ul>

                {/* subtle divider + hint */}
                

              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
