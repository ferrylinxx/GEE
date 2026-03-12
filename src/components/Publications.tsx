"use client";

import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

const publications = [
  {
    category: "Informe Anual",
    title: "Perspectivas Económicas de Cataluña 2025: Retos y Oportunidades",
    excerpt:
      "Análisis exhaustivo de la situación económica catalana con proyecciones para los próximos 18 meses. Incluye análisis sectorial y recomendaciones de política económica.",
    date: "15 Enero 2025",
    readTime: "12 min",
    featured: true,
    tags: ["Cataluña", "Macro", "2025"],
  },
  {
    category: "Análisis Sectorial",
    title: "El Sector Turístico Español ante la Nueva Normalidad Post-COVID",
    excerpt:
      "Evaluación del impacto estructural de la pandemia en el turismo y estrategias de adaptación para operadores y destinos.",
    date: "8 Enero 2025",
    readTime: "8 min",
    featured: false,
    tags: ["Turismo", "Estrategia"],
  },
  {
    category: "Nota Técnica",
    title: "Impacto de la Inflación en la Competitividad Industrial",
    excerpt:
      "Estudio cuantitativo del efecto de los costes energéticos y salariales sobre los márgenes del sector industrial manufacturero.",
    date: "2 Enero 2025",
    readTime: "6 min",
    featured: false,
    tags: ["Industria", "Inflación"],
  },
  {
    category: "Investigación",
    title: "Digitalización y Productividad: Evidencia Empírica para Pymes",
    excerpt:
      "Análisis basado en datos de panel de 1.200 empresas sobre el retorno de la inversión en transformación digital.",
    date: "20 Diciembre 2024",
    readTime: "10 min",
    featured: false,
    tags: ["Digital", "Pymes", "I+D"],
  },
];

export default function Publications() {
  const [featured, ...rest] = publications;

  return (
    <section id="publicaciones" className="py-28" style={{ background: "var(--gray-50)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest mb-4"
              style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
            >
              PUBLICACIONES
            </span>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "var(--navy)" }}>
              Últimas Investigaciones y Análisis
            </h2>
          </div>
          <button
            className="flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-80"
            style={{ color: "var(--navy)" }}
          >
            Ver todas las publicaciones <ArrowRight size={16} />
          </button>
        </div>

        {/* Featured + side grid */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Featured */}
          <div
            className="lg:col-span-3 rounded-2xl overflow-hidden border bg-white group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
            style={{ borderColor: "var(--gray-200)" }}
          >
            {/* Header block */}
            <div
              className="h-48 p-8 flex flex-col justify-end"
              style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)" }}
            >
              <span
                className="inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-widest mb-3 w-fit"
                style={{ background: "var(--gold)", color: "var(--navy)" }}
              >
                {featured.category.toUpperCase()}
              </span>
              <h3 className="text-xl font-bold text-white leading-snug">{featured.title}</h3>
            </div>

            <div className="p-8">
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{featured.excerpt}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium"
                    style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
                  >
                    <Tag size={9} /> {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--gray-100)" }}>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {featured.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {featured.readTime} lectura</span>
                </div>
                <button
                  className="flex items-center gap-1 text-xs font-semibold group-hover:gap-2 transition-all"
                  style={{ color: "var(--navy)" }}
                >
                  Leer informe <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Side cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {rest.map((pub, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border p-5 cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group"
                style={{ borderColor: "var(--gray-200)" }}
              >
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider mb-2"
                  style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
                >
                  {pub.category.toUpperCase()}
                </span>
                <h4 className="text-sm font-bold mb-2 leading-snug" style={{ color: "var(--navy)" }}>
                  {pub.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{pub.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Calendar size={10} /> {pub.date}</span>
                  <span className="flex items-center gap-1"><Clock size={10} /> {pub.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
