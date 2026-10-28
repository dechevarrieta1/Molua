import { useState } from 'react';
import { Mail, MessageCircle, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Contacto: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Visita y Degustación en Lunlunta',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  const whatsappDirect = () => {
    const text = `Hola Olivícola Moluá, mi nombre es ${formData.name || 'un visitante'}. Consulta sobre: ${formData.subject}. Mensaje: ${formData.message}`;
    window.open(`https://wa.me/5492616811168?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contacto" className="py-20 md:py-32 relative bg-[#F8F7F3] paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5">
            <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase block mb-3">
              [ CONTACTO & RESERVAS ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1E1A] leading-tight mb-6">
              Hablemos y coordinemos tu visita.
            </h2>
            <p className="text-sm sm:text-base text-[#706E66] font-light leading-relaxed mb-8">
              Estamos a tu entera disposición para resolver consultas sobre nuestros aceites, compras institucionales o para reservar tu experiencia guiada por los dueños en Lunlunta.
            </p>

            <div className="space-y-6 mb-10">
              <a
                href={MOLUA_DATA.brand.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl bg-[#EFECE6]/70 border border-[#9B907B]/20 hover:border-emerald-600 transition-colors group"
              >
                <div className="p-3 rounded-lg bg-emerald-600 text-white shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono tracking-wider text-emerald-800 font-bold uppercase block">
                    WhatsApp Directo
                  </span>
                  <span className="text-base font-serif font-bold text-[#1C1E1A]">
                    {MOLUA_DATA.brand.phoneDisplay}
                  </span>
                  <p className="text-xs text-[#706E66] mt-0.5">Respuesta inmediata por Vanina o Pablo</p>
                </div>
              </a>

              <a
                href={`mailto:${MOLUA_DATA.brand.email}`}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#EFECE6]/70 border border-[#9B907B]/20 hover:border-[#9B907B] transition-colors group"
              >
                <div className="p-3 rounded-lg bg-[#161813] text-[#C5A059] shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono tracking-wider text-[#9B907B] font-bold uppercase block">
                    Correo Electrónico
                  </span>
                  <span className="text-base font-serif font-bold text-[#1C1E1A]">
                    {MOLUA_DATA.brand.email}
                  </span>
                  <p className="text-xs text-[#706E66] mt-0.5">Atención comercial y técnica</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#EFECE6]/70 border border-[#9B907B]/20">
                <div className="p-3 rounded-lg bg-[#525B44] text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono tracking-wider text-[#525B44] font-bold uppercase block">
                    Ubicación de la Olivícola
                  </span>
                  <span className="text-sm font-serif font-bold text-[#1C1E1A]">
                    {MOLUA_DATA.brand.address}
                  </span>
                  <p className="text-xs text-[#706E66] mt-0.5">A 150m de Franklin Villanueva, Lunlunta, Maipú</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#EFECE6] border border-[#9B907B]/30 shadow-md">
              {status === 'success' ? (
                <div className="text-center py-10 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#1C1E1A] mb-2">
                    ¡Mensaje Recibido!
                  </h3>
                  <p className="text-sm text-[#706E66] max-w-md mx-auto mb-6">
                    Muchas gracias por contactarte con Olivícola Moluá. Te responderemos a la brevedad al correo <strong className="text-[#1C1E1A]">{formData.email}</strong> o por WhatsApp.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={whatsappDirect}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-700 text-white rounded text-xs font-mono tracking-wider uppercase hover:bg-emerald-800 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Continuar en WhatsApp
                    </button>
                    <button
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          subject: 'Visita y Degustación en Lunlunta',
                          message: '',
                        });
                      }}
                      className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#1C1E1A] border border-[#9B907B]/40 rounded text-xs font-mono tracking-wider uppercase hover:bg-gray-50 transition-colors"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#9B907B]/20 pb-4 mb-6">
                    <h3 className="text-2xl font-serif font-bold text-[#1C1E1A]">
                      Envianos tu Consulta
                    </h3>
                    <p className="text-xs text-[#706E66] mt-1">
                      Completá el siguiente formulario y nos pondremos en contacto contigo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-1.5">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Juan Pérez"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#9B907B]/30 text-xs text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-1.5">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="juan@ejemplo.com"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#9B907B]/30 text-xs text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-1.5">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+54 9 261 ..."
                        className="w-full px-4 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#9B907B]/30 text-xs text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-1.5">
                        Tipo de Consulta *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#9B907B]/30 text-xs text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B]"
                      >
                        <option value="Visita y Degustación en Lunlunta">Visita y Degustación Guiada</option>
                        <option value="Compra de Aceites y Envíos">Compra de Aceites & Envíos</option>
                        <option value="Consulta por Vino Renill Malbec">Vino Renill Malbec 2026</option>
                        <option value="Distribución o Gastronomía">Gastronomía y Distribución</option>
                        <option value="Otro motivo">Otra consulta</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-1.5">
                      Mensaje o Detalles de tu Visita *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Contanos la cantidad de personas, fechas estimadas o productos de tu interés..."
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8F7F3] border border-[#9B907B]/30 text-xs text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#161813] text-[#F8F7F3] font-mono text-xs tracking-wider uppercase hover:bg-[#9B907B] transition-colors shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <span>Enviando mensaje...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#C5A059]" />
                        <span>Enviar Formulario</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
