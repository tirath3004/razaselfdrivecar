import EnquiryForm from '../../components/EnquiryForm';
import FAQSection from '../../components/FAQSection';
import Section from '../../components/Section';
import { buildMetadata } from '../../lib/seo';
import { BUSINESS } from '../../lib/site';

export function generateMetadata() {
  return buildMetadata({
    title: 'Contact Raza Selfdrive Car Rental Goa',
    description:
      'Contact Raza Selfdrive by phone or WhatsApp to ask about car and bike availability, published daily rates, airport handover, and pickup areas in Goa.',
    keywords: ['contact car rental Goa', 'Raza Selfdrive phone', 'bike rental Goa contact'],
    canonicalPath: '/contact',
  });
}

export default function ContactPage() {
  return (
    <div>
      <Section
        title="Contact & Booking"
        as="h1"
        breadcrumbPath="/contact"
        subtitle="Call or WhatsApp Raza Selfdrive to ask about a car or bike, share your dates, and confirm availability and pickup details. We cover all of North Goa and South Goa; contact us to coordinate the exact handover."
      >
        <div className="grid gap-8 md:grid-cols-2">
          {BUSINESS.whatsapp ? (
            <EnquiryForm defaultMessage="Hi! I want to book a vehicle in Goa. Please share availability and prices." />
          ) : null}

          <div className={`rounded-3xl border border-black/5 bg-white p-6 text-sm leading-7 text-black/70 shadow-soft md:p-10 ${BUSINESS.whatsapp ? '' : 'md:col-span-2'}`}>
            {BUSINESS.phone || BUSINESS.whatsapp ? (
              <>
                <h2 className="text-lg font-semibold text-brand-ink">Quick contact</h2>
                <div className="mt-4 grid gap-3">
              {BUSINESS.phone ? (
              <a
                className="rounded-2xl bg-black/5 px-4 py-3 font-semibold text-brand-ink hover:bg-black/10"
                href={`tel:${BUSINESS.phone}`}
              >
                Call: {BUSINESS.phone}
              </a>
              ) : null}
              {BUSINESS.whatsapp ? (
              <a
                className="rounded-2xl bg-black/5 px-4 py-3 font-semibold text-brand-ink hover:bg-black/10"
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp booking
              </a>
              ) : null}
                </div>
              </>
            ) : null}
            {!BUSINESS.phone && !BUSINESS.whatsapp && !BUSINESS.email ? (
              <p>Booking contact options are not currently available.</p>
            ) : null}

            <h3 className="mt-8 text-base font-semibold text-brand-ink">Service areas</h3>
            <div className="mt-2">{BUSINESS.serviceAreas.join(', ')}</div>

            <h3 className="mt-8 text-base font-semibold text-brand-ink">Address</h3>
            <div className="mt-2">{BUSINESS.location}</div>

            <h3 className="mt-8 text-base font-semibold text-brand-ink">Hours</h3>
            <div className="mt-2">Daily: {BUSINESS.openingHours.opens} - {BUSINESS.openingHours.closes}</div>
          </div>
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">Contact and booking FAQs</h2>
          <div className="mt-4">
            <FAQSection
              items={[
                {
                  q: 'How can I ask about availability?',
                  a: `Call ${BUSINESS.phone} or message us on WhatsApp with your dates, preferred vehicle, and pickup area. We will confirm availability and booking details.`,
                },
                {
                  q: 'What are the rental contact hours?',
                  a: `The listed business hours are daily from ${BUSINESS.openingHours.opens} to ${BUSINESS.openingHours.closes}.`,
                },
              ]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
