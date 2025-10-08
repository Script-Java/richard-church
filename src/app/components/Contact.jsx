"use client";

export default function Contact() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F5C400]" />
          <h2 className="text-3xl md:text-4xl font-extrabold">Contáctanos</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className="card p-6">
            <p className="text-slate-800">
              ¿Necesitas oración o información? ¡Escríbenos! Eres bienvenido a nuestras reuniones.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <Info label="Dirección" value="[Dirección de la iglesia]" />
              <Info label="Teléfono" value="[Teléfono]" />
              <Info label="Correo" value="[correo@dominio.org]" />
              <Info label="Reuniones" value="Dom 10:00am · Mié 7:00pm" />
            </div>
          </div>

          <form className="card p-6">
            <Field label="Nombre" placeholder="Tu nombre" />
            <Field label="Correo" type="email" placeholder="tu@correo.com" />
            <Field label="Mensaje" textarea placeholder="¿Cómo podemos servirte?" />
            <button type="button" className="btn-yellow mt-2">Enviar Mensaje</button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="card p-3">
      <p className="text-xs text-slate-600">{label}</p>
      <p className="font-bold">{value}</p>
    </div>
  );
}

function Field({ label, textarea, type = "text", placeholder }) {
  return (
    <label className="block mb-4">
      <span className="block text-sm text-slate-600 mb-1">{label}</span>
      {textarea ? (
        <textarea rows={5} placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:ring-2 focus:ring-[#F5C400]" />
      ) : (
        <input type={type} placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:ring-2 focus:ring-[#F5C400]" />
      )}
    </label>
  );
}
