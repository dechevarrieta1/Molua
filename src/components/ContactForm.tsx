import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2, AlertCircle, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { sendContactInquiry, TURNSTILE_SITE_KEY } from '../services/contactService';
import { TurnstileWidget } from './TurnstileWidget';

interface ContactFormProps {
  defaultSubject?: string;
  title?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  defaultSubject = 'Consulta general',
  title = 'Formulario de contacto'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: defaultSubject,
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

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
      const res = await sendContactInquiry({ ...formData, turnstileToken });
      setStatus('success');
      toast.success('¡Consulta enviada con éxito!', {
        description: res.message || 'Nos pondremos en contacto a la brevedad.',
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No se pudo enviar el correo.';
      setErrorMessage(msg);
      setStatus('error');
      setTurnstileToken('');
      setTurnstileResetKey((prev) => prev + 1);
      toast.error('Error al enviar el correo', {
        description: `${msg}. Podés comunicarte directamente por WhatsApp.`,
      });
    }
  };

  const whatsappDirect = () => {
    const text = `Hola Olivícola Moluá, mi nombre es ${formData.name || 'un visitante'}. Consulta: ${formData.subject}. Mensaje: ${formData.message}`;
    window.open(`https://wa.me/5492616811168?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="bg-[#FAF5EB] p-6 sm:p-8 rounded-lg border border-[#E8DEC8] shadow-sm">
      <div className="flex items-center gap-2.5 mb-6">
        <span className="w-1.5 h-6 bg-[#3489C2] block" />
        <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal tracking-wide">
          {title}
        </h3>
      </div>

      {status === 'success' ? (
        <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-md text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h4 className="text-lg font-semibold text-emerald-950">¡Muchas gracias por escribirnos!</h4>
          <p className="text-sm text-emerald-800 font-light">
            Recibimos tu consulta con éxito. Te responderemos al correo provisto a la brevedad.
          </p>
          <button
            onClick={() => {
              setStatus('idle');
              setFormData({ name: '', email: '', phone: '', subject: defaultSubject, message: '' });
              setTurnstileToken('');
              setTurnstileResetKey((prev) => prev + 1);
            }}
            className="text-xs uppercase tracking-wider font-semibold text-emerald-900 underline hover:text-emerald-700 cursor-pointer pt-2"
          >
            Enviar otra consulta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="form-name" className="block text-xs uppercase tracking-wider text-[#1E201C] font-semibold mb-1.5">
                Nombre y Apellido *
              </label>
              <input
                id="form-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Juan Pérez"
                className="w-full px-3.5 py-2.5 bg-white border border-[#D5D0C6] focus:border-[#3489C2] focus:ring-1 focus:ring-[#3489C2] rounded-sm text-sm text-[#1E201C] placeholder:text-[#A09D95] outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="form-email" className="block text-xs uppercase tracking-wider text-[#1E201C] font-semibold mb-1.5">
                Correo Electrónico *
              </label>
              <input
                id="form-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="juan@ejemplo.com"
                className="w-full px-3.5 py-2.5 bg-white border border-[#D5D0C6] focus:border-[#3489C2] focus:ring-1 focus:ring-[#3489C2] rounded-sm text-sm text-[#1E201C] placeholder:text-[#A09D95] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="form-phone" className="block text-xs uppercase tracking-wider text-[#1E201C] font-semibold mb-1.5">
                Teléfono / WhatsApp
              </label>
              <input
                id="form-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+54 9 261 ..."
                className="w-full px-3.5 py-2.5 bg-white border border-[#D5D0C6] focus:border-[#3489C2] focus:ring-1 focus:ring-[#3489C2] rounded-sm text-sm text-[#1E201C] placeholder:text-[#A09D95] outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="form-subject" className="block text-xs uppercase tracking-wider text-[#1E201C] font-semibold mb-1.5">
                Asunto
              </label>
              <input
                id="form-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D5D0C6] focus:border-[#3489C2] focus:ring-1 focus:ring-[#3489C2] rounded-sm text-sm text-[#1E201C] outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="form-message" className="block text-xs uppercase tracking-wider text-[#1E201C] font-semibold mb-1.5">
              Mensaje o Consulta *
            </label>
            <textarea
              id="form-message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Escribinos tu consulta sobre aceites, visitas o pedidos..."
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5D0C6] focus:border-[#3489C2] focus:ring-1 focus:ring-[#3489C2] rounded-sm text-sm text-[#1E201C] placeholder:text-[#A09D95] outline-none transition-colors resize-y"
            />
          </div>

          {status === 'error' && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                {errorMessage}
              </span>
              <button
                type="button"
                onClick={whatsappDirect}
                className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950 shrink-0"
              >
                Enviar por WhatsApp
              </button>
            </div>
          )}

          <TurnstileWidget
            onTokenChange={setTurnstileToken}
            resetKey={turnstileResetKey}
            theme="light"
          />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] disabled:opacity-50 rounded-sm transition-colors cursor-pointer shadow-sm"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Enviando...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar Consulta</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={whatsappDirect}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs text-emerald-800 hover:text-emerald-950 hover:bg-emerald-50 rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Escribinos directo por WhatsApp</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
