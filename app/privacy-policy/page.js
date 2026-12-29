import Section from '../../components/Section';
import FAQSection from '../../components/FAQSection';
import { buildMetadata } from '../../lib/seo';
import { SITE_NAME } from '../../lib/site';

export function generateMetadata() {
  return buildMetadata({
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      'Learn what information Raza Selfdrive collects through website enquiries, how it is used for rental communication, and how to ask questions about privacy.',
    keywords: ['Privacy Policy', 'Car rental in Goa', 'Bike rental in Goa'],
    canonicalPath: '/privacy-policy',
  });
}

export default function PrivacyPolicyPage() {
  return (
    <div>
      <Section
        title="Privacy Policy"
        as="h1"
        breadcrumbPath="/privacy-policy"
        subtitle={`Effective date: ${new Date().toISOString().slice(0, 10)}`}
      >
        <div className="max-w-3xl text-sm leading-7 text-black/70">
          <h2 className="text-base font-semibold text-brand-ink">Overview</h2>
          <p className="mt-2">
            This Privacy Policy explains how {SITE_NAME} collects, uses, and protects information when you use our
            website to enquire about car rental in Goa, bike rental in Goa, or self drive services.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">Information we collect</h2>
          <p className="mt-2">We may collect the following information when you submit an enquiry:</p>
          <ul className="mt-2 list-disc pl-5">
            <li>Your name</li>
            <li>Your phone number</li>
            <li>Pickup area and booking details you provide</li>
            <li>Your message content</li>
          </ul>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">How we use your information</h2>
          <ul className="mt-2 list-disc pl-5">
            <li>To respond to your enquiry and confirm availability/pricing</li>
            <li>To coordinate pickup/drop and rental-related communication</li>
            <li>To improve our service and customer support</li>
          </ul>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">Cookies and analytics</h2>
          <p className="mt-2">
            This website currently includes no analytics or advertising tracking code.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">Data retention</h2>
          <p className="mt-2">
            We retain enquiry information only as long as necessary to provide service, comply with legal obligations, or
            resolve disputes.
          </p>

          <h2 className="mt-6 text-base font-semibold text-brand-ink">Contact</h2>
          <p className="mt-2">If you have questions about this policy, contact us via the Contact page.</p>
        </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-brand-ink">Privacy FAQs</h2>
          <div className="mt-4">
            <FAQSection
              items={[
                {
                  q: 'What information may I share in an enquiry?',
                  a: 'The enquiry form asks for your name, phone number, pickup area, booking details, and message. Only provide information needed to discuss your rental enquiry.',
                },
                {
                  q: 'Does this website use analytics tracking?',
                  a: 'This website currently includes no analytics or advertising tracking code.',
                },
              ]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
