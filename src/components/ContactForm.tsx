import { useState, type FormEvent } from 'react';

type Locale = 'tr' | 'en' | 'nl';

interface ContactFormProps {
  locale: Locale;
}

const labels = {
  tr: {
    name: 'Adınız Soyadınız',
    email: 'E-posta Adresiniz',
    phone: 'Telefon Numaranız',
    subject: 'Konu',
    subjectPlaceholder: 'Konu seçiniz',
    subjectOptions: [
      'Genel Bilgi',
      'Petrol ve Enerji',
      'Değerli Madenler',
      'Bakır ve Mineraller',
      'Hayvancılık',
      'Akıllı Tarım',
      'Yapay Zeka',
      'Mobilya/Gıda/Tekstil',
      'Diğer',
    ],
    message: 'Mesajınız',
    submit: 'Mesaj Gönder',
    sending: 'Gönderiliyor...',
    success: 'Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.',
    error: 'Mesaj gönderilemedi. Lütfen tekrar deneyin.',
    namePlaceholder: 'Adınızı ve soyadınızı girin',
    emailPlaceholder: 'ornek@email.com',
    phonePlaceholder: '+90 5XX XXX XX XX',
    messagePlaceholder: 'Mesajınızı buraya yazın...',
    required: 'Zorunlu alan',
    optional: 'İsteğe bağlı',
  },
  en: {
    name: 'Your Full Name',
    email: 'Your Email Address',
    phone: 'Your Phone Number',
    subject: 'Subject',
    subjectPlaceholder: 'Select a subject',
    subjectOptions: [
      'General Inquiry',
      'Petroleum & Energy',
      'Precious Metals',
      'Copper & Minerals',
      'Livestock',
      'Smart Agriculture',
      'Artificial Intelligence',
      'Furniture/Food/Textile',
      'Other',
    ],
    message: 'Your Message',
    submit: 'Send Message',
    sending: 'Sending...',
    success: 'Your message has been sent successfully! We will get back to you as soon as possible.',
    error: 'Failed to send message. Please try again.',
    namePlaceholder: 'Enter your full name',
    emailPlaceholder: 'example@email.com',
    phonePlaceholder: '+1 XXX XXX XXXX',
    messagePlaceholder: 'Type your message here...',
    required: 'Required',
    optional: 'Optional',
  },
  nl: {
    name: 'Uw Volledige Naam',
    email: 'Uw E-mailadres',
    phone: 'Uw Telefoonnummer',
    subject: 'Onderwerp',
    subjectPlaceholder: 'Selecteer een onderwerp',
    subjectOptions: [
      'Algemene Informatie',
      'Petroleum & Energie',
      'Edelmetalen',
      'Koper & Mineralen',
      'Veeteelt',
      'Slimme Landbouw',
      'Kunstmatige Intelligentie',
      'Meubels/Voeding/Textiel',
      'Overig',
    ],
    message: 'Uw Bericht',
    submit: 'Bericht Verzenden',
    sending: 'Verzenden...',
    success: 'Uw bericht is succesvol verzonden! Wij nemen zo snel mogelijk contact met u op.',
    error: 'Het bericht kon niet worden verzonden. Probeer het opnieuw.',
    namePlaceholder: 'Voer uw volledige naam in',
    emailPlaceholder: 'voorbeeld@email.com',
    phonePlaceholder: '+31 6 XXXX XXXX',
    messagePlaceholder: 'Typ hier uw bericht...',
    required: 'Verplicht',
    optional: 'Optioneel',
  },
} as const;

export default function ContactForm({ locale }: ContactFormProps) {
  const l = labels[locale];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('sending');

    // TODO: Integrate EmailJS or a backend API for actual form submission.
    // For now, simulate a network request with a delay.
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-text">
          {l.name} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="contact-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder={l.namePlaceholder}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-text placeholder-text-muted/50 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-text">
          {l.email} <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="contact-email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder={l.emailPlaceholder}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-text placeholder-text-muted/50 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="contact-phone" className="mb-2 block text-sm font-semibold text-text">
          {l.phone}{' '}
          <span className="text-sm font-normal text-text-muted">({l.optional})</span>
        </label>
        <input
          type="tel"
          id="contact-phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder={l.phonePlaceholder}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-text placeholder-text-muted/50 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-text">
          {l.subject} <span className="text-red-500">*</span>
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-text transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        >
          <option value="" disabled>
            {l.subjectPlaceholder}
          </option>
          {l.subjectOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-text">
          {l.message} <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder={l.messagePlaceholder}
          className="w-full resize-vertical rounded-lg border border-gray-300 bg-white px-4 py-3 text-text placeholder-text-muted/50 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:bg-gold-dark hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === 'sending' ? (
            <>
              <svg
                className="h-5 w-5 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              {l.sending}
            </>
          ) : (
            <>
              {l.submit}
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </>
          )}
        </button>
      </div>

      {/* Status Messages */}
      {status === 'success' && (
        <div className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
          <svg
            className="mt-0.5 h-5 w-5 shrink-0 text-green-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <p className="text-sm font-medium text-green-800">{l.success}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
          <svg
            className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          <p className="text-sm font-medium text-red-800">{l.error}</p>
        </div>
      )}
    </form>
  );
}
