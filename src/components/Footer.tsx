import Link from "next/link";
import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

const links = {
  Servicios: [
    "Consultoría Económica",
    "Análisis de Mercados",
    "Informes Sectoriales",
    "Estrategia Empresarial",
    "Comercio Internacional",
    "Formación",
  ],
  "Sobre GEE": ["Quiénes Somos", "Nuestro Equipo", "Historia", "Metodología", "Valores"],
  Recursos: [
    "Publicaciones",
    "Base de Datos",
    "Boletín Económico",
    "Eventos",
    "Blog",
    "Newsletter",
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: "#06192e" }}>
      {/* CTA Banner */}
      <div
        className="border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              ¿Listo para tomar decisiones con más certeza?
            </h3>
            <p className="text-white/50 text-sm">
              Primera consulta gratuita. Sin compromiso.
            </p>
          </div>
          <Link
            href="#contacto"
            className="flex-shrink-0 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "var(--gold)", color: "var(--navy)" }}
          >
            Solicitar Consulta Gratuita
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: "var(--navy-light)" }}
              >
                <span className="text-white font-bold text-lg">GE</span>
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight block leading-none">GEE</span>
                <span className="text-xs tracking-widest block" style={{ color: "var(--gold)" }}>
                  ECONOMICS
                </span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Gabinet d&apos;Estudis Econòmics — Tu socio estratégico para el análisis económico
              y la toma de decisiones basada en datos desde 1998.
            </p>

            {/* Contact mini */}
            <div className="space-y-2">
              {[
                { icon: MapPin, text: "Carrer de Balmes, 89, Barcelona" },
                { icon: Phone, text: "+34 93 215 47 80" },
                { icon: Mail, text: "info@geeconomics.com" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-2 text-white/50 text-xs">
                    <Icon size={12} style={{ color: "var(--gold)" }} />
                    {item.text}
                  </div>
                );
              })}
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[Linkedin, Twitter, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                  aria-label="Social media"
                >
                  <Icon size={15} className="text-white/60" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-xs font-bold tracking-widest text-white/40 mb-5 uppercase">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/55 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © 2025 Gabinet d&apos;Estudis Econòmics S.L. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Aviso Legal", "Política de Privacidad", "Cookies"].map((item) => (
              <Link key={item} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
