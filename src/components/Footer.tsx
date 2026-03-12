import Link from "next/link";

const cols = {
  Servicios: ["Consultoría Macro", "Análisis Mercados", "Informes Sectoriales", "Internacionalización", "Economía Digital"],
  Empresa: ["Sobre GEE", "Equipo", "Historia", "Metodología", "Carreras"],
  Recursos: ["Publicaciones", "Newsletter", "Eventos", "Blog", "API de Datos"],
};

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white animated-gradient-bg">G</div>
              <span className="font-bold text-white text-sm tracking-tight">
                GEE<span className="text-gradient font-black">.</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted2)" }}>
              Gabinet d&apos;Estudis Econòmics — Consultoría económica y estratégica de referencia desde 1998.
            </p>
            {/* Social */}
            <div className="flex gap-2">
              {[
                <svg key="li" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
                <svg key="tw" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
                <svg key="yt" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="var(--bg)"/></svg>,
              ].map((icon, i) => (
                <button key={i} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ border: "1px solid var(--border)", color: "var(--muted2)" }}
                  aria-label="Social media link">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(cols).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-xs font-bold tracking-widest mb-5" style={{ color: "var(--muted2)" }}>
                {title.toUpperCase()}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm transition-colors hover:text-white"
                      style={{ color: "var(--muted2)" }}>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--border)" }}>
          <p className="text-xs" style={{ color: "var(--muted2)" }}>
            © 2025 Gabinet d&apos;Estudis Econòmics S.L. · Todos los derechos reservados.
          </p>
          <div className="flex gap-5">
            {["Aviso Legal", "Privacidad", "Cookies"].map((l) => (
              <Link key={l} href="#" className="text-xs transition-colors hover:text-white"
                style={{ color: "var(--muted2)" }}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
