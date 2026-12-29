'use client';

import { useMemo } from 'react';

import { BUSINESS } from '../lib/site';
import SafeImage from './SafeImage';

const FALLBACK_SRC = '/img/placeholder.svg';

export default function VehicleCard({ vehicle, priority = false }) {
  const src = vehicle?.image?.src || FALLBACK_SRC;
  const alt = vehicle?.image?.alt || vehicle?.name || 'Vehicle';

  const waLink = useMemo(() => {
    const text = [
      `New booking enquiry: ${BUSINESS.name}`,
      vehicle?.name ? `Vehicle: ${vehicle.name}` : null,
      vehicle?.category ? `Category: ${vehicle.category}` : null,
      vehicle?.priceLabel ? `Price: ${vehicle.priceLabel}` : null,
      vehicle?.specs?.seats ? `Seats: ${vehicle.specs.seats}` : null,
      vehicle?.specs?.transmission ? `Transmission: ${vehicle.specs.transmission}` : null,
      '',
      'Please share:',
      '- Pickup date & time',
      '- Return date & time',
      '- Pickup area (hotel/beach/airport)',
    ]
      .filter((v) => v !== null)
      .join('\n');

    return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [vehicle]);

  return (
    <div className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-soft">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/5">
        <SafeImage
          src={src}
          alt={alt}
          width={1200}
          height={900}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          priority={priority}
          unoptimized={vehicle?.image?.unoptimized}
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-base font-semibold text-brand-ink">{vehicle.name}</div>
            <div className="mt-1 text-sm font-semibold text-brand-primary">{vehicle.priceLabel}</div>
          </div>
          <div className="rounded-full bg-brand-sand px-3 py-1 text-xs font-semibold text-black/70">
            {vehicle.category}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-black/60">
          {vehicle?.specs?.seats ? <div className="rounded-xl bg-black/5 px-3 py-2">{vehicle.specs.seats}</div> : null}
          {vehicle?.specs?.transmission ? (
            <div className="rounded-xl bg-black/5 px-3 py-2">{vehicle.specs.transmission}</div>
          ) : null}
        </div>

        <div className="mt-5 flex gap-2">
          {BUSINESS.phone ? (
            <a
              href={`tel:${BUSINESS.phone}`}
              className="flex-1 rounded-xl border border-black/10 bg-white px-4 py-2 text-center text-sm font-semibold text-brand-ink hover:border-brand-primary"
            >
              Call Now
            </a>
          ) : null}
          {BUSINESS.whatsapp ? (
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="flex-1 rounded-xl bg-brand-primary px-4 py-2 text-center text-sm font-semibold text-white hover:bg-brand-secondary"
            >
              Book on WhatsApp
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
