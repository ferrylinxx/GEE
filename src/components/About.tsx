"use client";

const features = [
  {
    title: "Metodología propia",
    desc: "GEE Analytics Framework — un sistema propietario que combina modelos econométricos, datos de mercado en tiempo real y perspectiva estratégica.",
    accent: "#6366f1",
  },
  {
    title: "Red internacional",
    desc: "Colaboramos con think tanks y universidades en 18 países para ofrecer análisis comparados con perspectiva global.",
    accent: "#8b5cf6",
  },
  {
    title: "Sin conflictos de interés",
    desc: "Somos independientes. Nuestros informes y recomendaciones se basan exclusivamente en datos y análisis objetivo.",
    accent: "#ec4899",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="py-32 relative overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* Accent orb */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT visual */}
          <div className="relative flex justify-center">
            {/* Central orb */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Rings */}
              <div className="absolute inset-0 rounded-full border opacity-20 animate-spin-slow"
                style={{ borderColor: "var(--accent)", animationDuration: "20s" }} />
              <div className="absolute inset-4 rounded-full border opacity-10 animate-spin-slow"
                style={{ borderColor: "var(--pink)", animationDuration: "15s", animationDirection: "reverse" }} />

              {/* Center */}
              <div className="w-32 h-32 rounded-full flex flex-col items-center justify-center animated-gradient-bg text-white font-black z-10"
                style={{ boxShadow: "0 0 60px rgba(99,102,241,0.4)" }}>
                <span className="text-3xl">GEE</span>
                <span className="text-[10px] tracking-widest opacity-80">ECONOMICS</span>
              </div>

              {/* Orbiting dots */}
              {[
                { label: "Data", color: "#6366f1", angle: 0 },
                { label: "Análisis", color: "#ec4899", angle: 120 },
                { label: "Estrategia", color: "#10b981", angle: 240 },
              ].map((dot) => (
                <div key={dot.label}
                  className="absolute w-8 h-8 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                  style={{
                    background: dot.color,
                    boxShadow: `0 0 20px ${dot.color}60`,
                    transformOrigin: "center center",
                    transform: `rotate(${dot.angle}deg) translateX(100px) rotate(-${dot.angle}deg)`,
                  }}>
                  {dot.label[0]}
                </div>
              ))}
            </div>

            {/* Stats floating */}
            <div className="absolute top-0 right-0 glass rounded-2xl p-4 w-36"
              style={{ boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
              <div className="text-2xl font-black text-white">1998</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Año de fundación</div>
            </div>

            <div className="absolute bottom-4 left-0 glass rounded-2xl p-4 w-36"
              style={{ boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
              <div className="text-2xl font-black text-gradient">35+</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Economistas en el equipo</div>
            </div>
          </div>

          {/* RIGHT text */}
          <div>
            <span className="tag mb-6 inline-flex">Sobre nosotros</span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              Rigor académico.<br />
              <span className="text-gradient">Impacto real.</span>
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
              El <strong className="text-white">Gabinet d&apos;Estudis Econòmics</strong> nació con una convicción:
              que las mejores decisiones empresariales se toman cuando se combinan datos precisos,
              modelos robustos y criterio experto.
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: "var(--muted)" }}>
              Durante 25 años hemos acompañado a cientos de empresas e instituciones a navegar
              la complejidad económica con claridad y confianza.
            </p>

            {/* Feature list */}
            <div className="flex flex-col gap-4">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start">
                  <div className="w-1 h-full min-h-[48px] rounded-full flex-shrink-0"
                    style={{ background: f.accent }} />
                  <div>
                    <div className="text-sm font-bold text-white mb-1">{f.title}</div>
                    <div className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
