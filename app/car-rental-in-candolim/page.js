import LocationContent from '../../components/LocationContent';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Car Rental in Candolim | Raza Selfdrive',
    description:
      'Compare self-drive car options in Candolim, Goa. See daily starting rates and contact Raza Selfdrive to confirm dates, vehicle availability, and pickup.',
    keywords: ['Car rental in Candolim', 'Car rental in Goa', 'Self drive car rental Goa', 'Self drive cars in North Goa'],
    canonicalPath: '/car-rental-in-candolim',
  });
}

export default function CarRentalInCandolimPage() {
  return (
    <LocationContent
      locationName="Candolim"
      primaryKeyword="Car rental in Candolim"
      canonicalPath="/car-rental-in-candolim"
      intro="Raza Selfdrive lists self-drive cars for Candolim, a confirmed North Goa service area. Compare the published daily starting prices, then contact us with your travel dates and pickup point to confirm the vehicle, final rate, and handover arrangements for your trip."
      internalLinks={[
        { href: '/cars', label: 'View Cars' },
        { href: '/self-drive', label: 'Self Drive' },
        { href: '/car-rental-in-calangute', label: 'Calangute' },
        { href: '/car-rental-in-baga', label: 'Baga' },
        { href: '/contact', label: 'Contact' },
      ]}
      paragraphs={[
        <div key="c1">
          <h3 className="text-base font-semibold text-brand-ink">Why Candolim works well with a rental car</h3>
          <p className="mt-2">
            Candolim gives you quick access to major North Goa routes while maintaining a more relaxed pace. A rental car
            helps you plan flexible evenings and explore nearby areas without depending on last-minute availability.
          </p>
          <p className="mt-2">
            Many travellers choose Candolim for a quieter stay and then drive out for activities during the day.
          </p>
        </div>,
        <div key="c2">
          <h3 className="text-base font-semibold text-brand-ink">Ideal for families and comfort-focused trips</h3>
          <p className="mt-2">
            If you’re travelling with family, a self drive car in Candolim can make everything easier — beach gear,
            children, shopping bags and sightseeing stops. You get privacy, AC comfort and the ability to stop whenever
            you want.
          </p>
        </div>,
        <div key="c3">
          <h3 className="text-base font-semibold text-brand-ink">How to book car rental in Candolim</h3>
          <p className="mt-2">
            Compare your dates and pickup area (Candolim) with the listed manual and automatic options and passenger
            capacity.
          </p>
          <p className="mt-2">
            If your itinerary includes both Candolim and Baga/Calangute, we can suggest a car that matches parking
            comfort and group size.
          </p>
        </div>,
        <div key="c4">
          <h3 className="text-base font-semibold text-brand-ink">Nearby routes</h3>
          <p className="mt-2">
            You can combine Candolim with <a className="text-brand-primary hover:underline" href="/car-rental-in-baga">Baga</a> nightlife or <a className="text-brand-primary hover:underline" href="/car-rental-in-calangute">Calangute</a> beach mornings. For flight connections, consider <a className="text-brand-primary hover:underline" href="/car-rental-near-goa-airport">car rental near Goa airport</a>.
          </p>
        </div>,
      ]}
      faqs={[
        {
          q: 'Do you provide self drive car rental in Candolim?',
          a: 'Yes. We provide self drive cars for Candolim and other North Goa pickup areas. Contact us for the closest option.',
        },
        {
          q: 'Is Candolim close to Baga and Calangute?',
          a: 'Yes. Candolim is close to both, making it easy to explore the entire beach belt with a rental vehicle.',
        },
        {
          q: 'What details should I send for booking?',
          a: 'Dates, pickup area (Candolim), passengers, and manual/automatic preference.',
        },
        {
          q: 'Can you suggest the best car for families?',
          a: 'Yes. Share passenger count and luggage estimate and we’ll recommend the best available option.',
        },
      ]}
    />
  );
}
