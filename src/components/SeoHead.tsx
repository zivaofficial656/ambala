import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({ title, description, path, image, schema, noIndex = false }: SeoHeadProps) {
  useEffect(() => {
    const cleanBase = siteConfig.siteUrl.replace(/\/$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${cleanBase}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const imageUrl = image
      ? image.startsWith('http')
        ? image
        : `${cleanBase}${image}`
      : `${cleanBase}${siteConfig.seo.ogImage}`;
    const imageAlt = `${siteConfig.brandName} — ${title}`;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');

    // Canonical
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    // Open Graph
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', imageAlt);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', siteConfig.brandName);
    setMeta('property', 'og:locale', 'en_IN');

    // Twitter Card
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);
    setMeta('name', 'twitter:image:alt', imageAlt);

    // Dynamic page-specific JSON-LD
    const existingScript = document.getElementById('page-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const cleanup = document.getElementById('page-schema');
      if (cleanup) cleanup.remove();
    };
  }, [title, description, path, image, schema, noIndex]);

  return null;
}
