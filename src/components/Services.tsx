"use client";

import { useEffect, useRef } from "react";
import { TrendingUp, BarChart3, FileText, Briefcase, Globe, Users } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Consultoría Económica",
    description:
      "Análisis macroeconómico y microeconómico adaptado a las necesidades específicas de tu empresa. Diagnósticos precisos para decisiones estratégicas.",
    tags: ["Macro", "Micro", "Regulación"],
    highlight: true,
  },
  {
    icon: BarChart3,
    title: "Análisis de Mercados",
    description:
      "Estudios de mercado profundos con metodología cuantitativa y cualitativa. Identificación de oportunidades y amenazas competitivas.",
    tags: ["Benchmarking", "Competencia", "Demanda"],
    highlight: false,
  },
  {
    icon: FileText,
    title: "Informes Sectoriales",
    description:
      "Publicaciones periódicas sobre sectores clave de la economía catalana y española. Datos actualizados y análisis prospectivos.",
    tags: ["Sectorial", "Prospectiva", "Datos"],
    highlight: false,
  },
  {
    icon: Briefcase,
    title: "Estrategia Empresarial",
    description:
      "Acompañamiento en la definición y ejecución de planes estratégicos con rigor analítico y visión de largo plazo.",
    tags: ["Planificación", "Innovación", "Crecimiento"],
    highlight: false,
  },
  {
    icon: Globe,
    title: "Comercio Internacional",
    description:
      "Análisis de mercados exteriores, estrategias de internacionalización y evaluación de riesgos geopolíticos y económicos globales.",
    tags: ["Exportación", "Geopolítica", "Riesgo"],
    highlight: false,
  },
  {
    icon: Users,
    title: "Formación Especializada",
    description:
      "Programas formativos en economía aplicada, análisis de datos y metodología para equipos directivos y técnicos.",
    tags: ["Executive", "Técnico", "In-company"],
    highlight: false,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const els = sectionRef.current?.querySelectorAll(".animate-card");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicios" className="py-28 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest mb-4"
            style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
          >
            NUESTROS SERVICIOS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--navy)" }}>
            Expertise Económico al Servicio de tu Negocio
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
            Combinamos rigor académico con experiencia empresarial para ofrecer soluciones
            que generan valor real y tangible.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="animate-card section-fade group relative rounded-2xl p-7 cursor-pointer transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: service.highlight ? "var(--navy)" : "var(--gray-50)",
                  border: service.highlight
                    ? "1px solid var(--navy)"
                    : "1px solid var(--gray-200)",
                  transitionDelay: `${i * 80}ms`,
                  boxShadow: service.highlight ? "0 20px 60px rgba(15,42,74,0.25)" : "none",
                }}
              >
                {service.highlight && (
                  <div
                    className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest"
                    style={{ background: "var(--gold)", color: "var(--navy)" }}
                  >
                    POPULAR
                  </div>
                )}

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: service.highlight
                      ? "rgba(201,168,76,0.2)"
                      : "rgba(15,42,74,0.08)",
                  }}
                >
                  <Icon
                    size={22}
                    style={{ color: service.highlight ? "var(--gold)" : "var(--navy)" }}
                  />
                </div>

                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: service.highlight ? "white" : "var(--navy)" }}
                >
                  {service.title}
                </h3>

                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: service.highlight ? "rgba(255,255,255,0.65)" : "#6b7280" }}
                >
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                      style={{
                        background: service.highlight
                          ? "rgba(255,255,255,0.1)"
                          : "rgba(15,42,74,0.07)",
                        color: service.highlight ? "rgba(255,255,255,0.7)" : "var(--navy)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-6 flex items-center gap-1 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: service.highlight ? "var(--gold)" : "var(--navy)" }}
                >
                  Saber más →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
