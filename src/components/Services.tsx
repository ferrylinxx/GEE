"use client";
import { TrendingUp, BarChart2, FileSearch, Globe, Cpu, Users } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    color: "#6366f1",
    title: "Consultoría Macroeconómica",
    desc: "Análisis del entorno económico global y local para anticipar tendencias e identificar oportunidades antes que la competencia.",
  },
  {
    icon: BarChart2,
    color: "#8b5cf6",
    title: "Análisis de Mercados",
    desc: "Estudios de demanda, competencia y posicionamiento con metodología cuantitativa y cualitativa de vanguardia.",
  },
  {
    icon: FileSearch,
    color: "#ec4899",
    title: "Informes Sectoriales",
    desc: "Publicaciones periódicas con datos actualizados, benchmarks y perspectivas para los sectores más dinámicos de la economía.",
  },
  {
    icon: Globe,
    color: "#06b6d4",
    title: "Internacionalización",
    desc: "Expansión a nuevos mercados con análisis de riesgo país, estudios de viabilidad y hoja de ruta estratégica.",
  },
  {
    icon: Cpu,
    color: "#10b981",
    title: "Economía Digital",
    desc: "Evaluación del impacto económico de la transformación digital: IA, plataformas, comercio electrónico y nuevos modelos de negocio.",
  },
  {
    icon: Users,
    color: "#f59e0b",
    title: "Estrategia Corporativa",
    desc: "Acompañamiento ejecutivo en fusiones, adquisiciones, reestructuraciones y planificación estratégica a largo plazo.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-32" style={{ background: "var(--bg2)" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="tag mb-4 inline-flex">Servicios</span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            Todo lo que necesitas<br />
            <span className="text-gradient">en un solo lugar.</span>
          </h2>
          <p style={{ color: "var(--muted)" }} className="text-lg leading-relaxed">
            Desde el análisis macro hasta la ejecución estratégica, cubrimos todo el espectro
            del asesoramiento económico empresarial.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 group cursor-pointer"
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}
                >
                  <Icon size={20} style={{ color: s.color }} />
                </div>

                <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{s.desc}</p>

                <div
                  className="mt-5 flex items-center gap-1.5 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
                  style={{ color: s.color }}
                >
                  Explorar servicio
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
