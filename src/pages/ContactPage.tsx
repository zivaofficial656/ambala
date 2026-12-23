import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { BookingForm } from '../components/BookingForm';
import { Reveal } from '../components/Reveal';
import { isConfiguredPhone, siteConfig } from '../config/siteConfig';
import { getTelHref, getWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';
  const telHref = getTelHref();
  const whatsappUrl = getWhatsAppUrl(
    preselectedService ? { service: preselectedService } : undefined,
  );
  const hasRealPhone = isConfiguredPhone();

  return (
    <>
      <SeoHead
        title="Contact & Book Appointment | Pretty Spa, Ambala, Haryana"
        description="Book your spa or massage appointment at Pretty Spa in Ambala, Haryana. Enquire easily via WhatsApp, phone, or our online appointment enquiry form."
        path="/contact"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${siteConfig.brandName} ${siteConfig.city}`,
          url: `${siteConfig.siteUrl.replace(/\/$/, '')}/contact`,
          mainEntity: {
            '@type': 'DaySpa',
            name: siteConfig.brandName,
            address: {
              '@type': 'PostalAddress',
              addressLocality: siteConfig.city,
              addressRegion: siteConfig.state,
              addressCountry: 'IN',
            },
          },
        }}
      />

      <PageHero
        eyebrow="Contact & Bookings"
        title="Arrange Your Visit to Pretty Spa"
        description="Send an appointment enquiry for solo sessions or couple spa suites in Ambala, Haryana. We respond directly via WhatsApp or phone—no online payment required."
        breadcrumbLabel="Contact Us"
      />

      <section id="book-appointment" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-luxury grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-beige-border bg-surface p-8 shadow-card">
              <h2 className="font-serif text-3xl text-charcoal">Pretty Spa, Ambala</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                All contact details below are managed in a single configuration file (
                <code className="rounded bg-ivory px-1 py-0.5 text-xs">src/config/siteConfig.ts</code>
                ) so verified details can be updated anytime.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/60 bg-ivory text-champagne-deep">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                      Address
                    </h3>
                    <p className="mt-1 text-sm text-charcoal">{siteConfig.shortLocation}</p>
                    <p className="mt-0.5 text-xs text-charcoal-soft">
                      {siteConfig.streetAddressDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-beige pt-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/60 bg-ivory text-champagne-deep">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                      Phone
                    </h3>
                    {hasRealPhone && telHref ? (
                      <a
                        href={telHref}
                        className="mt-1 block text-sm font-medium text-charcoal hover:text-champagne-deep"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-charcoal">
                        {siteConfig.phoneDisplay}{' '}
                        <span className="block text-xs text-charcoal-soft">
                          Configurable placeholder — update phoneDial to enable click-to-call
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-beige pt-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/60 bg-ivory text-champagne-deep">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                      Email
                    </h3>
                    <p className="mt-1 text-sm text-charcoal">{siteConfig.emailDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-beige pt-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-champagne/60 bg-ivory text-champagne-deep">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="w-full">
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                      Business Hours
                    </h3>
                    <ul className="mt-2 space-y-2 text-xs text-charcoal-muted">
                      {siteConfig.hours.map((entry) => (
                        <li key={entry.days}>
                          <strong className="block font-medium text-charcoal">{entry.days}</strong>
                          <span>{entry.time}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-xs text-charcoal-soft">{siteConfig.hoursNote}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full py-4"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                {hasRealPhone && telHref && (
                  <a href={telHref} className="btn-secondary w-full py-4">
                    <Phone className="h-4 w-4" />
                    Call {siteConfig.phoneDisplay}
                  </a>
                )}
              </div>
            </div>

            {/* Map Block */}
            <div className="overflow-hidden rounded-3xl border border-beige-border bg-surface shadow-card">
              {siteConfig.googleMapsEmbedUrl ? (
                <div>
                  <iframe
                    title="Pretty Spa Location on Google Maps"
                    src={siteConfig.googleMapsEmbedUrl}
                    className="h-72 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  {siteConfig.googleMapsLinkUrl && (
                    <div className="border-t border-beige px-5 py-3 text-right">
                      <a
                        href={siteConfig.googleMapsLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium uppercase tracking-editorial text-champagne-deep underline underline-offset-4 hover:text-charcoal"
                      >
                        Open in Google Maps
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex min-h-[240px] flex-col items-center justify-center bg-beige-soft/60 p-8 text-center">
                  <MapPin className="h-7 w-7 text-champagne-dark" strokeWidth={1.5} />
                  <h3 className="mt-3 font-serif text-2xl text-charcoal">
                    Google Maps Embed Placeholder
                  </h3>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-charcoal-muted">
                    No unverified street address is displayed. Once the exact location in Ambala,
                    Haryana is ready, paste the official Google Maps embed link into{' '}
                    <code className="rounded bg-surface px-1 py-0.5">googleMapsEmbedUrl</code> in{' '}
                    <code className="rounded bg-surface px-1 py-0.5">src/config/siteConfig.ts</code>.
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <BookingForm defaultService={preselectedService} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
