import Link from 'next/link';

import CTA from '../../../components/CTA';
import FAQSection from '../../../components/FAQSection';
import Section from '../../../components/Section';
import { allServiceAreas, serviceAreas, slugifyPlace } from '../../../data/serviceAreas';
import { buildMetadata } from '../../../lib/seo';
import { SITE_NAME } from '../../../lib/site';

function placeFromSlug(slug) {
  const all = allServiceAreas();
  return all.find((p) => slugifyPlace(p) === slug) || null;
}

function canonicalPathForSlug(slug) {
  return slug === 'north-goa' ? '/bike-rental-in-north-goa' : `/bike-rental-in/${slug}`;
}

export function generateStaticParams() {
  return allServiceAreas().map((p) => ({ slug: slugifyPlace(p) }));
}

export function generateMetadata({ params }) {
  const place = placeFromSlug(params.slug);
  const titlePlace = place || 'Goa';
  const keyword = place ? `Bike rental in ${titlePlace}` : 'Bike rental in Goa';

  return buildMetadata({
    title: `${keyword} | Raza Selfdrive`,
    description: place
      ? `Compare scooter and bike options for ${titlePlace}, Goa. See starting daily rates and contact Raza Selfdrive to confirm availability and pickup details.`
      : `Compare scooter and bike options in Goa, review daily starting rates, and contact Raza Selfdrive to confirm booking details.`,
    keywords: place
      ? ['Bike rental in Goa', 'Bike rental near me', `Bike rental in ${titlePlace}`, `Scooty rental in ${titlePlace}`]
      : ['Bike rental in Goa', 'Bike rental near me'],
    canonicalPath: canonicalPathForSlug(params.slug),
  });
}

export default function BikeRentalInPlacePage({ params }) {
  const place = placeFromSlug(params.slug);

  if (!place) {
    return (
      <div>
        <Section title="Location not found" subtitle="Please select a valid service area.">
          <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/service-areas">
            View all service areas
          </Link>
        </Section>
      </div>
    );
  }

  const isNorth = serviceAreas.northGoa.includes(place);
  const region = isNorth ? 'North Goa' : 'South Goa';

  return (
    <div>
      <Section
        title={`Bike rental in ${place}`}
        as="h1"
        breadcrumbPath={canonicalPathForSlug(params.slug)}
        subtitle={`Raza Selfdrive lists scooters and bikes for ${place}, a confirmed service area in ${region}. Compare the published starting daily rates, then contact us with your dates and pickup point to confirm the preferred model, availability, and handover details.`}
      >
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="rounded-3xl border border-black/5 bg-white p-6 text-sm leading-7 text-black/70 shadow-soft md:p-10">
              <h2 className="text-base font-semibold text-brand-ink">Scooty rental for quick beach hopping</h2>
              <p className="mt-2">
                For short-distance routes, tight lanes and easy parking, scooters are a favourite choice in Goa. With {SITE_NAME},
                you can book bike rental in {place} and move freely between beaches, cafés and viewpoints.
              </p>
              <p className="mt-2">
                If you’re travelling light, a scooty is often faster than a car for local rides. For longer family trips,
                you can also consider <a className="text-brand-primary hover:underline" href={`/car-rental-in/${params.slug}`}>car rental in {place}</a>.
              </p>

              <h2 className="mt-8 text-base font-semibold text-brand-ink">How to book</h2>
              <p className="mt-2">
                Compare your dates, pickup area ({place}), and preferred model (Activa/Vespa etc.) with the listed
                vehicle options.
              </p>

              <h2 className="mt-8 text-base font-semibold text-brand-ink">Plan routes around {region}</h2>
              <p className="mt-2">
                Bikes are great for sunrise rides, market trips and short hops between beaches. Tell us your itinerary and we’ll guide you
                on the best option for your plan.
              </p>

              <h2 className="mt-8 text-base font-semibold text-brand-ink">Helpful internal links</h2>
              <ul className="mt-2 list-disc pl-5">
                <li>
                  <a className="text-brand-primary hover:underline" href="/bikes">All bikes</a>
                </li>
                <li>
                  <a className="text-brand-primary hover:underline" href="/service-areas">All service areas</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-1">
            <CTA
              title={`Bike rental options in ${place}`}
              description="Review vehicle options and pickup information for your preferred dates."
              primaryHref="/contact"
              primaryLabel="View Booking Information"
            />

            <div className="mt-8">
              <h3 className="text-base font-semibold text-brand-ink">FAQs</h3>
              <div className="mt-4">
                <FAQSection
                  items={[
                    {
                      q: `Do you provide bike rental in ${place}?`,
                      a: `Yes. We provide bike rental options across Goa, including ${place}.`,
                    },
                    {
                      q: 'How do I compare bike options?',
                      a: 'Review the listed scooter and bike options for your preferred area.',
                    },
                    {
                      q: `Do you cover nearby ${region} spots too?`,
                      a: 'Yes. We cover multiple locations across Goa. Use the service areas page for the full list.',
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
