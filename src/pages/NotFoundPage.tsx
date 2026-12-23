import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { getTelHref } from '../utils/whatsapp';

export function NotFoundPage() {
  const telHref = getTelHref();

  return (
    <>
      <SeoHead
        title="Page Not Found | Pretty Spa, Ambala"
        description="The page you requested could not be found. Return to Pretty Spa Ambala to explore treatments, gallery, and booking details."
        path="/404"
        noIndex
      />
      <section className="py-24 sm:py-32">
        <div className="container-luxury">
          <div className="mx-auto max-w-2xl rounded-[2rem] border border-beige-border bg-surface p-10 text-center shadow-card sm:p-14">
            <span className="eyebrow justify-center">Error 404</span>
            <h1 className="mt-4 font-serif text-4xl text-charcoal sm:text-5xl">
              Page Not Found
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
              The page you are looking for may have moved or no longer exists. Explore our spa
              services or return to the homepage to arrange your visit.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link to="/" className="btn-primary px-8 py-4">
                Back to Home
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/spa-services" className="btn-secondary px-8 py-4">
                Explore Services
              </Link>
              {telHref && (
                <a href={telHref} className="btn-outline-gold px-7 py-3.5">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
