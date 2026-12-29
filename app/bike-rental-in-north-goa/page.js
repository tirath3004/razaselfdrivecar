import LocationContent from '../../components/LocationContent';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Bike Rental in North Goa | Raza Selfdrive',
    description:
      'Compare scooters and bikes for North Goa travel. Review daily starting rates and contact Raza Selfdrive to confirm availability and pickup arrangements.',
    keywords: ['bike rental North Goa', 'bike on rent in Goa', 'scooter rental Goa'],
    canonicalPath: '/bike-rental-in-north-goa',
  });
}

export default function BikeRentalInNorthGoaPage() {
  return (
    <LocationContent
      locationName="North Goa"
      primaryKeyword="Bike rental in North Goa"
      canonicalPath="/bike-rental-in-north-goa"
      intro="Raza Selfdrive lists scooters and bikes for North Goa, with service areas in Anjuna, Baga, Calangute, Candolim, and Panaji. Compare the published starting daily rates on the Bikes page, then contact us with your dates and pickup point to confirm the vehicle and handover details."
      internalLinks={[
        { href: '/bikes', label: 'View Bikes' },
        { href: '/cars', label: 'View Cars' },
        { href: '/car-rental-in-calangute', label: 'Calangute' },
        { href: '/car-rental-in-baga', label: 'Baga' },
        { href: '/car-rental-in-candolim', label: 'Candolim' },
        { href: '/contact', label: 'Contact' },
      ]}
      paragraphs={[
        <div key="n1">
          <h3 className="text-base font-semibold text-brand-ink">Why bikes are popular in North Goa</h3>
          <p className="mt-2">
            North Goa has many short-distance routes between beaches, cafés and markets. A scooty is often the easiest
            option for quick movement and parking. If you’re travelling light, bike rental in North Goa can be the most
            convenient way to explore.
          </p>
          <p className="mt-2">
            Bikes are also great for solo travellers and couples who want to experience the coastal breeze and stop
            frequently for photos.
          </p>
        </div>,
        <div key="n2">
          <h3 className="text-base font-semibold text-brand-ink">Calangute, Baga and Candolim connectivity</h3>
          <p className="mt-2">
            A bike gives you easy access to Calangute and Baga’s busy lanes, and Candolim’s calmer stretches. If you’re
            planning a mixed trip, you can also combine a bike for local rides with a car for longer day trips.
          </p>
        </div>,
        <div key="n3">
          <h3 className="text-base font-semibold text-brand-ink">How to book bike rental near me</h3>
          <p className="mt-2">
            Compare dates, pickup area, and preferred bike or scooty against the listed options. If you need a car instead,
            use our <a className="text-brand-primary hover:underline" href="/cars">car rental in Goa</a> page.
          </p>
        </div>,
      ]}
      faqs={[
        {
          q: 'Do you offer scooty rental in North Goa?',
          a: 'Yes. Scooter and bike options for North Goa travel are listed on the Bikes page.',
        },
        {
          q: 'Which areas are covered?',
          a: 'Confirmed North Goa service areas are Anjuna, Baga, Calangute, Candolim, and Panaji. Contact us to coordinate the exact pickup point.',
        },
        {
          q: 'Is bike rental good for beach hopping?',
          a: 'Yes. Bikes are excellent for short hops and easy parking around popular beaches.',
        },
        {
          q: 'Can I also book a self drive car?',
          a: 'Yes. If you need more comfort for longer trips, check our car rental options on the Cars page.',
        },
      ]}
    />
  );
}
