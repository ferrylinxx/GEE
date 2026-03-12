"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  {
    label: "Servicios",
    href: "#servicios",
    children: [
      { label: "Consultoría Económica", href: "#servicios" },
      { label: "Análisis de Mercados", href: "#servicios" },
      { label: "Informes Sectoriales", href: "#servicios" },
      { label: "Estrategia Empresarial", href: "#servicios" },
    ],
  },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Equipo", href: "#equipo" },
  { label: "Publicaciones", href: "#publicaciones" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "var(--navy)" }}>
            <span className="text-white font-bold text-lg">GE</span>
          </div>
          <div>
            <span
              className="text-xl font-bold tracking-tight block leading-none"
              style={{ color: scrolled ? "var(--navy)" : "white" }}
            >
              GEE
            </span>
            <span
              className="text-xs tracking-widest block"
              style={{ color: scrolled ? "var(--gold)" : "var(--gold-light)" }}
            >
              ECONOMICS
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  scrolled
                    ? "text-gray-700 hover:text-[var(--navy)] hover:bg-gray-100"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
                {link.children && <ChevronDown size={14} />}
              </Link>
              {link.children && activeDropdown === link.label && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:text-[var(--navy)] hover:bg-gray-50 transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="#contacto"
            className="ml-4 px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 hover:opacity-90"
            style={{ background: "var(--gold)", color: "var(--navy)" }}
          >
            Consulta Gratuita
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: scrolled ? "var(--navy)" : "white" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-[var(--navy)] hover:bg-gray-50 rounded-lg"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </div>
            ))}
            <Link
              href="#contacto"
              className="mt-2 px-5 py-3 text-sm font-semibold rounded-lg text-center"
              style={{ background: "var(--navy)", color: "white" }}
              onClick={() => setMobileOpen(false)}
            >
              Consulta Gratuita
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
