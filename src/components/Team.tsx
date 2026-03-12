"use client";

import { Linkedin, Mail } from "lucide-react";

const team = [
  {
    name: "Dr. Jordi Mascarell",
    role: "Director General & Economista Jefe",
    bio: "Doctor en Economía por la UB. Más de 20 años de experiencia en consultoría macroeconómica y análisis sectorial.",
    initials: "JM",
    color: "#0f2a4a",
    areas: ["Macro", "Política Económica"],
  },
  {
    name: "Dra. Marta Puigdomènech",
    role: "Directora de Análisis de Mercados",
    bio: "Especialista en econometría avanzada y modelos de predicción. Ex-analista del Banco de España.",
    initials: "MP",
    color: "#1a3a5c",
    areas: ["Econometría", "Mercados"],
  },
  {
    name: "Marc Rovira Suñé",
    role: "Director de Estrategia Empresarial",
    bio: "MBA por ESADE. Consultor con experiencia en transformación estratégica de empresas medianas y grandes.",
    initials: "MR",
    color: "#c9a84c",
    areas: ["Estrategia", "M&A"],
  },
  {
    name: "Dra. Anna Ferrer",
    role: "Responsable de Comercio Internacional",
    bio: "Especialista en mercados emergentes y geopolítica económica. Colaboradora habitual de medios especializados.",
    initials: "AF",
    color: "#2c5282",
    areas: ["Internacional", "Riesgo País"],
  },
  {
    name: "Pau Casanova",
    role: "Analista Senior de Datos",
    bio: "Experto en big data económico y visualización de datos. Lidera la plataforma GEE Analytics.",
    initials: "PC",
    color: "#285e61",
    areas: ["Data Science", "Visualización"],
  },
  {
    name: "Laura Güell Torras",
    role: "Economista Sectorial",
    bio: "Especializada en los sectores industrial y energético de la economía catalana y española.",
    initials: "LG",
    color: "#744210",
    areas: ["Industria", "Energía"],
  },
];

export default function Team() {
  return (
    <section id="equipo" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest mb-4"
            style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
          >
            NUESTRO EQUIPO
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--navy)" }}>
            Expertos con Visión Estratégica
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Un equipo multidisciplinar de economistas, analistas y estrategas comprometidos con la excelencia.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <div
              key={i}
              className="group rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{ borderColor: "var(--gray-200)" }}
            >
              {/* Top banner */}
              <div
                className="h-24 flex items-end px-6 pb-0 relative"
                style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}cc)` }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white border-4 border-white translate-y-8 relative z-10"
                  style={{ background: member.color }}
                >
                  {member.initials}
                </div>
              </div>

              {/* Content */}
              <div className="bg-white p-6 pt-12">
                <h3 className="text-base font-bold mb-0.5" style={{ color: "var(--navy)" }}>
                  {member.name}
                </h3>
                <p className="text-xs font-semibold mb-3" style={{ color: "var(--gold)" }}>
                  {member.role}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{member.bio}</p>

                {/* Areas */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {member.areas.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                      style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
                    >
                      {area}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-3 border-t" style={{ borderColor: "var(--gray-100)" }}>
                  <button
                    className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[var(--navy)] transition-colors"
                    aria-label={`LinkedIn de ${member.name}`}
                  >
                    <Linkedin size={14} /> LinkedIn
                  </button>
                  <button
                    className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[var(--navy)] transition-colors ml-4"
                    aria-label={`Email de ${member.name}`}
                  >
                    <Mail size={14} /> Contactar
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
