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
      'See the confirmed Raza Selfdrive service areas in North Goa, South Goa, Panaji, Margao, Vasco, Calangute, Baga, Candolim, and Anjuna.',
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
        subtitle="Raza Selfdrive lists service across North Goa and South Goa, including Panaji, Margao, Vasco, Calangute, Baga, Candolim, and Anjuna. Select a region or town to see vehicle options and local booking information; contact us to coordinate the exact pickup point for your dates."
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
                  a: 'The confirmed list includes North Goa, South Goa, Panaji, Calangute, Baga, Candolim, Anjuna, Margao, and Vasco.',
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
