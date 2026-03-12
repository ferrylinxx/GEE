"use client";

const items = [
  {
    quote: "GEE transformó la manera en que tomamos decisiones. Su análisis de mercado nos permitió entrar en un nuevo sector con una ventaja competitiva real.",
    name: "Carles Vidal",
    role: "CEO · Industrias Vidal",
    init: "CV",
    grad: ["#6366f1","#8b5cf6"],
  },
  {
    quote: "El informe sectorial sobre energías renovables fue el documento más riguroso y accionable que hemos tenido en 15 años. Absolutamente recomendable.",
    name: "Sílvia Montserrat",
    role: "Directora Estrategia · EnergyCat",
    init: "SM",
    grad: ["#ec4899","#8b5cf6"],
  },
  {
    quote: "En GEE combinan lo mejor de la academia con la pragmática empresarial. Son los socios que toda empresa necesita cuando enfrenta decisiones complejas.",
    name: "Francesc Bosch",
    role: "DG · Banco Mediterráneo",
    init: "FB",
    grad: ["#10b981","#06b6d4"],
  },
];

const logos = ["Generalitat", "Port BCN", "Sabadell", "PIMEC", "Foment", "ACCIÓ"];

export default function Testimonials() {
  return (
    <section className="py-32" style={{ background: "var(--bg2)" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Logos */}
        <p className="text-center text-xs font-semibold tracking-widest mb-8" style={{ color: "var(--muted2)" }}>
          ENTRE NUESTROS CLIENTES
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {logos.map((l) => (
            <div key={l} className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:border-white/10 cursor-default"
              style={{ border: "1px solid var(--border)", color: "var(--muted2)" }}>
              {l}
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <span className="tag mb-4 inline-flex">Testimonios</span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Lo dicen nuestros <span className="text-gradient">clientes.</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <div key={i} className="glass-card rounded-2xl p-7 flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 mt-6 pt-5" style={{ borderTop: "1px solid var(--border)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.grad[0]}, ${t.grad[1]})` }}>
                  {t.init}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{t.name}</div>
                  <div className="text-xs" style={{ color: "var(--muted2)" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
