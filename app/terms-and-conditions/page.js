import Section from '../../components/Section';
import FAQSection from '../../components/FAQSection';
import { buildMetadata } from '../../lib/seo';
import { SITE_NAME } from '../../lib/site';

export function generateMetadata() {
  return buildMetadata({
    title: `Terms and Conditions | ${SITE_NAME}`,
    description:
      'Read Raza Selfdrive booking terms for documents, daily rental charges, online deposits, fuel return, kilometre limits, eligibility, and cancellations.',
    keywords: ['Raza Selfdrive terms', 'car rental terms Goa', 'bike rental terms Goa'],
    canonicalPath: '/terms-and-conditions',
  });
}

export default function TermsAndConditionsPage() {
  return (
    <div>
      <Section
        title="Terms & Conditions"
        as="h1"
        breadcrumbPath="/terms-and-conditions"
        subtitle="These terms summarize the rental information currently provided by Raza Selfdrive. Confirm the vehicle, dates, total price, handover details, and any booking-specific cancellation terms with us before completing a booking."
      >
        <div className="max-w-3xl text-sm leading-7 text-black/70">
          <h2 className="text-base font-semibold text-brand-ink">1. Booking and confirmation</h2>
          <p className="mt-2">
            Bookings are confirmed only after availability is verified and confirmation is shared.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">2. Documents and eligibility</h2>
          <p className="mt-2">
            An Aadhaar card and driving licence are required. The renter must meet the age and driving-licence requirements
            under Indian law.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">3. Vehicle usage</h2>
          <ul className="mt-2 list-disc pl-5">
            <li>Use the vehicle responsibly and follow traffic rules.</li>
            <li>No illegal activities or prohibited usage.</li>
            <li>Do not sub-rent the vehicle.</li>
          </ul>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">4. Payments, deposits, and pricing</h2>
          <p className="mt-2">
            Vehicle cards show starting daily rates. Monthly rentals are available by quote. Online bookings do not require
            a deposit. Confirm the applicable price and booking details with us before completing your reservation.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">5. Fuel and kilometre limits</h2>
          <p className="mt-2">
            No separate kilometre cap applies; rentals are charged by the day. Customers are not required to top up fuel
            when returning a car or bike.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">6. Damage, fines, and liability</h2>
          <p className="mt-2">
            The renter is responsible for damages, traffic fines, challans, towing, or other charges incurred during the
            rental period as per applicable terms shared during booking.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">7. Cancellation and refunds</h2>
          <p className="mt-2">
            Contact us to confirm the cancellation and refund terms for your specific booking before you confirm. This
            website does not publish a fixed cancellation schedule or refund amount.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">8. Changes</h2>
          <p className="mt-2">We may update these terms from time to time. Updated versions will be posted on this page.</p>
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">Terms FAQs</h2>
          <div className="mt-4">
            <FAQSection
              items={[
                {
                  q: 'Is a deposit required for online booking?',
                  a: 'No deposit is required for online booking.',
                },
                {
                  q: 'What documents are required?',
                  a: 'An Aadhaar card and driving licence are required. The renter must also meet Indian legal age and driving-licence requirements.',
                },
                {
                  q: 'Where can I find cancellation terms?',
                  a: 'Contact us to confirm the cancellation and refund terms for your specific booking before you confirm.',
                },
              ]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
