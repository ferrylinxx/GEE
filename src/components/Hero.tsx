"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  // Floating orbs mouse parallax
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      const orbs = el.querySelectorAll<HTMLElement>(".orb");
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.4;
        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* Background orbs */}
      <div className="orb absolute w-[600px] h-[600px] rounded-full pointer-events-none transition-transform duration-700 ease-out"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)", top: "-10%", right: "-10%" }} />
      <div className="orb absolute w-[400px] h-[400px] rounded-full pointer-events-none transition-transform duration-700 ease-out"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)", bottom: "5%", left: "-5%" }} />
      <div className="orb absolute w-[300px] h-[300px] rounded-full pointer-events-none transition-transform duration-700 ease-out"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)", top: "40%", left: "35%" }} />

      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)",
        }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div className="animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="tag">
                <Sparkles size={10} style={{ color: "var(--accent2)" }} />
                Consultoría Económica Premium
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
              <span className="text-white block">Análisis que</span>
              <span className="text-gradient block">transforma</span>
              <span className="text-white block">negocios.</span>
            </h1>

            <p className="text-lg leading-relaxed mb-10 max-w-md" style={{ color: "var(--muted)" }}>
              Convertimos datos complejos en estrategias claras. Acompañamos a empresas líderes
              a tomar las decisiones correctas con evidencia económica sólida.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#contacto"
                className="group flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:scale-[1.02] hover:shadow-lg"
                style={{ background: "var(--accent)", boxShadow: "0 0 0 0 rgba(99,102,241,0)" }}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 30px rgba(99,102,241,0.4)")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 0 0 rgba(99,102,241,0)")}
              >
                Empieza ahora
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#nosotros"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all hover:bg-white/5"
                style={{ border: "1px solid var(--border2)", color: "var(--muted)" }}
              >
                Descubrir más
              </Link>
            </div>

            {/* Social proof */}
            <div className="mt-12 flex items-center gap-5">
              <div className="flex -space-x-2">
                {["#6366f1","#8b5cf6","#ec4899","#06b6d4","#10b981"].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: c, borderColor: "var(--bg)" }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">+500 empresas</div>
                <div className="text-xs" style={{ color: "var(--muted2)" }}>confían en nuestro análisis</div>
              </div>
              <div className="w-px h-8" style={{ background: "var(--border2)" }} />
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
                <span className="text-xs ml-1" style={{ color: "var(--muted)" }}>4.9 / 5</span>
              </div>
            </div>
          </div>

          {/* RIGHT — floating dashboard card */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="animate-float relative">
              {/* Main card */}
              <div className="w-80 rounded-2xl p-5 glass"
                style={{ boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.15), inset 0 1px 0 rgba(255,255,255,0.06)" }}>

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs font-medium" style={{ color: "var(--muted2)" }}>PIB Cataluña</p>
                    <p className="text-2xl font-black text-white">+3.4%</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                  </div>
                </div>

                {/* Sparkline */}
                <div className="flex items-end gap-1 h-20 mb-4">
                  {[30,45,38,60,52,75,68,82,72,90,85,100].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm transition-all"
                      style={{
                        height: `${h}%`,
                        background: i === 11
                          ? "var(--accent)"
                          : `rgba(99,102,241,${0.15 + (i / 11) * 0.35})`,
                      }} />
                  ))}
                </div>
                <div className="flex justify-between">
                  {["E","F","M","A","M","J","J","A","S","O","N","D"].map(m => (
                    <span key={m} className="text-[9px]" style={{ color: "var(--muted2)" }}>{m}</span>
                  ))}
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {[
                    { label: "Exportaciones", val: "+8.1%", color: "var(--green)" },
                    { label: "Empleo", val: "+2.3%", color: "var(--accent2)" },
                    { label: "IPC", val: "3.1%", color: "var(--amber)" },
                  ].map((m) => (
                    <div key={m.label} className="rounded-xl p-2.5 text-center"
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                      <div className="text-sm font-bold" style={{ color: m.color }}>{m.val}</div>
                      <div className="text-[9px] mt-0.5" style={{ color: "var(--muted2)" }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating mini cards */}
              <div className="absolute -left-14 top-8 w-36 rounded-xl p-3 glass animate-float"
                style={{ animationDelay: "1s", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
                <p className="text-[10px] mb-1" style={{ color: "var(--muted2)" }}>Sectores analizados</p>
                <p className="text-xl font-black text-white">47</p>
                <div className="flex gap-1 mt-2">
                  {["var(--accent)","var(--pink)","var(--green)","var(--amber)"].map((c, i) => (
                    <div key={i} className="h-1.5 flex-1 rounded-full" style={{ background: c, opacity: 0.7 }} />
                  ))}
                </div>
              </div>

              <div className="absolute -right-10 bottom-10 w-32 rounded-xl p-3 glass animate-float"
                style={{ animationDelay: "2s", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: "var(--green)" }} />
                  <p className="text-[10px]" style={{ color: "var(--muted2)" }}>Precisión</p>
                </div>
                <p className="text-xl font-black text-white">98%</p>
                <p className="text-[9px]" style={{ color: "var(--muted2)" }}>en predicciones</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-20 pt-8 border-t flex flex-wrap gap-8 justify-between" style={{ borderColor: "var(--border)" }}>
          {[
            { n: "25+", label: "Años de experiencia" },
            { n: "500+", label: "Clientes satisfechos" },
            { n: "1.2K+", label: "Informes publicados" },
            { n: "47", label: "Sectores cubiertos" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-black text-gradient">{s.n}</div>
              <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
