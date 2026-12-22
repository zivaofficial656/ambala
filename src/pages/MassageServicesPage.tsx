import { Link } from 'react-router-dom';
import { Check, Clock, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { spaServices } from '../data/services';
import { getTelHref, getWhatsAppUrl } from '../utils/whatsapp';

export function MassageServicesPage() {
  const telHref = getTelHref();

  return (
    <>
      <SeoHead
        title="Massage Services in Ambala | Full Body, Couple & Deep Tissue Massage"
        description="Discover professional massage therapies at Pretty Spa, Ambala: Swedish, Deep Tissue, Aromatherapy, Balinese, Thai, Head & Shoulder, Couple Spa, and Full Body Relaxation."
        path="/massage-services"
        image="/images/prityspa3.webp"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: 'Massage Therapy',
          provider: {
            '@type': 'DaySpa',
            name: 'Pretty Spa',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Ambala',
              addressRegion: 'Haryana',
              addressCountry: 'IN',
            },
          },
          areaServed: 'Ambala, Haryana',
        }}
      />

      <PageHero
        eyebrow="Massage Centre in Ambala"
        title="Body Massage & Restorative Therapies"
        description="Detailed guide to every massage style offered at Pretty Spa—helping you choose the ideal rhythm, pressure, and session duration before you book."
        breadcrumbLabel="Massage Services"
        image="/images/prityspa3.webp"
        imageAlt="Private couple massage therapy suite with twin beds and warm pendant lamps at Pretty Spa Ambala"
        imageAspect="landscape"
      />

      {/* Quick Anchor Navigation */}
      <div className="border-b border-beige-border bg-surface">
        <div className="container-luxury flex gap-2 overflow-x-auto py-4">
          {spaServices.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="shrink-0 rounded-full border border-beige-border bg-ivory px-4 py-2 text-xs font-medium text-charcoal-muted transition-colors hover:border-champagne-dark hover:text-charcoal"
            >
              {service.name}
            </a>
          ))}
        </div>
      </div>

      {/* Alternating Editorial Service Sections */}
      <section className="py-16 sm:py-24">
        <div className="container-luxury space-y-20 sm:space-y-28">
          {spaServices.map((service, index) => {
            const reversed = index % 2 === 1;
            const whatsappUrl = getWhatsAppUrl({ service: service.name });

            return (
              <Reveal key={service.id}>
                <article
                  id={service.slug}
                  className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <div
                      className={`mx-auto overflow-hidden rounded-[2rem] border border-beige-border bg-surface p-2.5 shadow-card sm:p-3 ${
                        service.slug === 'couple-massage' ? '' : 'max-w-md lg:max-w-lg'
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden rounded-[1.5rem] bg-beige-soft ${
                          service.slug === 'couple-massage' ? 'aspect-[4/3]' : 'aspect-[4/5]'
                        }`}
                      >
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          decoding="async"
                          width={service.slug === 'couple-massage' ? 1280 : 765}
                          height={service.slug === 'couple-massage' ? 960 : 1020}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    <span className="eyebrow">0{index + 1} · Massage Therapy</span>
                    <h2 className="mt-3 font-serif text-4xl text-charcoal sm:text-[42px]">
                      {service.name}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                      {service.fullDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-4 text-xs">
                      <span className="inline-flex items-center gap-2 rounded-full border border-beige-border bg-surface px-4 py-2 text-charcoal">
                        <Sparkles className="h-3.5 w-3.5 text-champagne-dark" />
                        Pressure: <strong className="font-medium">{service.pressureLevel}</strong>
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-beige-border bg-surface px-4 py-2 text-charcoal">
                        <Clock className="h-3.5 w-3.5 text-champagne-dark" />
                        {service.suggestedDurations.join(' / ')}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-2.5 border-y border-beige-border py-5">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-charcoal-muted"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-xs text-charcoal-soft">
                      <strong className="font-medium text-charcoal">Ideal for:</strong>{' '}
                      {service.idealFor}
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Book {service.name}
                      </a>
                      {telHref && (
                        <a href={telHref} className="btn-secondary">
                          <Phone className="h-4 w-4 text-champagne-deep" />
                          Call Now
                        </a>
                      )}
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.name)}#book-appointment`}
                        className="btn-outline-gold"
                      >
                        Use Enquiry Form
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
