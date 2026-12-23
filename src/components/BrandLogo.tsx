import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  onClick?: () => void;
}

export function BrandLogo({ variant = 'header', onClick }: BrandLogoProps) {
  const sizeClass =
    variant === 'footer'
      ? 'h-20 w-auto sm:h-24 lg:h-28'
      : 'h-14 w-auto sm:h-16';

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center focus-visible:outline-champagne-dark"
      aria-label="Pretty Spa — Home"
    >
      <picture className="inline-flex items-center">
        <source srcSet="/images/prity-spa-ambala-logo.webp" type="image/webp" />
        <img
          src="/images/prity-spa-ambala-logo.png"
          alt="Prity Spa Ambala"
          width={600}
          height={338}
          decoding="async"
          className={`${sizeClass} max-w-full object-contain object-left`}
        />
      </picture>
    </Link>
  );
}
