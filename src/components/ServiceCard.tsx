import { ArrowUpRight } from 'lucide-react';
import type { SpaService } from '../data/services';

interface ServiceCardProps {
  service: SpaService;
  onLearnMore: (service: SpaService) => void;
}

const categoryLabel: Record<SpaService['category'], string> = {
  classic: 'Classic Relaxation',
  therapeutic: 'Therapeutic & Stretch',
  ritual: 'Sensory Ritual',
  couple: 'Couple Suite',
};

export function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
  return (
    <article className="group hairline-card flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:border-champagne/70 hover:shadow-hover">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige-soft">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          width={service.imageWidth}
          height={service.imageHeight}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="text-[11px] font-medium uppercase tracking-luxury text-champagne-dark">
          {categoryLabel[service.category]}
        </span>
        <h3 className="mt-2 font-serif text-2xl leading-snug text-charcoal sm:text-[26px]">
          {service.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">
          {service.shortDescription}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-beige pt-5">
          <span className="text-xs text-charcoal-soft">{service.pressureLevel}</span>
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-editorial text-champagne-deep transition-colors hover:text-charcoal"
          >
            Learn More
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
