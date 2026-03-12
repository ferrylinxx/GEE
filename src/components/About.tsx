"use client";

import { CheckCircle2, Award, BookOpen, Target } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excelencia Analítica",
    description:
      "Aplicamos las metodologías más avanzadas de análisis económico, combinando modelos econométricos con conocimiento sectorial profundo.",
  },
  {
    icon: Target,
    title: "Orientación a Resultados",
    description:
      "Cada proyecto se diseña con objetivos claros y métricas medibles. Tu éxito es nuestra mayor satisfacción profesional.",
  },
  {
    icon: BookOpen,
    title: "Rigor Académico",
    description:
      "Mantenemos vínculos estrechos con universidades y centros de investigación para incorporar los últimos avances al análisis aplicado.",
  },
];

const milestones = [
  { year: "1998", text: "Fundación del Gabinete en Barcelona" },
  { year: "2005", text: "Apertura de la división de Mercados Internacionales" },
  { year: "2012", text: "Certificación ISO y acreditación AEEE" },
  { year: "2018", text: "Lanzamiento de la plataforma de datos GEE Analytics" },
  { year: "2024", text: "Reconocidos Top 10 Consultoras España por FT" },
];

export default function About() {
  return (
    <section id="nosotros" className="py-28" style={{ background: "var(--gray-50)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left */}
          <div>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest mb-4"
              style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
            >
              SOBRE NOSOTROS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: "var(--navy)" }}>
              Más de 25 Años Impulsando Decisiones Inteligentes
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              El <strong>Gabinet d&apos;Estudis Econòmics (GEE)</strong> nació en 1998 con una misión clara:
              poner el análisis económico riguroso al alcance de empresas e instituciones que necesitan
              entender el entorno para actuar con confianza.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Hoy somos un equipo de 35 economistas, analistas y consultores especializados que trabajamos
              para más de 200 clientes activos en sectores como industria, banca, energía, salud y
              administración pública.
            </p>

            {/* Checklist */}
            <div className="flex flex-col gap-3">
              {[
                "Especialistas en economía aplicada y estrategia",
                "Red de colaboradores en 12 países europeos",
                "Acceso a bases de datos macroeconómicas propias",
                "Informes publicados en medios especializados",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" style={{ color: "var(--gold)" }} />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Timeline */}
          <div className="relative">
            <div
              className="absolute left-4 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, var(--navy), transparent)" }}
            />
            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <div key={i} className="pl-12 relative">
                  <div
                    className="absolute left-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: i === milestones.length - 1 ? "var(--gold)" : "var(--navy)" }}
                  >
                    {i + 1}
                  </div>
                  <div
                    className="text-xs font-bold tracking-widest mb-1"
                    style={{ color: "var(--gold)" }}
                  >
                    {m.year}
                  </div>
                  <div className="text-sm text-gray-700 font-medium">{m.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                style={{ borderColor: "var(--gray-200)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(15,42,74,0.07)" }}
                >
                  <Icon size={22} style={{ color: "var(--navy)" }} />
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: "var(--navy)" }}>
                  {v.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
