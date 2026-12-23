import { MessageCircle, Phone } from 'lucide-react';
import { getTelHref, getWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const whatsappUrl = getWhatsAppUrl();
  const telHref = getTelHref();

  return (
    <>
      {/* Desktop Floating Action Pills */}
      <div className="fixed bottom-7 right-7 z-40 hidden flex-col items-end gap-3 lg:flex">
        {telHref && (
          <a
            href={telHref}
            aria-label="Call Pretty Spa now"
            className="group inline-flex items-center gap-2.5 rounded-full border border-beige-border bg-surface px-5 py-3 text-xs font-medium uppercase tracking-editorial text-charcoal shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:bg-beige-soft hover:shadow-hover"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne/20 text-champagne-deep transition-colors group-hover:bg-champagne/35">
              <Phone className="h-4 w-4" />
            </span>
            <span>Call Now</span>
          </a>
        )}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book on WhatsApp with Pretty Spa"
          className="group inline-flex items-center gap-2.5 rounded-full border border-champagne bg-surface px-5 py-3 text-xs font-medium uppercase tracking-editorial text-charcoal shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-champagne hover:shadow-hover"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne/25 text-champagne-deep transition-colors group-hover:bg-surface/80">
            <MessageCircle className="h-4 w-4" />
          </span>
          <span>WhatsApp Book</span>
        </a>
      </div>

      {/* Mobile & Tablet Fixed Bottom Action Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-beige-border bg-ivory/95 px-4 py-2.5 shadow-[0_-8px_28px_-14px_rgba(41,41,41,0.16)] backdrop-blur-md lg:hidden"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className={`mx-auto grid max-w-lg gap-3 ${telHref ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {telHref && (
            <a
              href={telHref}
              aria-label="Call Pretty Spa now"
              className="btn-secondary py-3 text-[11px]"
            >
              <Phone className="h-4 w-4 text-champagne-deep" />
              Call Now
            </a>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book on WhatsApp with Pretty Spa"
            className="btn-primary py-3 text-[11px]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
