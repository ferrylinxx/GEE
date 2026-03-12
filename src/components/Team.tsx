"use client";

const team = [
  { name: "Dr. Jordi Mascarell", role: "Director General", area: "Macroeconomía", init: "JM", grad: ["#6366f1","#8b5cf6"] },
  { name: "Dra. Marta Puigdomènech", role: "Directora de Análisis", area: "Econometría", init: "MP", grad: ["#8b5cf6","#ec4899"] },
  { name: "Marc Rovira", role: "Director de Estrategia", area: "Corporativo", init: "MR", grad: ["#ec4899","#f59e0b"] },
  { name: "Dra. Anna Ferrer", role: "Comercio Internacional", area: "Geopolítica", init: "AF", grad: ["#06b6d4","#6366f1"] },
  { name: "Pau Casanova", role: "Data Science Lead", area: "Big Data", init: "PC", grad: ["#10b981","#06b6d4"] },
  { name: "Laura Güell", role: "Economista Sectorial", area: "Industria & Energía", init: "LG", grad: ["#f59e0b","#10b981"] },
];

export default function Team() {
  return (
    <section id="equipo" className="py-32" style={{ background: "var(--bg2)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="tag mb-4 inline-flex">Equipo</span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Las mentes detrás del <span className="text-gradient">análisis.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((m, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* Gradient band */}
              <div className="h-1 w-full"
                style={{ background: `linear-gradient(90deg, ${m.grad[0]}, ${m.grad[1]})` }} />

              <div className="p-6">
                {/* Avatar */}
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black text-white mb-4 transition-transform duration-300 group-hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${m.grad[0]}, ${m.grad[1]})`, boxShadow: `0 8px 24px ${m.grad[0]}40` }}>
                  {m.init}
                </div>

                <h3 className="text-base font-bold text-white mb-0.5">{m.name}</h3>
                <p className="text-sm font-medium mb-3" style={{ color: m.grad[0] }}>{m.role}</p>

                <span className="tag text-[11px]">{m.area}</span>

                {/* Hover action */}
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
                    style={{ border: "1px solid var(--border2)" }}
                    aria-label="LinkedIn">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-white/50">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
                    </svg>
                  </button>
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
                    style={{ border: "1px solid var(--border2)" }}
                    aria-label="Email">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/50">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
