import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  image?: string;
  imageAlt?: string;
  imageAspect?: 'landscape' | 'portrait';
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  image,
  imageAlt,
  imageAspect = 'landscape',
}: PageHeroProps) {
  return (
    <section className="border-b border-beige-border bg-beige-soft/60">
      <div className="container-luxury py-14 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-charcoal-soft">
          <Link to="/" className="transition-colors hover:text-champagne-deep">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-charcoal">{breadcrumbLabel}</span>
        </nav>

        <div className={`grid items-center gap-10 ${image ? 'lg:grid-cols-12' : ''}`}>
          <div className={image ? 'lg:col-span-7' : 'max-w-3xl'}>
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal-muted">
              {description}
            </p>
          </div>
          {image && (
            <div
              className={`overflow-hidden rounded-3xl border border-beige-border bg-surface shadow-card lg:col-span-5 ${
                imageAspect === 'portrait' ? 'mx-auto w-full max-w-sm lg:ml-auto lg:mr-0' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden ${
                  imageAspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={image}
                  alt={imageAlt || title}
                  className="h-full w-full object-cover object-center"
                  width={imageAspect === 'portrait' ? 765 : 1280}
                  height={imageAspect === 'portrait' ? 1020 : 960}
                  fetchPriority="high"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
