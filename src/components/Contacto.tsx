import { useState } from 'react';
import { Mail, MessageCircle, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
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
      toast.success('¡Consulta enviada con éxito!', {
        description: 'Nos pondremos en contacto contigo a la brevedad.',
      });
    }, 800);
  };

  const whatsappDirect = () => {
    const text = `Hola Olivícola Moluá, mi nombre es ${formData.name || 'un visitante'}. Consulta sobre: ${formData.subject}. Mensaje: ${formData.message}`;
    window.open(`https://wa.me/5492616811168?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 md:py-36 relative bg-[#F8F7F3] paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] uppercase block mb-3 font-semibold">
              [ CONTACTO & RESERVAS ]
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#1C1E1A] leading-[1.1] mb-6">
              Hablemos y coordinemos tu visita.
            </h2>
            <p className="text-lg sm:text-xl text-[#595751] font-light leading-relaxed mb-10">
              Estamos a tu entera disposición para resolver consultas sobre nuestros aceites, compras institucionales o para reservar tu experiencia guiada por los dueños en Lunlunta.
            </p>

            <div className="space-y-6 mb-10">
              <a
                href={MOLUA_DATA.brand.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-5 p-6 rounded-2xl bg-[#EFECE6]/80 border border-[#9B907B]/20 hover:border-emerald-600 transition-colors group shadow-sm"
              >
                <div className="p-4 rounded-xl bg-emerald-600 text-white shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-wider text-emerald-800 font-bold uppercase block mb-1">
                    WhatsApp Directo
                  </span>
                  <span className="text-lg sm:text-xl font-serif font-bold text-[#1C1E1A]">
                    {MOLUA_DATA.brand.phoneDisplay}
                  </span>
                  <p className="text-sm text-[#706E66] mt-1">Atención personalizada por Vanina o Pablo</p>
                </div>
              </a>

              <a
                href={`mailto:${MOLUA_DATA.brand.email}`}
                className="flex items-start gap-5 p-6 rounded-2xl bg-[#EFECE6]/80 border border-[#9B907B]/20 hover:border-[#9B907B] transition-colors group shadow-sm"
              >
                <div className="p-4 rounded-xl bg-[#141712] text-[#C5A059] shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-wider text-[#9B907B] font-bold uppercase block mb-1">
                    Correo Electrónico
                  </span>
                  <span className="text-lg sm:text-xl font-serif font-bold text-[#1C1E1A]">
                    {MOLUA_DATA.brand.email}
                  </span>
                  <p className="text-sm text-[#706E66] mt-1">Consultas institucionales y comerciales</p>
                </div>
              </a>

              <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#EFECE6]/80 border border-[#9B907B]/20 shadow-sm">
                <div className="p-4 rounded-xl bg-[#525B44] text-white shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-wider text-[#525B44] font-bold uppercase block mb-1">
                    Ubicación de la Olivícola
                  </span>
                  <span className="text-base sm:text-lg font-serif font-bold text-[#1C1E1A]">
                    {MOLUA_DATA.brand.address}
                  </span>
                  <p className="text-sm text-[#706E66] mt-1">A 150m de Franklin Villanueva, Lunlunta, Maipú</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-10 sm:p-14 rounded-3xl bg-[#EFECE6] border border-[#9B907B]/30 shadow-lg">
              {status === 'success' ? (
                <div className="text-center py-12 animate-in fade-in duration-300">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-[#1C1E1A] mb-3">
                    ¡Mensaje Recibido!
                  </h3>
                  <p className="text-base sm:text-lg text-[#595751] max-w-lg mx-auto mb-8 leading-relaxed">
                    Muchas gracias por contactarte con Olivícola Moluá. Te responderemos a la brevedad a <strong className="text-[#1C1E1A]">{formData.email}</strong> o por WhatsApp.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={whatsappDirect}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-700 text-white rounded-full text-sm font-mono tracking-wider uppercase hover:bg-emerald-800 transition-colors font-bold shadow-md cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5" />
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
                      className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1C1E1A] border border-[#9B907B]/40 rounded-full text-sm font-mono tracking-wider uppercase hover:bg-gray-50 transition-colors font-semibold cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-[#9B907B]/20 pb-5 mb-8">
                    <h3 className="text-3xl font-serif font-bold text-[#1C1E1A]">
                      Envianos tu Consulta
                    </h3>
                    <p className="text-base text-[#595751] mt-2 font-light">
                      Completá el formulario y coordinaremos tu visita o pedido a la brevedad.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-2">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Juan Pérez"
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/30 text-base text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-2">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="juan@ejemplo.com"
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/30 text-base text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-2">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+54 9 261 ..."
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/30 text-base text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-2">
                        Tipo de Consulta *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/30 text-base text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B] transition-colors cursor-pointer"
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
                    <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] uppercase tracking-wider mb-2">
                      Mensaje o Consulta *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Contanos cuántas personas son, fechas deseadas o productos de tu interés..."
                      className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/30 text-base text-[#1C1E1A] focus:outline-none focus:border-[#9B907B] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-8 rounded-full bg-[#141712] text-[#F8F7F3] font-mono text-sm tracking-wider uppercase hover:bg-[#9B907B] transition-all duration-300 shadow-md cursor-pointer font-bold disabled:opacity-50"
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
