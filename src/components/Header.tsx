import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getTelHref, getWhatsAppUrl } from '../utils/whatsapp';

const serviceSubLinks = [
  { to: '/spa-services', label: 'Spa Services', note: 'Curated treatments & rituals' },
  { to: '/massage-services', label: 'Massage Services', note: 'Swedish, Deep Tissue, Thai & more' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const telHref = getTelHref();
  const whatsappUrl = getWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (servicesOpen && dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [servicesOpen, mobileOpen]);

  const isServicesActive =
    location.pathname === '/spa-services' || location.pathname === '/massage-services';

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-xs font-medium uppercase tracking-editorial transition-colors duration-200 ${
      isActive ? 'text-champagne-deep' : 'text-charcoal hover:text-champagne-dark'
    } after:absolute after:bottom-0 after:left-0 after:h-px after:bg-champagne after:transition-all after:duration-300 ${
      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-beige-border bg-ivory/95 shadow-card backdrop-blur-md'
          : 'border-b border-transparent bg-ivory/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-luxury flex h-20 items-center justify-between">
        <BrandLogo onClick={() => setMobileOpen(false)} />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              className={`relative inline-flex items-center gap-1 py-1 text-xs font-medium uppercase tracking-editorial transition-colors duration-200 ${
                isServicesActive ? 'text-champagne-deep' : 'text-charcoal hover:text-champagne-dark'
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              role="menu"
              className={`absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4 transition-all duration-200 ${
                servicesOpen
                  ? 'visible pointer-events-auto translate-y-0 opacity-100'
                  : 'invisible pointer-events-none -translate-y-1 opacity-0'
              }`}
            >
              <div className="rounded-2xl border border-beige-border bg-surface p-2 shadow-soft">
                {serviceSubLinks.map((item) => (
                  <Link
                    key={item.to}
                    role="menuitem"
                    to={item.to}
                    className="block rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-beige-soft"
                  >
                    <span className="block font-serif text-lg text-charcoal">{item.label}</span>
                    <span className="block text-xs text-charcoal-muted">{item.note}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <NavLink to="/gallery" className={navLinkClass}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {telHref && (
            <a
              href={telHref}
              className="btn-secondary px-5 py-3"
              aria-label="Call Pretty Spa now"
            >
              <Phone className="h-3.5 w-3.5 text-champagne-deep" />
              Call Now
            </a>
          )}
          <Link to="/contact#book-appointment" className="btn-primary px-6 py-3">
            Book Appointment
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-beige-border bg-surface text-charcoal transition-colors hover:border-champagne-dark lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-x-0 top-20 z-30 h-[calc(100vh-5rem)] overflow-y-auto bg-ivory transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'visible pointer-events-auto translate-y-0 opacity-100'
            : 'invisible pointer-events-none -translate-y-4 opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav
          className="container-luxury flex min-h-full flex-col justify-between py-10"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col divide-y divide-beige-border border-y border-beige-border">
            <Link
              to="/"
              className="py-5 font-serif text-3xl text-charcoal transition-colors hover:text-champagne-dark"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="py-5 font-serif text-3xl text-charcoal transition-colors hover:text-champagne-dark"
            >
              About Us
            </Link>
            <div className="py-5">
              <span className="block text-xs font-medium uppercase tracking-luxury text-champagne-dark">
                Services
              </span>
              <div className="mt-3 flex flex-col gap-3 pl-2">
                <Link
                  to="/spa-services"
                  className="font-serif text-2xl text-charcoal transition-colors hover:text-champagne-dark"
                >
                  Spa Services
                </Link>
                <Link
                  to="/massage-services"
                  className="font-serif text-2xl text-charcoal transition-colors hover:text-champagne-dark"
                >
                  Massage Services
                </Link>
              </div>
            </div>
            <Link
              to="/gallery"
              className="py-5 font-serif text-3xl text-charcoal transition-colors hover:text-champagne-dark"
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="py-5 font-serif text-3xl text-charcoal transition-colors hover:text-champagne-dark"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-3 pb-16">
            <div className="grid grid-cols-2 gap-3">
              {telHref && (
                <a href={telHref} className="btn-secondary w-full py-3.5">
                  <Phone className="h-4 w-4 text-champagne-deep" />
                  Call Now
                </a>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full py-3.5"
              >
                <MessageCircle className="h-4 w-4 text-champagne-deep" />
                WhatsApp
              </a>
            </div>
            <Link to="/contact#book-appointment" className="btn-primary w-full py-4">
              Book Appointment
            </Link>
            <div className="flex items-center justify-center gap-6 pt-1 text-xs text-charcoal-muted">
              <Link to="/privacy-policy" className="hover:text-champagne-dark">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-champagne-dark">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
