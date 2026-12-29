import Link from 'next/link';

import Section from '../../components/Section';
import FAQSection from '../../components/FAQSection';
import JsonLd from '../../components/JsonLd';
import VehicleCard from '../../components/VehicleCard';
import { getVehiclesByType } from '../../data/vehicles';
import { vehicleListSchema } from '../../lib/schema';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Self-Drive Cars in Goa | Raza Selfdrive',
    description:
      'Compare self-drive cars in Goa, including Swift, Thar, automatic and 7-seat options. See current starting rates and contact us for date-specific availability.',
    keywords: [
      'Self drive car rental Goa',
      'Thar on rent in Goa',
      'automatic car rental Goa',
      '7 seater car rental Goa',
      'Swift on rent in Goa',
    ],
    canonicalPath: '/cars',
  });
}

export default function CarsPage() {
  const cars = getVehiclesByType('car');
  const faqs = [
    {
      q: 'Can I rent a Swift in Goa?',
      a: 'Yes. The catalog lists Maruti Suzuki Swift manual and automatic options with starting rates per day. Select a model in the car list and contact us with your dates to confirm availability and the final booking details.',
    },
    {
      q: 'Is a Thar available for rent in Goa?',
      a: 'The current catalog lists Mahindra Thar automatic, Mahindra Thar manual, and an older closed-roof Thar. Each listing shows its starting daily rate; contact us to check which model is available for your dates.',
    },
    {
      q: 'Do you have automatic cars for rent in Goa?',
      a: 'Yes. The car catalog includes vehicles marked automatic, including Swift, Baleno, Grand i10, Thar, Innova Crysta, and Creta options. Availability depends on your dates, so contact us with the model and rental period you prefer.',
    },
    {
      q: 'Which 7-seat cars are listed?',
      a: 'The current vehicle listings mark Ertiga (Manual), several Creta entries, Fortuner, Venue, and Toyota Innova Manual (old model) as 7-seat options. Check the vehicle cards for the published specifications and confirm the exact vehicle before booking.',
    },
  ];

  return (
    <div>
      <Section
        title="Car rental in Goa"
        as="h1"
        breadcrumbPath="/cars"
        subtitle="Raza Selfdrive lists self-drive cars for Goa, including Swift, Thar, automatic options, and vehicles marked as 7-seaters. Compare the published starting rate for each model, then contact us with your dates and pickup area to confirm availability and booking details."
      >
        <JsonLd data={vehicleListSchema(cars, '/cars')} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((v, idx) => (
            <VehicleCard key={v.id} vehicle={v} priority={idx < 2} />
          ))}
        </div>
        <p className="mt-6 text-sm text-black/70">
          <Link className="font-semibold text-brand-primary hover:underline" href="/prices">
            View the full car and bike price table
          </Link>
        </p>
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">Questions about car rentals</h2>
          <div className="mt-4">
            <FAQSection items={faqs} />
          </div>
        </div>
      </Section>
    </div>
  );
}
