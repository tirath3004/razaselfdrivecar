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
    title: 'Bike and Scooter Rental in Goa | Raza Selfdrive',
    description:
      'Compare scooters and bikes for rent in Goa, including Activa, Vespa and Fascino. See daily starting rates and ask us to confirm availability for your dates.',
    keywords: ['bike on rent in Goa', 'scooter rental Goa', 'bike rental in Goa'],
    canonicalPath: '/bikes',
  });
}

export default function BikesPage() {
  const bikes = getVehiclesByType('bike');
  const faqs = [
    {
      q: 'Can I rent a scooter in Goa?',
      a: 'Yes. The catalog lists scooters and bikes including Activa, Vespa, Fascino, Dio, TVS, and Aprilia. Each card shows its starting daily rate; contact us with your travel dates to check availability.',
    },
    {
      q: 'How much does a bike rental cost per day?',
      a: 'The current bike listings show starting daily rates from ₹400 to ₹600, depending on the listed model. Use the price table for each vehicle’s displayed rate and contact us to confirm the price for your dates.',
    },
  ];

  return (
    <div>
      <Section
        title="Bike rental in Goa"
        as="h1"
        breadcrumbPath="/bikes"
        subtitle="Raza Selfdrive lists scooters and bikes for Goa travel, with a starting daily price shown on every vehicle card. Compare the models, then contact us with your dates and preferred pickup area to confirm availability and booking details."
      >
        <JsonLd data={vehicleListSchema(bikes, '/bikes')} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {bikes.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
        <p className="mt-6 text-sm text-black/70">
          <Link className="font-semibold text-brand-primary hover:underline" href="/prices">
            View the full car and bike price table
          </Link>
        </p>
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">Scooter rental questions</h2>
          <div className="mt-4">
            <FAQSection items={faqs} />
          </div>
        </div>
      </Section>
    </div>
  );
}
