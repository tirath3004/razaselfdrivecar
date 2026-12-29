'use client';

import { useMemo, useState } from 'react';

import { allServiceAreas } from '../data/serviceAreas';
import { BUSINESS } from '../lib/site';

export default function EnquiryForm({ defaultMessage = '' }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupArea, setPickupArea] = useState('');
  const [rentalType, setRentalType] = useState('Car');
  const [message, setMessage] = useState(defaultMessage);

  const pickupOptions = useMemo(() => {
    return ['Dabolim Airport', 'Mopa Airport', ...allServiceAreas()].filter(
      (value, index, self) => self.indexOf(value) === index,
    );
  }, []);

  const waLink = useMemo(() => {
    const text = [
      `New enquiry: ${BUSINESS.name}`,
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      rentalType ? `Rental type: ${rentalType}` : null,
      pickupArea ? `Pickup: ${pickupArea}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [name, phone, pickupArea, message]);

  if (!BUSINESS.whatsapp) return null;

  return (
    <form
      className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft md:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(waLink, '_blank', 'noreferrer');
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-brand-ink">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 rounded-xl border border-black/10 px-3 text-sm font-normal outline-none focus:border-brand-primary"
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brand-ink">
          Phone
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-11 rounded-xl border border-black/10 px-3 text-sm font-normal outline-none focus:border-brand-primary"
            placeholder="Your phone number"
            autoComplete="tel"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brand-ink">
          Pickup area
          <select
            value={pickupArea}
            onChange={(e) => setPickupArea(e.target.value)}
            className="h-11 rounded-xl border border-black/10 bg-white px-3 text-sm font-normal outline-none focus:border-brand-primary"
          >
            <option value="">Select</option>
            {pickupOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brand-ink">
          Rental type
          <select
            value={rentalType}
            onChange={(e) => setRentalType(e.target.value)}
            className="h-11 rounded-xl border border-black/10 bg-white px-3 text-sm font-normal outline-none focus:border-brand-primary"
          >
            <option value="Car">Car</option>
            <option value="Bike">Bike</option>
            <option value="Self Drive">Self Drive</option>
          </select>
        </label>
      </div>

      <label className="mt-4 grid gap-2 text-sm font-semibold text-brand-ink">
        Message
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-28 rounded-xl border border-black/10 px-3 py-2 text-sm font-normal outline-none focus:border-brand-primary"
          placeholder="Dates, duration, and vehicle preference"
        />
      </label>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary"
        >
          Send on WhatsApp
        </button>
        {BUSINESS.phone ? (
          <a
            href={`tel:${BUSINESS.phone}`}
            className="inline-flex items-center justify-center rounded-xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-brand-ink shadow-soft hover:border-brand-primary"
          >
            Call Now
          </a>
        ) : null}
      </div>
    </form>
  );
}
