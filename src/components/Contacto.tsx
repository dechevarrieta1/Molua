import { useState } from 'react';
import { Mail, MessageCircle, MapPin, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { MOLUA_DATA } from '../data/moluaContent';
import { sendContactInquiry, TURNSTILE_SITE_KEY } from '../services/contactService';
import { TurnstileWidget } from './TurnstileWidget';

export const Contacto: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Visita y Degustación en Lunlunta',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileResetKey, setTurnstileResetKey] = useState<number>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      const msg = 'Completá la verificación de seguridad antes de enviar.';
      setErrorMessage(msg);
      setStatus('error');
      toast.error(msg);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const result = await sendContactInquiry({ ...formData, turnstileToken });
      setStatus('success');
      toast.success('¡Consulta enviada con éxito!', {
        description: result.message || 'Nos pondremos en contacto contigo a la brevedad.',
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No se pudo despachar el correo electrónico.';
      setErrorMessage(msg);
      setStatus('error');
      setTurnstileToken('');
      setTurnstileResetKey((prev) => prev + 1);
      toast.error('Error al enviar el correo', {
        description: `${msg}. Podés continuar de inmediato por WhatsApp.`,
      });
    }
  };

  const whatsappDirect = () => {
    const text = `Hola Olivícola Moluá, mi nombre es ${formData.name || 'un visitante'}. Consulta sobre: ${formData.subject}. Mensaje: ${formData.message}`;
    window.open(`https://wa.me/5492616811168?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 md:py-36 relative bg-[#F8F7F3] dark:bg-[#121410] paper-grain transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase block mb-3 font-semibold">
              [ CONTACTO & RESERVAS ]
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3] leading-[1.1] mb-6">
              Hablemos y coordinemos tu visita.
            </h2>
            <p className="text-lg sm:text-xl text-[#595751] dark:text-[#CBC7BE] font-light leading-relaxed mb-10">
              Estamos a tu entera disposición para resolver consultas sobre nuestros aceites, compras institucionales o para reservar tu experiencia guiada por los dueños en Lunlunta.
            </p>

            <div className="space-y-6 mb-10">
              <a
                href={MOLUA_DATA.brand.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-5 p-6 rounded-2xl bg-[#EFECE6]/80 dark:bg-[#1C2018] border border-[#9B907B]/20 dark:border-[#9B907B]/35 hover:border-emerald-600 transition-colors group shadow-sm"
              >
                <div className="p-4 rounded-xl bg-emerald-600 text-white shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-wider text-emerald-800 dark:text-emerald-400 font-bold uppercase block mb-1">
                    WhatsApp Directo
                  </span>
                  <span className="text-lg sm:text-xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3]">
                    {MOLUA_DATA.brand.phoneDisplay}
                  </span>
                  <p className="text-sm text-[#706E66] dark:text-[#A6A298] mt-1">Atención personalizada por Vanina o Pablo</p>
                </div>
              </a>

              <a
                href={`mailto:${MOLUA_DATA.brand.email}`}
                className="flex items-start gap-5 p-6 rounded-2xl bg-[#EFECE6]/80 dark:bg-[#1C2018] border border-[#9B907B]/20 dark:border-[#9B907B]/35 hover:border-[#9B907B] dark:hover:border-[#C5A059] transition-colors group shadow-sm"
              >
                <div className="p-4 rounded-xl bg-[#141712] dark:bg-[#252A20] text-[#C5A059] shrink-0 group-hover:scale-105 transition-transform border dark:border-[#9B907B]/30">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-wider text-[#9B907B] dark:text-[#C5A059] font-bold uppercase block mb-1">
                    Correo Electrónico
                  </span>
                  <span className="text-lg sm:text-xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3]">
                    {MOLUA_DATA.brand.email}
                  </span>
                  <p className="text-sm text-[#706E66] dark:text-[#A6A298] mt-1">Consultas institucionales y comerciales</p>
                </div>
              </a>

              <a
                href="https://www.google.com/maps/place/Molu%C3%A1/@-33.0497306,-68.8139908,17z/data=!3m1!4b1!4m6!3m5!1s0x967e747f8b5995a3:0xc5a56ca1c08acb0b!8m2!3d-33.0497306!4d-68.8139908!16s%2Fg%2F11w7_f_wpx?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-5 p-6 rounded-2xl bg-[#EFECE6]/80 dark:bg-[#1C2018] border border-[#9B907B]/20 dark:border-[#9B907B]/35 hover:border-[#525B44] transition-colors group shadow-sm"
                title="Ver ubicación exacta en Google Maps"
              >
                <div className="p-4 rounded-xl bg-[#525B44] text-white shrink-0 group-hover:scale-105 transition-transform">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono tracking-wider text-[#525B44] dark:text-[#84936F] font-bold uppercase block mb-1">
                    Ubicación de la Olivícola
                  </span>
                  <span className="text-base sm:text-lg font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] group-hover:underline">
                    {MOLUA_DATA.brand.address}
                  </span>
                  <p className="text-sm text-[#706E66] dark:text-[#A6A298] mt-1">A 150m de Franklin Villanueva, Lunlunta, Maipú</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-10 sm:p-14 rounded-3xl bg-[#EFECE6] dark:bg-[#1C2018] border border-[#9B907B]/30 dark:border-[#9B907B]/40 shadow-lg">
              {status === 'success' ? (
                <div className="text-center py-12 animate-in fade-in duration-300">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-3">
                    ¡Mensaje Recibido!
                  </h3>
                  <p className="text-base sm:text-lg text-[#595751] dark:text-[#CBC7BE] max-w-lg mx-auto mb-8 leading-relaxed">
                    Muchas gracias por contactarte con Olivícola Moluá. Te responderemos a la brevedad a <strong className="text-[#1C1E1A] dark:text-white">{formData.email}</strong> o por WhatsApp.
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
                        setTurnstileToken('');
                        setTurnstileResetKey((prev) => prev + 1);
                      }}
                      className="inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-[#252A20] text-[#1C1E1A] dark:text-[#F8F7F3] border border-[#9B907B]/40 rounded-full text-sm font-mono tracking-wider uppercase hover:bg-gray-50 dark:hover:bg-[#252A20]/80 transition-colors font-semibold cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-[#9B907B]/20 dark:border-[#9B907B]/30 pb-5 mb-8">
                    <h3 className="text-3xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3]">
                      Envianos tu Consulta
                    </h3>
                    <p className="text-base text-[#595751] dark:text-[#CBC7BE] mt-2 font-light">
                      Completá el formulario y coordinaremos tu visita o pedido a la brevedad.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase tracking-wider mb-2">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Juan Pérez"
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] dark:bg-[#141712] border border-[#9B907B]/30 dark:border-[#9B907B]/40 text-base text-[#1C1E1A] dark:text-[#F8F7F3] placeholder-[#706E66] focus:outline-none focus:border-[#9B907B] dark:focus:border-[#C5A059] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase tracking-wider mb-2">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="juan@ejemplo.com"
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] dark:bg-[#141712] border border-[#9B907B]/30 dark:border-[#9B907B]/40 text-base text-[#1C1E1A] dark:text-[#F8F7F3] placeholder-[#706E66] focus:outline-none focus:border-[#9B907B] dark:focus:border-[#C5A059] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase tracking-wider mb-2">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+54 9 261 ..."
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] dark:bg-[#141712] border border-[#9B907B]/30 dark:border-[#9B907B]/40 text-base text-[#1C1E1A] dark:text-[#F8F7F3] placeholder-[#706E66] focus:outline-none focus:border-[#9B907B] dark:focus:border-[#C5A059] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase tracking-wider mb-2">
                        Tipo de Consulta *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] dark:bg-[#141712] border border-[#9B907B]/30 dark:border-[#9B907B]/40 text-base text-[#1C1E1A] dark:text-[#F8F7F3] focus:outline-none focus:border-[#9B907B] dark:focus:border-[#C5A059] focus:ring-1 focus:ring-[#9B907B] transition-colors cursor-pointer"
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
                    <label className="block text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase tracking-wider mb-2">
                      Mensaje o Consulta *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Contanos cuántas personas son, fechas deseadas o productos de tu interés..."
                      className="w-full px-5 py-3.5 rounded-xl bg-[#F8F7F3] dark:bg-[#141712] border border-[#9B907B]/30 dark:border-[#9B907B]/40 text-base text-[#1C1E1A] dark:text-[#F8F7F3] placeholder-[#706E66] focus:outline-none focus:border-[#9B907B] dark:focus:border-[#C5A059] focus:ring-1 focus:ring-[#9B907B] transition-colors"
                    />
                  </div>

                  {status === 'error' && errorMessage && (
                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-sm flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-semibold mb-1">Aviso de envío:</p>
                        <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-300 mb-3">{errorMessage}</p>
                        <button
                          type="button"
                          onClick={whatsappDirect}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white font-mono text-xs uppercase font-bold hover:bg-emerald-700 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Enviar consulta directa por WhatsApp
                        </button>
                      </div>
                    </div>
                  )}

                  <TurnstileWidget
                    onTokenChange={setTurnstileToken}
                    resetKey={turnstileResetKey}
                    theme="auto"
                  />

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-8 rounded-full bg-[#3489C2] hover:bg-[#2B73A4] text-white font-mono text-sm tracking-wider uppercase transition-all duration-300 shadow-md cursor-pointer font-bold disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#C5A059] dark:text-[#121410]" />
                        <span>Enviando mensaje a la finca...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#C5A059] dark:text-[#121410]" />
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
