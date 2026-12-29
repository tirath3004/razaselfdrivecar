import LocationContent from '../../components/LocationContent';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Car Rental at Dabolim and Mopa Airports | Goa',
    description:
      'Arrange self-drive car pickup or delivery at Dabolim or Mopa airport in Goa. Contact Raza Selfdrive with your arrival details to coordinate a vehicle.',
    keywords: ['car rental Dabolim airport', 'car rental Mopa airport', 'self drive car Goa airport'],
    canonicalPath: '/car-rental-near-goa-airport',
  });
}

export default function CarRentalNearGoaAirportPage() {
  return (
    <LocationContent
      locationName="Goa Airport"
      primaryKeyword="Car rental at Dabolim and Mopa airports"
      canonicalPath="/car-rental-near-goa-airport"
      intro="Raza Selfdrive offers airport pickup or delivery for self-drive cars at both Dabolim and Mopa airports in Goa. Send your arrival time, destination, and preferred car by phone or WhatsApp so the handover can be coordinated. Contact us to confirm the vehicle, exact meeting point, and any delivery details."
      internalLinks={[
        { href: '/cars', label: 'View Cars' },
        { href: '/self-drive', label: 'Self Drive' },
        { href: '/car-rental-in-calangute', label: 'Calangute' },
        { href: '/car-rental-in-baga', label: 'Baga' },
        { href: '/car-rental-in-candolim', label: 'Candolim' },
        { href: '/contact', label: 'Contact' },
      ]}
      paragraphs={[
        <div key="a1">
          <h3 className="text-base font-semibold text-brand-ink">Dabolim airport car rental</h3>
          <p className="mt-2">
            Dabolim airport arrivals can contact Raza Selfdrive to arrange a car handover. Share your arrival time,
            destination, and chosen model so the pickup or delivery details can be confirmed before travel.
          </p>
        </div>,
        <div key="a2">
          <h3 className="text-base font-semibold text-brand-ink">Mopa airport car rental</h3>
          <p className="mt-2">
            Airport pickup or delivery is also available at Mopa. Contact us with your flight timing and service area to
            coordinate the vehicle handover. Any delivery charge or meeting-point details should be confirmed directly.
          </p>
        </div>,
        <div key="a3">
          <h3 className="text-base font-semibold text-brand-ink">How to arrange airport delivery</h3>
          <p className="mt-2">
            Review the listed car options, then send your dates, arrival time, destination, and manual or automatic
            preference. The daily rate and availability are confirmed for your chosen vehicle and dates.
          </p>
        </div>,
        <div key="a4">
          <h3 className="text-base font-semibold text-brand-ink">Internal links for planning</h3>
          <ul className="mt-2 grid list-disc gap-2 pl-5">
            <li>
              <a className="text-brand-primary hover:underline" href="/car-rental-in-calangute">Car rental in Calangute</a>
            </li>
            <li>
              <a className="text-brand-primary hover:underline" href="/car-rental-in-baga">Car rental in Baga</a>
            </li>
            <li>
              <a className="text-brand-primary hover:underline" href="/car-rental-in-candolim">Car rental in Candolim</a>
            </li>
          </ul>
        </div>,
      ]}
      faqs={[
        {
          q: 'Do you provide airport car delivery at Dabolim and Mopa?',
          a: 'Yes. Airport pickup or delivery is available at both Dabolim and Mopa. Contact us with your arrival details to coordinate the vehicle handover.',
        },
        {
          q: 'How do I arrange airport pickup or delivery?',
          a: 'Send your arrival time, destination, preferred vehicle, and travel dates by phone or WhatsApp. Contact us to confirm the handover point and any delivery details.',
        },
        {
          q: 'Are airport delivery charges listed?',
          a: 'No airport delivery charge is published on this website. Contact us to confirm any charge and the handover arrangements for your booking.',
        },
      ]}
    />
  );
}
