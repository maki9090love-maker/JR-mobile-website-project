import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }

    setErrors(nextErrors);
    setSubmitted(false);
    setSubmitError('');
    if (Object.keys(nextErrors).length > 0) return;

    setSending(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        const errMsg = data.error || 'Unable to send message right now. Please try again.';
        setSubmitError(errMsg);
        showToast(errMsg, 'error');
        return;
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      showToast('Message sent! JR Mobile will reply shortly.');
    } catch {
      const errMsg = 'Network error while sending message. Please check that the server is running.';
      setSubmitError(errMsg);
      showToast(errMsg, 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#F5F5F7] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-xs font-bold text-[#FF6A00]">Get in Touch</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111113] mt-2">
            Contact JR Mobile
          </h1>
          <p className="text-sm sm:text-base text-[#6E6E73] mt-2 max-w-2xl">
            Questions about availability, ETB pricing, or delivery across Ethiopia? Call, message us on WhatsApp or Telegram, or visit our Addis Ababa showroom.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Channels & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-[#F5F5F7] border border-black/[0.06] space-y-5">
              <h2 className="text-lg font-bold text-[#111113]">
                Direct Contact Channels
              </h2>

              <div className="space-y-4">
                <a
                  href="tel:+251968441622"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-black/[0.06] hover:border-[#FF6A00] transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FF6A00]/10 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6E6E73]">
                      Call JR Mobile
                    </p>
                    <p className="text-sm font-bold text-[#111113] group-hover:text-[#FF6A00] tabular-nums">
                      +251968441622
                    </p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/JR.mobile21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-black/[0.06] hover:border-[#FF6A00] transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FF6A00]/10 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#6E6E73]">Instagram</p>
                    <p className="text-sm font-bold text-[#111113] group-hover:text-[#FF6A00]">
                      @JR.mobile21
                    </p>
                  </div>
                </a>

                {/* WhatsApp & Telegram Direct Chat Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href="https://wa.me/251968441622"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Chat</span>
                  </a>

                  <a
                    href="https://t.me/+251968441622"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0088CC] hover:bg-[#0077B5] text-white text-xs font-bold transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Telegram Chat</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Store Location & Architectural Map Card */}
            <div className="rounded-3xl border border-black/[0.08] overflow-hidden bg-white">
              <div className="relative h-52 bg-gradient-to-br from-[#F5F5F7] to-[#E5E5EA] p-6 flex flex-col justify-between overflow-hidden">
                {/* Architectural grid lines */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-35"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="map-grid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#111113"
                        strokeOpacity="0.14"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                  <path
                    d="M0 115 Q 160 80 320 120 T 520 95"
                    fill="none"
                    stroke="#FF6A00"
                    strokeWidth="3"
                    strokeOpacity="0.45"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-white/95 text-xs font-bold text-[#111113] shadow-sm">
                    Addis Ababa Showroom
                  </span>
                  <span className="text-[11px] font-mono text-[#6E6E73] bg-white/90 px-2.5 py-1 rounded-lg">
                    9.0054° N, 38.7636° E
                  </span>
                </div>

                <div className="relative z-10 flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shadow-lg">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="bg-white/95 px-3 py-1.5 rounded-xl shadow-sm">
                    <p className="text-xs font-bold text-[#111113]">
                      JR Mobile Flagship Store
                    </p>
                    <p className="text-[11px] text-[#6E6E73]">
                      Bole Medhanialem, Addis Ababa
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 flex items-center gap-3 text-xs text-[#6E6E73]">
                <Clock className="w-4 h-4 text-[#FF6A00] shrink-0" aria-hidden="true" />
                <span>Open Monday – Saturday · 9:00 AM – 8:00 PM EAT</span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl border border-black/[0.08] bg-white space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#111113]">
                  Send Us a Message
                </h2>
                <p className="text-sm text-[#6E6E73] mt-1">
                  Tell us which iPhone model or storage option you are looking for.
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs font-semibold text-emerald-800"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    Thank you for contacting JR Mobile! Your email has been sent and our team will respond shortly.
                  </span>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-3 text-xs font-semibold text-red-700"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#111113] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Hanna Girma"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#111113] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="I'd like to ask about iPhone 17 Pro Max 256GB availability..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="px-7 py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{sending ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
