import { type FormEvent, useState } from 'react';
import { CheckCircle2, Lock, MessageCircle } from 'lucide-react';
import { internationalServices, statutoryServices } from '../data/services';
import { siteConfig } from '../data/siteConfig';

interface ConsultationFormState {
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  serviceRequired: string;
  notes: string;
  honeypot: string;
}

const initialState: ConsultationFormState = {
  name: '',
  phone: '',
  email: '',
  preferredDate: '',
  preferredTime: '',
  serviceRequired: 'International Bookkeeping',
  notes: '',
  honeypot: '',
};

const timeSlots = [
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 01:00 PM',
  '02:00 PM – 03:00 PM',
  '03:00 PM – 04:00 PM',
  '04:00 PM – 05:00 PM',
  '05:00 PM – 06:00 PM',
];

export function ConsultationForm() {
  const [form, setForm] = useState<ConsultationFormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const todayMin = new Date().toISOString().split('T')[0];

  const validate = () => {
    const nextErrors: Partial<Record<keyof ConsultationFormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s-]/g, '');
    if (!cleanPhone || !/^\+?[0-9]{10,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid contact phone number (10–15 digits).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred consultation date.';
    }
    if (!form.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.';
    }
    if (!form.serviceRequired) {
      nextErrors.serviceRequired = 'Please select a service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Anti-spam honeypot check
    if (form.honeypot.trim() !== '') {
      return;
    }
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    const whatsappSummary = encodeURIComponent(
      `Hello Clarivo Consulting, I booked a consultation.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.serviceRequired}\nPreferred Date: ${form.preferredDate} (${form.preferredTime})`
    );

    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-8 text-center animate-fade-in">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#059669] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#111827]">
          Consultation Request Confirmed
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-[#475569]">
          Thank you, <span className="font-semibold text-[#0F172A]">{form.name}</span>. Your request for{' '}
          <span className="font-semibold text-[#0F172A]">{form.serviceRequired}</span> on{' '}
          <span className="font-semibold text-[#0F172A]">{form.preferredDate}</span> ({form.preferredTime}) has been recorded. Our advisory team will confirm via phone or WhatsApp shortly.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/923394900149?text=${whatsappSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-corporate-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send Confirmation on WhatsApp</span>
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
            Book Another Slot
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
        <label htmlFor="consult-company-url">Leave this field blank</label>
        <input
          id="consult-company-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-name" className="block text-[13.5px] font-semibold text-[#111827]">
            Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="consult-name"
            type="text"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputBase}
          />
          {errors.name && <p className="mt-1 text-[12.5px] text-rose-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="consult-phone" className="block text-[13.5px] font-semibold text-[#111827]">
            Phone <span className="text-rose-600">*</span>
          </label>
          <input
            id="consult-phone"
            type="tel"
            required
            placeholder="03XX-XXXXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputBase}
          />
          {errors.phone && <p className="mt-1 text-[12.5px] text-rose-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-email" className="block text-[13.5px] font-semibold text-[#111827]">
            Email <span className="text-rose-600">*</span>
          </label>
          <input
            id="consult-email"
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
          <label htmlFor="consult-service" className="block text-[13.5px] font-semibold text-[#111827]">
            Service Required <span className="text-rose-600">*</span>
          </label>
          <select
            id="consult-service"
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
          {errors.serviceRequired && (
            <p className="mt-1 text-[12.5px] text-rose-600">{errors.serviceRequired}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-date" className="block text-[13.5px] font-semibold text-[#111827]">
            Preferred Date <span className="text-rose-600">*</span>
          </label>
          <input
            id="consult-date"
            type="date"
            min={todayMin}
            required
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className={inputBase}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-[12.5px] text-rose-600">{errors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="consult-time" className="block text-[13.5px] font-semibold text-[#111827]">
            Preferred Time <span className="text-rose-600">*</span>
          </label>
          <select
            id="consult-time"
            required
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            className={inputBase}
          >
            <option value="">Select time slot (PKT)</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1 text-[12.5px] text-rose-600">{errors.preferredTime}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="consult-notes" className="block text-[13.5px] font-semibold text-[#111827]">
          Notes
        </label>
        <textarea
          id="consult-notes"
          rows={3}
          placeholder="Briefly describe your tax, accounting, or registration requirement (online or physical preference)..."
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className={inputBase}
        />
      </div>

      <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[12.5px] text-[#475569]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
        <span>
          Strict Confidentiality Notice: All details submitted to {siteConfig.brandName} are protected and used solely to prepare for your consultation.
        </span>
      </div>

      <button
        type="submit"
        className="btn-corporate-primary w-full rounded-lg px-6 py-3.5 text-[15px] font-semibold"
      >
        Book Consultation
      </button>
    </form>
  );
}
