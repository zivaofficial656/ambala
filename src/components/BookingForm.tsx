import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { spaServices } from '../data/services';
import { isConfiguredPhone, isConfiguredWhatsApp, siteConfig } from '../config/siteConfig';
import { buildWhatsAppMessage, getTelHref, getWhatsAppUrl } from '../utils/whatsapp';

interface BookingFormProps {
  defaultService?: string;
  compact?: boolean;
}

interface FormState {
  name: string;
  phone: string;
  service: string;
  guests: string;
  date: string;
  time: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

const timeSlots = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
  '07:30 PM',
];

function getLocalDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingForm({ defaultService = '', compact = false }: BookingFormProps) {
  const today = useMemo(() => getLocalDateString(), []);
  const matchedDefaultService = useMemo(
    () =>
      spaServices.find((s) => s.name.toLowerCase() === defaultService.trim().toLowerCase())?.name ||
      spaServices[0].name,
    [defaultService],
  );
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: matchedDefaultService,
    guests: '1 Guest',
    date: '',
    time: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: matchedDefaultService }));
      setSubmittedUrl(null);
    }
  }, [defaultService, matchedDefaultService]);

  const telHref = getTelHref();
  const hasRealWhatsApp = isConfiguredWhatsApp();
  const hasRealPhone = isConfiguredPhone();

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.service) {
      next.service = 'Please select a treatment.';
    }
    if (!form.date) {
      next.date = 'Please choose your preferred date.';
    } else if (form.date < today) {
      next.date = 'Please select today or a future date.';
    }
    if (!form.time) {
      next.time = 'Please choose your preferred time.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const url = getWhatsAppUrl(form);
    setSubmittedUrl(url);
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (popup) popup.opener = null;
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppMessage(form));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl border border-beige-border bg-surface shadow-card ${
        compact ? 'p-6 sm:p-8' : 'p-7 sm:p-10'
      }`}
    >
      <div className="mb-7">
        <span className="eyebrow">Appointment Enquiry</span>
        <h3 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
          Reserve Your Quiet Moment
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
          No advance payment is collected online. Submit your preferences to open a pre-filled
          WhatsApp booking enquiry with our team.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor="booking-name" className="mb-2 block text-xs font-medium uppercase tracking-editorial text-charcoal">
            Full Name *
          </label>
          <input
            id="booking-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="input-luxury"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'booking-name-error' : undefined}
          />
          {errors.name && (
            <p id="booking-name-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="booking-phone" className="mb-2 block text-xs font-medium uppercase tracking-editorial text-charcoal">
            Phone Number *
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 98765 43210"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className="input-luxury"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
          />
          {errors.phone && (
            <p id="booking-phone-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Service */}
        <div>
          <label htmlFor="booking-service" className="mb-2 block text-xs font-medium uppercase tracking-editorial text-charcoal">
            Preferred Service *
          </label>
          <select
            id="booking-service"
            value={form.service}
            onChange={(e) => update('service', e.target.value)}
            className="input-luxury"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'booking-service-error' : undefined}
          >
            {spaServices.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="booking-service-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.service}
            </p>
          )}
        </div>

        {/* Guests */}
        <div>
          <label htmlFor="booking-guests" className="mb-2 block text-xs font-medium uppercase tracking-editorial text-charcoal">
            Guests
          </label>
          <select
            id="booking-guests"
            value={form.guests}
            onChange={(e) => update('guests', e.target.value)}
            className="input-luxury"
          >
            <option value="1 Guest">1 Guest (Private Room)</option>
            <option value="2 Guests (Couple Suite)">2 Guests (Couple Suite)</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label htmlFor="booking-date" className="mb-2 block text-xs font-medium uppercase tracking-editorial text-charcoal">
            Preferred Date *
          </label>
          <input
            id="booking-date"
            type="date"
            min={today}
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className="input-luxury"
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'booking-date-error' : undefined}
          />
          {errors.date && (
            <p id="booking-date-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.date}
            </p>
          )}
        </div>

        {/* Time */}
        <div>
          <label htmlFor="booking-time" className="mb-2 block text-xs font-medium uppercase tracking-editorial text-charcoal">
            Preferred Time *
          </label>
          <select
            id="booking-time"
            value={form.time}
            onChange={(e) => update('time', e.target.value)}
            className="input-luxury"
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? 'booking-time-error' : undefined}
          >
            <option value="">Select a preferred slot</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && (
            <p id="booking-time-error" role="alert" className="mt-1.5 text-xs text-red-700">
              {errors.time}
            </p>
          )}
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label htmlFor="booking-notes" className="mb-2 block text-xs font-medium uppercase tracking-editorial text-charcoal">
            Preferences or Notes (Optional)
          </label>
          <textarea
            id="booking-notes"
            rows={3}
            placeholder="Preferred pressure, aroma note, or timing flexibility..."
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            className="input-luxury resize-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-primary flex-1 py-4">
          <MessageCircle className="h-4 w-4" />
          Send Booking via WhatsApp
        </button>
        {telHref ? (
          <a href={telHref} className="btn-secondary py-4">
            <Phone className="h-4 w-4" />
            Call {siteConfig.phoneDisplay}
          </a>
        ) : (
          <span
            className="btn-secondary cursor-default py-4 text-charcoal-muted"
            title="Set phoneDial in src/config/siteConfig.ts to enable click-to-call"
          >
            <Phone className="h-4 w-4 text-champagne-dark" />
            {siteConfig.phoneDisplay}
          </span>
        )}
      </div>

      {!hasRealWhatsApp && (
        <p className="mt-4 rounded-xl border border-beige-border bg-beige-soft/70 px-4 py-3 text-xs leading-relaxed text-charcoal-muted">
          <strong className="font-medium text-charcoal">Configuration note:</strong> Official
          WhatsApp number and phone number are placeholders in{' '}
          <code className="rounded bg-surface px-1 py-0.5 text-[11px]">src/config/siteConfig.ts</code>
          . Submitting opens WhatsApp with your pre-filled enquiry text so no stranger is messaged.
          {!hasRealPhone && ' Update phoneDial to activate click-to-call.'}
        </p>
      )}

      {submittedUrl && (
        <div className="mt-5 rounded-2xl border border-champagne/60 bg-ivory p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-champagne-dark" />
            <div className="text-sm text-charcoal">
              <p className="font-medium">Your booking enquiry is ready on WhatsApp.</p>
              <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                If a new tab didn’t open automatically, use the direct link below or copy the message.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium uppercase tracking-editorial text-champagne-deep underline underline-offset-4 hover:text-charcoal"
                >
                  Open WhatsApp Enquiry
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="text-xs font-medium uppercase tracking-editorial text-charcoal-muted underline underline-offset-4 hover:text-charcoal"
                >
                  {copied ? 'Copied!' : 'Copy Message'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
