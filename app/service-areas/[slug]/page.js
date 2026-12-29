import Link from 'next/link';

import CTA from '../../../components/CTA';
import FAQSection from '../../../components/FAQSection';
import Section from '../../../components/Section';
import { allServiceAreas, serviceAreas, slugifyPlace } from '../../../data/serviceAreas';
import { buildMetadata } from '../../../lib/seo';

function placeFromSlug(slug) {
  const all = allServiceAreas();
  return all.find((p) => slugifyPlace(p) === slug) || null;
}

export function generateStaticParams() {
  return allServiceAreas().map((p) => ({ slug: slugifyPlace(p) }));
}

export function generateMetadata({ params }) {
  const place = placeFromSlug(params.slug);
  const keyword = place ? `Service area: ${place}` : 'Service Areas in Goa';

  return buildMetadata({
    title: `${keyword} | Raza Selfdrive`,
    description:
      place
        ? `See car and bike rental information for ${place}, Goa. Review listed starting rates and contact Raza Selfdrive to coordinate pickup for your dates.`
        : 'See confirmed Raza Selfdrive service areas in North Goa, South Goa, Panaji, Margao, Vasco, Calangute, Baga, Candolim, and Anjuna.',
    keywords: place
      ? [
          'Car rental in Goa',
          'Bike rental in Goa',
          'Self drive car rental Goa',
          `Car rental in ${place}`,
          `Bike rental in ${place}`,
        ]
      : ['Car rental in Goa', 'Bike rental in Goa'],
    canonicalPath: `/service-areas/${params.slug}`,
  });
}

export default function ServiceAreaSlugPage({ params }) {
  const place = placeFromSlug(params.slug);

  if (!place) {
    return (
      <div>
        <Section title="Service area not found" subtitle="Please go back and select a valid place.">
          <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/service-areas">
            View all service areas
          </Link>
        </Section>
      </div>
    );
  }

  const isNorth = serviceAreas.northGoa.includes(place);
  const regionLabel = isNorth ? 'North Goa' : 'South Goa';

  return (
    <div>
      <Section
        title={`Car and bike rental in ${place}`}
        as="h1"
        breadcrumbPath={`/service-areas/${params.slug}`}
        subtitle={`Raza Selfdrive lists car and bike rentals for ${place}, a confirmed service area in ${regionLabel}. Compare the daily starting rates in the vehicle catalog, then contact us with your dates and pickup point to confirm availability and handover details.`}
      >
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-black/5 bg-white p-6 text-sm leading-7 text-black/70 shadow-soft md:p-10">
            <h2 className="text-lg font-semibold text-brand-ink">How booking works</h2>
            <ol className="mt-4 grid list-decimal gap-2 pl-5">
              <li>Share your dates and pickup area ({place}).</li>
              <li>Tell us car/bike preference and passenger count.</li>
              <li>Review vehicle options and pricing information for your preferred dates.</li>
            </ol>

            <h3 className="mt-8 text-base font-semibold text-brand-ink">Useful links</h3>
            <div className="mt-3 grid gap-2">
              <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/cars">
                View cars
              </Link>
              <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/bikes">
                View bikes
              </Link>
              <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/service-areas">
                All service areas
              </Link>
            </div>
          </div>

          <div>
            <CTA
              title={`Explore vehicle options near ${place}`}
              description="Review vehicle options and pickup information for your preferred dates."
              primaryHref="/contact"
              primaryLabel="View Booking Information"
            />

            <div className="mt-8">
              <h2 className="text-xl font-semibold text-brand-ink">FAQs</h2>
              <div className="mt-4">
                <FAQSection
                  items={[
                    {
                      q: `Do you provide car rental in ${place}?`,
                      a: `Yes. We provide car rental options across Goa, including ${place}.`,
                    },
                    {
                      q: `Do you offer bike rental in ${place}?`,
                      a: `Yes. We offer bike rental in Goa and can support pickup around ${place} depending on availability.`,
                    },
                    {
                      q: 'How fast is booking confirmation?',
                      a: 'Review the available vehicle options and booking information on the Contact page.',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
