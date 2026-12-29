import LocationContent from '../../components/LocationContent';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Car Rental in Calangute | Raza Selfdrive',
    description:
      'Compare self-drive cars for Calangute, Goa. Review daily starting rates and contact Raza Selfdrive to confirm availability and pickup arrangements.',
    keywords: [
      'Car rental in Calangute',
      'Self drive car rental Goa',
      'Car rental in Goa',
      'Self drive cars in North Goa',
      'Car rental in Baga',
      'Car rental in Candolim',
    ],
    canonicalPath: '/car-rental-in-calangute',
  });
}

export default function CarRentalInCalangutePage() {
  return (
    <LocationContent
      locationName="Calangute"
      primaryKeyword="Car rental in Calangute"
      canonicalPath="/car-rental-in-calangute"
      intro="Raza Selfdrive lists self-drive cars for Calangute, a confirmed service area in North Goa. Compare the published starting daily prices on the Cars page, then contact us with your dates and preferred pickup point to confirm the available model and handover details for your trip."
      internalLinks={[
        { href: '/cars', label: 'View Cars' },
        { href: '/self-drive', label: 'Self Drive' },
        { href: '/car-rental-in-baga', label: 'Baga' },
        { href: '/car-rental-in-candolim', label: 'Candolim' },
        { href: '/car-rental-near-goa-airport', label: 'Goa Airport' },
        { href: '/contact', label: 'Contact' },
      ]}
      paragraphs={[
        <div key="p1">
          <h3 className="text-base font-semibold text-brand-ink">Why choose a self drive car in Calangute?</h3>
          <p className="mt-2">
            Calangute is one of the most connected hubs in North Goa. From here, you can plan early-morning beach runs,
            late-night dinner drives, and day trips to forts and viewpoints without waiting for taxis. With a self drive
            car rental in Calangute, you keep full control over timing, stops and route — ideal if you want to cover more
            than one beach in a day.
          </p>
          <p className="mt-2">
            Calangute also sits perfectly between popular areas like Baga and Candolim, which means you can easily pick up
            your vehicle and reach your stay quickly. Many travellers prefer driving themselves because it feels safer,
            more private, and more comfortable for luggage, shopping, and family travel.
          </p>
        </div>,
        <div key="p2">
          <h3 className="text-base font-semibold text-brand-ink">Car rental in Calangute for couples, families and groups</h3>
          <p className="mt-2">
            Different trips need different cars. Couples usually choose compact cars for easy parking near the beach
            stretch, cafés and markets. Families often prefer a comfortable hatchback or a larger vehicle when travelling
            with kids, beach bags and extra luggage. If you’re a group of friends planning multiple stops, a spacious
            option makes the ride smoother and helps you stay together.
          </p>
          <p className="mt-2">
            Consider your passenger count, luggage estimate, and trip style (short city rides vs full North Goa
            sightseeing) when selecting a vehicle.
          </p>
        </div>,
        <div key="p3">
          <h3 className="text-base font-semibold text-brand-ink">Best places to visit from Calangute</h3>
          <p className="mt-2">
            With a car rental in Calangute, it’s easy to plan a flexible itinerary. Start with Calangute Beach in the
            morning, then head towards Baga for water sports and lively evenings. Candolim offers a calmer vibe and is a
            great stop for sunset drives. If you want a longer loop, you can add Panaji city, scenic coastal roads, and
            local viewpoints.
          </p>
          <p className="mt-2">
            A self drive car also helps if you prefer exploring hidden cafés, less crowded beaches, and local markets.
            You can stop when you want, take breaks, and return to your hotel on your schedule — not based on driver
            availability.
          </p>
        </div>,
        <div key="p4">
          <h3 className="text-base font-semibold text-brand-ink">Booking process for car rental in Calangute</h3>
          <p className="mt-2">
            We keep booking straightforward. Share your dates, preferred pickup location, and the type of car you want.
            If you’re not sure, just tell us your budget range and passenger count. We’ll respond with the best available
            options, confirm the final price, and guide you through the next steps.
          </p>
          <p className="mt-2">
            To avoid last-minute shortage during peak season, it’s smart to book early — especially if you need an
            automatic or you’re arriving during weekend rush.
          </p>
        </div>,
        <div key="p5">
          <h3 className="text-base font-semibold text-brand-ink">Manual vs Automatic cars in Calangute</h3>
          <p className="mt-2">
            Many travellers ask whether they should book a manual or automatic car in Goa. If you’re comfortable with
            manual and want value, manual options can be a great fit. If you prefer a smoother drive in traffic or you’re
            doing frequent short rides between Calangute, Baga and Candolim, automatic can feel more relaxed. Tell us
            your preference and we’ll suggest what’s available.
          </p>
        </div>,
        <div key="p6">
          <h3 className="text-base font-semibold text-brand-ink">Nearby service areas and internal routing</h3>
          <p className="mt-2">
            If Calangute is your base, you might also want quick pickup in nearby hotspots. Use these pages to compare
            what fits your itinerary:
          </p>
          <ul className="mt-2 grid list-disc gap-2 pl-5">
            <li>
              Need nightlife access? Check <a className="text-brand-primary hover:underline" href="/car-rental-in-baga">car rental in Baga</a>.
            </li>
            <li>
              Prefer a calmer stay? See <a className="text-brand-primary hover:underline" href="/car-rental-in-candolim">car rental in Candolim</a>.
            </li>
            <li>
              Flying in? Consider <a className="text-brand-primary hover:underline" href="/car-rental-near-goa-airport">car rental near Goa airport</a>.
            </li>
          </ul>
        </div>,
        <div key="p7">
          <h3 className="text-base font-semibold text-brand-ink">Bike rental alternative for quick beach rides</h3>
          <p className="mt-2">
            For solo travellers or quick hops around the beach belt, a scooter can be faster for parking and narrow
            lanes. If you want that option too, explore our <a className="text-brand-primary hover:underline" href="/bikes">bike rental in Goa</a> page
            and compare the available vehicle options.
          </p>
        </div>,
      ]}
      faqs={[
        {
          q: 'How do I book car rental in Calangute?',
          a: 'Review the available vehicle options and pickup information for Calangute on this site.',
        },
        {
          q: 'Do you provide self drive cars in Calangute?',
          a: 'Yes, we provide self drive cars for Calangute and nearby North Goa areas. Contact us for the closest pickup option.',
        },
        {
          q: 'Is Calangute good for staying in North Goa?',
          a: 'Yes. Calangute is central, close to Baga and Candolim, and works well for both sightseeing and nightlife.',
        },
        {
          q: 'Can I choose manual or automatic?',
          a: 'Yes. Share your preference and we’ll suggest available options and confirm pricing.',
        },
      ]}
    />
  );
}
