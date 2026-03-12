"use client";
import { useState } from "react";
import { Send, CheckCircle, MapPin, Mail, Phone, Clock } from "lucide-react";

const info = [
  { icon: MapPin, label: "Oficina", val: "Carrer de Balmes 89, Barcelona" },
  { icon: Mail, label: "Email", val: "hello@geeconomics.com" },
  { icon: Phone, label: "Teléfono", val: "+34 93 215 47 80" },
  { icon: Clock, label: "Horario", val: "Lun–Vie · 9:00–19:00" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [done, setDone] = useState(false);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <section id="contacto" className="py-32 relative overflow-hidden" style={{ background: "var(--bg)" }}>
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* CTA Banner */}
        <div className="rounded-2xl p-10 mb-16 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1), rgba(236,72,153,0.08))", border: "1px solid rgba(99,102,241,0.2)" }}>
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }} />
          <span className="tag mb-4 inline-flex">Contacto</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 relative z-10">
            ¿Hablamos de tu <span className="text-gradient">próximo proyecto?</span>
          </h2>
          <p className="text-base max-w-lg mx-auto relative z-10" style={{ color: "var(--muted)" }}>
            Primera consulta gratuita y sin compromiso. Te respondemos en menos de 24 horas.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            {info.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)" }}>
                    <Icon size={16} style={{ color: "var(--accent2)" }} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-wider mb-0.5" style={{ color: "var(--muted2)" }}>
                      {item.label.toUpperCase()}
                    </div>
                    <div className="text-sm font-medium text-white">{item.val}</div>
                  </div>
                </div>
              );
            })}

            {/* Process */}
            <div className="mt-8 rounded-2xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <p className="text-xs font-bold tracking-widest mb-4" style={{ color: "var(--muted2)" }}>CÓMO FUNCIONA</p>
              {[
                { n: "01", text: "Nos envías tu consulta" },
                { n: "02", text: "Llamada de descubrimiento gratuita" },
                { n: "03", text: "Propuesta personalizada en 48h" },
                { n: "04", text: "Inicio del proyecto" },
              ].map((step) => (
                <div key={step.n} className="flex items-center gap-3 py-2.5 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                  <span className="text-xs font-black" style={{ color: "var(--accent)" }}>{step.n}</span>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>{step.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 rounded-2xl p-8" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            {done ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}>
                  <CheckCircle size={28} style={{ color: "var(--green)" }} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">¡Mensaje enviado!</h3>
                <p style={{ color: "var(--muted)" }} className="text-sm">Te contactaremos en menos de 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: "name", label: "Nombre", placeholder: "Tu nombre" },
                    { name: "email", label: "Email", placeholder: "tu@empresa.com" },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--muted)" }}>
                        {f.label} *
                      </label>
                      <input
                        type={f.name === "email" ? "email" : "text"}
                        name={f.name}
                        required
                        value={form[f.name as keyof typeof form]}
                        onChange={change}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid var(--border2)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border2)")}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--muted)" }}>
                    Empresa
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={change}
                    placeholder="Nombre de tu empresa"
                    className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border2)" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border2)")}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--muted)" }}>
                    Mensaje *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={change}
                    rows={5}
                    placeholder="Cuéntanos tu proyecto o consulta..."
                    className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all resize-none"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border2)" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(99,102,241,0.5)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border2)")}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 hover:scale-[1.01]"
                  style={{ background: "var(--accent)" }}
                >
                  <Send size={15} /> Enviar mensaje
                </button>

                <p className="text-center text-xs" style={{ color: "var(--muted2)" }}>
                  Sin compromiso · Respuesta en &lt;24h · 100% confidencial
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
