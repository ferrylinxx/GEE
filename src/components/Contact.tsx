"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Dirección",
    value: "Carrer de Balmes, 89, 08008 Barcelona",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+34 93 215 47 80",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@geeconomics.com",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun–Vie: 9:00 – 19:00",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="py-28" style={{ background: "var(--gray-50)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest mb-4"
            style={{ background: "rgba(15,42,74,0.07)", color: "var(--navy)" }}
          >
            CONTACTO
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--navy)" }}>
            Hablemos de tu Proyecto
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Cuéntanos tu reto económico o estratégico y te responderemos en menos de 24 horas.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left info */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(15,42,74,0.07)" }}
                  >
                    <Icon size={18} style={{ color: "var(--navy)" }} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-wide text-gray-400 mb-0.5">
                      {item.label.toUpperCase()}
                    </div>
                    <div className="text-sm font-medium text-gray-800">{item.value}</div>
                  </div>
                </div>
              );
            })}

            {/* Map mockup */}
            <div
              className="mt-6 rounded-2xl overflow-hidden border h-48 flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
                borderColor: "var(--gray-200)",
              }}
            >
              <div className="text-center text-white/60">
                <MapPin size={32} className="mx-auto mb-2" style={{ color: "var(--gold)" }} />
                <p className="text-xs">Barcelona, Eixample</p>
                <p className="text-xs">Carrer de Balmes, 89</p>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div
            className="lg:col-span-3 bg-white rounded-2xl border p-8"
            style={{ borderColor: "var(--gray-200)" }}
          >
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle size={48} className="mx-auto mb-4" style={{ color: "var(--gold)" }} />
                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--navy)" }}>
                  ¡Mensaje recibido!
                </h3>
                <p className="text-gray-500 text-sm">
                  Nos pondremos en contacto contigo en menos de 24 horas.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre completo"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-[var(--navy)]"
                      style={{ borderColor: "var(--gray-200)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="tu@empresa.com"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-[var(--navy)]"
                      style={{ borderColor: "var(--gray-200)" }}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Empresa
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Nombre de tu empresa"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-[var(--navy)]"
                      style={{ borderColor: "var(--gray-200)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Servicio de interés
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-[var(--navy)] bg-white"
                      style={{ borderColor: "var(--gray-200)" }}
                    >
                      <option value="">Seleccionar servicio</option>
                      <option>Consultoría Económica</option>
                      <option>Análisis de Mercados</option>
                      <option>Informes Sectoriales</option>
                      <option>Estrategia Empresarial</option>
                      <option>Comercio Internacional</option>
                      <option>Formación</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                    Mensaje *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe tu proyecto o consulta..."
                    className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:border-[var(--navy)] resize-none"
                    style={{ borderColor: "var(--gray-200)" }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "var(--navy)", color: "white" }}
                >
                  <Send size={15} /> Enviar Consulta
                </button>

                <p className="text-center text-xs text-gray-400">
                  Primera consulta gratuita · Respuesta en &lt;24h · Confidencialidad garantizada
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
