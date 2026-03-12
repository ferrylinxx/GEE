"use client";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    category: "Macro",
    categoryColor: "#6366f1",
    title: "El impacto de los tipos de interés altos sobre la inversión empresarial en 2025",
    excerpt: "Con el BCE manteniendo tasas restrictivas, analizamos cómo están adaptando su estrategia de inversión las empresas medianas europeas.",
    date: "10 Mar 2025",
    read: "8 min",
    featured: true,
  },
  {
    category: "Sectorial",
    categoryColor: "#10b981",
    title: "Turismo sostenible: nuevo motor de crecimiento para el litoral mediterráneo",
    excerpt: "Datos y proyecciones sobre el cambio de modelo turístico que está transformando la economía costal.",
    date: "3 Mar 2025",
    read: "5 min",
    featured: false,
  },
  {
    category: "Digital",
    categoryColor: "#ec4899",
    title: "IA generativa y productividad: evidencia empírica de 200 empresas",
    excerpt: "Nuestro estudio cuantifica el impacto real de la IA en los procesos productivos de empresas de distintos sectores.",
    date: "24 Feb 2025",
    read: "10 min",
    featured: false,
  },
  {
    category: "Internacional",
    categoryColor: "#f59e0b",
    title: "Riesgo geopolítico 2025: mapa de exposición para exportadores españoles",
    excerpt: "Clasificación de mercados destino según su nivel de riesgo político, económico y regulatorio actualizado a Q1 2025.",
    date: "17 Feb 2025",
    read: "7 min",
    featured: false,
  },
];

export default function Insights() {
  const [featured, ...rest] = posts;

  return (
    <section id="insights" className="py-32 relative" style={{ background: "var(--bg)" }}>
      {/* Gradient accent */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between gap-6 mb-12">
          <div>
            <span className="tag mb-4 inline-flex">Insights</span>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Últimas <span className="text-gradient">publicaciones.</span>
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors hover:text-white"
            style={{ color: "var(--muted)" }}>
            Ver todas <ArrowRight size={14} />
          </button>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-5 gap-5">
          {/* Featured */}
          <div className="lg:col-span-3 glass-card rounded-2xl overflow-hidden group cursor-pointer">
            {/* Colored bar */}
            <div className="h-48 relative flex flex-col justify-end p-6"
              style={{ background: `linear-gradient(135deg, ${featured.categoryColor}22, ${featured.categoryColor}08)`, borderBottom: "1px solid var(--border)" }}>
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "radial-gradient(circle at 70% 50%, " + featured.categoryColor + " 0%, transparent 60%)",
                }} />
              <span className="tag w-fit z-10" style={{ borderColor: featured.categoryColor + "40", color: featured.categoryColor }}>
                {featured.category}
              </span>
              <h3 className="text-xl font-bold text-white leading-snug mt-3 z-10">{featured.title}</h3>
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--muted)" }}>{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs" style={{ color: "var(--muted2)" }}>
                  <span>{featured.date}</span>
                  <span className="w-1 h-1 rounded-full bg-current" />
                  <span>{featured.read} lectura</span>
                </div>
                <button className="flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5"
                  style={{ color: "var(--accent2)" }}>
                  Leer <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Side */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {rest.map((post, i) => (
              <div key={i} className="glass-card rounded-xl p-5 cursor-pointer group flex-1">
                <span className="tag w-fit mb-3" style={{ borderColor: post.categoryColor + "40", color: post.categoryColor }}>
                  {post.category}
                </span>
                <h4 className="text-sm font-bold text-white leading-snug mb-2 group-hover:text-gradient transition-all">
                  {post.title}
                </h4>
                <div className="flex items-center gap-2 text-xs" style={{ color: "var(--muted2)" }}>
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-current" />
                  <span>{post.read}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
