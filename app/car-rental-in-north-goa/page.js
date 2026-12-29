import LocationContent from '../../components/LocationContent';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Self-Drive Cars in North Goa | Raza',
    description:
      'Compare self-drive car options for North Goa, including confirmed service areas Calangute, Baga, Candolim, Anjuna, and Panaji.',
    keywords: ['self drive car in North Goa', 'self drive car rental Goa'],
    canonicalPath: '/car-rental-in-north-goa',
  });
}

export default function CarRentalInNorthGoaPage() {
  return (
    <LocationContent
      locationName="North Goa"
      primaryKeyword="Self drive cars in North Goa"
      canonicalPath="/car-rental-in-north-goa"
      intro="Raza Selfdrive lists self-drive cars for North Goa, with confirmed service areas in Anjuna, Baga, Calangute, Candolim, and Panaji. Compare the published starting daily rates on the Cars page, then contact us with your dates and pickup point to confirm the vehicle and handover details."
      internalLinks={[
        { href: '/cars', label: 'View Cars' },
        { href: '/self-drive', label: 'Self Drive' },
        { href: '/car-rental-in-calangute', label: 'Calangute' },
        { href: '/car-rental-in-baga', label: 'Baga' },
        { href: '/car-rental-in-candolim', label: 'Candolim' },
        { href: '/contact', label: 'Contact' },
      ]}
      paragraphs={[
        <div key="ng1">
          <h3 className="text-base font-semibold text-brand-ink">Why self drive is a great fit for North Goa</h3>
          <p className="mt-2">
            With many attractions spread out across the beach belt, self drive car rental in North Goa gives you freedom
            to explore without waiting for drivers or negotiating multiple rides. It’s ideal for families and groups who
            want privacy and AC comfort.
          </p>
        </div>,
        <div key="ng2">
          <h3 className="text-base font-semibold text-brand-ink">Best pickup areas</h3>
          <p className="mt-2">
            The most common pickup areas are Calangute, Baga and Candolim. If you’re flying in, you can also use our
            <a className="text-brand-primary hover:underline" href="/car-rental-near-goa-airport"> airport page</a> to plan ahead.
          </p>
        </div>,
        <div key="ng3">
          <h3 className="text-base font-semibold text-brand-ink">How to book quickly</h3>
          <p className="mt-2">
            Compare your dates, pickup area, passenger count, and manual/automatic preference against the listed vehicle
            options.
          </p>
        </div>,
      ]}
      faqs={[
        {
          q: 'Do you provide self drive cars in North Goa?',
          a: 'Yes. We provide self drive car rental options for North Goa. Contact us to confirm availability.',
        },
        {
          q: 'Which areas are covered?',
          a: 'Confirmed North Goa service areas are Anjuna, Baga, Calangute, Candolim, and Panaji. Contact us to coordinate the exact pickup point.',
        },
        {
          q: 'Can I book online?',
          a: 'Review the available vehicle options and booking information on the Contact page.',
        },
        {
          q: 'Is automatic available?',
          a: 'Availability depends on dates. Share your preference and we’ll suggest the best available option.',
        },
      ]}
    />
  );
}
