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
      <img
        src="/images/Prity%20Spa.png"
        alt="Prity Spa Ambala"
        width={1670}
        height={941}
        decoding="async"
        className={`${sizeClass} max-w-full object-contain object-left`}
      />
    </Link>
  );
}
