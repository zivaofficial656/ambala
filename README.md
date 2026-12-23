# Pretty Spa — Luxury Spa Website (Ambala, Haryana)

A modern, responsive React.js + TypeScript + Tailwind CSS website crafted for **Pretty Spa**, a luxury spa and wellness centre in Ambala, Haryana, India.

## Tech Stack
- **React 18** + **Vite 6** + **TypeScript**
- **Tailwind CSS** (custom warm ivory, white, champagne gold, deep charcoal, and soft beige palette)
- **React Router DOM v6** with lazy-loaded route code splitting
- **Lucide React** icons

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## Before Going Live — Important Configuration

All configurable business details live in **`src/config/siteConfig.ts`**. Replace every placeholder before launching:

- `siteUrl` — your live domain (also update `public/sitemap.xml`, `public/robots.txt`, and `index.html` canonical/schema URLs)
- `phoneDisplay` & `phoneDial` — official phone number (enables click-to-call)
- `whatsappNumber` — official WhatsApp number in international format without `+` (e.g. `9198XXXXXXXX`)
- `emailDisplay` — official business email
- `streetAddressDisplay` — confirmed Ambala street address
- `googleMapsEmbedUrl` — official Google Maps iframe embed URL
- `hours` — verified daily operating hours
- `socialLinks` — Instagram, Facebook, YouTube profile URLs

## Content Placeholders to Replace
- **Testimonials (`src/data/testimonials.ts`)**: Currently uses clearly labelled sample placeholder content. Replace with genuine, verified guest reviews when collected.
- **Photography (`public/images/`)**: Contains 20 optimized WebP spa photos (`prityspa1.webp`–`prityspa20.webp`), an optimized official logo (`Prity Spa.png` and `prity-spa-logo.webp`), and a static `1200×630` social sharing preview (`og-image.jpg`). Zero repeated images appear on the homepage.
- **Favicons & Hosting (`public/`)**: Includes `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192x192.png`, and `_redirects` for SPA deep-link routing on Netlify/Cloudflare Pages.

## Included Pages
1. `/` — Home
2. `/about` — About Us
3. `/spa-services` — Spa Services (filterable catalog + modal detail view)
4. `/massage-services` — Massage Services (detailed anchor-linked guide)
5. `/gallery` — Gallery (filterable grid + keyboard-accessible lightbox)
6. `/contact` — Contact Us & Appointment Enquiry (validated form + WhatsApp pre-filled draft)
7. `/privacy-policy` — Privacy Policy
8. `/terms-and-conditions` — Terms & Conditions
9. `*` — Styled 404 Not Found page (`noIndex`)
