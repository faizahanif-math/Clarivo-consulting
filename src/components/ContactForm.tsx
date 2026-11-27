import { type FormEvent, useState } from 'react';
import { CheckCircle2, Lock, MessageCircle } from 'lucide-react';
import { internationalServices, statutoryServices } from '../data/services';
import { siteConfig } from '../data/siteConfig';

interface ContactFormState {
  fullName: string;
  phoneNumber: string;
  email: string;
  businessName: string;
  serviceRequired: string;
  message: string;
  honeypot: string;
}

const initialState: ContactFormState = {
  fullName: '',
  phoneNumber: '',
  email: '',
  businessName: '',
  serviceRequired: 'International Bookkeeping',
  message: '',
  honeypot: '',
};

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phoneNumber.replace(/[\s-]/g, '');
    if (!cleanPhone || !/^\+?[0-9]{10,15}$/.test(cleanPhone)) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.honeypot.trim() !== '') {
      return;
    }
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    const whatsappText = encodeURIComponent(
      `Hello Clarivo Consulting, I submitted a contact inquiry.\nName: ${form.fullName}\nBusiness: ${form.businessName || 'Individual'}\nService: ${form.serviceRequired}\nMessage: ${form.message}`
    );

    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-8 text-center animate-fade-in">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#059669] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#111827]">
          Inquiry Received Successfully
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-[#475569]">
          Thank you, <span className="font-semibold text-[#0F172A]">{form.fullName}</span>. Our consulting team has received your inquiry regarding{' '}
          <span className="font-semibold text-[#0F172A]">{form.serviceRequired}</span> and will respond promptly during business hours.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/923394900149?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Follow Up on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(initialState);
              setErrors({});
              setSubmitted(false);
            }}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[14px] font-medium text-[#0F172A] transition-colors hover:bg-slate-50"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[14.5px] text-[#111827] placeholder:text-slate-400 transition-colors focus:border-[#0F172A] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-fullname" className="block text-[13.5px] font-semibold text-[#111827]">
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-fullname"
            type="text"
            required
            placeholder="e.g. Tariq Mahmood"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1 text-[12.5px] text-rose-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-[13.5px] font-semibold text-[#111827]">
            Phone Number <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            placeholder="03XX-XXXXXXX"
            value={form.phoneNumber}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            className={inputBase}
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-[12.5px] text-rose-600">{errors.phoneNumber}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-[13.5px] font-semibold text-[#111827]">
            Email <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputBase}
          />
          {errors.email && <p className="mt-1 text-[12.5px] text-rose-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-business" className="block text-[13.5px] font-semibold text-[#111827]">
            Business Name
          </label>
          <input
            id="contact-business"
            type="text"
            placeholder="Company / Individual / Freelancer"
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className="block text-[13.5px] font-semibold text-[#111827]">
          Service Required <span className="text-rose-600">*</span>
        </label>
        <select
          id="contact-service"
          value={form.serviceRequired}
          onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
          className={inputBase}
        >
          <optgroup label="International &amp; Outsourced Services">
            {internationalServices.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Local &amp; Statutory Practice">
            {statutoryServices.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-[13.5px] font-semibold text-[#111827]">
          Message <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          placeholder="Tell us about your tax, accounting, audit, or SECP compliance requirements..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={inputBase}
        />
        {errors.message && <p className="mt-1 text-[12.5px] text-rose-600">{errors.message}</p>}
      </div>

      <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[12.5px] text-[#475569]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
        <span>
          Privacy Notice: {siteConfig.brandName} treats all client inquiries and financial details with strict professional confidentiality.
        </span>
      </div>

      <button
        type="submit"
        className="btn-corporate-primary w-full rounded-lg px-6 py-3.5 text-[15px] font-semibold"
      >
        Submit Inquiry
      </button>
    </form>
  );
}
