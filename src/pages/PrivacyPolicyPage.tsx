import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { siteConfig } from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Pretty Spa, Ambala"
        description="Read how Pretty Spa handles appointment enquiry details submitted through our website or WhatsApp booking flow."
        path="/privacy-policy"
      />

      <PageHero
        eyebrow="Legal Information"
        title="Privacy Policy"
        description="How Pretty Spa approaches visitor privacy and appointment enquiry information."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="py-16 sm:py-24">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl space-y-10 rounded-3xl border border-beige-border bg-surface p-8 text-sm leading-relaxed text-charcoal-muted shadow-card sm:p-12">
            <div>
              <p className="text-xs uppercase tracking-luxury text-champagne-dark">
                Last updated: Template Notice — Review before launch
              </p>
              <h2 className="mt-3 font-serif text-3xl text-charcoal">1. Information You Share</h2>
              <p className="mt-3">
                This website does not require user accounts and does not collect online payment card
                details. When you use our appointment enquiry form, the name, phone number, service
                preference, date, time, and optional notes you enter are formatted directly in your
                browser into a WhatsApp message link.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">2. How Enquiries Are Handled</h2>
              <p className="mt-3">
                When you choose to send that message via WhatsApp or contact {siteConfig.brandName}{' '}
                directly by phone or email, your contact details are used solely to respond to your
                appointment request, confirm availability, and communicate regarding your visit in{' '}
                {siteConfig.city}, {siteConfig.state}.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">3. Third-Party Services</h2>
              <p className="mt-3">
                Clicking WhatsApp opens WhatsApp LLC’s platform, which is governed by its own
                privacy policy. Once an embedded Google Map is configured by the business owner,
                Google Maps may process standard technical data when that map loads.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">4. Cookies &amp; Analytics</h2>
              <p className="mt-3">
                This starter site does not install third-party advertising trackers or marketing
                cookies. If analytics tools are added later, this Privacy Policy should be updated
                accordingly before deployment.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-charcoal">5. Contact Regarding Privacy</h2>
              <p className="mt-3">
                For questions regarding personal information shared during booking enquiries, please
                reach out to {siteConfig.brandName}, {siteConfig.shortLocation}, at{' '}
                {siteConfig.emailDisplay}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
