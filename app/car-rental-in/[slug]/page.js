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
  const staticPaths = {
    'north-goa': '/car-rental-in-north-goa',
    calangute: '/car-rental-in-calangute',
    baga: '/car-rental-in-baga',
    candolim: '/car-rental-in-candolim',
  };

  return staticPaths[slug] || `/car-rental-in/${slug}`;
}

export function generateStaticParams() {
  return allServiceAreas().map((p) => ({ slug: slugifyPlace(p) }));
}

export function generateMetadata({ params }) {
  const place = placeFromSlug(params.slug);
  const titlePlace = place || 'Goa';
  const keyword = place ? `Car rental in ${titlePlace}` : 'Car rental in Goa';

  return buildMetadata({
    title: `${keyword} | Raza Selfdrive`,
    description: place
      ? `Compare self-drive car options in ${titlePlace}, Goa. See starting daily rates and contact Raza Selfdrive to confirm availability and pickup details.`
      : `Compare self-drive car options in Goa, review starting daily rates, and contact Raza Selfdrive to confirm booking details.`,
    keywords: place
      ? [
          'Car rental in Goa',
          'Self drive car rental Goa',
          `Car rental in ${titlePlace}`,
          `Self drive car rental in ${titlePlace}`,
          'Self drive cars in North Goa',
          'Car rental near Goa airport',
        ]
      : ['Car rental in Goa', 'Self drive car rental Goa'],
    canonicalPath: canonicalPathForSlug(params.slug),
  });
}

function Paragraph({ title, children }) {
  return (
    <div>
      <h2 className="text-base font-semibold text-brand-ink">{title}</h2>
      <div className="mt-2 grid gap-3">{children}</div>
    </div>
  );
}

export default function CarRentalInPlacePage({ params }) {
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
        title={`Car rental in ${place}`}
        as="h1"
        breadcrumbPath={canonicalPathForSlug(params.slug)}
        subtitle={`Raza Selfdrive lists self-drive cars for ${place}, a confirmed service area in ${region}. Compare the published starting daily rates, then contact us with your travel dates and pickup point to confirm the vehicle, availability, and handover details.`}
      >
        <div className="grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="rounded-3xl border border-black/5 bg-white p-6 text-sm leading-7 text-black/70 shadow-soft md:p-10">
              <Paragraph title={`Self drive car rental in ${place} for sightseeing and beach trips`}>
                <p>
                  Planning a flexible Goa itinerary? A self drive car is one of the easiest ways to explore beaches,
                  cafés, viewpoints, and markets without depending on taxi availability. With {SITE_NAME}, you can book a
                  clean car and travel comfortably in and around {place}.
                </p>
                <p>
                  {place} is a great base for day routes because you can start early, avoid peak traffic, and return at
                  your own pace. This is ideal for families, couples, and groups who want privacy, luggage space, and AC
                  comfort.
                </p>
              </Paragraph>

              <div className="mt-8" />

              <Paragraph title="Why travellers choose car rental in Goa instead of multiple taxis">
                <p>
                  Goa travel often involves short hops and multiple stops. Booking a self drive car helps you avoid
                  repeated fare negotiations and gives you predictable travel comfort. It’s especially helpful during
                  weekends and peak season when ride availability fluctuates.
                </p>
                <p>
                  If you’re visiting with family, a car rental keeps everyone together and makes it easier to carry beach
                  essentials, shopping bags, and luggage.
                </p>
              </Paragraph>

              <div className="mt-8" />

              <Paragraph title={`Pickup planning for ${place}`}>
                <p>
                  Compare your dates, passenger count, pickup point in {place}, and manual or automatic preference with
                  the listed vehicle options.
                </p>
                <p>
                  If you’re arriving by flight, you can also check <a className="text-brand-primary hover:underline" href="/car-rental-near-goa-airport">car rental near Goa airport</a> for planning.
                </p>
              </Paragraph>

              <div className="mt-8" />

              <Paragraph title={`Best nearby areas to cover from ${place}`}>
                <p>
                  A self drive car makes it easy to combine popular routes in {region}. You can plan sunrise beach runs,
                  lunch stops, fort visits, and evening cafés without rushing. Tell us your plan and we’ll suggest a car
                  that fits your route and passenger count.
                </p>
                <p>
                  Want to compare other pickup pages? See <a className="text-brand-primary hover:underline" href="/service-areas">all service areas</a>.
                </p>
              </Paragraph>

              <div className="mt-8" />

              <Paragraph title="Bike rental alternative">
                <p>
                  If you’re travelling solo or want easier parking, a scooter can be a great option. Visit our{' '}
                  <a className="text-brand-primary hover:underline" href="/bikes">bike rental in Goa</a> page or book a dedicated{' '}
                  <a className="text-brand-primary hover:underline" href={`/bike-rental-in/${params.slug}`}>bike rental in {place}</a>.
                </p>
              </Paragraph>
            </div>
          </div>

          <div className="md:col-span-1">
            <CTA
              title={`Car rental options in ${place}`}
              description="Review vehicle options, pickup information, and pricing for your preferred dates."
              primaryHref="/contact"
              primaryLabel="View Booking Information"
            />

            <div className="mt-8 rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
              <h3 className="text-base font-semibold text-brand-ink">Internal links</h3>
              <div className="mt-4 grid gap-2 text-sm">
                <Link className="font-semibold text-brand-primary hover:underline" href="/cars">
                  View all cars
                </Link>
                <Link className="font-semibold text-brand-primary hover:underline" href="/self-drive">
                  Self drive info
                </Link>
                <Link className="font-semibold text-brand-primary hover:underline" href="/service-areas">
                  All service areas
                </Link>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-base font-semibold text-brand-ink">FAQs</h3>
              <div className="mt-4">
                <FAQSection
                  items={[
                    {
                      q: `Do you provide self drive car rental in ${place}?`,
                      a: `Yes. We provide self drive car rental options in Goa, including ${place}.`,
                    },
                    {
                      q: 'How do I book quickly?',
                      a: 'Review the available vehicle options and booking information on the Contact page.',
                    },
                    {
                      q: 'Do you serve nearby areas too?',
                      a: `Yes. We cover multiple locations across ${region} and Goa. Check the service areas page for the full list.`,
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
