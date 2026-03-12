"use client";

const testimonials = [
  {
    quote:
      "GEE nos ayudó a entender los riesgos del mercado antes de nuestra expansión internacional. Su análisis fue clave para tomar la decisión correcta.",
    author: "Carles Vidal",
    role: "CEO, Industrias Vidal S.A.",
    initials: "CV",
  },
  {
    quote:
      "El informe sectorial sobre energías renovables que elaboraron fue el documento más completo y práctico que hemos recibido. Muy recomendable.",
    author: "Sílvia Montserrat",
    role: "Directora de Estrategia, EnergyCat",
    initials: "SM",
  },
  {
    quote:
      "Trabajar con el equipo de GEE es una experiencia muy positiva. Combinan rigor académico con sensibilidad empresarial. Son nuestros socios de confianza.",
    author: "Francesc Bosch",
    role: "Director General, Banco Mediterráneo",
    initials: "FB",
  },
];

const clients = [
  "Generalitat de Catalunya",
  "Ajuntament de Barcelona",
  "Banco Sabadell",
  "Foment del Treball",
  "PIMEC",
  "ACCIÓ",
  "Zona Franca",
  "Port de Barcelona",
];

export default function Clients() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Client logos */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-gray-400 mb-8">
            CONFÍAN EN NOSOTROS
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {clients.map((client) => (
              <div
                key={client}
                className="px-6 py-3 rounded-xl border text-sm font-medium text-gray-500 hover:text-[var(--navy)] hover:border-[var(--navy)] transition-all cursor-default"
                style={{ borderColor: "var(--gray-200)" }}
              >
                {client}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-16" style={{ background: "var(--gray-200)" }} />

        {/* Testimonials */}
        <div className="text-center mb-12">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest mb-4"
            style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
          >
            TESTIMONIOS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "var(--navy)" }}>
            Lo que Dicen Nuestros Clientes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-8 border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              style={{
                background: i === 1 ? "var(--navy)" : "var(--gray-50)",
                borderColor: i === 1 ? "var(--navy)" : "var(--gray-200)",
              }}
            >
              {/* Quote mark */}
              <div
                className="text-5xl font-serif leading-none mb-4"
                style={{ color: i === 1 ? "rgba(201,168,76,0.5)" : "rgba(15,42,74,0.15)" }}
              >
                &ldquo;
              </div>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: i === 1 ? "rgba(255,255,255,0.8)" : "#6b7280" }}
              >
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: i === 1 ? "var(--gold)" : "var(--navy)" }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="text-sm font-bold"
                    style={{ color: i === 1 ? "white" : "var(--navy)" }}
                  >
                    {t.author}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: i === 1 ? "rgba(255,255,255,0.5)" : "#9ca3af" }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
