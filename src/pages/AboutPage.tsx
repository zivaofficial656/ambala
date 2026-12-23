import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Phone, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { whyChooseItems } from '../data/reasons';
import { siteConfig } from '../config/siteConfig';
import { getTelHref } from '../utils/whatsapp';

const pillars = [
  {
    icon: Sun,
    title: 'Calm by Design',
    text: 'Every room embraces warm ivory surfaces, natural wood tones, soft diffused daylight, and quiet acoustics so relaxation begins the moment you arrive.',
  },
  {
    icon: ShieldCheck,
    title: 'Cleanliness Without Compromise',
    text: 'Freshly laundered linens, thoughtfully maintained treatment beds, and calm housekeeping protocols keep every sanctuary room spotless.',
  },
  {
    icon: Heart,
    title: 'Respectful, Personal Care',
    text: 'Before each session, therapists invite your preferences for pressure, focus areas, and botanical aromas so nothing feels rushed or generic.',
  },
  {
    icon: Sparkles,
    title: 'Rooted in Ambala',
    text: 'Created for residents, couples, and visitors seeking an understated, trustworthy wellness centre in Ambala, Haryana.',
  },
];

export function AboutPage() {
  const telHref = getTelHref();

  return (
    <>
      <SeoHead
        title="About Pretty Spa | Wellness Centre in Ambala, Haryana"
        description="Learn about Pretty Spa — a welcoming luxury spa and wellness sanctuary in Ambala, Haryana focused on peaceful ambience, hygiene, and personalized massage therapies."
        path="/about"
        image="/images/round-bed-luxury-spa-room-ambala.webp"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${siteConfig.brandName}`,
          url: `${siteConfig.siteUrl.replace(/\/$/, '')}/about`,
          about: {
            '@type': 'DaySpa',
            name: siteConfig.brandName,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Ambala',
              addressRegion: 'Haryana',
              addressCountry: 'IN',
            },
          },
        }}
      />

      <PageHero
        eyebrow="About Us"
        title="Understated Calm in the Heart of Ambala"
        description="Pretty Spa was envisioned as a quiet, dignified sanctuary where thoughtful touch, spotless surroundings, and serene interiors come together for genuine rest."
        breadcrumbLabel="About Us"
        image="/images/round-bed-luxury-spa-room-ambala.webp"
        imageAlt="Serene circular bed spa suite with white floral tree and glass shower inside Pretty Spa Ambala"
        imageAspect="portrait"
      />

      <section className="py-20 sm:py-24">
        <div className="container-luxury grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow">Our Philosophy</span>
            <h2 className="mt-4 font-serif text-4xl leading-[1.12] text-charcoal sm:text-5xl">
              True Luxury Is Unhurried Quiet
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal-muted">
              Modern days leave very little room for stillness. At Pretty Spa, we believe a spa in
              Ambala Haryana should feel like stepping into a gentler rhythm—free from visual noise,
              harsh lighting, or rushed schedules.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Our curated treatment menu focuses on timeless, well-understood wellness therapies:
              Swedish Massage, Deep Tissue work, Aromatherapy, Balinese and Thai traditions, Head
              &amp; Shoulder ease, Couple Suites, and Full Body Relaxation.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/spa-services" className="btn-primary">
                Explore Spa Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact#book-appointment" className="btn-secondary">
                Enquire Now
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="hairline-card p-6 hover:border-champagne/70">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/60 bg-ivory text-champagne-deep">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 font-serif text-2xl text-charcoal">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">{text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-y border-beige-border bg-beige-soft/50 py-20 sm:py-24">
        <div className="container-luxury">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Our Commitments</span>
            <h2 className="mt-4 font-serif text-4xl text-charcoal sm:text-5xl">
              What You Can Expect Every Visit
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseItems.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 40}>
                <div className="h-full rounded-2xl border border-beige-border bg-surface p-7">
                  <span className="font-serif text-3xl text-champagne">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-charcoal">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          <Reveal className="rounded-[2rem] border border-beige-border bg-surface p-10 text-center shadow-card sm:p-14">
            <span className="eyebrow justify-center">Plan Your Visit</span>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl text-charcoal sm:text-5xl">
              Ready to Pause at Pretty Spa, Ambala?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-charcoal-muted">
              Appointments are welcomed via our quick enquiry form or direct WhatsApp coordination.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              {telHref && (
                <a href={telHref} className="btn-primary px-8 py-4">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              )}
              <Link to="/contact#book-appointment" className="btn-secondary px-8 py-4">
                Book an Appointment
              </Link>
              <Link to="/gallery" className="btn-outline-gold px-8 py-4">
                Tour Our Gallery
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
