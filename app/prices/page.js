import Section from '../../components/Section';
import FAQSection from '../../components/FAQSection';
import { rentalFAQs } from '../../data/rentalInfo';
import { getVehiclePrice, vehicles } from '../../data/vehicles';
import { buildMetadata } from '../../lib/seo';

export function generateMetadata() {
  return buildMetadata({
    title: 'Car and Bike Rental Prices in Goa | Raza',
    description:
      'Compare real daily starting rates for Raza Selfdrive cars and bikes in Goa. Monthly rentals are available by quote; confirm availability for your dates.',
    keywords: [
      'car rental prices Goa',
      'cheap self drive car Goa',
      'monthly car rental Goa',
      'bike rental price Goa',
    ],
    canonicalPath: '/prices',
  });
}

export default function PricesPage() {
  return (
    <div>
      <Section
        title="Car and bike rental prices in Goa"
        as="h1"
        breadcrumbPath="/prices"
        subtitle="If you are comparing a cheap self-drive car in Goa, this table shows the current starting price per day for every catalog vehicle. Monthly rentals are available by quote, and no monthly amount is calculated or displayed. Contact us with your dates to confirm availability and final booking details."
      >
        <div className="overflow-x-auto rounded-3xl border border-black/5 bg-white shadow-soft">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">Starting daily rental prices for cars and bikes in Goa</caption>
            <thead className="bg-black/5 text-brand-ink">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Vehicle</th>
                <th scope="col" className="px-5 py-4 font-semibold">Type</th>
                <th scope="col" className="px-5 py-4 text-right font-semibold">Starting rate per day</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="border-t border-black/5">
                  <th scope="row" className="px-5 py-4 font-medium text-brand-ink">{vehicle.name}</th>
                  <td className="px-5 py-4 capitalize text-black/70">{vehicle.type}</td>
                  <td className="px-5 py-4 text-right font-semibold text-brand-primary">
                    ₹{getVehiclePrice(vehicle).toLocaleString('en-IN')}/day
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-sm leading-6 text-black/70">
          Monthly rentals are available by quote. Contact us with the vehicle and rental dates to request monthly pricing.
        </p>

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">Rental and booking FAQs</h2>
          <div className="mt-4">
            <FAQSection items={rentalFAQs} />
          </div>
        </div>
      </Section>
    </div>
  );
}
