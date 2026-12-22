import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { siteConfig } from '../config/siteConfig';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Pretty Spa, Ambala"
        description="General appointment, wellness etiquette, and website use terms for Pretty Spa in Ambala, Haryana."
        path="/terms-and-conditions"
      />

      <PageHero
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description="General guidelines for appointments, wellness etiquette, and use of the Pretty Spa website."
        breadcrumbLabel="Terms & Conditions"
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl space-y-10 rounded-3xl border border-beige-border bg-surface p-8 text-sm leading-relaxed text-charcoal-muted shadow-card sm:p-12">
            <div>
              <p className="text-xs uppercase tracking-luxury text-champagne-dark">
                Last updated: Template Notice — Review before launch
              </p>
              <h2 className="mt-3 font-serif text-3xl text-charcoal">
                1. Appointment Enquiries &amp; Confirmation
              </h2>
              <p className="mt-3">
                Submitting the appointment enquiry form or opening a WhatsApp draft creates an
                enquiry only. Appointments are considered confirmed once our team acknowledges your
                preferred date, time, and treatment availability.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">2. No Online Payments</h2>
              <p className="mt-3">
                {siteConfig.brandName} does not process online card or UPI checkout payments through
                this website. Applicable service charges and payment options are shared directly at
                the spa or upon enquiry confirmation.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">3. Arrival &amp; Rescheduling</h2>
              <p className="mt-3">
                Guests are kindly encouraged to arrive a few minutes prior to their scheduled
                session. If plans change, please inform us via phone or WhatsApp as early as
                possible so your slot may be adjusted.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">
                4. Wellness Disclaimer &amp; Etiquette
              </h2>
              <p className="mt-3">
                Spa and massage treatments offered at {siteConfig.brandName} are intended solely for
                general relaxation and personal wellness—they do not constitute medical diagnosis or
                clinical treatment. Please share any allergies, injuries, or sensitivities with your
                therapist before beginning a session. Guests are expected to maintain respectful,
                professional conduct throughout their visit.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">5. Website Content</h2>
              <p className="mt-3">
                Information, sample layout copy, and visual references on this website may be
                updated periodically to reflect current treatments, policies, and business hours in{' '}
                {siteConfig.shortLocation}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
