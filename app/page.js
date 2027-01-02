import Image from 'next/image';
import Link from 'next/link';

import CTA from '../components/CTA';
import FAQSection from '../components/FAQSection';
import JsonLd from '../components/JsonLd';
import Section from '../components/Section';
import VehicleCard from '../components/VehicleCard';
import { getVehiclesByType } from '../data/vehicles';
import { buildMetadata } from '../lib/seo';
import { breadcrumbSchema } from '../lib/schema';

export function generateMetadata() {
  return buildMetadata({
    title: 'Self Drive Car Rental Goa | Raza Selfdrive',
    description:
      'Book self-drive cars and bikes in Goa. Compare daily starting rates, explore confirmed service areas, and contact Raza Selfdrive to check availability.',
    keywords: [
      'Self drive car rental Goa',
      'car on rent in Goa',
      'bike on rent in Goa',
      'scooter rental Goa',
    ],
    canonicalPath: '/',
  });
}

export default function HomePage() {
  const cars = getVehiclesByType('car').slice(0, 6);
  const bikes = getVehiclesByType('bike').slice(0, 4);

  return (
    <div>
      <JsonLd data={breadcrumbSchema('/', 'Home')} />
      <section className="home-hero relative isolate -mt-16 flex min-h-[100svh] items-center overflow-hidden bg-slate-950 pt-16">
        <Image
          src="/img/misc/goa-hero.jpg"
          alt="Sandy beach with palm trees along the Goa coast"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

        <div className="container relative z-10 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              Self-drive cars &amp; bikes in Goa
            </div>
            <h1 className="mt-6 text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl">
              Goa, on your own terms.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
              Raza Selfdrive Car Rental Goa lists self-drive cars and bikes with starting daily rates for trips across
              North and South Goa. Choose a car for a longer drive or a scooter for local travel, then contact us with
              your dates and pickup area to confirm availability.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cars"
                className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-secondary"
              >
                Browse Cars
              </Link>
              <Link
                href="/bikes"
                className="inline-flex items-center justify-center rounded-xl border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Browse Bikes
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-2 text-sm text-white/80">
              <span className="mr-1 font-medium">Pickup areas:</span>
              {[
                ['Calangute', '/car-rental-in-calangute'],
                ['Baga', '/car-rental-in-baga'],
                ['Candolim', '/car-rental-in-candolim'],
                ['Dabolim Airport', '/car-rental-near-goa-airport'],
                ['Mopa Airport', '/car-rental-near-goa-airport'],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-full border border-white/25 bg-black/15 px-3 py-1.5 text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  {label}
                </Link>
              ))}
            </div>

          </div>
        </div>
      </section>

      <Section
        title="Self drive cars in North Goa"
        subtitle="Browse the current self-drive car catalog for Goa, including compact cars, automatic models, Thar variants, and vehicles marked for larger groups. Each card shows its starting daily rate and direct contact options; confirm the specific vehicle and dates before booking."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((v, idx) => (
            <VehicleCard key={v.id} vehicle={v} priority={idx < 2} />
          ))}
        </div>
        <div className="mt-7">
          <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/cars">
            See all cars
          </Link>
        </div>
      </Section>

      <Section
        title="Bike rental in Goa"
        subtitle="The bike catalog lists scooters and bikes with a starting daily rate on every card. Compare the available models for short local trips, then contact Raza Selfdrive with your dates and pickup area to confirm availability and booking details."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {bikes.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
        <div className="mt-7">
          <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/bikes">
            See all bikes
          </Link>
        </div>
      </Section>

      <div className="container">
        <CTA
          title="Explore cars and bikes in Goa"
          description="Compare current daily rates in the vehicle catalog, then contact us to confirm availability and pickup details."
          primaryHref="/contact"
          primaryLabel="View Booking Information"
        />
        <div className="mt-4 text-center">
          <Link className="text-sm font-semibold text-brand-primary hover:underline" href="/prices">
            Compare all daily rental prices
          </Link>
        </div>
      </div>

      <Section
        title="Goa vibes gallery"
        subtitle="Online placeholder images for now. Replace later with your own photos/videos in /public/img/misc."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <img
            src="https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=70"
            alt="Goa beach"
            className="h-60 w-full rounded-3xl object-cover shadow-soft"
            loading="lazy"
          />
          <img
            src="https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=1200&q=70"
            alt="Road trip"
            className="h-60 w-full rounded-3xl object-cover shadow-soft"
            loading="lazy"
          />
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=70"
            alt="Sunset"
            className="h-60 w-full rounded-3xl object-cover shadow-soft"
            loading="lazy"
          />
        </div>
      </Section>

      <Section title="FAQs" subtitle="Quick answers about rental options, service coverage and monthly quotes in Goa.">
        <FAQSection
          items={[
            {
              q: 'Do you provide self drive car rental Goa?',
              a: 'Yes. The car catalog lists self-drive vehicles with daily starting rates. Share your dates and pickup area by phone or WhatsApp to confirm availability and booking details.',
            },
            {
              q: 'Which areas do you serve?',
              a: 'We cover all of North Goa and South Goa, including all listed towns, beaches, villages, talukas, and nearby transport areas. Contact us to coordinate the pickup point for your dates.',
            },
            {
              q: 'Are monthly rentals available?',
              a: 'Yes. Monthly rentals are available by quote. Contact us with your preferred vehicle and dates; the published vehicle rates are daily starting rates.',
            },
          ]}
        />
      </Section>
    </div>
  );
}
