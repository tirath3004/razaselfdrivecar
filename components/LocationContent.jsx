import Link from 'next/link';

import CTA from './CTA';
import FAQSection from './FAQSection';
import JsonLd from './JsonLd';
import SEOContentBlock from './SEOContentBlock';
import { breadcrumbSchema } from '../lib/schema';

export default function LocationContent({
  locationName,
  primaryKeyword,
  intro,
  paragraphs,
  faqs,
  internalLinks,
  canonicalPath,
}) {
  return (
    <div className="container py-10">
      {canonicalPath ? <JsonLd data={breadcrumbSchema(canonicalPath, primaryKeyword)} /> : null}
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-brand-ink md:text-4xl">{primaryKeyword}</h1>
        <p className="mt-4 text-sm leading-7 text-black/70 md:text-base">{intro}</p>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          {internalLinks.map((l) => (
            <Link key={l.href} className="rounded-full bg-white px-4 py-2 font-semibold text-brand-primary shadow-soft hover:bg-black/5" href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10">
        <SEOContentBlock heading={`Car and bike rentals in ${locationName}`}>{paragraphs}</SEOContentBlock>

        <CTA
          title={`Explore ${primaryKeyword}`}
          description="Explore vehicle options and pickup areas for your trip."
          primaryHref="/contact"
          primaryLabel="View Booking Information"
        />

        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-brand-ink">FAQs</h2>
          <p className="mt-2 text-sm leading-6 text-black/70">Common questions about booking and pickup.</p>
          <div className="mt-6">
            <FAQSection items={faqs} />
          </div>
        </div>
      </div>
    </div>
  );
}
