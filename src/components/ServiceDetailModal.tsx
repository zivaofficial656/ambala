import { useEffect, useRef } from 'react';
import { Check, Clock, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SpaService } from '../data/services';
import { getTelHref, getWhatsAppUrl } from '../utils/whatsapp';
import { useDialogFocus } from './useDialogFocus';

interface ServiceDetailModalProps {
  service: SpaService | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useDialogFocus(Boolean(service), dialogRef, closeButtonRef);

  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const whatsappUrl = getWhatsAppUrl({ service: service.name });
  const telHref = getTelHref();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-hidden overflow-y-auto rounded-3xl border border-beige-border bg-ivory shadow-hover md:grid-cols-12"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close treatment details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige-border bg-surface/95 text-charcoal transition-colors hover:border-champagne-dark hover:bg-beige-soft"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[4/3] bg-beige-soft md:col-span-5 md:aspect-auto">
          <img
            src={service.image}
            alt={service.imageAlt}
            width={service.imageWidth}
            height={service.imageHeight}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-7">
          <div>
            <span className="eyebrow">Treatment Detail</span>
            <h2
              id="service-modal-title"
              className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl"
            >
              {service.name}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
              {service.fullDescription}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-beige-border bg-surface p-4 text-xs">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <span className="block uppercase tracking-editorial text-charcoal-soft">
                    Pressure
                  </span>
                  <span className="mt-0.5 block font-medium text-charcoal">
                    {service.pressureLevel}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <span className="block uppercase tracking-editorial text-charcoal-soft">
                    Suggested Time
                  </span>
                  <span className="mt-0.5 block font-medium text-charcoal">
                    {service.suggestedDurations.join(' · ')}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                Key Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-charcoal-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-charcoal-soft">
              <strong className="font-medium text-charcoal">Ideal for:</strong> {service.idealFor}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-beige-border pt-6 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            {telHref && (
              <a href={telHref} className="btn-secondary flex-1">
                <Phone className="h-4 w-4 text-champagne-deep" />
                Call Now
              </a>
            )}
            <Link
              to={`/contact?service=${encodeURIComponent(service.name)}#book-appointment`}
              onClick={onClose}
              className="btn-outline-gold flex-1"
            >
              Booking Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
