'use client';

import { BUSINESS } from '../lib/site';

export default function StickyCallButton() {
  if (!BUSINESS.phone) return null;

  return (
    <a
      href={`tel:${BUSINESS.phone}`}
      className="fixed bottom-5 left-5 z-50 inline-flex items-center justify-center rounded-full bg-white px-4 py-3 text-sm font-semibold text-brand-ink shadow-soft ring-1 ring-black/10 hover:ring-brand-primary md:hidden"
      aria-label="Call now"
    >
      Call
    </a>
  );
}
