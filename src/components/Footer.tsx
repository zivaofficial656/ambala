import { Link } from 'react-router-dom';
import { Clock, Instagram, Facebook, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../config/siteConfig';
import { spaServices } from '../data/services';
import { getTelHref, getWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();
  const telHref = getTelHref();
  const whatsappUrl = getWhatsAppUrl();

  const socialItems = [
    { label: 'Instagram', url: siteConfig.socialLinks.instagram, Icon: Instagram },
    { label: 'Facebook', url: siteConfig.socialLinks.facebook, Icon: Facebook },
    { label: 'YouTube', url: siteConfig.socialLinks.youtube, Icon: Youtube },
  ];

  return (
    <footer className="border-t border-beige-border bg-beige-soft text-charcoal">
      <div className="container-luxury py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="footer" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-charcoal-muted">
              A calm luxury spa and wellness sanctuary in {siteConfig.shortLocation}, dedicated to
              unhurried moments, thoughtful hospitality, and restorative massage therapies.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige-border bg-surface text-champagne-deep transition-colors hover:border-champagne-dark hover:bg-champagne hover:text-charcoal"
                aria-label="Message Pretty Spa on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              {socialItems.map(({ label, url, Icon }) =>
                url ? (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige-border bg-surface text-charcoal transition-colors hover:border-champagne-dark hover:text-champagne-deep"
                    aria-label={`Pretty Spa on ${label}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    key={label}
                    title={`${label} link can be added in siteConfig.ts`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-beige-border/70 bg-surface/60 text-charcoal-soft"
                    aria-label={`${label} (coming soon)`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-charcoal-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-champagne-deep">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-champagne-deep">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/spa-services" className="transition-colors hover:text-champagne-deep">
                  Spa Services
                </Link>
              </li>
              <li>
                <Link to="/massage-services" className="transition-colors hover:text-champagne-deep">
                  Massage Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-champagne-deep">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-champagne-deep">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
              Treatments
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-3 text-sm text-charcoal-muted">
              {spaServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/massage-services#${service.slug}`}
                    className="transition-colors hover:text-champagne-deep"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-luxury text-champagne-dark">
              Visit &amp; Enquiries
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-charcoal-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <span>{siteConfig.shortLocation}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                {telHref ? (
                  <a href={telHref} className="transition-colors hover:text-champagne-deep">
                    {siteConfig.phoneDisplay}
                  </a>
                ) : (
                  <span>
                    {siteConfig.phoneDisplay}{' '}
                    <span className="block text-xs text-charcoal-soft">(Configurable placeholder)</span>
                  </span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <span>{siteConfig.emailDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div className="space-y-1 text-xs leading-relaxed">
                  {siteConfig.hours.map((entry) => (
                    <p key={entry.days}>
                      <strong className="font-medium text-charcoal">{entry.days}:</strong>{' '}
                      {entry.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-beige-border pt-7 text-xs text-charcoal-soft sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.brandName}, {siteConfig.city}, {siteConfig.state}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-champagne-deep">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-champagne-deep">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
