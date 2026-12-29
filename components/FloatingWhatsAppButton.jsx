'use client';

import { BUSINESS } from '../lib/site';

export default function FloatingWhatsAppButton() {
  if (!BUSINESS.whatsapp) return null;

  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-brand-primary px-4 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary"
      aria-label="Chat on WhatsApp"
    >
      WhatsApp
    </a>
  );
}
