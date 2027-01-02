import Link from 'next/link';

import CTA from '../../components/CTA';
import FAQSection from '../../components/FAQSection';
import Section from '../../components/Section';
import { serviceAreas, slugifyPlace } from '../../data/serviceAreas';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: `Car and Bike Rental Service Areas | Goa`,
    description:
      'See Raza Selfdrive car and bike rental service areas across North and South Goa, including all major towns, beaches, talukas, and transport hubs.',
    keywords: ['self drive car in North Goa', 'self drive car in South Goa', 'car rental areas Goa'],
    canonicalPath: '/service-areas',
  });
}

function PlaceCard({ place }) {
  const slug = slugifyPlace(place);
  return (
    <Link
      href={`/service-areas/${slug}`}
      className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-brand-ink shadow-soft hover:border-brand-primary"
    >
      {place}
    </Link>
  );
}

export default function ServiceAreasPage() {
  return (
    <div>
      <Section
        title="Service Areas"
        as="h1"
        breadcrumbPath="/service-areas"
        subtitle="Raza Selfdrive provides car and bike rental service across all of North Goa and South Goa. Select a town, beach, taluka, or nearby area to see booking information and coordinate pickup for your dates."
      >
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-brand-ink">North Goa</h2>
            <div className="mt-4 grid gap-3">
              {serviceAreas.northGoa.map((p) => (
                <PlaceCard key={p} place={p} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-brand-ink">South Goa</h2>
            <div className="mt-4 grid gap-3">
              {serviceAreas.southGoa.map((p) => (
                <PlaceCard key={p} place={p} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <CTA
            title="Book a vehicle anywhere in Goa"
            description="Browse rental options and pickup areas across Goa."
            primaryHref="/contact"
            primaryLabel="View Booking Information"
          />
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">Service area FAQs</h2>
          <div className="mt-4">
            <FAQSection
              items={[
                {
                  q: 'Which places are confirmed service areas?',
                  a: 'We cover the complete North Goa and South Goa regions, including all listed towns, beaches, villages, transport hubs, and nearby areas.',
                },
                {
                  q: 'How do I confirm a pickup point?',
                  a: 'Contact Raza Selfdrive with your travel dates and preferred area to coordinate the vehicle handover and confirm availability.',
                },
              ]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
