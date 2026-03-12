"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp, Shield, Globe } from "lucide-react";

const stats = [
  { value: "25+", label: "Años de experiencia" },
  { value: "500+", label: "Clientes atendidos" },
  { value: "1200+", label: "Informes publicados" },
  { value: "98%", label: "Satisfacción cliente" },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(201,168,76,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #06192e 0%, #0f2a4a 40%, #1a3a5c 100%)" }}
    >
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest mb-6"
              style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", color: "var(--gold-light)" }}
            >
              <TrendingUp size={12} />
              GABINET D&apos;ESTUDIS ECONÒMICS
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Decisiones Estratégicas{" "}
              <span style={{ color: "var(--gold)" }}>Basadas en Datos</span>
            </h1>

            <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-lg">
              Ofrecemos análisis económicos rigurosos, informes sectoriales de alto valor y consultoría estratégica
              para empresas e instituciones que buscan crecer con certeza.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#servicios"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90 hover:translate-x-0.5"
                style={{ background: "var(--gold)", color: "var(--navy)" }}
              >
                Explorar Servicios <ArrowRight size={16} />
              </Link>
              <Link
                href="#nosotros"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all hover:bg-white/15"
                style={{ border: "1px solid rgba(255,255,255,0.3)", color: "white" }}
              >
                Conocer el Gabinete
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-10">
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <Shield size={14} style={{ color: "var(--gold)" }} />
                ISO 9001 Certificado
              </div>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <Globe size={14} style={{ color: "var(--gold)" }} />
                Miembro AEEE
              </div>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <TrendingUp size={14} style={{ color: "var(--gold)" }} />
                Top 10 Consultoras 2024
              </div>
            </div>
          </div>

          {/* Right - Stats card */}
          <div className="hidden lg:block">
            <div
              className="rounded-2xl p-8"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="grid grid-cols-2 gap-6">
                {stats.map((s, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-6 text-center"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    <div className="text-3xl font-bold mb-1" style={{ color: "var(--gold)" }}>
                      {s.value}
                    </div>
                    <div className="text-xs text-white/60 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Chart mockup */}
              <div className="mt-6 rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)" }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-white/50">Crecimiento Económico Regional 2024</span>
                  <span className="text-xs font-semibold" style={{ color: "var(--gold)" }}>+3.2%</span>
                </div>
                <div className="flex items-end gap-1 h-16">
                  {[40, 55, 45, 70, 60, 80, 65, 90, 75, 95, 85, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm transition-all"
                      style={{
                        height: `${h}%`,
                        background:
                          i === 11
                            ? "var(--gold)"
                            : `rgba(201,168,76,${0.2 + (i / 11) * 0.3})`,
                      }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  {["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m) => (
                    <span key={m} className="text-[9px] text-white/30">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar bottom */}
      <div
        className="relative z-10 border-t"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-2xl font-bold" style={{ color: "var(--gold)" }}>{s.value}</div>
              <div className="text-xs text-white/50 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/30 text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
