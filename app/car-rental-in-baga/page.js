import LocationContent from '../../components/LocationContent';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Car Rental in Baga | Raza Selfdrive',
    description:
      'Find self-drive car options for Baga, Goa. Compare daily starting rates and contact Raza Selfdrive to confirm vehicle availability and pickup details.',
    keywords: ['Car rental in Baga', 'Car rental in Goa', 'Self drive car rental Goa', 'Self drive cars in North Goa'],
    canonicalPath: '/car-rental-in-baga',
  });
}

export default function CarRentalInBagaPage() {
  return (
    <LocationContent
      locationName="Baga"
      primaryKeyword="Car rental in Baga"
      canonicalPath="/car-rental-in-baga"
      intro="Raza Selfdrive lists self-drive cars for Baga, a confirmed service area in North Goa. Compare the vehicle cards and their starting daily rates, then contact us with your travel dates and pickup point to confirm availability, the final price, and handover details."
      internalLinks={[
        { href: '/cars', label: 'View Cars' },
        { href: '/bikes', label: 'View Bikes' },
        { href: '/car-rental-in-calangute', label: 'Calangute' },
        { href: '/car-rental-in-candolim', label: 'Candolim' },
        { href: '/contact', label: 'Contact' },
      ]}
      paragraphs={[
        <div key="b1">
          <h3 className="text-base font-semibold text-brand-ink">Baga travel made easy with self drive</h3>
          <p className="mt-2">
            Baga is ideal for travellers who want a mix of beach time and night scenes. A self drive car rental in Baga
            lets you move around comfortably, especially if you’re travelling with friends or family. You can plan
            multiple stops — beaches, restaurants, viewpoints, shopping — without negotiating rides each time.
          </p>
          <p className="mt-2">
            If you like to explore beyond the main strip, having your own car gives you privacy and the confidence to
            travel at any hour.
          </p>
        </div>,
        <div key="b2">
          <h3 className="text-base font-semibold text-brand-ink">Best day trips from Baga</h3>
          <p className="mt-2">
            From Baga, you can quickly reach Calangute for morning walks, Candolim for calmer beaches, and Panaji for a
            city-style day. Many travellers also use Baga as a base and take a longer drive to scenic routes along the
            coast.
          </p>
          <p className="mt-2">
            Since parking patterns can change depending on season, it helps to pick a car size that matches your comfort
            level.
          </p>
        </div>,
        <div key="b3">
          <h3 className="text-base font-semibold text-brand-ink">How to book car rental in Baga</h3>
          <p className="mt-2">
            Compare available cars for your dates, pickup area (Baga), and manual or automatic preference. If you’re
            landing at the airport first, you can also check our <a className="text-brand-primary hover:underline" href="/car-rental-near-goa-airport">airport page</a> for planning.
          </p>
          <p className="mt-2">
            Once we confirm availability, we’ll guide you through the next steps. For best availability during peak
            weekends, book early.
          </p>
        </div>,
        <div key="b4">
          <h3 className="text-base font-semibold text-brand-ink">Bike rental in Baga for quick moves</h3>
          <p className="mt-2">
            If you’re travelling solo or prefer easy parking, a scooter is often the fastest way to move between Baga and
            Calangute. See our <a className="text-brand-primary hover:underline" href="/bikes">bike rental in Goa</a> options.
          </p>
        </div>,
      ]}
      faqs={[
        {
          q: 'Do you offer self drive cars in Baga?',
          a: 'Yes. We offer self drive car rental for Baga and other North Goa areas. Contact us to confirm pickup options.',
        },
        {
          q: 'Is Baga close to Calangute?',
          a: 'Yes. Baga is very close to Calangute, making it easy to explore both areas with a rental vehicle.',
        },
        {
          q: 'What should I share when booking?',
          a: 'Share dates, pickup area (Baga), passenger count, and manual/automatic preference for the fastest confirmation.',
        },
        {
          q: 'How do I compare available cars?',
          a: 'Review the vehicle options and booking information on the Contact page.',
        },
      ]}
    />
  );
}
