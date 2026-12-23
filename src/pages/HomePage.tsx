import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { Lightbox } from '../components/Lightbox';
import { BookingForm } from '../components/BookingForm';
import { spaServices, type SpaService } from '../data/services';
import { homeGalleryItems } from '../data/gallery';
import { sampleTestimonials } from '../data/testimonials';
import { whyChooseItems, type WhyChooseItem } from '../data/reasons';
import { isConfiguredPhone, siteConfig } from '../config/siteConfig';
import { getTelHref, getWhatsAppUrl } from '../utils/whatsapp';

const iconMap: Record<WhyChooseItem['iconName'], typeof Users> = {
  users: Users,
  wind: Wind,
  shield: ShieldCheck,
  bed: BedDouble,
  sparkles: Sparkles,
  calendar: CalendarCheck,
};

export function HomePage() {
  const [selectedService, setSelectedService] = useState<SpaService | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const telHref = getTelHref();
  const whatsappUrl = getWhatsAppUrl();
  const hasRealPhone = isConfiguredPhone();

  const featuredServices = useMemo(() => spaServices.filter((s) => s.featuredOnHome), []);

  const homeSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'DaySpa',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl.replace(/\/$/, '')}${siteConfig.seo.ogImage}`,
      ...(hasRealPhone ? { telephone: siteConfig.phoneDial } : {}),
      description: siteConfig.seo.defaultDescription,
      address: {
        '@type': 'PostalAddress',
        addressLocality: siteConfig.city,
        addressRegion: siteConfig.state,
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'City',
        name: 'Ambala',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Spa & Massage Treatments in Ambala',
        itemListElement: spaServices.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.name,
            description: s.shortDescription,
          },
        })),
      },
    }),
    [hasRealPhone],
  );

  return (
    <>
      <SeoHead
        title="Pretty Spa | Best Luxury Spa & Wellness Centre in Ambala, Haryana"
        description="Relax. Rejuvenate. Rediscover Yourself at Pretty Spa — a luxury spa and massage centre in Ambala, Haryana offering Swedish, Deep Tissue, Aromatherapy, Balinese, Thai, Couple Spa & Full Body Relaxation."
        path="/"
        schema={homeSchema}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-beige-border bg-ivory">
        <div className="container-luxury grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-12 lg:py-16">
          <div className="animate-fade-up lg:col-span-6">
            <span className="eyebrow">Luxury Spa in Ambala, Haryana</span>
            <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.06] tracking-tight text-charcoal sm:text-6xl xl:text-[68px]">
              Relax. Rejuvenate.{' '}
              <span className="italic text-champagne-deep">Rediscover</span> Yourself.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
              Experience peaceful moments and professional wellness treatments at Pretty Spa,
              Ambala.
            </p>
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              {telHref && (
                <a href={telHref} className="btn-primary px-8 py-4">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              )}
              <Link to="/spa-services" className="btn-secondary px-8 py-4">
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact#book-appointment" className="btn-outline-gold px-7 py-3.5">
                Book an Appointment
              </Link>
            </div>

            {/* Quiet hospitality markers */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-beige-border pt-7 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-luxury text-champagne-dark">
                  Location
                </dt>
                <dd className="mt-1 font-serif text-xl text-charcoal">Ambala, Haryana</dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-luxury text-champagne-dark">
                  Treatments
                </dt>
                <dd className="mt-1 font-serif text-xl text-charcoal">8 Curated Therapies</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-[11px] font-medium uppercase tracking-luxury text-champagne-dark">
                  Sanctuary
                </dt>
                <dd className="mt-1 font-serif text-xl text-charcoal">Private &amp; Couple Suites</dd>
              </div>
            </dl>
          </div>

          <div className="animate-fade-in lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-beige-border bg-beige-soft p-2.5 shadow-soft sm:p-3.5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/luxury-spa-interior-ambala.webp"
                  alt="Signature couple spa suite with two massage beds, cherry blossom tree, gold mirror, rain shower, and jacuzzi tub at Pretty Spa Ambala"
                  className="h-full w-full object-cover object-center"
                  width={1280}
                  height={960}
                  fetchPriority="high"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-charcoal-soft">
                <span className="uppercase tracking-editorial text-champagne-deep">
                  Pretty Spa Sanctuary
                </span>
                <span>Prior Appointment Recommended</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT PRETTY SPA */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] border border-beige-border bg-surface p-2.5 shadow-card sm:p-3.5 lg:max-w-lg">
              <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                <img
                  src="/images/round-bed-luxury-spa-room-ambala.webp"
                  alt="Serene circular spa suite with white floral tree, feather wallpaper, lounge chair, and glass shower at Pretty Spa Ambala"
                  loading="lazy"
                  decoding="async"
                  width={765}
                  height={1020}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6">
            <span className="eyebrow">About Pretty Spa</span>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl">
              A Calm Wellness Destination in Ambala, Haryana
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal-muted">
              Conceived as an unhurried retreat from daily pace, Pretty Spa brings understated
              warmth, spotless treatment suites, and thoughtful bodywork together under one quiet
              roof in Ambala.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              From gentle Swedish strokes and botanical aromatherapy to restorative full body
              massage and private couple spa sessions, every visit is guided by comfort, privacy,
              and respect for your personal pace.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-beige-border py-6 sm:grid-cols-2">
              <div>
                <p className="font-serif text-2xl text-charcoal">Unhurried Hospitality</p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                  Thoughtful consultation before every session so aroma and pressure fit you.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-charcoal">Quiet Hygiene Standards</p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                  Fresh linens, sanitized suites, and calm housekeeping between appointments.
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn-outline-gold">
                Discover Our Philosophy
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to="/massage-services" className="btn-secondary">
                Compare Massages
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR SERVICES */}
      <section className="border-y border-beige-border bg-beige-soft/50 py-20 sm:py-28">
        <div className="container-luxury">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Our Services</span>
              <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl">
                Curated Spa &amp; Body Massage Treatments
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                Thoughtfully crafted therapies for deep calm, muscle relief, and shared stillness at
                our massage centre in Ambala.
              </p>
            </div>
            <Link to="/spa-services" className="btn-outline-gold shrink-0">
              View All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.id} delayMs={Math.min(idx * 50, 250)}>
                <ServiceCard service={service} onLearnMore={setSelectedService} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE PRETTY SPA */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Why Choose Pretty Spa</span>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl">
              Designed Around Peace, Hygiene &amp; Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Every detail—from room temperature and soft lighting to fresh cotton linens—is
              arranged to make your wellness visit effortless.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseItems.map((item, idx) => {
              const Icon = iconMap[item.iconName];
              return (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <div className="hairline-card h-full p-8 hover:border-champagne/70 hover:shadow-soft">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-champagne/60 bg-ivory text-champagne-deep">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-6 font-serif text-2xl text-charcoal">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. GALLERY PREVIEW */}
      <section className="border-y border-beige-border bg-surface py-20 sm:py-28">
        <div className="container-luxury">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Gallery</span>
              <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl">
                Spaces Shaped for Stillness
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                Warm ivory tones, natural travertine, soft lighting, and peaceful treatment rooms.
              </p>
            </div>
            <Link to="/gallery" className="btn-outline-gold shrink-0">
              Explore Full Gallery
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeGalleryItems.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 50}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group block w-full overflow-hidden rounded-2xl border border-beige-border bg-ivory text-left transition-all duration-500 hover:border-champagne/70 hover:shadow-soft focus-visible:outline-champagne-dark"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-beige-soft">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      width={item.width}
                      height={item.height}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <div>
                      <h3 className="font-serif text-xl text-charcoal">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-charcoal-soft">{item.caption}</p>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-charcoal-soft">
            Actual interior photography of Pretty Spa, Ambala, Haryana.
          </p>
        </div>
      </section>

      {/* 6. TESTIMONIALS (CLEARLY LABELLED SAMPLE CONTENT) */}
      <section className="py-20 sm:py-28">
        <div className="container-luxury">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Guest Reflections · Sample</span>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl">
              Voices of Calm
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
              The cards below contain clearly labelled <strong className="font-medium text-charcoal">sample placeholder copy</strong>{' '}
              — not verified customer reviews. Genuine guest testimonials will replace them once collected.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {sampleTestimonials.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-champagne/80 bg-surface p-7">
                  <div>
                    <span className="inline-flex items-center rounded-full border border-beige-border bg-beige-soft px-3 py-1 text-[10px] font-medium uppercase tracking-luxury text-champagne-deep">
                      Sample Content Only
                    </span>
                    <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-charcoal">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-beige pt-4">
                    <span className="block text-xs font-semibold uppercase tracking-editorial text-charcoal">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-charcoal-soft">{item.context}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT & BOOKING SECTION */}
      <section
        id="book-appointment"
        className="border-t border-beige-border bg-beige-soft/50 py-20 sm:py-28"
      >
        <div className="container-luxury grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Visit Pretty Spa</span>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] text-charcoal sm:text-5xl">
              Begin Your Visit in Ambala
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal-muted">
              Reach out directly via WhatsApp, phone, or the appointment enquiry form to check
              availability for solo treatments or couple spa sessions.
            </p>

            <div className="mt-8 space-y-5 rounded-3xl border border-beige-border bg-surface p-7">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" />
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                    Location
                  </h3>
                  <p className="mt-1 text-sm text-charcoal">
                    {siteConfig.brandName} · {siteConfig.shortLocation}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal-soft">
                    {siteConfig.streetAddressDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-beige pt-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" />
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                    Phone
                  </h3>
                  {telHref ? (
                    <a
                      href={telHref}
                      className="mt-1 block text-sm font-medium text-charcoal hover:text-champagne-deep"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-charcoal">
                      {siteConfig.phoneDisplay}{' '}
                      <span className="text-xs text-charcoal-soft">(Placeholder)</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-beige pt-5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-champagne-dark" />
                <div className="w-full">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
                    Business Hours
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-charcoal-muted">
                    {siteConfig.hours.map((entry) => (
                      <li key={entry.days} className="flex flex-col sm:flex-row sm:justify-between">
                        <span className="font-medium text-charcoal">{entry.days}</span>
                        <span>{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-beige pt-5 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Booking
                </a>
                {hasRealPhone && telHref ? (
                  <a href={telHref} className="btn-secondary flex-1">
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                ) : (
                  <Link to="/contact" className="btn-secondary flex-1">
                    Contact Details
                  </Link>
                )}
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="mt-6 overflow-hidden rounded-3xl border border-beige-border bg-surface">
              {siteConfig.googleMapsEmbedUrl ? (
                <div>
                  <iframe
                    title="Pretty Spa Ambala Location Map"
                    src={siteConfig.googleMapsEmbedUrl}
                    className="h-56 w-full border-0"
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
                <div className="flex h-48 flex-col items-center justify-center bg-beige-soft/60 px-6 text-center">
                  <MapPin className="h-6 w-6 text-champagne-dark" strokeWidth={1.5} />
                  <p className="mt-3 font-serif text-xl text-charcoal">
                    Google Maps Location Placeholder
                  </p>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-charcoal-soft">
                    Add your verified Google Maps embed URL in{' '}
                    <code className="rounded bg-surface px-1 py-0.5">src/config/siteConfig.ts</code>{' '}
                    once the exact Ambala street address is finalized.
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <BookingForm />
          </Reveal>
        </div>
      </section>

      <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
      <Lightbox
        items={homeGalleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
