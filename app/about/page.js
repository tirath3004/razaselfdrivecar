import Section from '../../components/Section';
import FAQSection from '../../components/FAQSection';
import VehicleCard from '../../components/VehicleCard';
import { getVehiclesByType } from '../../data/vehicles';
import { buildMetadata } from '../../lib/seo';
import { BUSINESS } from '../../lib/site';

export function generateMetadata() {
  return buildMetadata({
    title: 'About Raza Selfdrive Car Rental Goa',
    description:
      'Learn about Raza Selfdrive Car Rental Goa, its published car and bike catalog, service areas, daily rates, and booking contact details.',
    keywords: ['About Raza Selfdrive', 'self drive car rental Goa', 'car and bike rental Goa'],
    canonicalPath: '/about',
  });
}

export default function AboutPage() {
  const featuredCars = getVehiclesByType('car').slice(0, 3);

  return (
    <div>
      <Section
        title="About Raza Selfdrive Car Rental Goa"
        as="h1"
        breadcrumbPath="/about"
        subtitle={`Raza Selfdrive Car Rental Goa lists self-drive cars and bikes for travel across ${BUSINESS.location}. Its published service areas include ${BUSINESS.serviceAreas.join(', ')}. Vehicle cards show daily starting rates, and monthly rentals are available by quote; contact us to confirm a vehicle and dates.`}
      >
        <div className="max-w-3xl text-sm leading-7 text-black/70">
          <h2 className="text-lg font-semibold text-brand-ink">Business details</h2>
          <p className="mt-2">
            The business contact number is <a className="font-semibold text-brand-primary hover:underline" href={`tel:${BUSINESS.phone}`}>{BUSINESS.phone}</a>.
            Rental hours are daily from 08:00 to 22:00. The public address provided for the website is {BUSINESS.location}.
            No customer ratings or reviews are published here.
          </p>
          <h2 className="mt-6 text-lg font-semibold text-brand-ink">Vehicle choices</h2>
          <p className="mt-2">
            Browse the car and bike catalogs to compare listed models and their daily starting rates. Cars suit longer
            trips and groups seeking enclosed travel; scooters and bikes are available for shorter local journeys. The
            vehicle cards show the current catalog details, while date-specific availability is confirmed by contact.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredCars.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">About the rental service</h2>
          <div className="mt-4">
            <FAQSection
              items={[
                {
                  q: 'What vehicles does Raza Selfdrive list?',
                  a: 'The current catalog lists cars and bikes for Goa. Browse the Cars and Bikes pages to compare models and their published starting daily rates; contact us to confirm availability for your dates.',
                },
                {
                  q: 'Which areas are served?',
                  a: `The confirmed service areas are ${BUSINESS.serviceAreas.join(', ')}. Contact us to coordinate the exact pickup point and vehicle handover.`,
                },
              ]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
