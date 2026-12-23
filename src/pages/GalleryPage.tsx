import { KeyboardEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Expand, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { galleryCategories, galleryItems, type GalleryCategory } from '../data/gallery';
import { siteConfig } from '../config/siteConfig';
import { getTelHref } from '../utils/whatsapp';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const telHref = getTelHref();

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = galleryCategories.length;
    let nextIndex = -1;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % count;
    if (e.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = count - 1;
    if (nextIndex !== -1) {
      e.preventDefault();
      setActiveCategory(galleryCategories[nextIndex].id);
      setLightboxIndex(null);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const visibleItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Gallery | Pretty Spa Interiors & Treatment Rooms, Ambala"
        description="Explore the real interiors and suites of Pretty Spa in Ambala, Haryana — luxury reception, private massage rooms, couple spa suites, jacuzzi, and steam facilities."
        path="/gallery"
        image="/images/luxury-spa-interior-ambala.webp"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: `${siteConfig.brandName} ${siteConfig.city} Gallery`,
          url: `${siteConfig.siteUrl.replace(/\/$/, '')}/gallery`,
        }}
      />

      <PageHero
        eyebrow="Sanctuary Gallery"
        title="Inside Pretty Spa, Ambala"
        description="Real photographs of our private treatment rooms, circular wellness suites, couple spa rooms, jacuzzi, steam enclosures, and welcoming reception."
        breadcrumbLabel="Gallery"
        image="/images/luxury-spa-interior-ambala.webp"
        imageAlt="Wide view of the signature couple spa suite with two massage beds, cherry blossom tree, and jacuzzi at Pretty Spa Ambala"
        imageAspect="landscape"
      />

      <section className="py-20 sm:py-24">
        <div className="container-luxury">
          {/* Filters */}
          <div className="flex flex-col justify-between gap-4 border-b border-beige-border pb-6 sm:flex-row sm:items-center">
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Filter gallery images"
            >
              {galleryCategories.map((cat, index) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`gallery-tab-${cat.id}`}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="gallery-tabpanel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setLightboxIndex(null);
                    }}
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
            <span className="shrink-0 text-xs uppercase tracking-luxury text-charcoal-soft">
              {visibleItems.length} {visibleItems.length === 1 ? 'Photo' : 'Photos'}
            </span>
          </div>

          {/* Premium Responsive Masonry Grid — Preserves Every Photo's Original Aspect Ratio */}
          <div
            id="gallery-tabpanel"
            role="tabpanel"
            aria-labelledby={`gallery-tab-${activeCategory}`}
            className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4"
          >
            {visibleItems.map((item, idx) => (
              <Reveal
                key={item.id}
                delayMs={Math.min(idx * 35, 210)}
                className="mb-6 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View full photo: ${item.title}`}
                  className="group block w-full overflow-hidden rounded-2xl border border-beige-border bg-surface text-left transition-all duration-500 hover:-translate-y-1 hover:border-champagne/80 hover:shadow-hover focus-visible:outline-champagne-dark"
                >
                  <div className="relative w-full overflow-hidden bg-beige-soft">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      width={item.width}
                      height={item.height}
                      className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-charcoal/55 text-surface opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h2 className="font-serif text-xl text-charcoal sm:text-2xl">{item.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {telHref && (
              <a href={telHref} className="btn-primary px-9 py-4">
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            )}
            <Link to="/contact#book-appointment" className="btn-secondary px-9 py-4">
              Schedule Your Visit
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
