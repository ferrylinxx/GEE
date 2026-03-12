"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Equipo", href: "#equipo" },
  { label: "Insights", href: "#insights" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(7,9,15,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white animated-gradient-bg"
          >
            G
          </div>
          <span className="font-bold text-white text-sm tracking-tight">
            GEE<span className="text-gradient font-black">.</span>
          </span>
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="px-4 py-2 text-sm rounded-lg transition-all duration-200 hover:bg-white/5"
              style={{ color: "var(--muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="#contacto"
            className="px-4 py-2 text-sm font-semibold text-white rounded-lg transition-all duration-200 hover:opacity-80"
            style={{ background: "var(--accent)" }}
          >
            Consulta gratis
          </Link>
        </div>

        {/* Mobile */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: "var(--muted)" }}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(7,9,15,0.97)", borderColor: "var(--border)" }}
        >
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="px-4 py-3 text-sm rounded-lg transition-colors hover:bg-white/5"
                style={{ color: "var(--muted)" }}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="#contacto"
              className="mt-2 px-4 py-3 text-sm font-semibold text-white rounded-xl text-center"
              style={{ background: "var(--accent)" }}
              onClick={() => setOpen(false)}
            >
              Consulta gratis
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
