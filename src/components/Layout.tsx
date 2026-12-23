import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';

function PageLoader() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center bg-ivory"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-beige-border border-t-champagne" />
    </div>
  );
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory pb-[72px] text-charcoal lg:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-5 focus:py-2.5 focus:text-xs focus:font-medium focus:uppercase focus:tracking-editorial focus:text-charcoal focus:shadow-soft"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
