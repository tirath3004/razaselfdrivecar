import Link from 'next/link';

import CTA from '../../components/CTA';
import FAQSection from '../../components/FAQSection';
import Section from '../../components/Section';
import VehicleCard from '../../components/VehicleCard';
import { rentalFAQs } from '../../data/rentalInfo';
import { getVehiclesByType } from '../../data/vehicles';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Self-Drive Car Rental Goa | Raza Selfdrive',
    description:
      'Compare Raza Selfdrive cars for Goa trips, review daily starting rates, and contact us to confirm dates, vehicle availability, and pickup details.',
    keywords: ['self drive car rental Goa', 'car on rent in Goa', 'self drive cars North Goa'],
    canonicalPath: '/self-drive',
  });
}

export default function SelfDrivePage() {
  const cars = getVehiclesByType('car');

  return (
    <div>
      <Section
        title="Self drive car rental Goa"
        as="h1"
        breadcrumbPath="/self-drive"
        subtitle="Self-drive car rental gives you a car to travel around Goa on your own itinerary. Raza Selfdrive lists the cars shown below with a starting daily rate for each model, serves selected areas in North and South Goa, and offers monthly rentals by quote. Contact us to confirm the vehicle and dates."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-brand-ink">How booking works</h2>
            <div className="mt-4 grid gap-3 text-sm text-black/70">
              <div className="rounded-2xl bg-black/5 p-4">
                <div className="font-semibold text-brand-ink">1. Share dates & pickup</div>
                <div className="mt-1">Send your travel dates and one of the confirmed service areas.</div>
              </div>
              <div className="rounded-2xl bg-black/5 p-4">
                <div className="font-semibold text-brand-ink">2. Choose your car</div>
                <div className="mt-1">Choose from the listed car models and tell us your preference.</div>
              </div>
              <div className="rounded-2xl bg-black/5 p-4">
                <div className="font-semibold text-brand-ink">3. Confirm & ride</div>
                <div className="mt-1">Contact us to confirm availability, final price, and handover details.</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-brand-ink">Planning a Goa self-drive trip</h2>
            <p className="mt-3 text-sm leading-6 text-black/70">
              Share your pickup area and travel dates when asking about a car. Airport pickup or delivery is available at
              Dabolim and Mopa; contact us to coordinate the handover. Review the published daily rates before booking;
              monthly rentals are available by quote.
            </p>
            <div className="mt-5 grid gap-3">
              <Link className="rounded-2xl bg-black/5 px-4 py-3 text-sm font-semibold hover:bg-black/10" href="/car-rental-in-calangute">
                Car rental in Calangute
              </Link>
              <Link className="rounded-2xl bg-black/5 px-4 py-3 text-sm font-semibold hover:bg-black/10" href="/car-rental-in-baga">
                Car rental in Baga
              </Link>
              <Link className="rounded-2xl bg-black/5 px-4 py-3 text-sm font-semibold hover:bg-black/10" href="/car-rental-near-goa-airport">
                Car rental near Goa airport
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-brand-ink">Cars available for self-drive</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-black/70">
            The cards below reuse the current car catalog and its listed starting daily rates. They do not include bikes;
            for each car, confirm availability for your dates and pickup area before making plans.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} priority={index < 2} />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-brand-ink">Self-drive rental FAQs</h2>
          <div className="mt-4">
            <FAQSection items={rentalFAQs} />
          </div>
        </div>

        <div className="mt-10">
          <CTA
            title="Ask about a self-drive car"
            description="Message us with your dates, pickup area, and preferred car. We’ll confirm availability and booking details."
          />
        </div>
      </Section>
    </div>
  );
}
