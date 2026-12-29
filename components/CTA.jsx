import Link from 'next/link';

import { BUSINESS } from '../lib/site';

export default function CTA({ title, description, primaryHref = '/contact', primaryLabel = 'View Booking Information' }) {
  return (
    <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft md:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h3 className="text-xl font-semibold text-brand-ink md:text-2xl">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-black/70 md:text-base">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary"
          >
            {primaryLabel}
          </Link>
          {BUSINESS.phone ? (
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center justify-center rounded-xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-brand-ink shadow-soft hover:border-brand-primary"
            >
              Call Now
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
