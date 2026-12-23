import { KeyboardEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { serviceCategories, spaServices, type ServiceCategory, type SpaService } from '../data/services';
import { getTelHref } from '../utils/whatsapp';

const visitSteps = [
  {
    step: '01',
    title: 'Quiet Welcome',
    text: 'Arrive a few minutes early to settle into warm ivory surroundings and share your wellness focus.',
  },
  {
    step: '02',
    title: 'Personal Preference Check',
    text: 'Select preferred massage pressure, target zones, and gentle botanical oil aroma with your therapist.',
  },
  {
    step: '03',
    title: 'Unhurried Treatment',
    text: 'Step into a spotless, softly lit private room or couple suite tailored for calm focus.',
  },
  {
    step: '04',
    title: 'Restorative Finish',
    text: 'Take a peaceful moment after your session before stepping gently back into your day in Ambala.',
  },
];

export function SpaServicesPage() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [selectedService, setSelectedService] = useState<SpaService | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const telHref = getTelHref();

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = serviceCategories.length;
    let nextIndex = -1;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count;
    if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = count - 1;
    if (nextIndex !== -1) {
      e.preventDefault();
      setActiveCategory(serviceCategories[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const filtered =
    activeCategory === 'all'
      ? spaServices
      : spaServices.filter((s) => s.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Spa Services in Ambala | Pretty Spa Luxury Wellness Menu"
        description="Browse luxury spa services at Pretty Spa, Ambala including Full Body Relaxation, Aromatherapy, Couple Spa Suites, Balinese, Thai, Swedish & Deep Tissue treatments."
        path="/spa-services"
        image="/images/jacuzzi-steam-suite-ambala.webp"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Pretty Spa Services in Ambala',
          itemListElement: spaServices.map((s, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: s.name,
            description: s.shortDescription,
          })),
        }}
      />

      <PageHero
        eyebrow="Spa Services"
        title="Thoughtful Treatments for Rest & Balance"
        description="Explore our full menu of spa experiences crafted for residents and visitors seeking a calm luxury spa in Ambala, Haryana."
        breadcrumbLabel="Spa Services"
        image="/images/jacuzzi-steam-suite-ambala.webp"
        imageAlt="Private hydro-jet jacuzzi bathtub and marble glass steam shower suite at Pretty Spa Ambala"
        imageAspect="portrait"
      />

      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          {/* Category Filters */}
          <div
            className="flex flex-wrap items-center gap-2.5 border-b border-beige-border pb-6"
            role="tablist"
            aria-label="Filter spa treatments by category"
          >
            {serviceCategories.map((cat, index) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`service-tab-${cat.id}`}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="service-tabpanel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveCategory(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-editorial transition-all duration-200 ${
                    active
                      ? 'bg-champagne text-charcoal shadow-card'
                      : 'border border-beige-border bg-surface text-charcoal-muted hover:border-champagne-dark hover:text-charcoal'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            id="service-tabpanel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeCategory}`}
            className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filtered.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onLearnMore={setSelectedService}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/massage-services" className="btn-outline-gold">
              Read Detailed Massage Guide
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* The Experience Flow */}
      <section className="border-y border-beige-border bg-beige-soft/50 py-20 sm:py-24">
        <div className="container-luxury">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Your Visit</span>
            <h2 className="mt-4 font-serif text-4xl text-charcoal sm:text-5xl">
              How Every Appointment Flows
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visitSteps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 60}>
                <div className="h-full rounded-2xl border border-beige-border bg-surface p-7">
                  <span className="font-serif text-3xl text-champagne">{item.step}</span>
                  <h3 className="mt-4 font-serif text-2xl text-charcoal">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 rounded-3xl border border-beige-border bg-surface p-8 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h3 className="font-serif text-3xl text-charcoal">
                  Transparent Pricing on Enquiry
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  Session fees vary by treatment choice, duration, and single or couple suite
                  selection. Please reach out directly via WhatsApp or phone for current rates—no
                  online payment is required to enquire.
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-charcoal-muted">
                  <li className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-champagne-dark" /> Solo &amp; Couple Options
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-champagne-dark" /> Custom Pressure &amp; Aroma
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-champagne-dark" /> Prior Booking Recommended
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Link to="/contact#book-appointment" className="btn-primary px-8 py-4">
                  Request Rates &amp; Slots
                </Link>
                {telHref && (
                  <a href={telHref} className="btn-secondary px-8 py-3.5">
                    <Phone className="h-4 w-4 text-champagne-deep" />
                    Call Now
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
    </>
  );
}
